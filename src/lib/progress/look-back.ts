/**
 * The quick look back (decision 010, docs/DESIGN.md "Practise"): a day, a week and a month after a
 * learner reached the end of a lesson, one plain link offers that lesson's questions again (Check
 * yourself). Recall after a gap is what helps a skill stay; it needs no streak, no count and no
 * reminder, so it shows only when the learner is here anyway, one lesson at a time.
 *
 * Fixed days, no model of the learner: the first look back a day after the end of the lesson, the
 * second 7 days after the first, the third 30 days after the second, then never again. What is kept
 * is how many were opened and when the last one was (`LessonProgress.lookBack`, on the device only).
 *
 * Pure: no DOM, no storage, no clock of its own. The pages hand it the progress, the time and the
 * lessons that have questions (src/components/LookBack.astro).
 */
import { SAFETY_TRACK } from '../curriculum';
import { parseVariants, type Variants } from './devices';
import { lessonView } from './state';
import type { LessonProgress, LookBack, ProgressData } from './types';

/** Days to wait before each look back: after the end of the lesson, then after the look back before. */
export const LOOK_BACK_DAYS = [1, 7, 30] as const;

const DAY = 24 * 60 * 60 * 1000;

/** A lesson that has questions, as a page hands it over, in the walking order of the site. */
export interface LookBackLesson {
  id: string;
  /** Its steps, each device's list or how many (state.ts › LessonFacts). */
  steps: Variants | number;
  /** Its steps to do (the "I did it" tick). */
  ticks: readonly number[];
  /** A Stay-safe lesson (the `safe` track or recipe `stay-safe`): offered first. */
  staySafe: boolean;
}

/** The look back that is due: the lesson and which one it is (1, 2 or 3). */
export interface DueLookBack {
  id: string;
  count: number;
}

/** A time as milliseconds, or NaN for anything that is not a valid date. */
function ms(time: unknown): number {
  if (time instanceof Date) return time.getTime();
  if (typeof time === 'number') return time;
  return typeof time === 'string' && time ? Date.parse(time) : Number.NaN;
}

/** A stored look back that makes sense (1 to 3 opened, a valid time), else undefined. */
export function validLookBack(value: unknown): LookBack | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const { count, at } = value as Partial<LookBack>;
  if (!Number.isInteger(count) || (count as number) < 1 || (count as number) > LOOK_BACK_DAYS.length) return undefined;
  return typeof at === 'string' && !Number.isNaN(Date.parse(at)) ? { count: count as number, at } : undefined;
}

/**
 * When the next look back at one lesson is due (milliseconds) and which one it is; undefined when
 * none is: the lesson was not reached to its end, all three were opened, or a date is missing,
 * broken or later than `now` (a clock set back, a date from a device whose clock ran ahead).
 */
function nextLookBack(progress: LessonProgress | undefined, now: number): { at: number; count: number } | undefined {
  // The end of the lesson must make sense even after a look back: a broken or later date gives nothing.
  const end = ms(progress?.finishedAt);
  if (!progress || Number.isNaN(end) || end > now) return undefined;
  const stored = progress.lookBack;
  const done = stored === undefined ? undefined : validLookBack(stored);
  if (stored !== undefined && !done) return undefined; // a broken value: nothing, never an error
  const count = done?.count ?? 0;
  if (count >= LOOK_BACK_DAYS.length) return undefined;
  const since = done ? ms(done.at) : end;
  if (Number.isNaN(since) || since > now) return undefined;
  const days = LOOK_BACK_DAYS[count] ?? Number.POSITIVE_INFINITY;
  return { at: since + days * DAY, count: count + 1 };
}

/**
 * The one look back to offer now, or undefined. A lesson is due when the learner reached its end
 * (finished by the one rule of done, or "Reached the end", state.ts), it has questions (it is in
 * `lessons`) and its wait is over: a day after the end, then 7 days after the first look back, then
 * 30 days after the second; after the third, never again. Of the lessons due: a Stay-safe lesson
 * first, then the one that has waited longest, then the walking order.
 *
 * `now` is a Date, milliseconds or an ISO time; anything not valid gives nothing.
 */
export function dueLookBack(
  progress: ProgressData | Readonly<Record<string, LessonProgress | undefined>>,
  now: Date | number | string,
  lessons: readonly LookBackLesson[],
): DueLookBack | undefined {
  const time = ms(now);
  if (Number.isNaN(time)) return undefined;
  const byId: Readonly<Record<string, LessonProgress | undefined>> =
    'version' in progress && typeof progress.lessons === 'object'
      ? (progress as ProgressData).lessons
      : (progress as Record<string, LessonProgress | undefined>);
  let best: { id: string; count: number; at: number; staySafe: boolean } | undefined;
  for (const lesson of lessons) {
    const p = Object.hasOwn(byId, lesson.id) ? byId[lesson.id] : undefined;
    if (!p?.finishedAt) continue;
    // The one rule (state.ts): finished, or the end reached with a task skipped.
    const { state } = lessonView(p, lesson).status;
    if (state !== 'finished' && state !== 'end') continue;
    const next = nextLookBack(p, time);
    if (!next || next.at > time) continue;
    const better = !best || (lesson.staySafe && !best.staySafe) || (lesson.staySafe === best.staySafe && next.at < best.at);
    if (better) best = { id: lesson.id, count: next.count, at: next.at, staySafe: lesson.staySafe };
  }
  return best && { id: best.id, count: best.count };
}

/** Two copies of one lesson's look backs (the device and another copy): the higher count, then the later time. */
export function mergeLookBack(a: unknown, b: unknown): LookBack | undefined {
  const x = validLookBack(a);
  const y = validLookBack(b);
  if (!x || !y) return x ?? y;
  if (x.count !== y.count) return x.count > y.count ? x : y;
  return Date.parse(x.at) >= Date.parse(y.at) ? x : y;
}

/** Is this lesson a Stay-safe one (its track or its recipe)? Its look back comes first. */
export function isStaySafe(lesson: { group?: string; recipe?: string }): boolean {
  return lesson.group === SAFETY_TRACK || lesson.recipe === 'stay-safe';
}

/**
 * The lessons a page hands its script (`[{ id, steps, ticks, staySafe }]`, a JSON text), or none
 * when the text is missing or not valid. Entries that are not valid are left out.
 */
export function parseLookBackLessons(text: string | undefined): LookBackLesson[] {
  try {
    const list: unknown = JSON.parse(text ?? '[]');
    if (!Array.isArray(list)) return [];
    return list.flatMap((l): LookBackLesson[] => {
      if (!l || typeof l.id !== 'string') return [];
      const steps = typeof l.steps === 'number' ? l.steps : parseVariants(JSON.stringify(l.steps ?? null));
      if (steps === undefined) return [];
      const ticks = Array.isArray(l.ticks) ? l.ticks.filter((n: unknown): n is number => Number.isInteger(n)) : [];
      return [{ id: l.id, steps, ticks, staySafe: l.staySafe === true }];
    });
  } catch {
    return [];
  }
}
