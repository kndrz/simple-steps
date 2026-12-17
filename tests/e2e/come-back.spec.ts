/**
 * "Do it for real, then come back" (src/lib/come-back.ts): the first step of a lesson that sends the
 * learner to another website or app shows a card once, under its title, "Keep this lesson open", with a key that
 * opens the way back on the learner's device over the step (lesson 0's drawing, src/components/WayBackHow.astro):
 * the lesson's address stays. "Got it" closes it on this device for good; the lesson that teaches
 * the way back never shows it.
 */
import { expect, test } from '@playwright/test';
import { agents, comeBackPages, guide, guideUrl, t } from './helpers';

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
  await expect(card.getByRole('button', { name: t('comeBack.how') })).toBeVisible();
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

test("come-back card: its key opens the way back over the step, drawn for the learner's device; the address stays", async ({
  browser,
}, info) => {
  test.skip(info.project.name !== 'phone', 'one run: each device has its own browser here');
  const [first] = comeBackPages();
  test.skip(!first, 'no lesson sends the learner away');
  const drawings = new Set<string>();
  for (const [family, userAgent] of Object.entries(agents)) {
    const context = await browser.newContext({ userAgent, viewport: { width: 375, height: 667 } });
    const page = await context.newPage();
    await page.goto(first!);
    const lesson = page.url();
    const key = page.locator('[data-come-back]').getByRole('button', { name: t('comeBack.how') });
    await key.click();
    const panel = page.getByRole('dialog', { name: t('wayBack.how.title') });
    await expect(panel, family).toBeVisible();
    expect(page.url(), 'the panel opens in place: the lesson stays where it is').toBe(lesson);
    // The learner's device only: its drawing (lesson 0's) and its numbered lines.
    const ways = panel.locator('.way-back-device:visible');
    await expect(ways, family).toHaveCount(1);
    await expect(ways).toHaveAttribute('data-for', family);
    const drawing = ways.locator('img.way-back-drawing');
    await expect(drawing).toBeVisible();
    await expect(drawing).toHaveJSProperty('complete', true);
    drawings.add((await drawing.getAttribute('src')) ?? '');
    await expect(ways.locator('.way-back-lines li').first()).toHaveText(t(`wayBack.how.${family}.1`));
    await panel.getByRole('button', { name: t('wayBack.how.close') }).click();
    await expect(panel).toBeHidden();
    await expect(key, 'the focus comes back to the key that opened it').toBeFocused();
    expect(page.url()).toBe(lesson);
    await context.close();
  }
  // One drawing for Android, one for an iPhone, one for a computer.
  expect(drawings.size).toBe(Object.keys(agents).length);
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
