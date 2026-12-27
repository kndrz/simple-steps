/**
 * The quick look back switched off (scripts/sync-e2e.mjs builds this site with features.lookBack:
 * false; on, it is tests/e2e/look-back.spec.ts): never offered, nothing written, no way back on the
 * check page. That a look back kept on the device never reaches the account: tests/e2e-sync/login.spec.ts.
 */
import { expect, test } from '@playwright/test';
import { config, deviceLessons, tasksOf, tick } from './helpers';

const lesson0 = 'lessons/00-how-to-use/';
const DAY = 24 * 3600 * 1000;
const T0 = Date.parse('2026-12-01T09:00:00Z');

test('features.lookBack: false: no link a day, a week or a month after a lesson, and nothing is written', async ({ page }) => {
  expect(config.features.lookBack).toBe(false);
  await page.clock.install({ time: T0 });
  const [task] = await tasksOf(page, lesson0, 1);
  await tick(page, `${lesson0}${task}/`);
  await page.goto(`${lesson0}done/`);
  expect((await deviceLessons(page))['00-how-to-use']?.finishedAt).toBeTruthy();
  for (const later of [2, 10, 45]) {
    await page.clock.setSystemTime(T0 + later * DAY);
    for (const path of ['', 'progress/', 'practice/']) {
      await page.goto(path);
      await expect(page.locator('[data-look-back], [data-look-back-link]')).toHaveCount(0);
    }
  }
  // The check page has no way back to a look back either, whatever its address says.
  await page.goto(`${lesson0}check/#from=home`);
  await expect(page.locator('[data-check-way="home"], [data-check-way="progress"]')).toHaveCount(0);
  expect(JSON.stringify(await deviceLessons(page))).not.toContain('lookBack');
});
