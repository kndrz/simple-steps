/**
 * The order a "Try it" asks its tasks in (src/lib/practice-run.ts): every task once, then the ones
 * missed on their first go come back once, in the order missed, as their variant when they have one.
 */
import { describe, expect, it } from 'vitest';
import { comingBack, countNow, missTurn, passTurn, type Run, startRun, turnNow } from '../../src/lib/practice-run';

/** Answer the turn now right, `n` times. */
const pass = (run: Run, n = 1, hasVariant?: (task: number) => boolean) => {
  let r = run;
  for (let i = 0; i < n; i++) r = passTurn(r, hasVariant);
  return r;
};
/** The tasks asked from here to the end, every one answered right. */
const rest = (run: Run, hasVariant?: (task: number) => boolean) => {
  const asked: string[] = [];
  let r = run;
  for (let turn = turnNow(r); turn; turn = turnNow(r)) {
    asked.push(`${turn.task}${turn.back ? (turn.variant ? 'v' : '+') : ''}`);
    r = passTurn(r, hasVariant);
  }
  return asked;
};

describe('the return queue', () => {
  it('a clean run: every task once, in order, then finished; nothing comes back', () => {
    const run = startRun(3);
    expect(rest(run)).toEqual(['0', '1', '2']);
    const end = pass(run, 3);
    expect(turnNow(end)).toBeUndefined();
    expect(end.turns).toHaveLength(3);
    expect(countNow(end)).toBeUndefined();
  });

  it('a missed task (a wrong answer or the hint) comes back once after the last one', () => {
    let run = pass(startRun(3));
    run = missTurn(run); // task 1: wrong, then right
    expect(rest(run)).toEqual(['1', '2', '1+']);
  });

  it('in the order missed; a task missed twice on its first go still comes back once', () => {
    let run = missTurn(missTurn(startRun(4))); // task 0: a wrong answer, then the hint
    run = pass(run, 2);
    run = missTurn(run); // task 2
    expect(rest(run)).toEqual(['2', '3', '0+', '2+']);
  });

  it('a task coming back and missed again does not come back a third time', () => {
    let run = missTurn(startRun(2));
    run = pass(run, 2); // the first go is over: task 0 comes back
    expect(turnNow(run)).toEqual({ task: 0, back: true, variant: false });
    run = missTurn(missTurn(run));
    expect(run.missed).toEqual([0]);
    run = pass(run);
    expect(turnNow(run)).toBeUndefined();
  });

  it('a task with a variant comes back as its variant; one without, as itself', () => {
    const hasVariant = (task: number) => task === 2;
    let run = missTurn(startRun(3));
    run = pass(run, 2, hasVariant);
    run = missTurn(run);
    expect(rest(run, hasVariant)).toEqual(['2', '0+', '2v']);
    expect(comingBack([2, 0, 2], hasVariant)).toEqual([
      { task: 2, back: true, variant: true },
      { task: 0, back: true, variant: false },
    ]);
  });

  it('the first go never asks a variant, even of a task that has one', () => {
    expect(rest(startRun(3), () => true)).toEqual(['0', '1', '2']);
  });

  it('counts honestly: "Task n of 3" on the first go, "Once more: n of 2" among the ones coming back', () => {
    let run = missTurn(startRun(3));
    expect(countNow(run)).toEqual({ back: false, n: 1, total: 3 });
    run = pass(run);
    run = missTurn(run);
    run = pass(run);
    expect(countNow(run)).toEqual({ back: false, n: 3, total: 3 });
    run = pass(run);
    expect(countNow(run)).toEqual({ back: true, n: 1, total: 2 });
    run = pass(run);
    expect(countNow(run)).toEqual({ back: true, n: 2, total: 2 });
    run = pass(run);
    expect(countNow(run)).toBeUndefined();
  });

  it('nothing to do once finished: a miss or a pass changes nothing', () => {
    const end = pass(startRun(1));
    expect(missTurn(end)).toBe(end);
    expect(passTurn(end)).toBe(end);
  });

  it('a task is never asked twice in a row: the last one missed, without a variant, does not come back first (lesson 5)', () => {
    expect(rest(missTurn(startRun(1)))).toEqual(['0']);
    let run = pass(startRun(3), 2);
    run = missTurn(run); // the last task
    expect(rest(run)).toEqual(['2']);
    // Behind another one coming back, or as its variant, it still comes back.
    run = pass(missTurn(startRun(2)));
    run = missTurn(run);
    expect(rest(run)).toEqual(['1', '0+', '1+']);
    expect(rest(missTurn(startRun(1)), () => true)).toEqual(['0', '0v']);
  });
});
