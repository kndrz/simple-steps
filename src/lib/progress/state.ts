/**
 * How far a learner is with one lesson, in the words of "My progress" (docs/DESIGN.md, "Screens").
 * The one definition of "done" (finding 7 of the 2026-12-20 review): the lesson lists, the cover,
 * home, "My progress", the printed card and sync all ask lessonView / lessonStatus.
 * Steps to do (`kind: do`) have the "I did it" tick: "Tasks done: 2 of 5" counts those ticks. They are
 * called tasks, not steps, because the player counts every step ("Step 4 of 7"): the two numbers
 * differ whenever a lesson has steps to read. A lesson is
 * finished only when every step to do on the learner's device is ticked; pressing Finish without
 * that is "Reached the end". A lesson without steps to do is finished at its end, as before.
 *
 * Pure: "My progress" uses it in the browser with the lists the page hands it (`data-ticks`).
 */
import { parseVariants, type Variants, type View, viewFor } from './devices';
import type { LessonProgress } from './types';

export type LessonState = 'new' | 'started' | 'end' | 'finished';

export interface LessonStatus {
  state: LessonState;
  /** Steps to do (with the tick) on the learner's device, and how many of them are ticked. */
  ticked: number;
  toDo: number;
}

/**
 * `view` is the learner's device list (devices.ts › viewFor); `ticks` the numbers of the lesson's
 * steps to do, on any device.
 */
export function lessonStatus(progress: LessonProgress | undefined, view: View, ticks: readonly number[]): LessonStatus {
  const toDo = view.list.filter((n) => ticks.includes(n));
  const done = new Set(progress?.doneSteps ?? []);
  const ticked = toDo.filter((n) => done.has(n)).length;
  const count = { ticked, toDo: toDo.length };
  if (progress?.finishedAt) return { state: ticked === toDo.length ? 'finished' : 'end', ...count };
  if (progress?.seenSteps.length || ticked > 0) return { state: 'started', ...count };
  return { state: 'new', ...count };
}

/** What a page knows about a lesson: its steps (each device's list, or how many) and its tasks (ticksOf). */
export interface LessonFacts {
  steps: Variants | number;
  ticks: readonly number[];
}

/** A lesson as one learner sees it: their device's steps, its state, and where "Continue" leads. */
export interface LessonView {
  status: LessonStatus;
  /**
   * The device's view (devices.ts › viewFor). Its `resume` and `position` are where "Continue"
   * leads: where the learner stopped, or, once they reached the end with tasks left, the first
   * task they skipped.
   */
  view: View;
}

export function lessonView(progress: LessonProgress | undefined, lesson: LessonFacts, urlDevice?: string): LessonView {
  const view = viewFor(progress, lesson.steps, urlDevice, lesson.ticks);
  const status = lessonStatus(progress, view, lesson.ticks);
  if (status.state === 'end') return { status, view: missedTask(progress, lesson, view) ?? view };
  return { status, view };
}

/**
 * The device's view with "Continue" on the first task of its steps not ticked yet, or undefined
 * when every task is ticked (or the lesson has none). The end page leads there when the lesson is
 * not finished (src/components/LessonDone.astro).
 */
export function missedTask(progress: LessonProgress | undefined, lesson: LessonFacts, view: View): View | undefined {
  const done = new Set(progress?.doneSteps ?? []);
  const missed = view.list.find((n) => lesson.ticks.includes(n) && !done.has(n));
  return missed === undefined ? undefined : { ...view, resume: missed, position: view.list.indexOf(missed) + 1 };
}

/**
 * The site's lessons with their steps and tasks, as a page hands them to its script (content.ts ›
 * walkFor: `[{ id, steps, ticks }]`, steps a number or each device's list), by id. Anything not
 * valid is left out.
 */
export function factsById(text: string | undefined): Map<string, LessonFacts> {
  const out = new Map<string, LessonFacts>();
  try {
    const lessons: unknown = JSON.parse(text ?? '[]');
    if (!Array.isArray(lessons)) return out;
    for (const l of lessons) {
      if (!l || typeof l.id !== 'string') continue;
      const steps = typeof l.steps === 'number' ? l.steps : parseVariants(JSON.stringify(l.steps));
      const ticks = Array.isArray(l.ticks) ? l.ticks.filter((n: unknown): n is number => Number.isInteger(n)) : [];
      if (steps !== undefined) out.set(l.id, { steps, ticks });
    }
  } catch {
    /* not valid: no lessons */
  }
  return out;
}

/** Finished by the one rule (lessonView), for a lesson in `facts`; a lesson the site does not have is not. */
export function isFinished(facts: ReadonlyMap<string, LessonFacts>, id: string, progress: LessonProgress | undefined): boolean {
  const f = facts.get(id);
  return !!f && lessonView(progress, f).status.state === 'finished';
}

/** Started, reached the end or finished: anything a list shows as begun. */
export const begun = (p: LessonProgress | undefined): boolean => !!p && (!!p.finishedAt || p.seenSteps.length > 0 || !!p.doneSteps?.length);

/** The numbers in a page's `data-ticks` ("[2,4,5]"), or none when it is missing or not valid. */
export function parseTicks(text: string | undefined): number[] {
  try {
    const list: unknown = JSON.parse(text ?? '[]');
    return Array.isArray(list) ? list.filter((n): n is number => Number.isInteger(n) && n > 0) : [];
  } catch {
    return [];
  }
}

/**
 * The count line of a lesson on "My progress": the ticked tasks (`progress.ticked`, "Tasks done:
 * 2 of 5"), or for a lesson without steps to do the steps seen (`progress.stepsSeen`); none for a
 * lesson not started or finished. The one place that picks the words, so they are the same everywhere.
 */
export function countLine(
  status: LessonStatus,
  view: Pick<View, 'seen' | 'total'>,
): { key: 'progress.ticked' | 'progress.stepsSeen'; n: number; total: number } | undefined {
  if (status.state === 'new' || status.state === 'finished') return undefined;
  return status.toDo
    ? { key: 'progress.ticked', n: status.ticked, total: status.toDo }
    : { key: 'progress.stepsSeen', n: view.seen, total: view.total };
}

/**
 * The lesson to continue: of the lessons under way (started, or reached the end with a task left),
 * the one the learner changed last. Home's giant key and the top of "My progress" both lead there.
 */
export function lessonToContinue<T extends { id: string; state: LessonState }>(
  lessons: readonly T[],
  progress: Readonly<Record<string, LessonProgress | undefined>>,
): T | undefined {
  const changed = (id: string) => progress[id]?.updatedAt ?? '';
  return lessons.filter((l) => l.state === 'started' || l.state === 'end').sort((a, b) => changed(b.id).localeCompare(changed(a.id)))[0];
}

/** The three lists of "My progress", top to bottom. */
export type ProgressGroup = 'started' | 'done' | 'new';

/**
 * "My progress", top to bottom: the lessons under way (started, or reached the end with tasks
 * left), the one changed last first; then the finished ones; then the ones not started, short.
 * Finished and not started keep the lessons' own order.
 */
export function progressGroups<T extends { id: string; state: LessonState }>(
  rows: readonly T[],
  progress: Readonly<Record<string, LessonProgress | undefined>>,
): Record<ProgressGroup, T[]> {
  const changed = (id: string) => progress[id]?.updatedAt ?? '';
  return {
    started: rows.filter((r) => r.state === 'started' || r.state === 'end').sort((a, b) => changed(b.id).localeCompare(changed(a.id))),
    done: rows.filter((r) => r.state === 'finished'),
    new: rows.filter((r) => r.state === 'new'),
  };
}
