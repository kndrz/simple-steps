/** The unit tests' time budget fails a pull request, never main (tests/config/time-budget.ts). */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BUDGET_MS, budgetCheck } from '../config/time-budget';
import config from '../config/vitest.config';

describe('unit test time budget', () => {
  it('a slow test fails a pull request and only warns on main or locally', () => {
    expect(budgetCheck(BUDGET_MS, 'pull_request')).toBe('ok');
    expect(budgetCheck(BUDGET_MS + 1, 'pull_request')).toBe('fail');
    expect(budgetCheck(BUDGET_MS + 1, 'push')).toBe('warn');
    // '' is a local run; undefined would fall back to this run's own GITHUB_EVENT_NAME.
    expect(budgetCheck(BUDGET_MS + 1, '')).toBe('warn');
  });

  it('runs for every unit test, with the hard timeout well above the budget', () => {
    expect(config.test?.setupFiles).toContain('tests/config/time-budget.ts');
    expect(config.test?.testTimeout).toBeGreaterThanOrEqual(2 * BUDGET_MS);
  });

  it('the image gets the event name, so CI knows a pull request', () => {
    expect(readFileSync('scripts/in-container.sh', 'utf8')).toContain('-e GITHUB_EVENT_NAME');
  });
});
