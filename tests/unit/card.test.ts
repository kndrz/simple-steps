import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import {
  CARD_EASY,
  CARD_MAX,
  cardFromStore,
  cardHead,
  cardRows,
  decodeProgress,
  displayWordCode,
  encodeCard,
  encodeCard as encodeCardAs,
  encodeProgress,
  MAX_CARD_TEXT,
  makeWordCode,
  normalizeWordCode,
  onlyKnownLessons,
  qrPath,
  tasksThen,
} from '../../src/lib/progress/card';
import { syncPayload } from '../../src/lib/progress/merge';
import { STEP_MOVES, type StepMove } from '../../src/lib/progress/moves';
import { lessonView } from '../../src/lib/progress/state';
import type { ProgressData } from '../../src/lib/progress/types';

const server = createRequire(import.meta.url)('../../server/pb_hooks/lib/core.js');
/** How a card made today starts: its version and how many step moves it follows ("v4~m8"). */
const HEAD = cardHead();

const progress: ProgressData = {
  version: 1,
  updatedAt: '2026-12-13T10:00:00.000Z',
  lessons: {
    '01-email': { seenSteps: [1, 2, 3, 5, 7, 8], updatedAt: '2026-12-13T10:00:00.000Z' },
    '00-how-to-use': { seenSteps: [1, 2, 3, 4], finishedAt: '2026-12-13T10:00:00.000Z', updatedAt: '2026-12-13T10:00:00.000Z' },
    '02-empty': { seenSteps: [], updatedAt: '2026-12-13T10:00:00.000Z' },
  },
};

const ids = ['00-how-to-use', '01-email', '02-empty'];

describe('progress card QR payload', () => {
  it('is short: lesson numbers, ranges, finished marker, no times or names', () => {
    expect(encodeProgress(progress)).toBe(`${HEAD}~0=1-4!~1=1-3,5,7-8`);
  });

  it('round-trips (times become "now")', () => {
    const back = decodeProgress(encodeProgress(progress), ids, '2027-01-01T00:00:00.000Z')!;
    expect(back.lessons['00-how-to-use']).toEqual({
      seenSteps: [1, 2, 3, 4],
      finishedAt: '2027-01-01T00:00:00.000Z',
      updatedAt: '2027-01-01T00:00:00.000Z',
    });
    expect(back.lessons['01-email']?.seenSteps).toEqual([1, 2, 3, 5, 7, 8]);
    expect(back.lessons['02-empty']).toBeUndefined();
  });

  it('a lesson is its number: a card survives a lesson whose name changed, and skips lessons the site lacks', () => {
    const renamed = decodeProgress('v2~0=1-2~1=3!~77=1', ['00-how-this-works', '01-email', '120-later'])!;
    expect(Object.keys(renamed.lessons)).toEqual(['00-how-this-works', '01-email']);
    expect(renamed.lessons['00-how-this-works']?.seenSteps).toEqual([1, 2]);
    // Progress kept under an old and a new name of one lesson is one entry on the card.
    const both = { ...progress, lessons: { '05-old': progress.lessons['01-email']!, '05-new': progress.lessons['00-how-to-use']! } };
    expect(encodeProgress(both)).toBe(`${HEAD}~5=1-5,7-8!`);
    // Without the site's lessons there is nothing a number could mean.
    expect(decodeProgress('v2~0=1-2')!.lessons).toEqual({});
  });

  it('a card printed before lesson numbers were used still restores', () => {
    const old = decodeProgress('v1~00-how-to-use=1-4!~01-email=1-3,5,7-8~02-empty=1-3,5,7-8', ids)!;
    expect(old.lessons['00-how-to-use']?.finishedAt).toBeTruthy();
    expect(old.lessons['02-empty']?.seenSteps).toEqual([1, 2, 3, 5, 7, 8]);
    // Lesson 1 was rewritten whole since (row 2026-12-rework-01, its 8 old steps out): none of them stays.
    expect(old.lessons['01-email']?.seenSteps).toEqual([]);
  });

  it('survives URL encoding and rejects junk', () => {
    expect(decodeProgress(encodeURIComponent('v1~x=1-2!'))!.lessons.x?.seenSteps).toEqual([1, 2]);
    expect(decodeProgress(encodeURIComponent('v2~2=1-2!'), ids)!.lessons['02-empty']?.seenSteps).toEqual([1, 2]);
    const junk = ['', 'v3~x=1', 'v1~X=1', 'v1~x=0', 'v1~x=3-1', 'v1~x=1-9999', 'v1~x', 'v1~x=a', 'v1~f=1-2-3'];
    const junk2 = ['v2~x=1', 'v2~0=0', 'v2~0=3-1', 'v2~0=1-9999', 'v2~0', 'v2~0=a', 'v2~12345=1', 'v2~f=a', 'v2~f=0-10000', 'v2~f=2-1'];
    for (const bad of [...junk, ...junk2]) expect(decodeProgress(bad, ids), bad).toBeNull();
  });

  it('refuses broken escapes and links longer than any QR code', () => {
    expect(decodeProgress('v1%')).toBeNull();
    expect(decodeProgress('v1%25')).toBeNull();
    expect(decodeProgress(`v1~x=${'1,'.repeat(MAX_CARD_TEXT)}1`)).toBeNull();
    expect(decodeProgress(`v2~0=${'1,'.repeat(MAX_CARD_TEXT)}1`, ids)).toBeNull();
  });

  it('word codes: what the server keeps reads like a card link; copies kept before still restore', () => {
    const now = '2027-01-01T00:00:00.000Z';
    const text = encodeProgress(progress);
    expect(cardFromStore({ card: text }, ids, now)).toEqual(decodeProgress(text, ids, now));
    // A copy kept before word codes kept the card's text: progress by lesson id, every date the day it was made.
    const old = {
      version: 1,
      updatedAt: '2026-12-13T00:00:00.000Z',
      lessons: {
        '00-how-to-use': { seenSteps: [1, 2, 3, 4], finishedAt: '2026-12-13T00:00:00.000Z', updatedAt: '2026-12-13T00:00:00.000Z' },
        '01-email': { seenSteps: [3, 1, 2, 2, 0, 501, 1.5, '4'], updatedAt: '2026-12-13T00:00:00.000Z' },
        'Not an id': { seenSteps: [1], updatedAt: '2026-12-13T00:00:00.000Z' },
        '02-broken': { seenSteps: 'all' },
      },
    };
    expect(cardFromStore(old, ids, now)).toEqual({
      version: 1,
      updatedAt: now,
      lessons: {
        '00-how-to-use': { seenSteps: [1, 2, 3, 4], finishedAt: now, updatedAt: now },
        '01-email': { seenSteps: [1, 2, 3], updatedAt: now },
      },
    });
    for (const bad of [
      null,
      'v2~0=1',
      42,
      [],
      {},
      { card: 7 },
      { card: 'v9~x' },
      { version: 2, lessons: {} },
      { version: 1, lessons: [] },
    ]) {
      expect(cardFromStore(bad, ids), JSON.stringify(bad)).toBeNull();
    }
  });

  it('keeps only lessons and steps this site has', () => {
    const card = decodeProgress('v1~a=1-3,90!~b=1~zz=1-500')!;
    const kept = onlyKnownLessons(card, { a: 4, b: 0, constructor: 1 } as Record<string, number>);
    expect(Object.keys(kept.lessons)).toEqual(['a']);
    expect(kept.lessons.a?.seenSteps).toEqual([1, 2, 3]);
    expect(kept.lessons.a?.finishedAt).toBeTruthy();
  });
});

describe('a site with hundreds of lessons', () => {
  const at = (minute: number) => `2026-12-13T10:${String(minute % 60).padStart(2, '0')}:00.000Z`;
  // These lessons have no tasks: finished is reaching the end (the card page asks lessonView).
  const encodeProgress = (p: ProgressData) => encodeCard(p).text;
  const encodeCard = (p: ProgressData) => encodeCardAs(p, { complete: (id) => !!p.lessons[id]?.finishedAt });
  const site = Array.from({ length: 600 }, (_, n) => `${String(n).padStart(2, '0')}-lesson-${n}`);
  const all = (finished: (n: number) => boolean): ProgressData => ({
    version: 1,
    updatedAt: at(0),
    lessons: Object.fromEntries(
      site.map((id, n) => [id, { seenSteps: [1, 2, 3, 4, 5, 6, 7, 8], updatedAt: at(n), ...(finished(n) ? { finishedAt: at(n) } : {}) }]),
    ),
  });

  it('600 finished lessons fit one QR code and all come back finished', () => {
    const text = encodeProgress(all(() => true));
    expect(text).toBe(`${HEAD}~f=0-599`);
    expect(() => qrPath(`https://example.org/en/restore/#p=${text}`)).not.toThrow();
    const back = decodeProgress(text, site)!;
    expect(Object.keys(back.lessons)).toHaveLength(600);
    expect(Object.values(back.lessons).every((l) => l.finishedAt)).toBe(true);
    // The server takes the same progress when the learner saves it with an email address.
    expect(() =>
      server.cleanProgress(
        syncPayload(
          all(() => true),
          () => true,
        ),
        Date.parse('2026-12-14T00:00:00Z'),
      ),
    ).not.toThrow();
  });

  it('a card is never longer than a QR code holds: finished lessons first, then the ones touched last', () => {
    // Every second lesson finished, the others started: far more than fits with every step written out.
    const text = encodeProgress(all((n) => n % 2 === 0));
    expect(text.length).toBeLessThanOrEqual(CARD_MAX);
    expect(() => qrPath(`https://example.org/en/restore/#p=${text}`)).not.toThrow();
    const back = decodeProgress(text, site)!;
    const finished = Object.values(back.lessons).filter((l) => l.finishedAt).length;
    expect(finished).toBeGreaterThan(250);
    const started = Object.entries(back.lessons).filter(([, l]) => !l.finishedAt);
    expect(started.length).toBeGreaterThan(0);
    expect(started.every(([, l]) => l.seenSteps.length === 8)).toBe(true);
  });

  it('the card knows how many lessons did not fit, so it can say so in one line', () => {
    expect(encodeCard(progress)).toEqual({ text: encodeProgress(progress), leftOut: 0 });
    expect(encodeCard(all(() => true)).leftOut).toBe(0); // 600 finished: all in "f=0-599"
    // Every second lesson finished, the others started: the started ones touched first are left out.
    const mixed = all((n) => n % 2 === 0);
    const { text, leftOut } = encodeCard(mixed);
    const back = Object.keys(decodeProgress(text, site)!.lessons);
    expect(leftOut).toBeGreaterThan(0);
    expect(back.length + leftOut).toBe(600);
    // Lessons with no progress, or no number, are no lessons left out.
    const quiet = {
      ...mixed,
      lessons: { ...mixed.lessons, '999-none': { seenSteps: [], updatedAt: at(0) }, 'no-number': { seenSteps: [1], updatedAt: at(0) } },
    };
    expect(encodeCard(quiet).leftOut).toBe(leftOut);
  });

  it('a short card keeps every step of a finished lesson', () => {
    const few = { ...progress, lessons: Object.fromEntries(Object.entries(all(() => true).lessons).slice(0, 40)) };
    expect(encodeProgress(few).length).toBeLessThanOrEqual(CARD_EASY);
    expect(decodeProgress(encodeProgress(few), site)!.lessons['07-lesson-7']?.seenSteps).toHaveLength(8);
  });

  it('the printed card lists only lessons started or finished, and counts the rest in one line', () => {
    const lessons = site.map((id) => ({ id, title: `Lesson ${id}`, steps: 8 }));
    const some: ProgressData = {
      version: 1,
      updatedAt: at(0),
      lessons: {
        '03-lesson-3': { seenSteps: [1, 2], updatedAt: at(1) },
        '120-lesson-120': { seenSteps: [1, 2, 3, 4, 5, 6, 7, 8], finishedAt: at(2), updatedAt: at(2) },
        '450-lesson-450': { seenSteps: [], updatedAt: at(3) }, // opened, nothing seen: not started
        '99-not-here': { seenSteps: [1], updatedAt: at(4) }, // not a lesson of this site
      },
    };
    const { rows, notStarted } = cardRows(lessons, some);
    expect(rows).toEqual([
      { id: '03-lesson-3', title: 'Lesson 03-lesson-3', state: 'started', done: false, seen: 2, total: 8, ticked: 0, toDo: 0 },
      { id: '120-lesson-120', title: 'Lesson 120-lesson-120', state: 'finished', done: true, seen: 8, total: 8, ticked: 0, toDo: 0 },
    ]);
    expect(notStarted).toBe(598);
    expect(cardRows(lessons, { ...some, lessons: {} })).toEqual({ rows: [], notStarted: 600 });
  });

  it('the printed card counts a lesson with steps per device over the steps of the device in use', () => {
    const variants = { android: [1, 2, 3, 5, 6], iphone: [1, 2, 3, 4, 6] };
    const lesson = { id: '900-device-test', title: 'Devices', steps: 6, variants };
    const seen: ProgressData = {
      version: 1,
      updatedAt: at(0),
      lessons: { '900-device-test': { seenSteps: [1, 2, 3, 4], updatedAt: at(1) } },
    };
    expect(cardRows([lesson], seen).rows[0]).toMatchObject({ seen: 4, total: 5, done: false });
  });
});

/**
 * Finding 3 of the 2026-12-20 review: a card of a lesson with all five tasks done restored as
 * "Tasks done: 0 of 5". A v3 card keeps the ticks; v2 and v1 cards still restore what they hold.
 */
describe('cards keep the ticks (v3)', () => {
  const at = '2026-12-20T10:00:00.000Z';
  const now = '2027-01-01T00:00:00.000Z';
  // A lesson of 7 steps with tasks on steps 2, 4, 5, 6 and 7 (as lesson 5), and one without tasks.
  const site = ['05-first-ai-question', '06-letter-photo', '07-family-message'];
  const tasks = { '05-first-ai-question': [2, 4, 5, 6, 7], '06-letter-photo': [3], '07-family-message': [] };
  const facts = (id: string) => ({ steps: 7, ticks: tasks[id as keyof typeof tasks] });
  const lesson = (doneSteps: number[], finished = true) => ({
    seenSteps: [1, 2, 3, 4, 5, 6, 7],
    ...(doneSteps.length ? { doneSteps } : {}),
    ...(finished ? { finishedAt: at } : {}),
    updatedAt: at,
  });
  const restore = (p: ProgressData, complete?: (id: string) => boolean) =>
    decodeProgress(encodeCard(p, { complete }).text, site, now, tasks)!.lessons;
  const state = (l: ProgressData['lessons'][string] | undefined, id: string) => lessonView(l, facts(id)).status;

  it('a full card: every task done comes back finished', () => {
    const p: ProgressData = { version: 1, updatedAt: at, lessons: { '05-first-ai-question': lesson([2, 4, 5, 6, 7]) } };
    expect(encodeProgress(p)).toBe(`${HEAD}~5=1-7.2,4-7!`);
    const back = restore(p);
    expect(back['05-first-ai-question']).toEqual({
      seenSteps: [1, 2, 3, 4, 5, 6, 7],
      doneSteps: [2, 4, 5, 6, 7],
      finishedAt: now,
      updatedAt: now,
    });
    expect(state(back['05-first-ai-question'], '05-first-ai-question')).toEqual({ state: 'finished', ticked: 5, toDo: 5 });
  });

  it('a partial card: a task skipped stays skipped (end reached, 4 of 5), a lesson under way keeps its ticks', () => {
    const p: ProgressData = {
      version: 1,
      updatedAt: at,
      lessons: { '05-first-ai-question': lesson([4, 5, 6, 7]), '06-letter-photo': { seenSteps: [1, 2, 3], doneSteps: [3], updatedAt: at } },
    };
    expect(encodeProgress(p)).toBe(`${HEAD}~5=1-7.4-7!~6=1-3.3`);
    const back = restore(p);
    expect(state(back['05-first-ai-question'], '05-first-ai-question')).toEqual({ state: 'end', ticked: 4, toDo: 5 });
    expect(back['06-letter-photo']).toMatchObject({ seenSteps: [1, 2, 3], doneSteps: [3] });
    expect(back['06-letter-photo']?.finishedAt).toBeUndefined();
  });

  it('ticks without steps seen (what sync brings to a second device) are on the card too', () => {
    const p: ProgressData = { version: 1, updatedAt: at, lessons: { '06-letter-photo': { seenSteps: [], doneSteps: [3], updatedAt: at } } };
    expect(encodeProgress(p)).toBe(`${HEAD}~6=.3`);
    expect(restore(p)['06-letter-photo']).toMatchObject({ seenSteps: [], doneSteps: [3] });
  });

  it('old cards still restore what they hold: v2 and v1 have steps and the end, no ticks', () => {
    const v2 = decodeProgress('v2~5=1-7!~7=1-3!', site, now, tasks)!.lessons;
    // Lesson 5 was rewritten whole since (row 2026-12-rework-05, its 5 old steps out, 4 new in): of
    // this made-up 7-step history only 6 and 7 stay, behind the new steps (and one more behind the
    // computer's step 3, row 2026-12-computer-05, and two more behind the computer's steps 5 and 7, row
    // 2026-12-devices-05); the end stays.
    const rewritten = [1, 2, 3, 4, 5, 6, 7]; // the steps that came in with those rows: not asked for (decision 012)
    expect(v2['05-first-ai-question']).toEqual({ seenSteps: [8, 9], finishedAt: now, updatedAt: now, added: rewritten });
    expect(state(v2['05-first-ai-question'], '05-first-ai-question').state).toBe('finished');
    expect(state(v2['07-family-message'], '07-family-message').state).toBe('finished'); // no tasks: the end is enough
    // A lesson never changed: its ticks were never printed, so the end was reached and its tasks are left.
    const same = decodeProgress('v2~2=1-3!', ['02-search'], now, { '02-search': [2] })!.lessons['02-search'];
    expect(lessonView(same, { steps: 3, ticks: [2] }).status.state).toBe('end');
    // A long v2 card's "f=" meant "end reached": no ticks come from it.
    expect(decodeProgress('v2~f=5-7', site, now, tasks)!.lessons['05-first-ai-question']).toEqual({
      seenSteps: [],
      finishedAt: now,
      updatedAt: now,
      added: tasks['05-first-ai-question'],
    });
    const v1 = decodeProgress('v1~05-first-ai-question=1-2!', site, now, tasks)!.lessons;
    expect(v1['05-first-ai-question']).toEqual({ seenSteps: [], finishedAt: now, updatedAt: now, added: rewritten });
  });

  it('a long card lists only the lessons finished with every task done; they come back with their tasks ticked', () => {
    const p: ProgressData = {
      version: 1,
      updatedAt: at,
      lessons: { '05-first-ai-question': lesson([2, 4, 5, 6, 7]), '06-letter-photo': lesson([]), '07-family-message': lesson([]) },
    };
    const complete = (id: string) => state(p.lessons[id], id).state === 'finished';
    const { text } = encodeCard(p, { complete, easy: 0 });
    expect(text).toBe(`${HEAD}~f=5,7~6=1-7!`); // lesson 6 reached its end with its task left: written out
    const back = decodeProgress(text, site, now, tasks)!.lessons;
    expect(state(back['05-first-ai-question'], '05-first-ai-question')).toEqual({ state: 'finished', ticked: 5, toDo: 5 });
    expect(state(back['06-letter-photo'], '06-letter-photo')).toEqual({ state: 'end', ticked: 0, toDo: 1 });
    expect(state(back['07-family-message'], '07-family-message').state).toBe('finished');
    // Without being told, no lesson is put in the list (it would come back with every task ticked).
    expect(encodeCard(p, { easy: 0 }).text).toBe(`${HEAD}~5=1-7.2,4-7!~6=1-7!~7=1-7!`);
  });

  /** Decision 012: a finished lesson stays finished when we change it, on a card too. */
  it('a lesson finished before it was rewritten: on the list and written out, it comes back finished with its own ticks', () => {
    const p: ProgressData = {
      version: 1,
      updatedAt: at,
      lessons: {
        '05-first-ai-question': { seenSteps: [1, 2], doneSteps: [2], finishedAt: at, added: [1, 2, 3, 4, 5, 6, 7], updatedAt: at },
        '06-letter-photo': lesson([]), // reached its end, its task left
        '07-family-message': lesson([]),
      },
    };
    const complete = (id: string) => state(p.lessons[id], id).state === 'finished';
    const { text } = encodeCard(p, { complete });
    expect(text).toBe(`${HEAD}~f=5~5=1-2.2!~6=1-7!~7=1-7!`);
    const back = decodeProgress(text, site, now, tasks)!.lessons;
    expect(back['05-first-ai-question']).toEqual({
      seenSteps: [1, 2],
      doneSteps: [2],
      finishedAt: now,
      updatedAt: now,
      added: [4, 5, 6, 7], // its tasks not done
    });
    expect(state(back['05-first-ai-question'], '05-first-ai-question')).toEqual({ state: 'finished', ticked: 1, toDo: 5, updated: true });
    expect(state(back['06-letter-photo'], '06-letter-photo').state).toBe('end');
    // What a word code keeps: finished, its ticks, nothing only opened. The server takes both.
    const copy = encodeCard(p, { complete, forServer: true }).text;
    expect(copy).toBe(`${HEAD}~f=5~5=.2!~7=!`);
    for (const card of [text, copy]) expect(server.cleanCardText(card)).toBe(card);
    expect(server.cardWithoutVisits(text)).toBe(`${HEAD}~f=5~5=.2!~6=!~7=!`);
    expect(state(decodeProgress(copy, site, now, tasks)!.lessons['05-first-ai-question'], '05-first-ai-question').state).toBe('finished');
    // A long card has only the list: finished, its tasks ticked.
    expect(encodeCard(p, { complete, easy: 0 }).text).toBe(`${HEAD}~f=5,7~6=1-7!`);
    // Every new task done since: written like any finished lesson.
    p.lessons['05-first-ai-question'] = { ...p.lessons['05-first-ai-question']!, seenSteps: [], doneSteps: [1, 2, 3, 4, 5, 6, 7] };
    expect(encodeCard(p, { complete }).text).toBe(`${HEAD}~5=.1-7!~6=1-7!~7=1-7!`);
    // Without being told what is finished, nothing is listed.
    expect(encodeProgress(p)).toBe(`${HEAD}~5=.1-7!~6=1-7!~7=1-7!`);
  });

  it('a card printed before a lesson changed: finished then is finished now, a task skipped then stays skipped', () => {
    const later: StepMove[] = [
      ...STEP_MOVES,
      { id: 'test-whole-05', lesson: '05-first-ai-question', removed: [1, 2, 3, 4, 5, 6, 7], inserted: [1, 2, 3, 4, 5, 6, 7] },
      { id: 'test-task-06', lesson: '06-letter-photo', inserted: [4] },
    ];
    const today = { ...tasks, '06-letter-photo': [3, 4] };
    const open = (text: string) => decodeProgress(text, site, now, today, later)!.lessons;
    const at6 = (text: string) => lessonView(open(text)['06-letter-photo'], { steps: 7, ticks: today['06-letter-photo'] }).status;
    expect(state(open(`${HEAD}~5=1-7.2,4-7!`)['05-first-ai-question'], '05-first-ai-question')).toEqual({
      state: 'finished',
      ticked: 0,
      toDo: 5,
      updated: true,
    });
    expect(at6(`${HEAD}~6=1-3.3!`)).toEqual({ state: 'finished', ticked: 1, toDo: 2, updated: true });
    expect(at6(`${HEAD}~6=1-3!`)).toEqual({ state: 'end', ticked: 0, toDo: 2 });
    expect(at6(`${HEAD}~f=6`)).toEqual({ state: 'finished', ticked: 1, toDo: 2, updated: true });
  });

  it('the server takes every v3 card the site makes', () => {
    for (const p of [
      {
        version: 1 as const,
        updatedAt: at,
        lessons: { '05-first-ai-question': lesson([2, 4]), '06-letter-photo': { seenSteps: [], doneSteps: [3], updatedAt: at } },
      },
    ]) {
      const text = encodeProgress(p);
      expect(server.cleanCardText(text)).toBe(text);
    }
  });

  it('the printed card says "Finished" only with every task done (finding 7)', () => {
    const p: ProgressData = { version: 1, updatedAt: at, lessons: { '05-first-ai-question': lesson([4, 5, 6, 7]) } };
    const rows = cardRows([{ id: '05-first-ai-question', title: 'AI', steps: 7, ticks: tasks['05-first-ai-question'] }], p).rows;
    expect(rows[0]).toMatchObject({ state: 'end', done: false, ticked: 4, toDo: 5 });
  });
});

describe('word codes', () => {
  const words = ['obuolys', 'katė', 'saulė', 'žuvis'];

  it('three words and a number', () => {
    let i = 0;
    const code = makeWordCode(words, (n) => (n === 90 ? 32 : i++ % n));
    expect(code).toBe('obuolys-katė-saulė-42');
    expect(normalizeWordCode(code)).toBe('obuolys-kate-saule-42');
  });

  it('typed back loosely: case, spaces, no accents', () => {
    expect(normalizeWordCode('  OBUOLYS kate,  Saulė 42')).toBe('obuolys-kate-saule-42');
  });

  it('client and server fold the same way', () => {
    for (const s of ['Obuolys Katė Saulė 42', 'ŽUVIS ąžuolas čia 10', 'niño año 12', 'x', 'a b']) {
      expect(normalizeWordCode(s), s).toBe(server.normalizeWordCode(s));
    }
  });

  it('shows the words with their own letters again', () => {
    expect(displayWordCode('obuolys-kate-saule-42', words)).toBe('obuolys katė saulė 42');
  });

  it('uses real randomness by default', () => {
    const codes = new Set(Array.from({ length: 20 }, () => makeWordCode(words)));
    expect(codes.size).toBeGreaterThan(1);
  });
});

describe('QR code', () => {
  it('is one path of unit squares on a square grid (the page builds the SVG without HTML strings)', () => {
    const { size, d } = qrPath('https://example.org/en/restore/#p=v2~0=1-2');
    expect(size).toBeGreaterThanOrEqual(21);
    expect(d).toMatch(/^(M\d+ \d+h1v1h-1z)+$/);
  });
});

/**
 * The 2026-12-21 recheck: a card ticked on lesson 10's step 2 (taking names out, a step that later
 * went) came back with "paste it into the AI app" ticked. A card names its revision (the step
 * moves it follows), and restoring it applies the moves that came after it.
 */
describe('a card keeps meaning the same tasks after a later release', () => {
  const site = ['05-first-ai-question', '06-letter-photo', '10-client-reply'];
  const now = '2027-01-01T00:00:00.000Z';
  const at = '2026-12-21T10:00:00.000Z';

  it('a card made today names how many step moves it follows', () => {
    expect(HEAD).toBe(`v4~m${STEP_MOVES.length}`);
    const p: ProgressData = {
      version: 1,
      updatedAt: at,
      lessons: { '05-first-ai-question': { seenSteps: [1, 2], doneSteps: [2], updatedAt: at } },
    };
    expect(encodeProgress(p)).toBe(`${HEAD}~5=1-2.2`);
    expect(decodeProgress(encodeProgress(p), site, now)!.lessons['05-first-ai-question']).toMatchObject({
      seenSteps: [1, 2],
      doneSteps: [2],
    });
  });

  /**
   * A v3 card was printed with two safety moves (2026-12-21 13:57 to 18:12 UTC) or with all eight
   * (after that, until v4): it does not say which. What lands on the same step either way comes back;
   * a tick that would land on one task or another is lost, never put on the wrong one (the second
   * 2026-12-21 recheck).
   */
  it('a v3 card: only what both of its histories agree on comes back', () => {
    // Step 2 of lesson 10: gone (printed with two moves) or today's step 2 (with all eight). Not kept.
    expect(decodeProgress('v3~10=2.2', site, now)!.lessons['10-client-reply']).toBeUndefined();
    // Steps 1 to 4 seen, 3 and 4 ticked: lesson 10 was rewritten whole since (2026-12-rework-10), so
    // only its end comes back, whichever history the card had.
    expect(decodeProgress('v3~10=1-4.3-4!', site, now)!.lessons['10-client-reply']).toMatchObject({
      seenSteps: [],
      finishedAt: now,
    });
    // A lesson rewritten whole since (lesson 5, 2026-12-rework-05) keeps only its end.
    expect(decodeProgress('v3~5=1-4.2-4!', site, now)!.lessons['05-first-ai-question']).toMatchObject({
      seenSteps: [],
      finishedAt: now,
    });
    // Its "f=" list ticks the tasks the lesson had then: every task of today came in with the rewrite,
    // after the card, so none is ticked; the end stays.
    const f = decodeProgress('v3~f=10', site, now, { '10-client-reply': [1, 2, 3] })!.lessons['10-client-reply'];
    expect(f).toMatchObject({ finishedAt: now, added: [1, 2, 3] });
    expect(f?.doneSteps ?? []).toEqual([]);
  });

  it('a card printed today, restored after a later move: renumbered; lessons without a move keep their ticks', () => {
    const p: ProgressData = {
      version: 1,
      updatedAt: at,
      lessons: {
        '05-first-ai-question': { seenSteps: [1, 2, 3], doneSteps: [2, 3], updatedAt: at },
        '06-letter-photo': { seenSteps: [1], doneSteps: [1], updatedAt: at },
      },
    };
    const card = encodeProgress(p);
    const later: StepMove[] = [...STEP_MOVES, { id: 'test-later-05', lesson: '05-first-ai-question', inserted: [2] }];
    const back = decodeProgress(card, site, now, {}, later)!.lessons;
    expect(back['05-first-ai-question']).toMatchObject({ seenSteps: [1, 3, 4], doneSteps: [3, 4] });
    expect(back['06-letter-photo']).toMatchObject({ seenSteps: [1], doneSteps: [1] });
    // A card made after that move follows it: nothing moves twice.
    const after = encodeCard({ version: 1, updatedAt: now, lessons: back }, { moves: later }).text;
    expect(after.startsWith(`v4~m${later.length}~`)).toBe(true);
    expect(decodeProgress(`v4~m${later.length}~5=1,3-4.3-4`, site, now, {}, later)!.lessons['05-first-ai-question']).toMatchObject({
      seenSteps: [1, 3, 4],
      doneSteps: [3, 4],
    });
  });

  /**
   * The second 2026-12-21 recheck: a long card's "f=" list ticked every task of today, one added
   * after printing too. It ticks the tasks the lesson had at the card's revision (tasksThen).
   */
  it('the "f=" list ticks the tasks the lesson had when the card was printed, never one added later', () => {
    const later: StepMove[] = [...STEP_MOVES, { id: 'test-later-05', lesson: '05-first-ai-question', inserted: [2] }];
    // Today step 2 is new (a task), and old steps 2 and 4 are 3 and 5.
    const back = decodeProgress(`${HEAD}~f=5`, site, now, { '05-first-ai-question': [2, 3, 5] }, later)!.lessons;
    expect(back['05-first-ai-question']).toMatchObject({ doneSteps: [3, 5], finishedAt: now });
    // A card printed after that move: every task of today.
    const after = decodeProgress(`v4~m${later.length}~f=5`, site, now, { '05-first-ai-question': [2, 3, 5] }, later)!.lessons;
    expect(after['05-first-ai-question']).toMatchObject({ doneSteps: [2, 3, 5], finishedAt: now });
    // A step that became a task: its row takes it out and puts it back in (moves.ts). The card's
    // tick on it, made when it was something else, and its "f=" list leave it unticked.
    const turned: StepMove[] = [...STEP_MOVES, { id: 'test-task-05', lesson: '05-first-ai-question', removed: [4], inserted: [4] }];
    expect(
      tasksThen(
        '05-first-ai-question',
        [2, 4, 5],
        STEP_MOVES.map((m) => m.id),
        turned,
      ),
    ).toEqual([2, 5]);
    expect(decodeProgress(`${HEAD}~5=1-5.4-5`, site, now, {}, turned)!.lessons['05-first-ai-question']).toMatchObject({
      seenSteps: [1, 2, 3, 5],
      doneSteps: [5],
    });
  });

  it('a v4 card without its revision is no card; one from a newer release keeps its numbers', () => {
    for (const bad of ['v4~5=1', 'v4~m~5=1', 'v4~mx~5=1', 'v4~m12345~5=1', 'v4']) expect(decodeProgress(bad, site, now), bad).toBeNull();
    expect(decodeProgress('v4~m999~10=1-2.2', site, now)!.lessons['10-client-reply']).toMatchObject({ seenSteps: [1, 2], doneSteps: [2] });
  });

  it('the server keeps a v4 card as the site makes it', () => {
    expect(server.cleanCardText(`${HEAD}~f=0-3~5=1-2.2!`)).toBe(`${HEAD}~f=0-3~5=1-2.2!`);
    for (const bad of ['v4~5=1', 'v4~m8', 'v4~m8~', 'v4~m~5=1', 'v4~m12345~5=1', 'v5~m8~5=1'])
      expect(server.cleanCardText(bad), bad).toBeNull();
  });
});

/**
 * Finding 14 of the 2026-12-20 review, the 2026-12-21 recheck: the word code kept the card's whole
 * text on the server, the steps only opened too. Its copy holds what sync may hold: ticks and
 * lessons finished. The square code keeps everything (its text never reaches a server).
 */
describe('the copy a word code keeps on the server', () => {
  const at = '2026-12-21T10:00:00.000Z';
  const p: ProgressData = {
    version: 1,
    updatedAt: at,
    lessons: {
      '05-first-ai-question': { seenSteps: [1, 2, 3], doneSteps: [2], finishedAt: at, updatedAt: at }, // end reached, 1 of 5
      '07-family-message': { seenSteps: [1, 2, 3, 4], finishedAt: at, updatedAt: at }, // no task: finished
      '13-what-is-ai': { seenSteps: [1, 2], updatedAt: at }, // only opened
    },
  };
  const complete = (id: string) => id === '07-family-message';

  it('has the ticks and the lessons finished, no step opened and no end with a task skipped', () => {
    expect(encodeCard(p, { complete }).text).toBe(`${HEAD}~5=1-3.2!~7=1-4!~13=1-2`);
    const copy = encodeCard(p, { complete, forServer: true }).text;
    expect(copy).toBe(`${HEAD}~5=.2~7=!`);
    expect(server.cardWithoutVisits(server.cleanCardText(copy))).toBe(copy); // the server keeps it as it is
    const back = decodeProgress(copy, ['05-first-ai-question', '07-family-message', '13-what-is-ai'], at)!.lessons;
    expect(back['05-first-ai-question']).toEqual({ seenSteps: [], doneSteps: [2], updatedAt: at });
    expect(back['07-family-message']).toEqual({ seenSteps: [], finishedAt: at, updatedAt: at });
    expect(back['13-what-is-ai']).toBeUndefined();
  });

  it('only steps opened: nothing to keep (the card offers no words then)', () => {
    const opened: ProgressData = { version: 1, updatedAt: at, lessons: { '13-what-is-ai': { seenSteps: [1, 2], updatedAt: at } } };
    expect(encodeCard(opened, { forServer: true }).text).toBe(HEAD);
  });
});
