/**
 * Step moves (src/lib/progress/moves.ts): a step inserted into or removed from a live lesson
 * renumbers the later ones, so the device's saved numbers move with their steps, once. Lesson 10
 * got a step at 2 and lesson 12 one at 3 (names and numbers out before AI, 2026-12-20); both went
 * again on 2026-12-21, with lesson 6's and lesson 11's first step (no cover-up steps). A learner
 * who ticked a step must keep that tick on that step, never on its neighbour.
 */
import { describe, expect, it } from 'vitest';
import { contentLangs, lessonIds, readLesson } from '../../scripts/lib/lessons';
import { LocalProgressStore } from '../../src/lib/progress/local';
import { applyMoves, moveLesson, noteAdded, STEP_MOVES, type StepMove } from '../../src/lib/progress/moves';
import { lessonToContinue, lessonView, nextLessonId } from '../../src/lib/progress/state';
import type { KeyValueStorage, LessonProgress, ProgressData } from '../../src/lib/progress/types';

class MemoryStorage implements KeyValueStorage {
  map = new Map<string, string>();
  getItem = (k: string) => this.map.get(k) ?? null;
  setItem = (k: string, v: string) => void this.map.set(k, v);
  removeItem = (k: string) => void this.map.delete(k);
}

const KEY = 'site:progress:v1';
const at = '2026-12-01T10:00:00.000Z';
const lesson = (seenSteps: number[], doneSteps?: number[]): LessonProgress => ({
  seenSteps,
  ...(doneSteps ? { doneSteps } : {}),
  updatedAt: at,
});
const progress = (lessons: Record<string, LessonProgress>): ProgressData => ({ version: 1, lessons, updatedAt: at });

/**
 * Rows that rewrote a lesson whole (2026-12-23 on): they wipe its old steps, so the tests of the
 * earlier rows below treat them as applied already and read only the rows they are about. The rows
 * that later wrote a rewritten lesson per device (2026-12-24, `-devices-`) count as applied too.
 */
const REWRITES = STEP_MOVES.filter((m) => /-(rework|pattern|devices)-/.test(m.id)).map((m) => m.id);

/** A device saved before the moves (numbers as main had them; the rewrites count as applied), or after the `moves` it names. */
function oldDevice(profiles: Record<string, Record<string, LessonProgress>>, given?: string[]) {
  const moves = [...(given ?? []), ...REWRITES];
  const storage = new MemoryStorage();
  const ids = Object.keys(profiles);
  storage.setItem(
    KEY,
    JSON.stringify({
      version: 1,
      moves,
      activeProfileId: ids[0],
      profiles: ids.map((id) => ({ id, label: id, emoji: 'cat', createdAt: at })),
      progress: Object.fromEntries(ids.map((id) => [id, progress(profiles[id]!)])),
    }),
  );
  return storage;
}

const oldLessons = () => ({
  '06-letter-photo': lesson([1, 2, 3], [1, 2]),
  '10-client-reply': lesson([1, 2, 3, 4], [1, 2, 3]),
  '11-explain-document': lesson([1, 2], [2]),
  '12-scam-check': lesson([1, 2, 3, 4], [3, 4]),
  '01-email': lesson([1, 2, 3], [2, 3]),
});
/** The rows of 2026-12-20 that put the cover-up steps into lessons 10 and 12. */
const SAFETY = ['2026-12-safety-10', '2026-12-safety-12'];

describe('step moves on a device saved before them', () => {
  it('move seen and ticked steps along with their steps; a removed step takes its tick along', () => {
    const storage = oldDevice({ a: oldLessons() });
    const lessons = new LocalProgressStore('site', storage).get().lessons;
    // Lessons 6 and 11 lose step 1: the later steps move one down. Lesson 11's step 1 later gets a
    // computer's version (2), which gets its tick too; rewritten, its step 2 gets a computer's version (3).
    // Lesson 6's photo step (2) later gets an iPhone's version (3), which counts as seen too (walk320-06).
    expect(lessons['06-letter-photo']).toMatchObject({ seenSteps: [1, 2, 3], doneSteps: [1] });
    expect(lessons['11-explain-document']).toMatchObject({ seenSteps: [1, 2, 3], doneSteps: [1, 2, 3] });
    // Lessons 10 and 12 got a step and lost it again: back on the numbers the device had.
    expect(lessons['10-client-reply']).toMatchObject({ seenSteps: [1, 2, 3, 4], doneSteps: [1, 2, 3] });
    expect(lessons['12-scam-check']).toMatchObject({ seenSteps: [1, 2, 3, 4], doneSteps: [3, 4] });
    // Other lessons stay as they were.
    expect(lessons['01-email']).toEqual(lesson([1, 2, 3], [2, 3]));
    // Written back, with the moves noted.
    const saved = JSON.parse(storage.getItem(KEY)!);
    expect([...saved.moves].sort()).toEqual(STEP_MOVES.map((m) => m.id).sort());
    expect(saved.progress.a.lessons['06-letter-photo'].doneSteps).toEqual([1]);
  });

  it('a device that had the cover-up steps loses their ticks, and the later steps move back', () => {
    const storage = oldDevice({ a: { '10-client-reply': lesson([1, 2, 3, 5], [2, 3]), '12-scam-check': lesson([3, 4], [3, 4]) } }, SAFETY);
    const lessons = new LocalProgressStore('site', storage).get().lessons;
    expect(lessons['10-client-reply']).toMatchObject({ seenSteps: [1, 2, 4], doneSteps: [2] });
    expect(lessons['12-scam-check']).toMatchObject({ seenSteps: [3], doneSteps: [3] });
  });

  it('lesson 21: the tick of the one task "Switch it off" (old 9) moves with it to 10, after Edge\'s new step to read (outside review of clarity round 4)', () => {
    const storage = oldDevice({ a: { '21-ai-in-browser': lesson([1, 2, 9, 10], [2, 9]) } });
    const twentyOne = new LocalProgressStore('site', storage).get().lessons['21-ai-in-browser'];
    // Edge's step to read (9) is new: nothing on it; the old step 10 (extensions) is 11.
    expect(twentyOne).toMatchObject({ seenSteps: [1, 2, 10, 11], doneSteps: [2, 10] });
  });

  it('lessons 9, 10, 11 and 22: a phone and a computer version of a step; the old step keeps its number and tick, the new entries come in (outside review of clarity round 4)', () => {
    const storage = oldDevice(
      {
        a: {
          '09-quote-invoice': lesson([1, 5, 6], [1, 5]),
          '10-client-reply': lesson([1, 6], [1, 6]),
          '11-explain-document': lesson([1, 2, 6], [1, 2]),
          '22-find-a-recipe': lesson([1, 5, 6, 7], [1, 7]),
        },
      },
      STEP_MOVES.filter((m) => !m.id.startsWith('2026-12-clear') && !m.id.startsWith('2026-12-twins')).map((m) => m.id),
    );
    // (A device with every earlier row applied: the numbers main had before these rows.)
    const lessons = new LocalProgressStore('site', storage).get().lessons;
    // 9: copy (5) is new, old 5 is the phone's paste (6), the computer's (7) is new and gets its
    // visit and tick (2026-12-twins-09), old 6 is 8.
    expect(lessons['09-quote-invoice']).toMatchObject({ seenSteps: [1, 6, 7, 8], doneSteps: [1, 6, 7] });
    expect(lessons['10-client-reply']).toMatchObject({ seenSteps: [1, 7, 8], doneSteps: [1, 7, 8] });
    expect(lessons['11-explain-document']).toMatchObject({ seenSteps: [1, 2, 3, 7], doneSteps: [1, 2, 3] });
    expect(lessons['22-find-a-recipe']).toMatchObject({ seenSteps: [1, 5, 7, 8], doneSteps: [1, 8] });
  });

  it('lessons 23 and 25: a computer version after each task; the phone keeps the old numbers and ticks, the computer gets them too (outside review of clarity round 6 and 7)', () => {
    const storage = oldDevice(
      { a: { '23-type-text': lesson([1, 2, 3, 4, 5, 6], [1, 4, 5, 6]), '25-copy-paste': lesson([1, 2, 3, 4], [1, 2, 3, 4]) } },
      STEP_MOVES.filter((m) => !/^2026-12-(clear|twins)-2[35]$/.test(m.id)).map((m) => m.id),
    );
    const lessons = new LocalProgressStore('site', storage).get().lessons;
    // 23: old 4, 5, 6 are the phone's 4, 6, 8; the computer's 5, 7, 9 are new, with the same visits and ticks.
    expect(lessons['23-type-text']).toMatchObject({ seenSteps: [1, 2, 3, 4, 5, 6, 7, 8, 9], doneSteps: [1, 4, 5, 6, 7, 8, 9] });
    // 25: old 2, 3, 4 are the phone's 2, 4, 6; the computer's 3, 5, 7 are new.
    expect(lessons['25-copy-paste']).toMatchObject({ seenSteps: [1, 2, 3, 4, 5, 6, 7], doneSteps: [1, 2, 3, 4, 5, 6, 7] });
  });

  it('a lesson finished on a computer before the computer had its own steps is finished on the computer’s pages (clarity round 7, 23 and 25)', () => {
    // Saved after round 7's rows: the old ticks sit on the phone's versions (4, 6, 8) only.
    const finishedAt = '2026-12-10T10:00:00.000Z';
    const storage = oldDevice(
      { a: { '23-type-text': { ...lesson([1, 2, 3, 4, 6, 8], [1, 4, 6, 8]), finishedAt, tickedAt: { 1: at, 4: at, 6: at, 8: at } } } },
      STEP_MOVES.filter((m) => !m.id.startsWith('2026-12-twins')).map((m) => m.id),
    );
    const twentyThree = new LocalProgressStore('site', storage).get().lessons['23-type-text'];
    expect(twentyThree).toMatchObject({ doneSteps: [1, 4, 5, 6, 7, 8, 9], tickedAt: { 1: at, 4: at, 5: at, 6: at, 7: at, 8: at, 9: at } });
    const phone = [1, 2, 3, 4, 6, 8];
    const computer = [1, 2, 3, 5, 7, 9];
    const facts = {
      steps: { android: phone, iphone: phone, windows: computer, mac: computer, chromebook: computer },
      ticks: [1, 4, 5, 6, 7, 8, 9],
    };
    for (const device of ['windows', 'android'])
      expect(lessonView(twentyThree, facts, device).status, device).toEqual({ state: 'finished', ticked: 4, toDo: 4 });
  });

  it('a tick made on the computer’s own version after it came in stays as it is', () => {
    const later = '2026-12-24T10:00:00.000Z';
    // The phone's 4 ticked; the computer's 5 ticked and taken away again (its time, no tick).
    const storage = oldDevice(
      { a: { '23-type-text': { ...lesson([4, 5], [4]), tickedAt: { 4: at, 5: later } } } },
      STEP_MOVES.filter((m) => !m.id.startsWith('2026-12-twins')).map((m) => m.id),
    );
    expect(new LocalProgressStore('site', storage).get().lessons['23-type-text']).toMatchObject({
      seenSteps: [4, 5],
      doneSteps: [4],
      tickedAt: { 4: at, 5: later },
    });
  });

  it('lesson 28: an iPhone version after steps 3 and 5; Android keeps the old numbers and ticks, the iPhone gets them too (beginner walk round 4)', () => {
    const before = STEP_MOVES.map((m) => m.id).filter((id) => id !== '2026-12-devices-28');
    const data = progress({ '28-ask-ai-screen': lesson([1, 2, 3, 4, 5, 6], [2, 3, 5]) });
    expect(applyMoves(data, before).lessons['28-ask-ai-screen']).toMatchObject({
      seenSteps: [1, 2, 3, 4, 5, 6, 7, 8],
      doneSteps: [2, 3, 4, 6, 7],
    });
  });

  it('lesson 33: the trash goes to the end and loses its tick, the app steps move up with theirs; lesson 35: step 4 is to read now (round 8)', () => {
    const before = STEP_MOVES.map((m) => m.id).filter((id) => id !== '2026-12-walk-33' && id !== '2026-12-walk-35');
    const android = progress({ '33-free-space': lesson([1, 2, 4, 6, 8], [2, 4, 6, 8]), '35-video-call': lesson([1, 2, 3, 4], [2, 3, 4]) });
    const moved = applyMoves(android, before).lessons;
    expect(moved['33-free-space']).toMatchObject({ seenSteps: [1, 2, 4, 6], doneSteps: [2, 4, 6] });
    expect(moved['35-video-call']).toMatchObject({ seenSteps: [1, 2, 3], doneSteps: [2, 3] });
    const iphone = progress({ '33-free-space': lesson([1, 3, 5, 7, 9], [3, 5, 9]) });
    expect(applyMoves(iphone, before).lessons['33-free-space']).toMatchObject({ seenSteps: [1, 3, 5, 7], doneSteps: [3, 5, 7] });
  });

  it("lesson 25: a computer's copy step after the phones' (3); the later steps move one on, ticks with them", () => {
    const before = STEP_MOVES.map((m) => m.id).filter((id) => id !== '2026-12-devices-25');
    const data = progress({ '25-copy-paste': lesson([1, 2, 3, 4, 5, 6], [3, 5]) });
    expect(applyMoves(data, before).lessons['25-copy-paste']).toMatchObject({
      seenSteps: [1, 2, 4, 5, 6, 7],
      doneSteps: [4, 6],
    });
  });

  it('lesson 05: a computer\'s "Shorter" (5) and "Your own" (7) after the phone\'s; old ticks go to both', () => {
    const before = STEP_MOVES.map((m) => m.id).filter((id) => id !== '2026-12-devices-05');
    const data = progress({ '05-first-ai-question': lesson([1, 2, 3, 4, 5], [2, 4, 5]) });
    expect(applyMoves(data, before).lessons['05-first-ai-question']).toMatchObject({
      seenSteps: [1, 2, 3, 4, 5, 6, 7],
      doneSteps: [2, 4, 5, 6, 7],
    });
  });

  it('lesson 72: an iPhone\'s "how long" (4) after Android\'s; stop moves to 5, the old tick of 3 goes to both', () => {
    const before = STEP_MOVES.map((m) => m.id).filter((id) => id !== '2026-12-walk-72');
    const data = progress({ '72-share-location': lesson([1, 2, 3, 4], [3, 4]) });
    expect(applyMoves(data, before).lessons['72-share-location']).toMatchObject({
      seenSteps: [1, 2, 3, 4, 5],
      doneSteps: [3, 4, 5],
    });
  });

  it('lesson 80: an iPhone\'s "Open security" (2) after Android\'s; the later steps move on, the old tick of 1 goes to both', () => {
    const before = STEP_MOVES.map((m) => m.id).filter((id) => id !== '2026-12-walk-80');
    const data = progress({ '80-two-step': lesson([1, 2, 3], [1, 3]) });
    expect(applyMoves(data, before).lessons['80-two-step']).toMatchObject({
      seenSteps: [1, 2, 3, 4],
      doneSteps: [1, 2, 4],
    });
  });

  it('never move twice: a second read changes nothing', () => {
    const storage = oldDevice({ a: oldLessons() });
    new LocalProgressStore('site', storage).get();
    const once = storage.getItem(KEY);
    const lessons = new LocalProgressStore('site', storage).get().lessons;
    expect(storage.getItem(KEY)).toBe(once);
    expect(lessons['06-letter-photo']?.doneSteps).toEqual([1]);
    expect(lessons['10-client-reply']?.doneSteps).toEqual([1, 2, 3]);
    expect(lessons['12-scam-check']?.doneSteps).toEqual([3, 4]);
  });

  it('a device with tick times moves them too', () => {
    const later = '2026-12-02T10:00:00.000Z';
    // Saved with the cover-up step 2 of lesson 10: its time goes with it, step 3's moves to 2.
    const storage = oldDevice({ a: { '10-client-reply': { ...lesson([1, 2, 3], [2, 3]), tickedAt: { 1: at, 2: at, 3: later } } } }, SAFETY);
    const ten = new LocalProgressStore('site', storage).get().lessons['10-client-reply'];
    expect(ten).toMatchObject({ seenSteps: [1, 2], doneSteps: [2], tickedAt: { 1: at, 2: later } });
    expect(ten?.tickedAt).not.toHaveProperty('3');
  });

  it('move every learner on the device', () => {
    const storage = oldDevice({
      a: oldLessons(),
      b: { '06-letter-photo': lesson([2, 6], [6]) },
      c: { '11-explain-document': lesson([1, 7], [1, 7]) },
    });
    const store = new LocalProgressStore('site', storage);
    expect(store.get('a').lessons['06-letter-photo']?.doneSteps).toEqual([1]);
    // Lesson 6's later steps move up one more when its photo step splits per phone (walk320-06).
    expect(store.get('b').lessons['06-letter-photo']).toMatchObject({ seenSteps: [1, 6], doneSteps: [6] });
    // Lesson 11 lost its step 1 (simple-11), then got a computer's step 2 (clear-11): 7 → 6 → 7; its
    // computer's steps 3 and 5 (computer-11) put it at 9, and the iPhone's photo step (walk320-11) at 10.
    expect(store.get('c').lessons['11-explain-document']).toMatchObject({ seenSteps: [10], doneSteps: [10] });
  });

  it('keep a lesson without ticks without ticks, and its finish and dates', () => {
    const storage = oldDevice({ a: { '06-letter-photo': { seenSteps: [1, 2], finishedAt: at, updatedAt: at } } });
    expect(new LocalProgressStore('site', storage).get().lessons['06-letter-photo']).toEqual({
      seenSteps: [1],
      finishedAt: at,
      added: [1, 2, 3], // it was rewritten whole since (below)
      updatedAt: at,
    });
  });
});

/**
 * Decision 012: a finished lesson stays finished when we change it later. From 23 to 26 December
 * 2026 twenty-six lessons were rewritten whole: their old steps went out with their ticks, and a
 * learner who had finished one found it at "Reached the end", 0 tasks done, with home's big key
 * leading back to it (finding 13 of the 2026-12-26 review).
 */
describe('a finished lesson stays finished when we change it', () => {
  const done = (l: LessonProgress, finishedAt = at): LessonProgress => ({ ...l, finishedAt });
  /** A time after which devices note what comes in by themselves (moves.ts › noteAdded). */
  const noted = '2026-12-27T10:00:00.000Z';
  /** The rows a device had applied before row `id` came. */
  const upTo = (id: string) =>
    STEP_MOVES.slice(
      0,
      STEP_MOVES.findIndex((m) => m.id === id),
    ).map((m) => m.id);
  const state = (l: LessonProgress | undefined, steps: number, ticks: number[]) => lessonView(l, { steps, ticks }).status;
  const read = (lessons: Record<string, LessonProgress>, moves: string[]) => {
    const storage = new MemoryStorage();
    const profiles = [{ id: 'a', label: 'a', createdAt: at }];
    storage.setItem(KEY, JSON.stringify({ version: 1, moves, activeProfileId: 'a', profiles, progress: { a: progress(lessons) } }));
    return { storage, lessons: new LocalProgressStore('site', storage).get().lessons };
  };

  it('a step that comes in after the end is noted, and moves along with the later rows', () => {
    const row = (inserted: number[], removed?: number[], copied?: [number, number][]): StepMove => ({
      id: 'x',
      lesson: 'l',
      inserted,
      ...(removed ? { removed } : {}),
      ...(copied ? { copied } : {}),
    });
    const one = moveLesson(done(lesson([1, 2], [1, 2])), row([2]));
    expect(one).toEqual({ ...done(lesson([1, 3], [1, 3])), added: [2] });
    expect(moveLesson(one, row([1])).added).toEqual([1, 3]);
    expect(moveLesson(one, row([], [2])), 'a step that came in and went out again').toEqual(done(lesson([1, 2], [1, 2])));
    // Rewritten whole: every step is new.
    expect(moveLesson(one, row([1, 2], [1, 2, 3])).added).toEqual([1, 2]);
    // Not reached to its end: nothing to note, the new step is asked for like the others.
    expect(moveLesson(lesson([1, 2], [1, 2]), row([2])).added).toBeUndefined();
    // Another device's version of an old step is not new (its tick came along); of a new step it is.
    expect(moveLesson(done(lesson([1, 2], [1])), row([3], [], [[2, 3]])).added).toBeUndefined();
    expect(moveLesson(one, row([3], [], [[2, 3]])).added).toEqual([2, 3]);
  });

  it('rewritten whole: finished, nothing leads back to it, and it says "Updated" until its steps were opened', () => {
    // Lesson 5 before its rework: 5 steps, every task done.
    const { lessons } = read({ '05-first-ai-question': done(lesson([1, 2, 3, 4, 5], [2, 3, 4])) }, upTo('2026-12-rework-05'));
    const now = lessons['05-first-ai-question']!;
    expect([now.seenSteps, now.doneSteps]).toEqual([[], []]);
    expect(state(now, 7, [2, 3, 4, 5, 6, 7])).toEqual({ state: 'finished', ticked: 0, toDo: 6, updated: true });
    const walk = [{ id: '05-first-ai-question' }, { id: '06-letter-photo' }];
    expect(nextLessonId(walk, lessons, (id) => id === '05-first-ai-question')).toBe('06-letter-photo');
    expect(lessonToContinue([{ id: '05-first-ai-question', state: 'finished' }], lessons)).toBeUndefined();
    // Looked at again, no task done: still finished, and no longer "Updated".
    expect(state({ ...now, seenSteps: [1, 2, 3, 4, 5, 6, 7] }, 7, [2, 3, 4, 5, 6, 7])).toEqual({ state: 'finished', ticked: 0, toDo: 6 });
  });

  it('one task added: finished stays finished; a task skipped before stays skipped', () => {
    // Lesson 17 before its step 4 came in (2026-12-step4-17): tasks on steps 2 and 3.
    const before = upTo('2026-12-step4-17');
    const moved = (l: LessonProgress) => read({ '17-gemini': l }, before).lessons['17-gemini'];
    const all = moved(done(lesson([1, 2, 3], [2, 3]), noted));
    expect(all).toEqual({ ...done(lesson([1, 2, 3], [2, 3]), noted), added: [4] });
    expect(state(all, 4, [2, 3, 4])).toEqual({ state: 'finished', ticked: 2, toDo: 3, updated: true });
    const skipped = moved(done(lesson([1, 2, 3], [3]), noted));
    expect(lessonView(skipped, { steps: 4, ticks: [2, 3, 4] })).toMatchObject({
      status: { state: 'end', ticked: 1, toDo: 3 },
      view: { resume: 2, position: 2 }, // the task they skipped, not the new one
    });
    // Not finished: the new task counts like the others.
    expect(state(moved(lesson([1, 2, 3], [2, 3])), 4, [2, 3, 4])).toEqual({ state: 'started', ticked: 2, toDo: 3 });
  });

  it('a device that moved its steps before this was noted gets its finished lessons back, once', () => {
    const every = STEP_MOVES.map((m) => m.id);
    const old = {
      '05-first-ai-question': done(lesson([1, 2], [])), // rewritten, then opened again up to step 2
      '17-gemini': lesson([1], []), // begun, never finished
      '01-email': done(lesson([1, 2, 3], [2]), noted), // its new version, a task skipped
      '02-search': done(lesson([1, 2], [1])), // never moved
    };
    const { storage, lessons } = read(old, every);
    expect(lessons['05-first-ai-question']).toEqual({ ...old['05-first-ai-question'], added: [1, 2, 3, 4, 5, 6, 7] });
    expect(state(lessons['05-first-ai-question'], 7, [2, 3, 4, 5, 6, 7]).state).toBe('finished');
    for (const id of ['17-gemini', '01-email', '02-search'] as const) expect(lessons[id], id).toEqual(old[id]);
    // Written down, and read again without another change.
    const saved = storage.getItem(KEY)!;
    expect(JSON.parse(saved).progress.a.lessons['05-first-ai-question'].added).toEqual([1, 2, 3, 4, 5, 6, 7]);
    new LocalProgressStore('site', storage).get();
    expect(storage.getItem(KEY)).toBe(saved);
    const same = progress(lessons);
    expect(noteAdded(same, every)).toBe(same);
  });

  it('every lesson rewritten whole so far is finished on a device that had finished it, whichever way it learns of it', () => {
    const whole = STEP_MOVES.filter((m) => /-(rework|pattern)-/.test(m.id) && m.lesson !== '00-how-to-use');
    expect(whole.length).toBeGreaterThanOrEqual(26);
    for (const row of whole) {
      const old = { [row.lesson]: done(lesson([...row.removed!], [...row.removed!])) };
      // The steps of today, per device where they are.
      const { steps, platforms } = readLesson('en', row.lesson).data as {
        steps: { kind?: string; only?: string[] }[];
        platforms?: string[];
      };
      const ticks = steps.flatMap((s, i) => (s.kind === 'do' ? [i + 1] : []));
      const devices = platforms?.length ? platforms : ['windows'];
      const lists = Object.fromEntries(devices.map((d) => [d, steps.flatMap((s, i) => (!s.only || s.only.includes(d) ? [i + 1] : []))]));
      const fresh = read(old, upTo(row.id)).lessons[row.lesson];
      // The same device, had it opened the site before devices noted it: its steps moved, no note.
      const { added: _, ...moved } = fresh!;
      const late = read(
        { [row.lesson]: moved },
        STEP_MOVES.map((m) => m.id),
      ).lessons[row.lesson];
      for (const l of [fresh, late])
        for (const d of devices) expect(lessonView(l, { steps: lists, ticks }, d).status.state, `${row.id} on ${d}`).toBe('finished');
    }
  });
});

describe('step moves on a device that starts today', () => {
  it('notes every move at once, so a tick on the new step 2 stays on step 2', () => {
    const storage = new MemoryStorage();
    const store = new LocalProgressStore('site', storage);
    store.setStepDone('10-client-reply', 2, true);
    expect(JSON.parse(storage.getItem(KEY)!).moves).toEqual(STEP_MOVES.map((m) => m.id));
    expect(new LocalProgressStore('site', storage).get().lessons['10-client-reply']?.doneSteps).toEqual([2]);
  });

  it('a broken saved state starts over on today’s numbers too', () => {
    const storage = new MemoryStorage();
    storage.setItem(KEY, '{not json');
    const store = new LocalProgressStore('site', storage);
    store.setStepDone('12-scam-check', 3, true);
    expect(new LocalProgressStore('site', storage).get().lessons['12-scam-check']?.doneSteps).toEqual([3]);
  });
});

describe('moving numbers (pure)', () => {
  const move = (inserted: number[], removed?: number[]) => ({ id: 'x', lesson: 'l', inserted, ...(removed ? { removed } : {}) });

  it('inserts: every number from the new step on goes one up; several at once', () => {
    expect(moveLesson(lesson([1, 2, 3], [2]), move([2]))).toEqual(lesson([1, 3, 4], [3]));
    // New 2 and 4: old 1 → 1, old 2 → 3, old 3 → 5.
    expect(moveLesson(lesson([1, 2, 3]), move([2, 4])).seenSteps).toEqual([1, 3, 5]);
  });

  it('removes: the removed step goes, the later ones one down; then inserts', () => {
    expect(moveLesson(lesson([1, 2, 3, 4], [2, 3]), move([], [2]))).toEqual(lesson([1, 2, 3], [2]));
    // Step 4 moved to 2 = removed 4, inserted 2: its own tick is lost, nothing else is wrong.
    expect(moveLesson(lesson([1, 2, 3, 4], [4]), move([2], [4]))).toEqual(lesson([1, 3, 4], []));
  });

  it('moves the time of each tick (a tick taken away too) with its step', () => {
    const later = '2026-12-02T10:00:00.000Z';
    const before: LessonProgress = { ...lesson([1, 2, 3, 4], [3]), tickedAt: { 2: later, 3: at, 4: later } };
    expect(moveLesson(before, move([2], [4])).tickedAt).toEqual({ 3: later, 4: at });
    expect(moveLesson(lesson([1]), move([1])).tickedAt, 'no times stay no times').toBeUndefined();
  });

  it('copies a step’s visit, tick and tick time to its twin, unless the twin has its own', () => {
    const copy = (copied: [number, number][]): StepMove => ({ id: 'x', lesson: 'l', inserted: [], copied });
    const later = '2026-12-02T10:00:00.000Z';
    expect(moveLesson({ ...lesson([1, 2], [2]), tickedAt: { 2: at } }, copy([[2, 3]]))).toEqual({
      ...lesson([1, 2, 3], [2, 3]),
      tickedAt: { 2: at, 3: at },
    });
    // A tick taken away (a time, no tick) is copied as taken away; a twin with its own tick or time keeps it.
    expect(moveLesson({ ...lesson([2], []), tickedAt: { 2: at } }, copy([[2, 3]]))).toEqual({
      ...lesson([2, 3], []),
      tickedAt: { 2: at, 3: at },
    });
    expect(moveLesson({ ...lesson([2, 3], [2]), tickedAt: { 2: at, 3: later } }, copy([[2, 3]])).doneSteps).toEqual([2]);
    // Nothing on the step: nothing to copy; no ticks stay no ticks.
    expect(moveLesson(lesson([1]), copy([[2, 3]]))).toEqual(lesson([1]));
    // After the row's own inserts: numbers are today's.
    expect(moveLesson(lesson([2], [2]), { id: 'x', lesson: 'l', inserted: [1], copied: [[3, 4]] })).toEqual(lesson([3, 4], [3, 4]));
  });

  it('lessons 12 and 26 per device: each old tick stays on its task, on every device’s version of it', () => {
    const before = STEP_MOVES.filter((m) => !m.id.includes('-devices-')).map((m) => m.id);
    const data = progress({
      '12-scam-check': lesson([1, 2, 3, 4], [2, 3]),
      '26-buy-cinema-ticket': lesson([1, 2, 3, 4, 5], [3, 4, 5]),
    });
    const after = applyMoves(data, before).lessons;
    // 12: paste 2 → 2 (phones) and 3 (computers); your message 3 → 4, 5, 6; the last read 4 → 7.
    expect(after['12-scam-check']).toEqual(lesson([1, 2, 3, 4, 5, 6, 7], [2, 3, 4, 5, 6]));
    // 26: ask AI 4 → 4, 5, 6; do what it says 5 → 7.
    expect(after['26-buy-cinema-ticket']).toEqual(lesson([1, 2, 3, 4, 5, 6, 7], [3, 4, 5, 6, 7]));
  });

  it('applies only the moves not applied yet, and only to their lesson', () => {
    const data = progress({
      '06-letter-photo': lesson([2]),
      '10-client-reply': lesson([2]),
      '12-scam-check': lesson([3]),
      other: lesson([2]),
    });
    const all = applyMoves(data, REWRITES);
    expect(all.lessons).toEqual({
      '06-letter-photo': lesson([1]),
      '10-client-reply': lesson([2]),
      '12-scam-check': lesson([3]),
      other: lesson([2]),
    });
    // After the 2026-12-20 rows, step 2 of lesson 10 and step 3 of lesson 12 are the cover-up steps: they go.
    expect(applyMoves(data, [...SAFETY, ...REWRITES]).lessons).toMatchObject({
      '10-client-reply': lesson([]),
      '12-scam-check': lesson([]),
    });
    expect(applyMoves(data, ['2026-12-safety-10', ...REWRITES]).lessons['12-scam-check']).toEqual(lesson([3]));
    expect(
      applyMoves(
        data,
        STEP_MOVES.map((m) => m.id),
      ),
    ).toEqual(data);
    expect(data.lessons['10-client-reply'], 'the input stays as it was').toEqual(lesson([2]));
  });
});

describe('the table of step moves', () => {
  it('ids are unique; positions are whole, ascending and from 1', () => {
    expect(new Set(STEP_MOVES.map((m) => m.id)).size).toBe(STEP_MOVES.length);
    for (const m of STEP_MOVES)
      for (const list of [m.inserted, m.removed ?? []]) {
        expect(
          list.every((n) => Number.isInteger(n) && n >= 1),
          m.id,
        ).toBe(true);
        expect(
          [...list].sort((a, b) => a - b),
          m.id,
        ).toEqual(list);
        expect(new Set(list).size, m.id).toBe(list.length);
      }
  });

  /**
   * A row that put in another device's version of a task right after the old one (the old step kept
   * its number, so its tick stayed with one device's version) copies the tick (`copied`), in the
   * same row or a later one: the outside review of clarity round 7 found lessons 23 and 25 unfinished on a
   * computer for learners who had finished them there.
   */
  it('a task’s version for other devices that came in after the old one gets the old tick too', () => {
    const steps = (id: string) => readLesson('en', id).data.steps as { kind?: string; only?: string[] }[];
    const numberAfter = (n: number | null, m: StepMove) =>
      n === null ? null : (moveLesson(lesson([n]), { ...m, copied: undefined }).seenSteps[0] ?? null);
    for (const [i, row] of STEP_MOVES.entries()) {
      // As many steps out as in: steps that moved or changed their kind, not another device's version.
      if (row.removed?.length === row.inserted.length) continue;
      const later = STEP_MOVES.slice(i + 1).filter((m) => m.lesson === row.lesson);
      for (const p of row.inserted) {
        // Came in next to another new step (a lesson rewritten whole): there was no old tick to copy.
        if (row.inserted.includes(p - 1)) continue;
        let step: number | null = p;
        let old: number | null = p - 1;
        // The row itself may copy it (numbers after its move), or a later one.
        let copied = row.copied?.some(([from, to]) => from === old && to === step) ?? false;
        for (const m of later) {
          step = numberAfter(step, m);
          old = numberAfter(old, m);
          if (m.copied?.some(([a, b]) => a === old && b === step)) copied = true;
        }
        if (step === null || old === null || old < 1) continue;
        const [before, after] = [steps(row.lesson)[old - 1], steps(row.lesson)[step - 1]];
        const twins =
          before?.kind === 'do' && after?.kind === 'do' && before.only && after.only && !after.only.some((d) => before.only?.includes(d));
        if (twins) expect(copied, `${row.id}: step ${step} is step ${old}'s task on other devices, add a copied row`).toBe(true);
      }
    }
  });

  it('every move names a lesson of every content language, and a step it has', () => {
    const langs = contentLangs();
    expect(langs).toContain('en');
    // A lesson rewritten whole (a row that takes every old step out and puts steps 1 to n in) starts
    // over: the rows before it spoke of steps that are gone, so only that row and later ones are read.
    const whole = (m: (typeof STEP_MOVES)[number]) =>
      m.removed?.[0] === 1 && m.inserted.length > 0 && m.inserted.every((p, j) => p === j + 1);
    const lastWhole = new Map<string, number>();
    STEP_MOVES.forEach((m, i) => {
      if (whole(m)) lastWhole.set(m.lesson, i);
    });
    for (const lang of langs)
      for (const [i, m] of STEP_MOVES.entries()) {
        expect(lessonIds(lang), `${lang}: ${m.id}`).toContain(m.lesson);
        if (i < (lastWhole.get(m.lesson) ?? -1)) continue;
        const steps = readLesson(lang, m.lesson).data.steps;
        const count = Array.isArray(steps) ? steps.length : 0;
        for (const p of m.inserted) expect(p, `${lang}/${m.lesson}: ${m.id} inserts step ${p} of ${count}`).toBeLessThanOrEqual(count);
        for (const [from, to] of m.copied ?? []) {
          expect(
            from !== to && [from, to].every((n) => Number.isInteger(n) && n >= 1 && n <= count),
            `${lang}/${m.lesson}: ${m.id} copies ${from} to ${to}`,
          ).toBe(true);
        }
      }
  });
});
