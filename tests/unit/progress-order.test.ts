/**
 * "My progress" (src/lib/progress/state.ts): "Continue" on top leads to the lesson the learner
 * changed last, and the lessons stand in three lists: under way, finished, not started.
 */
import { describe, expect, it } from 'vitest';
import {
  begun,
  continueHref,
  type LessonState,
  lessonToContinue,
  lessonView,
  factsById,
  nextLessonId,
  progressGroups,
  underWay,
} from '../../src/lib/progress/state';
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

/**
 * Decision 012: a finished lesson stays finished when we change it later. The steps that came in
 * after its end (`added`, src/lib/progress/moves.ts) are not asked for; until one of them was
 * opened, the lists say "Updated" beside "Finished".
 */
describe('finished, and changed since', () => {
  const lesson = { steps: 5, ticks: [2, 3, 5] };
  const p: LessonProgress = { seenSteps: [1, 2, 3, 4], doneSteps: [2, 3], added: [5], finishedAt: at(5), updatedAt: at(5) };

  it('a new task is not asked for: finished, "Updated" until it was opened', () => {
    expect(lessonView(p, lesson).status).toEqual({ state: 'finished', ticked: 2, toDo: 3, updated: true });
    expect(lessonView({ ...p, seenSteps: [1, 2, 3, 4, 5] }, lesson).status).toEqual({ state: 'finished', ticked: 2, toDo: 3 });
    // Done on another device (sync brings the tick, never the visit): opened too.
    expect(lessonView({ ...p, doneSteps: [2, 3, 5] }, lesson).status).toEqual({ state: 'finished', ticked: 3, toDo: 3 });
  });

  it('a task skipped before is still asked for, and "Continue" leads to it, not to the new one', () => {
    const { status, view } = lessonView({ ...p, doneSteps: [2], added: [1, 5] }, { ...lesson, ticks: [1, 2, 3, 5] });
    expect(status).toEqual({ state: 'end', ticked: 1, toDo: 4 });
    expect(view.resume).toBe(3);
    // The tick of an old task taken away: not finished, as ever.
    expect(lessonView({ ...p, doneSteps: [3] }, lesson).status.state).toBe('end');
  });

  it('a lesson not reached to its end: `added` says nothing', () => {
    const { finishedAt: _, ...going } = p;
    expect(lessonView(going, lesson).status).toEqual({ state: 'started', ticked: 2, toDo: 3 });
  });

  it('steps per device: the device whose tasks are all done comes first, a new step of another device is not "Updated"', () => {
    const split = { steps: { android: [1, 2, 4], windows: [1, 3, 4] }, ticks: [2, 3, 4] };
    const phone: LessonProgress = { seenSteps: [1, 2, 4], doneSteps: [2, 4], added: [3], finishedAt: at(5), updatedAt: at(5) };
    const own = lessonView(phone, split);
    expect([own.view.device, own.status]).toEqual(['android', { state: 'finished', ticked: 2, toDo: 2 }]);
    // Read on the computer, whose own step came in since: finished there too, with something new.
    expect(lessonView(phone, split, 'windows').status).toEqual({ state: 'finished', ticked: 1, toDo: 2, updated: true });
    // Rewritten whole, nothing done yet: finished on every device.
    const whole: LessonProgress = { seenSteps: [], added: [1, 2, 3, 4], finishedAt: at(5), updatedAt: at(5) };
    for (const d of [undefined, 'android', 'windows']) expect(lessonView(whole, split, d).status.state, d).toBe('finished');
  });
});

/**
 * A lesson with questions at the end (practice.yaml `check:`): every step done but the questions
 * page left before "Finish the lesson" said "Finished: 0" and led back to the last step (walk of
 * 2026-12-24). It is "Steps done, the questions are left", and "Continue" opens the questions.
 */
describe('steps done, the questions left', () => {
  const lesson = { steps: 4, ticks: [2, 4], check: true };
  const all: LessonProgress = { seenSteps: [1, 2, 3, 4], doneSteps: [2, 4], updatedAt: at(5) };

  it('every step seen and every task ticked, no Finish yet: questions, not finished', () => {
    expect(lessonView(all, lesson).status.state).toBe('questions');
    expect(underWay('questions')).toBe(true);
    expect(continueHref('/lessons/x/', lessonView(all, lesson))).toBe('/lessons/x/check/#from=lesson');
  });

  it('a task left, a step not seen, or no questions: started as before; Finish pressed: finished', () => {
    expect(lessonView({ ...all, doneSteps: [2] }, lesson).status.state).toBe('started');
    expect(lessonView({ ...all, seenSteps: [1, 2, 4] }, lesson).status.state).toBe('started');
    expect(lessonView(all, { ...lesson, check: false }).status.state).toBe('started');
    expect(lessonView({ ...all, finishedAt: at(6) }, lesson).status.state).toBe('finished');
  });

  it('a lesson with steps per device: its questions, told the device', () => {
    const split = { steps: { android: [1, 2], iphone: [1, 3] }, ticks: [2, 3], check: true };
    const p: LessonProgress = { seenSteps: [1, 2], doneSteps: [2], updatedAt: at(5) };
    expect(continueHref('/lessons/y/', lessonView(p, split, 'android'))).toBe('/lessons/y/check/#from=lesson&device=android');
  });
});

/**
 * One "next lesson" (walk of 2026-12-24: the end page, home and the list named three different
 * ones): the lesson changed last while it is not finished, else the first one after it in the
 * walking order that is not finished, round to the start.
 */
describe('the one next lesson', () => {
  const walk = ['a', 'b', 'c', 'd'].map((id) => ({ id }));
  const done =
    (...ids: string[]) =>
    (id: string) =>
      ids.includes(id);

  it('nothing begun: none, so a first-time visitor picks for themselves', () => {
    expect(nextLessonId(walk, {}, done())).toBeUndefined();
  });

  it('the lesson touched last, while it is under way', () => {
    expect(nextLessonId(walk, { c: { seenSteps: [1], updatedAt: at(2) } }, done())).toBe('c');
  });

  it('after a finished lesson: the next one not finished, skipping those done, round to the start', () => {
    const p: Record<string, LessonProgress> = {
      b: { seenSteps: [1], finishedAt: at(4), updatedAt: at(4) },
      c: { seenSteps: [1], finishedAt: at(2), updatedAt: at(2) },
    };
    expect(nextLessonId(walk, p, done('b', 'c'))).toBe('d');
    expect(nextLessonId(walk, p, done('b', 'c', 'd'))).toBe('a');
    expect(nextLessonId(walk, p, done('a', 'b', 'c', 'd'))).toBeUndefined();
  });

  it('a lesson half done wins over the one finished after it (as "My progress" continues it)', () => {
    // 'a' at step 2, then 'b' finished: home and the lists offer 'a' again, not 'c'.
    const p: Record<string, LessonProgress> = {
      a: { seenSteps: [1, 2], updatedAt: at(1) },
      b: { seenSteps: [1, 2, 3], finishedAt: at(5), updatedAt: at(5) },
    };
    expect(nextLessonId(walk, p, done('b'))).toBe('a');
  });

  it('a card restore (every lesson the same date) or records without one: the first under way in the order', () => {
    const restored: Record<string, LessonProgress> = {
      a: { seenSteps: [1], finishedAt: at(3), updatedAt: at(3) },
      b: { seenSteps: [1], updatedAt: at(3) },
      d: { seenSteps: [1], updatedAt: at(3) },
    };
    expect(nextLessonId(walk, restored, done('a'))).toBe('b');
    // Records saved before updatedAt existed.
    const undated = { a: { seenSteps: [1], finishedAt: at(3) }, c: { seenSteps: [1] } } as unknown as Record<string, LessonProgress>;
    expect(nextLessonId(walk, undated, done('a'))).toBe('c');
  });

  it('from a lesson named (its end page): on from that one', () => {
    const p: Record<string, LessonProgress> = { d: { seenSteps: [1], updatedAt: at(9) } };
    expect(nextLessonId(walk, p, done('a'), 'a')).toBe('b');
  });
});

describe("next lesson passes over lessons for none of the learner's devices (journey audit, finding 4)", () => {
  const walk = ['w', 'p', 'q', 'x'].map((id) => ({ id }));
  const phoneOnly = new Set(['p', 'q']);
  const done = new Set(['w']);
  const finished = (id: string) => done.has(id);
  it('after a laptop lesson, the next one for a laptop, not the phone-only ones', () => {
    expect(nextLessonId(walk, {}, finished, 'w')).toBe('p');
    expect(nextLessonId(walk, {}, finished, 'w', (id) => phoneOnly.has(id))).toBe('x');
  });
  it('when only such lessons are left, one of them rather than none', () => {
    const allBut = new Set(['w', 'x']);
    expect(
      nextLessonId(
        walk,
        {},
        (id) => allBut.has(id),
        'x',
        (id) => phoneOnly.has(id),
      ),
    ).toBe('p');
  });
  it('a lesson under way is never passed over', () => {
    const p = { p: { seenSteps: [1], updatedAt: at(5) } };
    expect(nextLessonId(walk, p, finished, undefined, (id) => phoneOnly.has(id))).toBe('p');
  });
});

describe('the lists read the devices a lesson is for (review of 224, M1)', () => {
  it('factsById keeps platforms, so "next for you" can pass over a lesson', () => {
    const facts = factsById(
      JSON.stringify([
        { id: 'p', steps: 3, ticks: [], platforms: ['android', 'iphone'] },
        { id: 'a', steps: 2, ticks: [] },
      ]),
    );
    expect(facts.get('p')?.platforms).toEqual(['android', 'iphone']);
    expect(facts.get('a')?.platforms).toBeUndefined();
  });
});
