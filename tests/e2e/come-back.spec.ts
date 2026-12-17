/**
 * "Do it for real, then come back" (src/lib/come-back.ts): the first step of a lesson that sends the
 * learner to another website or app shows a card once, under its title, "Keep this lesson open", with a link to the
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
  // Under the title, above the picture and the step text: read before "type gmail.com in the
  // address bar", so the address does not go into this lesson's own address bar.
  const box = (await card.boundingBox())!;
  expect(box.y).toBeGreaterThanOrEqual((await page.locator('.player-head h1').boundingBox())!.y);
  expect(box.y + box.height).toBeLessThanOrEqual((await page.locator('.step-text').boundingBox())!.y);
  // One column (a phone): the picture comes after it. Wide screens have the picture beside it.
  const media = await page.locator('.player-media').first().boundingBox();
  if (media && media.x < box.x + box.width && box.x < media.x + media.width) expect(box.y + box.height).toBeLessThanOrEqual(media.y);

  const close = card.getByRole('button', { name: t('comeBack.close') });
  await close.scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => window.scrollY);
  await close.click();
  await expect(card).toBeHidden();
  // The focus goes to what followed the card (the picture's key), not down past the text.
  const focused = page.locator(':focus');
  await expect(focused).toHaveCount(1);
  expect(await focused.evaluate((el) => !!el.closest('.player-media, .player-body, .player-nav'))).toBe(true);
  await expect(focused).toBeInViewport();
  // The page does not move down to it, past the start of the step text.
  expect(await page.evaluate(() => window.scrollY)).toBeLessThanOrEqual(before + 1);
  await page.reload();
  await expect(page.locator('[data-come-back]')).toBeHidden();
  await page.goto(second);
  await expect(page.locator('[data-come-back]')).toBeHidden();
});

test("come-back card: its link opens the step that shows the new tab and the way back, on the learner's device", async ({ page }) => {
  const [first] = comeBackPages();
  test.skip(!first, 'no lesson sends the learner away');
  await page.goto(first!);
  await page
    .locator('[data-come-back]')
    .getByRole('link', { name: t('comeBack.how') })
    .click();
  await expect(page).toHaveURL(new RegExp(`/lessons/${guide}/\\d+/$`));
  // The tabs sit in another place on each device: the step asks which one, then shows that one's.
  const devices = await page.locator('[data-device-question] a').evaluateAll((a) => a.map((l) => (l as HTMLAnchorElement).href));
  const pictures = new Set<string>();
  for (const href of devices.length ? devices : [page.url()]) {
    await page.goto(href);
    await expect(page.locator('.player-head h1')).toBeVisible();
    const picture = page.locator('.player-media img, .player-body img').first();
    await expect(picture).toBeVisible();
    pictures.add((await picture.getAttribute('src')) ?? '');
    await expect(page.locator('[data-come-back]')).toHaveCount(0);
  }
  // Lesson 0: one drawing for Android, one for an iPhone, one for a computer.
  if (devices.length) expect(pictures.size).toBeGreaterThan(1);
});

test('lesson 0, a lesson for every device: its first steps play without asking; the step that differs asks, then goes on on that device', async ({
  page,
}) => {
  // The cover starts the steps straight away: no device question on it.
  await page.goto(guideUrl);
  await expect(page.locator('[data-device-pick]')).toHaveCount(0);
  await page.goto(`${guideUrl}1/`);
  const total = Number((await page.locator('.step-count').innerText()).match(/(\d+)\D*$/)![1]);
  let n = 1;
  for (; n <= total; n++) {
    await expect(page.locator('main')).toHaveAttribute('data-step', String(n));
    await expect(page.locator('main')).not.toHaveAttribute('data-device', /./);
    const next = page.locator('.player-nav a[rel="next"]');
    await next.click();
    await page.waitForLoadState();
    if (await page.locator('[data-device-question]').count()) break;
  }
  test.skip(n > total, 'every step of the guide lesson is the same on every device');
  const asked = n + 1;
  await expect(page).toHaveURL(new RegExp(`${guideUrl}${asked}/$`));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('devices.title'));
  const choices = page.locator('[data-device-question] a');
  expect(await choices.count()).toBeGreaterThan(1);
  // Each device: its own version of the step, counted as the same place in the lesson; Back goes to
  // the step before, now on that device's own address.
  for (const href of await choices.evaluateAll((a) => a.map((l) => (l as HTMLAnchorElement).href))) {
    await page.goto(href);
    const device = href.match(new RegExp(`${guide}/([a-z]+)/\\d+/$`))?.[1];
    expect(device, href).toBeTruthy();
    await expect(page.locator('main')).toHaveAttribute('data-device', device!);
    await expect(page.locator('.step-count')).toHaveText(t('player.stepOf', { n: asked, total }));
    await page.locator('.player-nav a[rel="prev"]').click();
    await expect(page).toHaveURL(new RegExp(`${guideUrl}${device}/${n}/$`));
  }
});
