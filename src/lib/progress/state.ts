/**
 * How far a learner is with one lesson, in the words of "My progress" (docs/DESIGN.md, "Screens").
 * The one definition of "done" (finding 7 of the 2026-12-20 review): the lesson lists, the cover,
 * home, "My progress", the printed card and sync all ask lessonView / lessonStatus.
 * Steps to do (`kind: do`) have the "I did it" tick: "Tasks done: 2 of 5" counts those ticks. They are
 * called tasks, not steps, because the player counts every step ("Step 4 of 7"): the two numbers
 * differ whenever a lesson has steps to read. A lesson is
 * finished only when every step to do on the learner's device is ticked; pressing Finish without
 * that is "Reached the end". A lesson without steps to do is finished at its end, as before.
 * A finished lesson stays finished when we change it later (decision 012): the steps that came in
 * after its end (`added`, moves.ts) are not asked for, so nobody is led back to a lesson they have
 * learned. The lists then say "Updated" beside "Finished", until those steps were opened (`updated`).
 * A lesson with questions at the end (practice.yaml `check:`) whose every step was seen and every
 * task ticked, but whose questions page was left before "Finish the lesson", is "Steps done, the
 * questions are left" (`questions`): it is not finished, and "Continue" opens its questions.
 *
 * Pure: "My progress" uses it in the browser with the lists the page hands it (`data-ticks`).
 */
import { checkHref, type DeviceHint, parseVariants, type Variants, type View, viewFor, viewHref } from './devices';
import type { LessonProgress } from './types';

export type LessonState = 'new' | 'started' | 'questions' | 'end' | 'finished';

/** Under way: begun and not finished, so "Continue" has somewhere to lead. */
export const underWay = (state: LessonState): boolean => state === 'started' || state === 'questions' || state === 'end';

export interface LessonStatus {
  state: LessonState;
  /** Steps to do (with the tick) on the learner's device, and how many of them are ticked. */
  ticked: number;
  toDo: number;
  /** Finished, and changed since: a step of the learner's device came in after its end and was not opened yet. */
  updated?: true;
}

/**
 * `view` is the learner's device list (devices.ts › viewFor); `ticks` the numbers of the lesson's
 * steps to do, on any device; `check`: the lesson has questions at the end.
 */
export function lessonStatus(progress: LessonProgress | undefined, view: View, ticks: readonly number[], check = false): LessonStatus {
  const toDo = view.list.filter((n) => ticks.includes(n));
  const done = new Set(progress?.doneSteps ?? []);
  const ticked = toDo.filter((n) => done.has(n)).length;
  const count = { ticked, toDo: toDo.length };
  if (progress?.finishedAt) {
    if (skippedTask(progress, view, ticks) !== undefined) return { state: 'end', ...count };
    const updated = view.list.some((n) => progress.added?.includes(n) && !progress.seenSteps.includes(n) && !done.has(n));
    return { state: 'finished', ...count, ...(updated ? { updated } : {}) };
  }
  if (check && view.allSeen && ticked === toDo.length) return { state: 'questions', ...count };
  if (progress?.seenSteps.length || ticked > 0) return { state: 'started', ...count };
  return { state: 'new', ...count };
}

/** What a page knows about a lesson: its steps (each device's list, or how many) and its tasks (ticksOf). */
export interface LessonFacts {
  steps: Variants | number;
  ticks: readonly number[];
  /** Questions at the end (practice.yaml `check:`): after the last step comes the questions page. */
  check?: boolean;
  /** The devices it is for, when not every device (`platforms:`): "next lesson" passes over one for none of the learner's (my-device.ts › notForMine). */
  platforms?: readonly string[];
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

/**
 * The device the learner said they have, for every screen at once: set in the browser by
 * src/lib/progress/index.ts, used by a view given no `guess`, so the lists, My progress, the card,
 * the end page and the look back count the same device's steps (PR 501 review: Chromebook steps
 * 1 and 2 sit inside Windows' 1, 2 and 4, lessons 104 and 184).
 */
let said: (() => DeviceHint | undefined) | undefined;
export function useSaidDevice(hint: () => DeviceHint | undefined) {
  said = hint;
}

export function lessonView(progress: LessonProgress | undefined, lesson: LessonFacts, urlDevice?: string, guess?: DeviceHint): LessonView {
  const view = viewFor(progress, lesson.steps, urlDevice, lesson.ticks, guess ?? said?.());
  const status = lessonStatus(progress, view, lesson.ticks, lesson.check);
  if (status.state === 'end') return { status, view: missedTask(progress, lesson, view) ?? view };
  return { status, view };
}

/**
 * The first task of the device's steps that keeps a lesson from being finished: not ticked, and not
 * one that came into the lesson after the learner reached its end (LessonProgress.added).
 */
function skippedTask(progress: LessonProgress | undefined, view: View, ticks: readonly number[]): number | undefined {
  const settled = new Set([...(progress?.doneSteps ?? []), ...(progress?.added ?? [])]);
  return view.list.find((n) => ticks.includes(n) && !settled.has(n));
}

/**
 * The device's view with "Continue" on the first task they skipped, or undefined when none is left
 * (or the lesson has none). The end page leads there when the lesson is not finished
 * (src/components/LessonDone.astro).
 */
export function missedTask(progress: LessonProgress | undefined, lesson: LessonFacts, view: View): View | undefined {
  const missed = skippedTask(progress, view, lesson.ticks);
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
      // The devices it is for, when not every device: "next lesson" passes over one for none of the learner's.
      const platforms = Array.isArray(l.platforms) ? l.platforms.filter((p: unknown): p is string => typeof p === 'string') : [];
      if (steps !== undefined) out.set(l.id, { steps, ticks, check: l.check === true, ...(platforms.length ? { platforms } : {}) });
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
  // Steps done, questions left: the state's own words say it all.
  if (status.state === 'new' || status.state === 'finished' || status.state === 'questions') return undefined;
  return status.toDo
    ? { key: 'progress.ticked', n: status.ticked, total: status.toDo }
    : { key: 'progress.stepsSeen', n: view.seen, total: view.total };
}

/**
 * The lesson to continue: of the lessons under way (started, steps done with the questions left,
 * or reached the end with a task left),
 * the one the learner changed last. Home's giant key and the top of "My progress" both lead there.
 */
export function lessonToContinue<T extends { id: string; state: LessonState }>(
  lessons: readonly T[],
  progress: Readonly<Record<string, LessonProgress | undefined>>,
): T | undefined {
  const changed = (id: string) => progress[id]?.updatedAt ?? '';
  return lessons.filter((l) => underWay(l.state)).sort((a, b) => changed(b.id).localeCompare(changed(a.id)))[0];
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
    started: rows.filter((r) => underWay(r.state)).sort((a, b) => changed(b.id).localeCompare(changed(a.id))),
    done: rows.filter((r) => r.state === 'finished'),
    new: rows.filter((r) => r.state === 'new'),
  };
}

/**
 * Where "Continue" leads for a lesson under way: its questions page once every step is done and
 * only the questions are left; else where the learner stopped, or the first task they skipped.
 * `lessonHref`: the lesson's own address, ending in "/".
 */
export function continueHref(lessonHref: string, { status, view }: LessonView): string {
  return status.state === 'questions' ? checkHref(lessonHref, view) : viewHref(lessonHref, view);
}

/**
 * The one "next lesson" rule: home's giant key, the marker in every lesson list and the end of a
 * lesson all name the same one. It follows the learner along the walking order (`walk`: the lessons
 * with steps, as content.ts › walkFor gives them). Without `from`: the lesson under way (begun,
 * not finished) they changed last, as "My progress" continues it (lessonToContinue; a tie, after a
 * card restore or with records that have no date, goes to the first in the order); with none under
 * way, the first one after the lesson they changed last that is not finished, going round to the
 * start of the order at its end. With `from` (the end of a lesson): the first not finished from
 * there. None while nothing is begun (a first-time visitor picks themselves) and none when
 * everything is finished.
 * `skip`: lessons not for the learner's devices (a phone-only lesson for someone on a laptop,
 * my-device.ts › notForMine) are passed over when it looks for the next one, never one under way;
 * when every lesson left is such a lesson, they count again (better one for another device than none).
 */
export function nextLessonId(
  walk: readonly { id: string }[],
  progress: Readonly<Record<string, LessonProgress | undefined>>,
  finished: (id: string) => boolean,
  /** The lesson to go on from when it is known (the end of a lesson: that lesson). */
  from?: string,
  skip?: (id: string) => boolean,
): string | undefined {
  const changed = (id: string) => progress[id]?.updatedAt ?? '';
  if (from === undefined) {
    let going: string | undefined;
    for (const l of walk)
      if (begun(progress[l.id]) && !finished(l.id) && (going === undefined || changed(l.id) > changed(going))) going = l.id;
    if (going !== undefined) return going;
  }
  let at = from === undefined ? -1 : walk.findIndex((l) => l.id === from);
  if (from === undefined)
    walk.forEach((l, i) => {
      if (begun(progress[l.id]) && (at < 0 || changed(l.id) > changed(walk[at]!.id))) at = i;
    });
  if (at < 0) return undefined;
  const first = (pass: (id: string) => boolean) => {
    for (let k = 0; k < walk.length; k++) {
      const l = walk[(at + k) % walk.length]!;
      if (!finished(l.id) && !pass(l.id)) return l.id;
    }
    return undefined;
  };
  return (skip && first(skip)) ?? first(() => false);
}
