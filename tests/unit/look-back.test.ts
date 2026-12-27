import { describe, expect, it } from 'vitest';
import { encodeCard } from '../../src/lib/progress/card';
import { LocalProgressStore, progressKey } from '../../src/lib/progress/local';
import {
  dueLookBack,
  isStaySafe,
  LOOK_BACK_DAYS,
  type LookBackLesson,
  mergeLookBack,
  parseLookBackLessons,
} from '../../src/lib/progress/look-back';
import { mergeProgress, syncPayload } from '../../src/lib/progress/merge';
import { applyMoves } from '../../src/lib/progress/moves';
import type { KeyValueStorage, LessonProgress, ProgressData } from '../../src/lib/progress/types';

class MemoryStorage implements KeyValueStorage {
  map = new Map<string, string>();
  getItem = (k: string) => this.map.get(k) ?? null;
  setItem = (k: string, v: string) => void this.map.set(k, v);
  removeItem = (k: string) => void this.map.delete(k);
}

const HOUR = 3600 * 1000;
const DAY = 24 * HOUR;
const T0 = Date.UTC(2026, 11, 1, 9, 0, 0);
const iso = (ms: number) => new Date(ms).toISOString();

/** Two lessons with questions: one with two tasks, one Stay-safe without tasks. */
const email: LookBackLesson = { id: '01-email', steps: 4, ticks: [2, 3], staySafe: false };
const scams: LookBackLesson = { id: '04-scams', steps: 5, ticks: [], staySafe: true };
const photo: LookBackLesson = { id: '24-take-photo', steps: 3, ticks: [], staySafe: false };
const lessons = [email, scams, photo];

/** A lesson finished at `at` (every task ticked), with the look backs given. */
function finished(at: number, lookBack?: LessonProgress['lookBack'], ticks = [2, 3]): LessonProgress {
  return { seenSteps: [1, 2, 3, 4], doneSteps: ticks, finishedAt: iso(at), updatedAt: iso(at), ...(lookBack ? { lookBack } : {}) };
}

describe('dueLookBack: when a look back is due', () => {
  it('the first one a day after the end of the lesson', () => {
    const p = { '01-email': finished(T0) };
    expect(dueLookBack(p, T0, lessons)).toBeUndefined(); // 0 h
    expect(dueLookBack(p, T0 + 23 * HOUR, lessons)).toBeUndefined();
    expect(dueLookBack(p, T0 + 25 * HOUR, lessons)).toEqual({ id: '01-email', count: 1 });
  });

  it('the second one 7 days after the first, the third 30 days after the second, then never again', () => {
    const T1 = T0 + 2 * DAY;
    const one = { '01-email': finished(T0, { count: 1, at: iso(T1) }) };
    expect(dueLookBack(one, T1 + 6 * DAY, lessons)).toBeUndefined();
    expect(dueLookBack(one, T1 + 8 * DAY, lessons)).toEqual({ id: '01-email', count: 2 });
    const T2 = T1 + 9 * DAY;
    const two = { '01-email': finished(T0, { count: 2, at: iso(T2) }) };
    expect(dueLookBack(two, T2 + 29 * DAY, lessons)).toBeUndefined();
    expect(dueLookBack(two, T2 + 31 * DAY, lessons)).toEqual({ id: '01-email', count: 3 });
    const three = { '01-email': finished(T0, { count: 3, at: iso(T2 + 31 * DAY) }) };
    expect(dueLookBack(three, T2 + 400 * DAY, lessons)).toBeUndefined();
    expect(LOOK_BACK_DAYS).toEqual([1, 7, 30]);
  });

  it('"Reached the end" with a task skipped counts; a lesson only started, or without questions, does not', () => {
    const later = T0 + 2 * DAY;
    expect(dueLookBack({ '01-email': finished(T0, undefined, [2]) }, later, lessons)).toEqual({ id: '01-email', count: 1 });
    expect(dueLookBack({ '01-email': { seenSteps: [1, 2], doneSteps: [2], updatedAt: iso(T0) } }, later, lessons)).toBeUndefined();
    // 05 is not in the list: it has no questions (or the site does not show it).
    expect(dueLookBack({ '05-first-ai-question': finished(T0) }, later, lessons)).toBeUndefined();
    expect(dueLookBack({}, later, lessons)).toBeUndefined();
  });

  it('a clock set back, a date in the future or a broken date gives nothing, never an error', () => {
    // The clock was set back: the end of the lesson is later than now.
    expect(dueLookBack({ '01-email': finished(T0) }, T0 - 3 * DAY, lessons)).toBeUndefined();
    // A look back stored "in the future" (another device's clock ran ahead): not before it.
    const ahead = { '01-email': finished(T0, { count: 1, at: iso(T0 + 100 * DAY) }) };
    expect(dueLookBack(ahead, T0 + 30 * DAY, lessons)).toBeUndefined();
    const broken: Record<string, LessonProgress> = {
      '01-email': { ...finished(T0), finishedAt: 'yesterday' },
      '04-scams': { ...finished(T0, undefined, []), lookBack: { count: 1.5, at: iso(T0) } },
      '24-take-photo': { ...finished(T0, undefined, []), lookBack: { count: 1, at: 'soon' } },
    };
    expect(() => dueLookBack(broken, T0 + 60 * DAY, lessons)).not.toThrow();
    expect(dueLookBack(broken, T0 + 60 * DAY, lessons)).toBeUndefined();
    expect(dueLookBack({ '01-email': finished(T0) }, 'not a date', lessons)).toBeUndefined();
    expect(dueLookBack({ '01-email': finished(T0) }, Number.NaN, lessons)).toBeUndefined();
    expect(dueLookBack({ '01-email': { lookBack: 7 } as unknown as LessonProgress }, T0, lessons)).toBeUndefined();
  });

  it('after a look back, a broken or future end of the lesson still gives nothing', () => {
    const old = { count: 1, at: iso(T0) };
    const later = T0 + 60 * DAY;
    expect(dueLookBack({ '01-email': { ...finished(T0, old), finishedAt: 'yesterday' } }, later, lessons)).toBeUndefined();
    expect(dueLookBack({ '01-email': { ...finished(T0, old), finishedAt: iso(later + DAY) } }, later, lessons)).toBeUndefined();
    // The same look back with a sound end is due (the second, a week after the first).
    expect(dueLookBack({ '01-email': finished(T0 - DAY, old) }, later, lessons)).toEqual({ id: '01-email', count: 2 });
  });

  it('one lesson only: a Stay-safe lesson first, then the one that has waited longest', () => {
    const now = T0 + 20 * DAY;
    // Both due: 01 since day 1, 24 since day 6: 01 has waited longest.
    const two = { '24-take-photo': finished(T0 + 5 * DAY, undefined, []), '01-email': finished(T0) };
    expect(dueLookBack(two, now, lessons)).toEqual({ id: '01-email', count: 1 });
    // A Stay-safe lesson due a minute ago still comes first.
    const safe = { ...two, '04-scams': finished(now - DAY - 60_000, undefined, []) };
    expect(dueLookBack(safe, now, lessons)).toEqual({ id: '04-scams', count: 1 });
    // Due at the same time: the walking order.
    const same = { '24-take-photo': finished(T0, undefined, []), '01-email': finished(T0) };
    expect(dueLookBack(same, now, lessons)).toEqual({ id: '01-email', count: 1 });
  });

  it('takes the progress as stored (ProgressData) or as its lessons, and old progress without look backs', () => {
    const data: ProgressData = { version: 1, lessons: { '01-email': finished(T0) }, updatedAt: iso(T0) };
    expect(dueLookBack(data, iso(T0 + 2 * DAY), lessons)).toEqual({ id: '01-email', count: 1 });
    expect(dueLookBack(data.lessons, new Date(T0 + 2 * DAY), lessons)).toEqual({ id: '01-email', count: 1 });
  });

  it('a lesson with steps per device is reached to its end on the learner device', () => {
    const perDevice: LookBackLesson = {
      id: '00-how-to-use',
      steps: { android: [1, 2, 3], iphone: [1, 2, 4] },
      ticks: [3, 4],
      staySafe: false,
    };
    const p = { '00-how-to-use': { seenSteps: [1, 2, 4], doneSteps: [4], finishedAt: iso(T0), updatedAt: iso(T0) } };
    expect(dueLookBack(p, T0 + 2 * DAY, [perDevice])).toEqual({ id: '00-how-to-use', count: 1 });
  });
});

describe('the lessons a page hands its script', () => {
  it('reads valid entries, leaves out the rest, never throws', () => {
    const text = JSON.stringify([
      { id: '01-email', steps: 4, ticks: [2, 3], staySafe: false },
      { id: '00-how-to-use', steps: { android: [1, 2], iphone: [1, 3] }, ticks: [], staySafe: false },
      { id: '04-scams', steps: 5, ticks: ['x', 2], staySafe: true },
      { id: 7, steps: 3 },
      { id: 'no-steps' },
    ]);
    expect(parseLookBackLessons(text)).toEqual([
      { id: '01-email', steps: 4, ticks: [2, 3], staySafe: false },
      { id: '00-how-to-use', steps: { android: [1, 2], iphone: [1, 3] }, ticks: [], staySafe: false },
      { id: '04-scams', steps: 5, ticks: [2], staySafe: true },
    ]);
    expect(parseLookBackLessons('{not json')).toEqual([]);
    expect(parseLookBackLessons(undefined)).toEqual([]);
  });

  it('Stay-safe: the safe track or the stay-safe recipe', () => {
    expect(isStaySafe({ group: 'safe', recipe: 'how-to' })).toBe(true);
    expect(isStaySafe({ group: 'work', recipe: 'stay-safe' })).toBe(true);
    expect(isStaySafe({ group: 'work', recipe: 'how-to' })).toBe(false);
  });
});

describe('the stored value: LessonProgress.lookBack', () => {
  let now = T0;
  const clock = () => iso(now);
  const store = (storage: KeyValueStorage | null = new MemoryStorage(), tab: KeyValueStorage | null = null) =>
    new LocalProgressStore('site', storage, 'flower', clock, () => {}, tab);

  it('is set when the learner opens look back n, without touching the lesson last-changed time', () => {
    now = T0;
    const s = store();
    s.markLessonFinished('01-email');
    const before = s.get().lessons['01-email']!;
    now = T0 + 2 * DAY;
    s.markLookBack('01-email', 1);
    const after = s.get().lessons['01-email']!;
    expect(after.lookBack).toEqual({ count: 1, at: iso(T0 + 2 * DAY) });
    expect(after.updatedAt).toBe(before.updatedAt);
    expect(s.get().updatedAt).toBe(iso(T0));
  });

  it('keeps only a higher count: a second press or an old tab changes nothing', () => {
    now = T0;
    const storage = new MemoryStorage();
    const a = store(storage);
    const b = store(storage);
    a.markLessonFinished('01-email');
    now = T0 + 2 * DAY;
    a.markLookBack('01-email', 1);
    now = T0 + 2 * DAY + 5000;
    a.markLookBack('01-email', 1); // pressed twice
    b.markLookBack('01-email', 1); // the other tab still showed the link
    expect(a.get().lessons['01-email']?.lookBack).toEqual({ count: 1, at: iso(T0 + 2 * DAY) });
    // A tick in the other tab keeps it (every change applies to what is stored now).
    b.setStepDone('01-email', 2, true);
    expect(a.get().lessons['01-email']?.lookBack?.count).toBe(1);
    now = T0 + 10 * DAY;
    b.markLookBack('01-email', 2);
    expect(a.get().lessons['01-email']?.lookBack).toEqual({ count: 2, at: iso(T0 + 10 * DAY) });
  });

  it('writes nothing for a lesson not reached to its end, or a count outside 1 to 3', () => {
    now = T0;
    const storage = new MemoryStorage();
    const s = store(storage);
    s.markStepSeen('01-email', 1);
    s.markLookBack('01-email', 1);
    s.markLookBack('02-none', 1);
    expect(s.get().lessons['01-email']?.lookBack).toBeUndefined();
    expect(s.get().lessons['02-none']).toBeUndefined();
    s.markLessonFinished('01-email');
    for (const bad of [0, 4, 1.5, Number.NaN]) s.markLookBack('01-email', bad);
    expect(s.get().lessons['01-email']?.lookBack).toBeUndefined();
  });

  it('is written in a held tab too: the learner pressed the link', () => {
    now = T0;
    const storage = new MemoryStorage();
    const session = new MemoryStorage();
    const a = store(storage, session);
    a.markLessonFinished('01-email');
    // Another tab deleted, went on with a press and made progress again: this tab's ticket is old, so the tab is held.
    const other = store(storage, new MemoryStorage());
    other.reset();
    other.adopt();
    other.markLessonFinished('01-email');
    const held = store(storage, session);
    expect(held.isHeld()).toBe(true);
    held.markLookBack('01-email', 1);
    expect(other.get().lessons['01-email']?.lookBack?.count).toBe(1);
  });

  it('needs no new storage key, is in "Download my data", and goes with "Delete my progress" and the learner', () => {
    now = T0;
    const storage = new MemoryStorage();
    const s = store(storage);
    s.markLessonFinished('01-email');
    s.markLookBack('01-email', 1);
    expect([...storage.map.keys()]).toEqual([progressKey('site')]);
    expect(s.exportProfile().progress.lessons['01-email']?.lookBack).toEqual({ count: 1, at: iso(T0) });
    s.reset();
    expect(s.get().lessons['01-email']).toBeUndefined();
    const mum = s.createProfile('Mum');
    s.setActiveProfile(mum.id);
    s.markLessonFinished('01-email');
    s.markLookBack('01-email', 1);
    s.deleteProfile(mum.id);
    expect(storage.map.get(progressKey('site'))).not.toContain('lookBack');
  });

  it('old saved progress without it reads as before', () => {
    const storage = new MemoryStorage();
    const old = {
      version: 1,
      activeProfileId: 'p',
      profiles: [{ id: 'p', label: 'flower', createdAt: iso(T0) }],
      progress: { p: { version: 1, updatedAt: iso(T0), lessons: { '01-email': finished(T0) } } },
    };
    storage.setItem(progressKey('site'), JSON.stringify(old));
    const s = store(storage);
    expect(s.get().lessons['01-email']?.lookBack).toBeUndefined();
    expect(dueLookBack(s.get(), T0 + 2 * DAY, lessons)).toEqual({ id: '01-email', count: 1 });
  });

  it('never leaves the device: not in the sync payload, the printed card or the word code', () => {
    const lesson = finished(T0, { count: 2, at: iso(T0 + 9 * DAY) });
    const data: ProgressData = { version: 1, lessons: { '01-email': lesson }, updatedAt: iso(T0) };
    const payload = syncPayload(data, () => true);
    expect(payload.lessons['01-email']).toBeDefined();
    expect(JSON.stringify(payload)).not.toContain('lookBack');
    const without: ProgressData = { ...data, lessons: { '01-email': finished(T0) } };
    expect(encodeCard(data).text).toBe(encodeCard(without).text);
    expect(encodeCard(data, { forServer: true, complete: () => true }).text).toBe(
      encodeCard(without, { forServer: true, complete: () => true }).text,
    );
  });

  it('a merge keeps the higher count; the account or a card (none of them) leaves the device one as it is', () => {
    const device: ProgressData = {
      version: 1,
      lessons: { '01-email': finished(T0, { count: 2, at: iso(T0 + 9 * DAY) }) },
      updatedAt: iso(T0),
    };
    const account: ProgressData = { version: 1, lessons: { '01-email': finished(T0) }, updatedAt: iso(T0 + DAY) };
    expect(mergeProgress(device, account).lessons['01-email']?.lookBack).toEqual({ count: 2, at: iso(T0 + 9 * DAY) });
    expect(mergeProgress(account, device).lessons['01-email']?.lookBack).toEqual({ count: 2, at: iso(T0 + 9 * DAY) });
    expect(mergeLookBack({ count: 1, at: iso(T0 + 50 * DAY) }, { count: 3, at: iso(T0) })).toEqual({ count: 3, at: iso(T0) });
    expect(mergeLookBack({ count: 1, at: iso(T0) }, { count: 1, at: iso(T0 + DAY) })).toEqual({ count: 1, at: iso(T0 + DAY) });
    expect(mergeLookBack(undefined, { count: 9, at: 'x' })).toBeUndefined();
    // In the store: adding a card keeps the device's look backs.
    now = T0;
    const s = store();
    s.markLessonFinished('01-email');
    s.markLookBack('01-email', 1);
    s.mergeIn(account);
    expect(s.get().lessons['01-email']?.lookBack?.count).toBe(1);
  });

  it('stays with its lesson when steps are renumbered (moves.ts)', () => {
    const data: ProgressData = {
      version: 1,
      lessons: {
        '10-client-reply': { seenSteps: [1, 2, 3], finishedAt: iso(T0), updatedAt: iso(T0), lookBack: { count: 1, at: iso(T0) } },
      },
      updatedAt: iso(T0),
    };
    expect(applyMoves(data, []).lessons['10-client-reply']?.lookBack).toEqual({ count: 1, at: iso(T0) });
  });
});
