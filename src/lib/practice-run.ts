/**
 * The order a "Try it" asks its tasks in (docs/LESSONS.md, "Try it"; decision 010). Pure and tiny:
 * src/scripts/try-it.ts keeps one run in memory while the page is open, the unit tests drive it.
 *
 * First every task once, in the file's order. A task the learner missed on that first go (a wrong
 * answer, or **Show me a hint**) comes back once after the last one, in the order missed, as its
 * `variant:` when it has one (another example of the same skill), unless it would follow itself at
 * once (the last task, without a variant, first to come back). A task done right the first
 * time never comes back, and one that comes back is never asked a third time, whatever happens
 * on its second go. Nothing is counted for the learner and nothing is stored: a reload starts a
 * new run.
 */

/** One task as it is asked: which task, and whether it is a task coming back (as its variant or not). */
export interface Turn {
  /** The task's index in practice.yaml › try › tasks. */
  task: number;
  /** A task coming back after the last one. */
  back: boolean;
  /** Asked as its `variant:` (only a task coming back, and only when it has one). */
  variant: boolean;
}

export interface Run {
  /** The turns asked so far and the one now; the tasks coming back are added once the first go ends. */
  readonly turns: readonly Turn[];
  /** The turn now: turns.length once the practice is finished. */
  readonly at: number;
  /** How many tasks the file has (the first go). */
  readonly tasks: number;
  /** Tasks missed on their first go, in the order missed. */
  readonly missed: readonly number[];
}

/** A new run of `tasks` tasks: the first one is asked. */
export function startRun(tasks: number): Run {
  return { turns: Array.from({ length: tasks }, (_, task) => ({ task, back: false, variant: false })), at: 0, tasks, missed: [] };
}

/** The turn being asked now, or undefined when the practice is finished. */
export function turnNow(run: Run): Turn | undefined {
  return run.turns[run.at];
}

/**
 * The learner missed the turn now: a wrong answer, or the hint opened. Only a first go counts;
 * the same task missed twice on its first go is still one task to bring back.
 */
export function missTurn(run: Run): Run {
  const turn = turnNow(run);
  if (!turn || turn.back || run.missed.includes(turn.task)) return run;
  return { ...run, missed: [...run.missed, turn.task] };
}

/**
 * The turn now was answered right: on to the next. When that ends the first go, the missed tasks
 * are added once, in the order missed (`hasVariant(task)`: it comes back as its variant).
 */
export function passTurn(run: Run, hasVariant: (task: number) => boolean = () => false): Run {
  if (!turnNow(run)) return run;
  const at = run.at + 1;
  if (at !== run.tasks) return { ...run, at };
  // The task just done right, without a variant, is not asked again at once: the same screen twice
  // in a row ("Once more: 1 of 1" after a one-task practice's miss, lesson 5) teaches nothing.
  const back = comingBack(run.missed, hasVariant);
  if (back[0] && back[0].task === run.tasks - 1 && !back[0].variant) back.shift();
  return { ...run, at, turns: [...run.turns, ...back] };
}

/** The tasks that come back, in the order missed, each once, as its variant when it has one. */
export function comingBack(missed: readonly number[], hasVariant: (task: number) => boolean = () => false): Turn[] {
  return [...new Set(missed)].map((task) => ({ task, back: true, variant: hasVariant(task) }));
}

/**
 * Where the learner is, as the count over the task says it: "Task 2 of 3" on the first go, "Once
 * more: 1 of 2" among the tasks coming back (n and total count those only). Undefined once finished.
 */
export function countNow(run: Run): { back: boolean; n: number; total: number } | undefined {
  const turn = turnNow(run);
  if (!turn) return undefined;
  if (!turn.back) return { back: false, n: run.at + 1, total: run.tasks };
  return { back: true, n: run.at - run.tasks + 1, total: run.turns.length - run.tasks };
}
