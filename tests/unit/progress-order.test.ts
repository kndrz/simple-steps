/**
 * "My progress" (src/lib/progress/state.ts): "Continue" on top leads to the lesson the learner
 * changed last, and the lessons stand in three lists: under way, finished, not started.
 */
import { describe, expect, it } from 'vitest';
import { type LessonState, lessonToContinue, progressGroups } from '../../src/lib/progress/state';
import type { LessonProgress } from '../../src/lib/progress/types';

const at = (day: number) => `2026-12-${String(day).padStart(2, '0')}T10:00:00.000Z`;
const progress: Record<string, LessonProgress> = {
  a: { seenSteps: [1, 2], updatedAt: at(3) },
  b: { seenSteps: [1], updatedAt: at(9) },
  c: { seenSteps: [1, 2, 3], finishedAt: at(10), updatedAt: at(10) },
  d: { seenSteps: [], doneSteps: [], updatedAt: at(11) },
};
const lessons = ['a', 'b', 'c', 'd', 'e'].map((id) => ({ id }));

describe('Continue', () => {
  it('the started lesson changed last; never a finished one, nor one with no step seen', () => {
    expect(lessonToContinue(lessons, progress)?.id).toBe('b');
    expect(lessonToContinue(lessons, { c: progress.c!, d: progress.d! })).toBeUndefined();
    expect(lessonToContinue(lessons, {})).toBeUndefined();
  });
});

describe('the three lists', () => {
  it('under way first (the last changed on top), then finished, then not started, in the lessons order', () => {
    const rows: { id: string; state: LessonState }[] = [
      { id: 'a', state: 'started' },
      { id: 'b', state: 'started' },
      { id: 'c', state: 'finished' },
      { id: 'd', state: 'new' },
      { id: 'e', state: 'new' },
      { id: 'f', state: 'end' },
    ];
    const groups = progressGroups(rows, { ...progress, f: { seenSteps: [1, 2], finishedAt: at(5), updatedAt: at(5) } });
    expect(groups.started.map((r) => r.id)).toEqual(['b', 'f', 'a']);
    expect(groups.done.map((r) => r.id)).toEqual(['c']);
    expect(groups.new.map((r) => r.id)).toEqual(['d', 'e']);
  });
});
