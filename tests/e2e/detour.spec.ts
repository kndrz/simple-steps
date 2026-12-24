import { expect, test } from '@playwright/test';

/** A step can send the learner to learn a skill, and bring them back to that very step (src/scripts/detour.ts). */
const STEP = 'lessons/26-buy-cinema-ticket/5/';
const kept = () => Object.keys(sessionStorage).filter((k) => k.endsWith(':detour'));

test('the detour key leads to the lesson, and its end back to the same step', async ({ page }) => {
  await page.goto(STEP);
  await page.locator('[data-detour]').click();
  await expect(page).toHaveURL(/28-ask-ai-screen/);
  await expect(page.locator('[data-detour-back]')).toBeVisible();
  await page.goto('lessons/28-ask-ai-screen/android/done/');
  await page.locator('[data-detour-back] a').click();
  await expect(page).toHaveURL(new RegExp(`${STEP}$`));
  // The step's script forgets it once it runs: the address changes first (a slow phone read it before).
  await expect.poll(() => page.evaluate(kept)).toEqual([]);
});

test('nobody who came by themselves sees a way back', async ({ page }) => {
  await page.goto('lessons/28-ask-ai-screen/android/1/');
  await expect(page.locator('[data-detour-back]')).toBeHidden();
});

test('a detour left for another lesson is forgotten', async ({ page }) => {
  await page.goto(STEP);
  await page.locator('[data-detour]').click();
  await page.goto('lessons/01-email/');
  expect(await page.evaluate(kept)).toEqual([]);
  await page.goto('lessons/28-ask-ai-screen/android/1/');
  await expect(page.locator('[data-detour-back]')).toBeHidden();
});
