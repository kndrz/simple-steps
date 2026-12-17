/**
 * How far a learner is with one lesson, in the words of "My progress" (docs/DESIGN.md, "Screens").
 * Steps to do (`kind: do`) have the "I did it" tick: "Tasks done: 2 of 5" counts those ticks. They are
 * called tasks, not steps, because the player counts every step ("Step 4 of 7"): the two numbers
 * differ whenever a lesson has steps to read. A lesson is
 * finished only when every step to do on the learner's device is ticked; pressing Finish without
 * that is "Reached the end". A lesson without steps to do is finished at its end, as before.
 *
 * Pure: "My progress" uses it in the browser with the lists the page hands it (`data-ticks`).
 */
import type { View } from './devices';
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
 * The lesson to continue: of the lessons started and not finished, the one the learner changed
 * last. Home's giant key and the top of "My progress" both lead there.
 */
export function lessonToContinue<T extends { id: string }>(
  lessons: readonly T[],
  progress: Readonly<Record<string, LessonProgress | undefined>>,
): T | undefined {
  const open = (id: string) => {
    const p = progress[id];
    return !!p && !p.finishedAt && p.seenSteps.length > 0;
  };
  const changed = (id: string) => progress[id]?.updatedAt ?? '';
  return lessons.filter((l) => open(l.id)).sort((a, b) => changed(b.id).localeCompare(changed(a.id)))[0];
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
