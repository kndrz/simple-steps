/**
 * Live review 2026-12-28, finding 18: a practice finished, then Next and Back, showed its first task
 * again, the planted mistake back in the field. Its end comes back with the page (kept in the page's
 * own entry of the browser's history, src/scripts/try-it.ts); a new visit starts afresh.
 */
import { expect, test } from '@playwright/test';
import { doRight, part, practicePages, taskNow, tryBlock, wrongParts } from './practice-helpers';

test('a practice finished, then Next and Back: its end again; a new visit starts afresh', async ({ page }) => {
  const path = practicePages().tries.find((p) => /lessons\/[^/]+\/1\/$/.test(p));
  test.skip(!path, 'no lesson opens with its practice');
  await page.goto(path!);
  for (let now = await taskNow(page); now; now = await taskNow(page)) await doRight(page, now.task);
  await expect(tryBlock(page)).toHaveAttribute('data-try-finished', '');
  await page.locator('.player-nav a[rel="next"]').click();
  await page.waitForURL((u) => !u.pathname.endsWith(path!));
  await page.goBack();
  await expect(tryBlock(page)).toHaveAttribute('data-try-finished', '');
  await expect(page.locator('[data-try-restart]')).toBeVisible();
  // "Practise again" starts it over, and Back no longer brings the end.
  await page.locator('[data-try-restart]').click();
  await expect(page.locator('[data-try-restart]')).toBeHidden();
  // A new visit (a link, not Back): the first task.
  await page.goto('');
  await page.goto(path!);
  expect(await taskNow(page), 'the first task again').toBeTruthy();
  await expect(tryBlock(page)).not.toHaveAttribute('data-try-finished', '');
});

test('a practice finished after a task came back: Back shows the same end the learner saw', async ({ page }) => {
  const path = practicePages().tries.find((p) => /lessons\/[^/]+\/1\/$/.test(p));
  test.skip(!path, 'no lesson opens with its practice');
  await page.goto(path!);
  const first = await taskNow(page);
  test.skip(first?.task.do !== 'tap', 'the first task is not one to press');
  const wrong = await wrongParts(page, first!.task);
  test.skip(wrong.length === 0, 'nothing wrong to press');
  await part(page, wrong[0]!).click(); // a miss: the task comes back at the end
  for (let now = await taskNow(page); now; now = await taskNow(page)) await doRight(page, now.task);
  const screen = page.locator('[data-try-screen]');
  const seen = await screen.innerText();
  await page.locator('.player-nav a[rel="next"]').click();
  await page.waitForURL((u) => !u.pathname.endsWith(path!));
  await page.goBack();
  await expect(tryBlock(page)).toHaveAttribute('data-try-finished', '');
  expect(await screen.innerText()).toBe(seen);
});

test('a practice finished, then a reload or the same link again: it starts afresh', async ({ page }) => {
  const path = practicePages().tries.find((p) => /lessons\/[^/]+\/1\/$/.test(p));
  test.skip(!path, 'no lesson opens with its practice');
  await page.goto(path!);
  for (let now = await taskNow(page); now; now = await taskNow(page)) await doRight(page, now.task);
  await expect(tryBlock(page)).toHaveAttribute('data-try-finished', '');
  await page.reload();
  expect(await taskNow(page), 'the first task again').toBeTruthy();
  await expect(tryBlock(page)).not.toHaveAttribute('data-try-finished', '');
  for (let now = await taskNow(page); now; now = await taskNow(page)) await doRight(page, now.task);
  await page.goto(path!);
  expect(await taskNow(page), 'the first task again').toBeTruthy();
  await expect(tryBlock(page)).not.toHaveAttribute('data-try-finished', '');
});
