import { expect, test } from '@playwright/test';

/** A step can send the learner to learn a skill, and bring them back to that very step (src/scripts/detour.ts). */
const STEP = 'lessons/26-buy-cinema-ticket/3/';
/** The step's own key, not the one in "Stuck?" (stuck-screenshot.spec.ts). */
const STEP_KEY = '[data-detour]:not([data-help] [data-detour]):visible'; // a phone's stands before Copy, a wide screen's after (one in sight)
const kept = () => Object.keys(sessionStorage).filter((k) => k.endsWith(':detour'));

test('the detour key leads to the lesson, and its end back to the same step', async ({ page }) => {
  await page.goto(STEP);
  await page.locator(STEP_KEY).click();
  await expect(page).toHaveURL(/31-take-screenshot/);
  await expect(page.locator('[data-detour-back]')).toBeVisible();
  await page.goto('lessons/31-take-screenshot/android/done/');
  await page.locator('[data-detour-back] a').click();
  await expect(page).toHaveURL(new RegExp(`${STEP}$`));
  // Back by the key: the step says once to do here what was just learnt (not the line for "Stuck?").
  await expect(page.locator('[data-detour-home=""]')).toBeVisible();
  await expect(page.locator('[data-detour-home="help"]')).toBeHidden();
  await expect.poll(() => page.evaluate(kept)).toEqual([]);
  await page.reload();
  await expect(page.locator('[data-detour-home]:not([hidden])')).toHaveCount(0);
});

test('back on the step by the browser, the step says nothing yet', async ({ page }) => {
  await page.goto(STEP);
  await page.locator(STEP_KEY).click();
  await expect(page).toHaveURL(/31-take-screenshot/);
  await page.goBack();
  await expect(page).toHaveURL(new RegExp(`${STEP}$`));
  await expect(page.locator('[data-detour-home]:not([hidden])')).toHaveCount(0);
});

test('nobody who came by themselves sees a way back', async ({ page }) => {
  await page.goto('lessons/31-take-screenshot/android/1/');
  await expect(page.locator('[data-detour-back]')).toBeHidden();
});

test('a detour left for another lesson is forgotten', async ({ page }) => {
  await page.goto(STEP);
  await page.locator(STEP_KEY).click();
  await page.goto('lessons/01-email/');
  // The step's script forgets it once it runs: the address changes first (a slow phone read it before).
  await expect.poll(() => page.evaluate(kept)).toEqual([]);
  await page.goto('lessons/31-take-screenshot/android/1/');
  await expect(page.locator('[data-detour-back]')).toBeHidden();
});

test('on a detour the last step goes straight back, after the learner sees their own screenshot', async ({ page }) => {
  await page.goto(STEP);
  await page.locator(STEP_KEY).click();
  await page.goto('lessons/31-take-screenshot/android/5/');
  const next = page.locator('.player-nav [rel="next"]');
  await expect(next).toHaveClass(/button-secondary/);
  // A tiny PNG stands in for the screenshot: it is shown on the page, nothing is sent.
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==', 'base64');
  await page.locator('[data-proof-input]').setInputFiles({ name: 'screenshot.png', mimeType: 'image/png', buffer: png });
  await expect(page.locator('[data-proof-img]')).toBeVisible();
  expect(await page.locator('[data-proof-img]').evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(1);
  await expect(next).not.toHaveClass(/button-secondary/);
  await next.click();
  await expect(page).toHaveURL(new RegExp(`${STEP}$`));
  await expect.poll(() => page.evaluate(kept)).toEqual([]);
});

test('without a detour the last step leads on to the questions', async ({ page }) => {
  await page.goto('lessons/31-take-screenshot/android/5/');
  await expect(page.locator('.player-nav [rel="next"]')).toHaveAttribute('href', /31-take-screenshot\/check\//);
});
