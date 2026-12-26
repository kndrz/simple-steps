/**
 * The quick look back (src/lib/progress/look-back.ts, src/components/LookBack.astro), with the
 * browser's clock: a day after a lesson's end one plain link on home, My progress and the Practise
 * page; opening it (once its questions are there) ends it until a week later, then a month later,
 * then never again; where it stood stays in the fragment, never sent to the host. Two tabs never
 * count it twice or bring it back. In every language of the build, 360px wide, by keyboard on a
 * computer and by touch on a phone. Switched off (features.lookBack: false): tests/e2e-sync/look-back.spec.ts
 * and the fork test.
 */
import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';
import { config, finishGuide, guide, storedProgress, tIn } from './helpers';

test.skip(!config.features.lookBack, 'the look back is switched off on this site (features.lookBack)');

const HOUR = 3600 * 1000;
const DAY = 24 * HOUR;
const T0 = Date.parse('2026-12-01T09:00:00Z');
const locales = config.locales as string[];
/** A page of one language: the default language at the root, the others under their code. */
const at = (code: string, path: string) => (code === config.defaultLocale ? path : `${code}/${path}`);
/** The three pages that offer it, by the name the check page's way back uses. */
const offerPages = { home: '', progress: 'progress/', practice: 'practice/' } as const;
const box = (page: Page) => page.locator('[data-look-back]');
const link = (page: Page) => page.locator('[data-look-back-link]');

/** Each page that offers it shows nothing (the script ran: the page is loaded). */
async function nothingOffered(page: Page, code = config.defaultLocale) {
  for (const path of Object.values(offerPages)) {
    await page.goto(at(code, path));
    await expect(box(page)).toBeHidden();
  }
}

/** Open the link as the learner does: a key on a computer, a finger on a phone. */
async function open(page: Page, phone: boolean) {
  if (phone) await link(page).tap();
  else {
    await link(page).focus();
    await page.keyboard.press('Enter');
  }
}

test('a day, a week and a month after a lesson: one plain link on home, My progress and Practise, gone once opened', async ({
  page,
}, info) => {
  test.setTimeout(240_000);
  const phone = info.project.name === 'phone';
  // Where the link stood stays in the address's fragment: no request to the host ever names it.
  const asked: string[] = [];
  page.on('request', (r) => asked.push(r.url()));
  await page.setViewportSize({ width: 360, height: 740 });
  await page.clock.install({ time: T0 });
  await finishGuide(page);

  // The same day, and 23 hours later: nothing anywhere (no empty box either).
  await nothingOffered(page);
  await page.clock.setSystemTime(T0 + 23 * HOUR);
  await nothingOffered(page);

  // A day later: one link on each page, in every language, to the lesson's questions.
  await page.clock.setSystemTime(T0 + 25 * HOUR);
  for (const code of locales) {
    const t = tIn(code);
    for (const [from, path] of Object.entries(offerPages)) {
      await page.goto(at(code, path));
      await expect(box(page)).toBeVisible();
      await expect(box(page).locator('a')).toHaveCount(1);
      await expect(link(page)).toHaveAttribute('href', new RegExp(`lessons/${guide}/check/#from=${from}$`));
      const title = (await page.locator('[data-look-back-title]').textContent()) ?? '';
      expect(title.length).toBeGreaterThan(0);
      await expect(link(page)).toHaveText(t('lookBack.offer', { title }));
      // A plain link with its one line, nothing more: never amber or a key, no count of lessons, no date.
      await expect(link(page)).not.toHaveClass(/button/);
      await expect(box(page)).toHaveText(t('lookBack.offer', { title }));
    }
  }

  // Opened from home: the lesson's questions as always, the way back to home first under them.
  await page.goto(offerPages.home);
  const title = await page.locator('[data-look-back-title]').textContent();
  await open(page, phone);
  await expect(page).toHaveURL(new RegExp(`lessons/${guide}/check/#from=home$`));
  await expect(page.locator('.lesson-name')).toHaveText(title ?? '');
  const way = page.locator('[data-look-back-way]:visible');
  await expect(way).toHaveCount(1);
  await expect(way).toHaveAttribute('data-look-back-way', 'home');
  // Back in the keys' bar goes there too, not to the lesson's last step (review of PR 292).
  await expect(page.locator('[data-check-back]')).toHaveAttribute('href', (await way.locator('a').getAttribute('href'))!);
  expect((await storedProgress(page)).lessons[guide]?.lookBack).toEqual({ count: 1, at: expect.any(String) });
  await way.locator('a').click();
  await expect(page.locator('[data-home]')).toBeVisible();
  await expect(box(page)).toBeHidden();
  await nothingOffered(page);
  // Six days later still nothing; eight days after the first look back it is back.
  await page.clock.setSystemTime(T0 + 25 * HOUR + 6 * DAY);
  await nothingOffered(page);
  await page.clock.setSystemTime(T0 + 25 * HOUR + 8 * DAY);
  await page.goto(offerPages.progress);
  await expect(box(page)).toBeVisible();
  await open(page, phone);
  await expect(page).toHaveURL(/check\/#from=progress$/);
  await expect(page.locator('[data-look-back-way]:visible')).toHaveAttribute('data-look-back-way', 'progress');
  expect((await storedProgress(page)).lessons[guide]?.lookBack?.count).toBe(2);
  // The third a month after the second, then never again.
  await page.clock.setSystemTime(T0 + 25 * HOUR + 8 * DAY + 29 * DAY);
  await nothingOffered(page);
  await page.clock.setSystemTime(T0 + 25 * HOUR + 8 * DAY + 31 * DAY);
  await page.goto(offerPages.practice);
  await open(page, phone);
  await expect(page).toHaveURL(/check\/#from=practice$/);
  await expect.poll(async () => (await storedProgress(page)).lessons[guide]?.lookBack?.count).toBe(3);
  await page.clock.setSystemTime(T0 + 400 * DAY);
  for (const code of locales) await nothingOffered(page, code);
  expect(asked.filter((url) => url.includes('from='))).toEqual([]);
});

test('the questions did not load: the look back is not used up; it counts once they are here', async ({ page }) => {
  await page.clock.install({ time: T0 });
  await finishGuide(page);
  await page.clock.setSystemTime(T0 + 2 * DAY);
  const questions = (url: URL) => url.pathname.endsWith(`/lessons/${guide}/check/`);
  await page.route(questions, (route) => route.abort('internetdisconnected'));
  await page.goto(offerPages.progress);
  await link(page)
    .click()
    .catch(() => {});
  await page.unroute(questions);
  await page.goto(offerPages.progress);
  expect((await storedProgress(page)).lessons[guide]?.lookBack).toBeUndefined();
  await expect(box(page)).toBeVisible();
  // Opened another way (a new tab from the link's menu, or its address pasted): counted on arrival.
  const href = (await link(page).getAttribute('href')) ?? '';
  await page.goto(href);
  await expect(page.locator('[data-look-back-way]:visible')).toHaveAttribute('data-look-back-way', 'progress');
  await expect.poll(async () => (await storedProgress(page)).lessons[guide]?.lookBack?.count).toBe(1);
  // Loaded again: still one.
  await page.reload();
  expect((await storedProgress(page)).lessons[guide]?.lookBack?.count).toBe(1);
});

test('"Delete my progress" on My progress takes the look back away at once', async ({ page }) => {
  const t = tIn(config.defaultLocale);
  await page.clock.install({ time: T0 });
  await finishGuide(page);
  await page.clock.setSystemTime(T0 + 2 * DAY);
  await page.goto(offerPages.progress);
  await expect(box(page)).toBeVisible();
  await page.getByRole('button', { name: t('progress.deleteDevice') }).click();
  await page.getByRole('button', { name: t('progress.deleteDeviceYes') }).click();
  await expect(page.locator('[data-status]')).toHaveText(t('progress.deletedDevice'));
  await expect(box(page)).toBeHidden();
});

test('two tabs: opening the look back in one takes it away in the other, and nothing there brings it back', async ({ context, page }) => {
  test.setTimeout(180_000);
  await page.clock.install({ time: T0 });
  await finishGuide(page);
  await page.clock.setSystemTime(T0 + 2 * DAY);
  const other = await context.newPage();
  await page.goto(offerPages.progress);
  await other.goto(offerPages.practice);
  await expect(box(page)).toBeVisible();
  await expect(box(other)).toBeVisible();

  await link(page).click();
  await expect(page).toHaveURL(/check\/#from=progress$/);
  // The other tab hears of it and takes its link away; loaded again, it stays away.
  await expect(box(other)).toBeHidden();
  await other.reload();
  await expect(box(other)).toBeHidden();
  // A change in the other tab (a step opened, the lesson's end page again) writes what is stored now.
  await other.goto(`lessons/${guide}/1/`);
  await other.goto(`lessons/${guide}/done/`);
  await other.goto(offerPages.home);
  await expect(box(other)).toBeHidden();
  expect((await storedProgress(other)).lessons[guide]?.lookBack?.count).toBe(1);
  await other.close();
});

test('a first visit, and a lesson only started: nothing; without JavaScript: nothing either', async ({ browser, page }) => {
  await page.clock.install({ time: T0 });
  await nothingOffered(page);
  await page.goto(`lessons/${guide}/1/`);
  await page.clock.setSystemTime(T0 + 40 * DAY);
  await nothingOffered(page);

  const noJs = await browser.newContext({ javaScriptEnabled: false });
  const plain = await noJs.newPage();
  for (const path of Object.values(offerPages)) {
    await plain.goto(path);
    await expect(box(plain)).toBeHidden();
  }
  await noJs.close();
});

test('with the link in sight, home and My progress pass axe (light and dark)', async ({ page }, info) => {
  test.skip(info.project.name === 'phone', 'one run is enough');
  await page.clock.install({ time: T0 });
  await finishGuide(page);
  await page.clock.setSystemTime(T0 + 2 * DAY);
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    for (const path of Object.values(offerPages)) {
      await page.goto(path);
      await expect(box(page)).toBeVisible();
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .analyze();
      const bad = result.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(bad.map((v) => `${scheme} /${path}: ${v.id} (${v.nodes.map((n) => n.target.join(' ')).join(', ')})`)).toEqual([]);
    }
  }
});

test('home on a laptop: the link under the giant key, in its column; the promises stay beside the title', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  await page.clock.install({ time: T0 });
  await finishGuide(page);
  await page.clock.setSystemTime(T0 + 2 * DAY);
  // Look round 5: the link stood beside the giant key and pushed the promises to a row of their own.
  for (const size of [
    { width: 1280, height: 800 },
    { width: 1366, height: 768 },
    { width: 1024, height: 768 },
  ]) {
    await page.setViewportSize(size);
    await page.goto(offerPages.home);
    await expect(box(page)).toBeVisible();
    const key = (await page.locator('[data-start]').boundingBox())!;
    const title = (await page.locator('[data-home-hero] h1').boundingBox())!;
    const offer = (await box(page).boundingBox())!;
    const promises = (await page.locator('[data-home-promises]').boundingBox())!;
    const at = `${size.width} × ${size.height}`;
    expect(offer.y, `${at}: the link under the giant key`).toBeGreaterThanOrEqual(key.y + key.height);
    expect(Math.abs(offer.x - key.x), `${at}: the link starts where the key does`).toBeLessThan(2);
    const hero = (await page.locator('[data-home-hero]').boundingBox())!;
    expect(offer.y - (hero.y + hero.height), `${at}: the link close under the key's line`).toBeLessThan(10);
    expect(promises.x, `${at}: the promises right of the key`).toBeGreaterThan(key.x + key.width);
    expect(promises.y, `${at}: the promises beside the title, not under the link`).toBeLessThan(title.y + title.height);
  }
});

/**
 * Home's first screen, without scrolling (look round 5, the outside review: the giant key stood half
 * off it at 1024 × 768 and 320 × 612, the look back's link at 1366 × 768): at the review's sizes and
 * each 24 or 44px taller or lower after it opened, in every language, the giant key is whole on it;
 * on a laptop the look back's link too, under it.
 */
test("home's first screen: the giant key whole at every size, a laptop's look back too", async ({ browser }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  test.setTimeout(180_000);
  const wrong: string[] = [];
  const sizes = [
    [320, 568],
    [360, 740],
    [412, 839],
    [768, 1024],
    [1024, 768],
    [1280, 800],
    [1366, 768],
  ] as const;
  for (const due of [false, true]) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.clock.install({ time: T0 });
    if (due) {
      await finishGuide(page);
      await page.clock.setSystemTime(T0 + 2 * DAY);
    }
    for (const [width, height] of sizes)
      for (const code of locales)
        for (const by of [0, -44, -24, 24, 44]) {
          await page.setViewportSize({ width, height });
          await page.goto(at(code, offerPages.home));
          await page.evaluate(() => document.fonts.ready);
          // No wait after it: the home page has no resize script, and reading a box lays the page out at the new height.
          if (by) await page.setViewportSize({ width, height: height + by });
          const h = height + by;
          const where = `${code} ${width} × ${h}${due ? ', a look back due' : ''}`;
          const key = (await page.locator('[data-start]').boundingBox())!;
          if (key.y + key.height > h + 0.5) wrong.push(`${where}: the giant key at ${Math.round(key.y)}-${Math.round(key.y + key.height)}`);
          if (due && width >= 1024) {
            await expect(link(page)).toBeVisible();
            const offer = (await link(page).boundingBox())!;
            if (offer.y + offer.height > h + 0.5)
              wrong.push(`${where}: the look back's link at ${Math.round(offer.y)}-${Math.round(offer.y + offer.height)}`);
          }
        }
    await context.close();
  }
  expect(wrong).toEqual([]);
});
