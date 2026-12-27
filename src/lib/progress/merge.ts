import { mergeLookBack } from './look-back';
import { STEP_MOVES } from './moves';
import type { LessonProgress, ProgressData, SyncProgress } from './types';

export function emptyProgress(now = new Date().toISOString()): ProgressData {
  return { version: 1, lessons: {}, updatedAt: now };
}

const later = (a?: string, b?: string) => (!a ? b : !b ? a : a > b ? a : b);
const earlier = (a?: string, b?: string) => (!a ? b : !b ? a : a < b ? a : b);

/** One step's tick on one side: ticked or taken away, and when (undefined: a tick saved before times were kept). */
interface Tick {
  done: boolean;
  at?: string;
}

function ticksOf(l: LessonProgress): Map<number, Tick> {
  const out = new Map<number, Tick>();
  for (const [step, at] of Object.entries(l.tickedAt ?? {})) {
    const n = Number(step);
    if (Number.isInteger(n) && n > 0) out.set(n, { done: false, at });
  }
  for (const n of l.doneSteps ?? []) out.set(n, { done: true, at: l.tickedAt?.[n] });
  return out;
}

/**
 * The tick of one step when two sides differ (council 2026-12-20, option B): the later change
 * wins; on the same time the tick wins. A tick without a time (saved before times were kept, or
 * from a card) counts at its lesson's time, so it is never dropped just for having none. When
 * both sides agree, the earlier time stays: a device whose clock runs ahead cannot make its
 * tick outlast a later change on another device.
 */
function pick(a: Tick, aLesson: string, b: Tick, bLesson: string): Tick {
  const ta = a.at ?? aLesson;
  const tb = b.at ?? bLesson;
  const known = a.at !== undefined || b.at !== undefined;
  if (a.done === b.done) return { done: a.done, at: known ? earlier(a.at, b.at) : undefined };
  const winner = ta === tb ? (a.done ? a : b) : ta > tb ? a : b;
  return { done: winner.done, at: winner.at ?? (winner === a ? ta : tb) };
}

/**
 * Combine two copies of a learner's progress (the device and the account, or a card) without
 * losing anything: steps seen are a union, the first finish wins, each tick keeps its later
 * change (a tick taken away on one device goes away on the others too), the look backs keep
 * the higher count (only the device has them: the account and a card never hold any), and the steps
 * that came in after the end (`added`) are a union: finished on either side is finished.
 */
export function mergeProgress(a: ProgressData, b: ProgressData): ProgressData {
  const lessons: Record<string, LessonProgress> = {};
  for (const id of new Set([...Object.keys(a.lessons), ...Object.keys(b.lessons)])) {
    const x = a.lessons[id];
    const y = b.lessons[id];
    if (!x || !y) {
      lessons[id] = structuredClone((x ?? y)!);
      continue;
    }
    const merged: LessonProgress = {
      seenSteps: [...new Set([...x.seenSteps, ...y.seenSteps])].sort((m, n) => m - n),
      updatedAt: later(x.updatedAt, y.updatedAt)!,
    };
    const tx = ticksOf(x);
    const ty = ticksOf(y);
    const done: number[] = [];
    const times: Record<string, string> = {};
    for (const n of [...new Set([...tx.keys(), ...ty.keys()])].sort((m, k) => m - k)) {
      const p = tx.get(n);
      const q = ty.get(n);
      const tick = p && q ? pick(p, x.updatedAt, q, y.updatedAt) : (p ?? q)!;
      if (tick.done) done.push(n);
      if (tick.at) times[n] = tick.at;
    }
    if (done.length) merged.doneSteps = done;
    if (Object.keys(times).length) merged.tickedAt = times;
    const finishedAt = earlier(x.finishedAt, y.finishedAt);
    if (finishedAt) merged.finishedAt = finishedAt;
    const lookBack = mergeLookBack(x.lookBack, y.lookBack);
    if (lookBack) merged.lookBack = lookBack;
    const added = [...new Set([...(x.added ?? []), ...(y.added ?? [])])].sort((m, n) => m - n);
    if (added.length) merged.added = added;
    lessons[id] = merged;
  }
  return { version: 1, lessons, updatedAt: later(a.updatedAt, b.updatedAt)! };
}

/**
 * The time to note for a tick changed now: now, or just after the last change this device knows
 * of for that step when its clock is behind (a computer with a flat clock battery), so the change
 * the learner just made is the later one.
 */
export function tickTime(now: string, before: string | undefined): string {
  if (!before || now > before) return now;
  const ms = Date.parse(before);
  return Number.isNaN(ms) ? now : new Date(ms + 1).toISOString();
}

/**
 * What sync sends (finding 14 of the 2026-12-20 review): each lesson's ticks with their times (a
 * tick taken away too) and, for a lesson finished, its finish; the steps only seen and the look
 * backs (look-back.ts) stay here. A
 * tick saved before times were kept is sent with its lesson's time. Lessons with nothing of that
 * are left out.
 *
 * `finished` is the one rule of done (state.ts › lessonView, index.ts asks it with the site's
 * lessons): the end of a lesson with a task skipped is not a finished lesson and stays on the
 * device, like the steps only seen (the 2026-12-21 recheck: an ending with all five tasks skipped
 * reached the server as a finished lesson).
 */
export function syncPayload(p: ProgressData, finished: (id: string, lesson: LessonProgress) => boolean): SyncProgress {
  const lessons: SyncProgress['lessons'] = {};
  for (const [id, l] of Object.entries(p.lessons)) {
    const tickedAt: Record<string, string> = { ...(l.tickedAt ?? {}) };
    for (const n of l.doneSteps ?? []) tickedAt[n] ??= l.updatedAt;
    const finishedAt = l.finishedAt && finished(id, l) ? l.finishedAt : undefined;
    if (!Object.keys(tickedAt).length && !finishedAt) continue;
    lessons[id] = { doneSteps: [...(l.doneSteps ?? [])], tickedAt, ...(finishedAt ? { finishedAt } : {}) };
  }
  // The step numbering these ticks are in: a server on another one stores nothing (server/pb_hooks/lib/core.js › STEP_REVISION).
  return { version: 1, moves: STEP_MOVES.length, lessons };
}

/**
 * What the account answers, as this device keeps it. The account is only told of a lesson finished
 * (syncPayload), so a task of today without a tick there came into the lesson after its end: it is
 * noted (`added`), and the lesson is finished on the learner's other devices too.
 */
export function fromAccount(
  server: ProgressData,
  finished: (id: string, lesson: LessonProgress) => boolean,
  /** The lesson's tasks today, on any device (state.ts › LessonFacts.ticks). */
  tasks: (id: string) => readonly number[],
): ProgressData {
  const lessons: ProgressData['lessons'] = {};
  for (const [id, l] of Object.entries(server.lessons)) {
    const added = l.finishedAt && !finished(id, l) ? tasks(id).filter((n) => !l.doneSteps?.includes(n)) : [];
    lessons[id] = added.length ? { ...l, added } : l;
  }
  return { ...server, lessons };
}

/** First step not seen yet (1-based), or null when every step is seen. */
export function resumeStep(p: LessonProgress | undefined, totalSteps: number): number | null {
  if (!p) return 1;
  for (let n = 1; n <= totalSteps; n++) if (!p.seenSteps.includes(n)) return n;
  return null;
}
