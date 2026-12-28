/**
 * Live review 2026-12-28, finding 18: a practice finished, then Next and Back, showed its first task
 * again, the planted mistake back in the field. Its end comes back with the page (kept in the page's
 * own entry of the browser's history, src/scripts/try-it.ts); a new visit starts afresh.
 */
import { expect, test } from '@playwright/test';
import { doRight, practicePages, taskNow, tryBlock } from './practice-helpers';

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
  await expect(tryBlock(page)).not.toHaveAttribute('data-try-finished', '');
});
