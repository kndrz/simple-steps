/**
 * "My progress" (src/lib/progress/state.ts): "Continue" on top leads to the lesson the learner
 * changed last, and the lessons stand in three lists: under way, finished, not started.
 */
import { describe, expect, it } from 'vitest';
import { begun, type LessonState, lessonToContinue, lessonView, progressGroups } from '../../src/lib/progress/state';
import type { LessonProgress } from '../../src/lib/progress/types';

const at = (day: number) => `2026-12-${String(day).padStart(2, '0')}T10:00:00.000Z`;
const progress: Record<string, LessonProgress> = {
  a: { seenSteps: [1, 2], updatedAt: at(3) },
  b: { seenSteps: [1], updatedAt: at(9) },
  c: { seenSteps: [1, 2, 3], finishedAt: at(10), updatedAt: at(10) },
  d: { seenSteps: [], doneSteps: [], updatedAt: at(11) },
};
const states: Record<string, LessonState> = { a: 'started', b: 'started', c: 'finished', d: 'new', e: 'new' };
const lessons = ['a', 'b', 'c', 'd', 'e'].map((id) => ({ id, state: states[id]! }));

describe('Continue', () => {
  it('the lesson under way changed last; never a finished one, nor one not started', () => {
    expect(lessonToContinue(lessons, progress)?.id).toBe('b');
    expect(lessonToContinue(lessons, { c: progress.c!, d: progress.d! })?.id).toBe('a'); // a and b: no time
    expect(
      lessonToContinue(
        lessons.filter((l) => l.state !== 'started'),
        progress,
      ),
    ).toBeUndefined();
  });

  it('a lesson whose end was reached with a task skipped is still under way (finding 7)', () => {
    const withEnd = lessons.map((l) => (l.id === 'c' ? { ...l, state: 'end' as const } : l));
    expect(lessonToContinue(withEnd, progress)?.id).toBe('c');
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

/**
 * Finding 7 of the 2026-12-20 review: with the first task skipped, the lesson list said "Done" and
 * the card "Finished" while My progress said 4 of 5. One definition now (lessonView): finished is
 * the end reached with every task done; "Continue" then leads to the first task skipped.
 */
describe('one definition of done', () => {
  const lesson = { steps: 7, ticks: [2, 4, 5, 6, 7] };
  const seen = [1, 2, 3, 4, 5, 6, 7];

  it('a skipped task: the end is reached, the lesson is not finished, Continue leads to that task', () => {
    const p: LessonProgress = { seenSteps: seen, doneSteps: [4, 5, 6, 7], finishedAt: at(5), updatedAt: at(5) };
    const { status, view } = lessonView(p, lesson);
    expect(status).toEqual({ state: 'end', ticked: 4, toDo: 5 });
    expect([view.resume, view.position]).toEqual([2, 2]);
    // Done later: finished, and nothing to continue.
    expect(lessonView({ ...p, doneSteps: [2, 4, 5, 6, 7] }, lesson).status.state).toBe('finished');
  });

  it('under way: Continue stays where the learner stopped, even past a skipped task', () => {
    const { status, view } = lessonView({ seenSteps: [1, 2, 3, 4, 5], doneSteps: [4], updatedAt: at(5) }, lesson);
    expect(status.state).toBe('started');
    expect(view.resume).toBe(5);
  });

  it('on a lesson with steps per device, the first task skipped on the learner device', () => {
    const variants = { android: [1, 2, 3, 5], iphone: [1, 2, 4, 5] };
    const p: LessonProgress = { seenSteps: [1, 2, 4, 5], doneSteps: [5], finishedAt: at(5), updatedAt: at(5) };
    const { status, view } = lessonView(p, { steps: variants, ticks: [3, 4, 5] }, 'iphone');
    expect(status).toEqual({ state: 'end', ticked: 1, toDo: 2 });
    expect([view.device, view.resume, view.position]).toEqual(['iphone', 4, 3]);
  });

  it('ticks alone (what sync brings to a second device) count as started, and as steps seen', () => {
    const { status, view } = lessonView({ seenSteps: [], doneSteps: [2, 4], updatedAt: at(5) }, lesson);
    expect(status.state).toBe('started');
    expect(view.seen).toBe(2);
    expect(begun({ seenSteps: [], doneSteps: [2], updatedAt: '' })).toBe(true);
    expect(begun({ seenSteps: [], updatedAt: '' })).toBe(false);
  });
});
