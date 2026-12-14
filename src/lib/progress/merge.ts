import type { LessonProgress, ProgressData } from './types';

export function emptyProgress(now = new Date().toISOString()): ProgressData {
  return { version: 1, lessons: {}, updatedAt: now };
}

const later = (a?: string, b?: string) => (!a ? b : !b ? a : a > b ? a : b);
const earlier = (a?: string, b?: string) => (!a ? b : !b ? a : a < b ? a : b);

/** Combine device and server progress without losing anything: union of steps, first finish wins. */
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
    const done = [...new Set([...(x.doneSteps ?? []), ...(y.doneSteps ?? [])])].sort((m, n) => m - n);
    if (done.length) merged.doneSteps = done;
    const finishedAt = earlier(x.finishedAt, y.finishedAt);
    if (finishedAt) merged.finishedAt = finishedAt;
    lessons[id] = merged;
  }
  return { version: 1, lessons, updatedAt: later(a.updatedAt, b.updatedAt)! };
}

/** First step not seen yet (1-based), or null when every step is seen. */
export function resumeStep(p: LessonProgress | undefined, totalSteps: number): number | null {
  if (!p) return 1;
  for (let n = 1; n <= totalSteps; n++) if (!p.seenSteps.includes(n)) return n;
  return null;
}
