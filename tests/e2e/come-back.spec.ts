/**
 * "Do it for real, then come back" (src/lib/come-back.ts): the first step of a lesson that sends the
 * learner to another website or app shows a card once, "Keep this lesson open", with a link to the
 * step of lesson 0 that shows the new tab and the way back. "Got it" closes it on this device for
 * good; the lesson that teaches the way back never shows it.
 */
import { expect, test } from '@playwright/test';
import { comeBackPages, guide, guideUrl, t } from './helpers';

test('come-back card: once on the step that sends the learner away, closed for good with "Got it"', async ({ page }) => {
  const pages = comeBackPages();
  test.skip(pages.length < 2, 'this site has fewer than two lessons that send the learner away');
  expect(
    pages.filter((p) => p.startsWith(guideUrl)),
    'lesson 0 teaches the way back: no card there',
  ).toEqual([]);
  // One card per lesson: on its first step that goes away.
  const lessons = pages.map((p) => p.split('/')[1]);
  expect(new Set(lessons).size).toBe(lessons.length);

  const [first, second] = pages as [string, string];
  await page.goto(first);
  const card = page.locator('[data-come-back]');
  await expect(card).toBeVisible();
  await expect(card).toContainText(t('comeBack.title'));
  await expect(card.getByRole('link', { name: t('comeBack.how') })).toHaveAttribute('href', new RegExp(`/lessons/${guide}/\\d+/$`));
  // Below the step text: the first line of what to do stays the first thing to read.
  const text = await page.locator('.step-text').boundingBox();
  expect((await card.boundingBox())!.y).toBeGreaterThan(text!.y);

  await card.getByRole('button', { name: t('comeBack.close') }).click();
  await expect(card).toBeHidden();
  await expect(page.locator('#did-it')).toBeFocused();
  await page.reload();
  await expect(page.locator('[data-come-back]')).toBeHidden();
  await page.goto(second);
  await expect(page.locator('[data-come-back]')).toBeHidden();
});

test('come-back card: its link opens the step that shows the new tab and the way back', async ({ page }) => {
  const [first] = comeBackPages();
  test.skip(!first, 'no lesson sends the learner away');
  await page.goto(first!);
  await page
    .locator('[data-come-back]')
    .getByRole('link', { name: t('comeBack.how') })
    .click();
  await expect(page).toHaveURL(new RegExp(`/lessons/${guide}/\\d+/$`));
  await expect(page.locator('.player-body img, .player-media img').first()).toBeVisible();
  await expect(page.locator('[data-come-back]')).toHaveCount(0);
});
