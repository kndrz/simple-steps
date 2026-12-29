/**
 * A time budget for each unit test, well under the hard timeout (vitest.config.ts).
 *
 * Some tests copy every lesson, so they get slower with each lesson added. One crept from 26 s to
 * past the old 30 s timeout and failed on main after its pull request had passed. Now a pull request
 * fails as soon as a test passes the budget, while main and local runs only warn: the hard timeout
 * stays far enough above the budget that a busy runner does not turn main red.
 */
import { afterEach, beforeEach } from 'vitest';

export const BUDGET_MS = 45_000;

/** What a test that took `ms` gets: fine, a warning, or a failure (on a pull request only). */
export function budgetCheck(ms: number, event = process.env.GITHUB_EVENT_NAME): 'ok' | 'warn' | 'fail' {
  if (ms <= BUDGET_MS) return 'ok';
  return event === 'pull_request' ? 'fail' : 'warn';
}

let start = 0;
beforeEach(() => {
  start = performance.now();
});
afterEach((ctx) => {
  const ms = Math.round(performance.now() - start);
  const verdict = budgetCheck(ms);
  if (verdict === 'ok') return;
  const msg = `"${ctx.task.name}" took ${ms} ms, over the ${BUDGET_MS} ms budget (tests/config/time-budget.ts): make it faster, e.g. copy fewer lessons.`;
  if (verdict === 'fail') throw new Error(msg);
  console.warn(`Warning: ${msg}`);
});
