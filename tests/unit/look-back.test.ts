import { describe, expect, it } from 'vitest';
import { dueLookBack, isStaySafe, LOOK_BACK_DAYS, type LookBackLesson, parseLookBackLessons } from '../../src/lib/progress/look-back';
import type { LessonProgress, ProgressData } from '../../src/lib/progress/types';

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
