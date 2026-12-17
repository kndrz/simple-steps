/**
 * One way back that always works (docs/LESSONS.md "Doing it on the same device", docs/DESIGN.md
 * "Lesson player"). The "Open …" key opens the website in a new tab; Back only closes that tab
 * right after opening, so every step that goes on in that tab says the way that works after any
 * number of pages, under its title: "Back to this lesson: press ⧉ at the top right, then this
 * lesson's tab" (src/components/WayBack.astro, src/lib/come-back.ts › wayBackLines). "Not back
 * here? Show me how" opens the drawing of that way over the step: the lesson's address stays.
 * On a "Try it" step the Open key comes once the practice is finished, in sight under "Practice
 * finished", and it is the amber key until it is pressed. The tab's name starts with the site's
 * name and the step, so the learner can find the lesson's tab among the others.
 * Nothing leaves the test machine: the outside websites are answered by a stand-in page.
 */
import { readFileSync } from 'node:fs';
import { expect, type Page, test } from '@playwright/test';
import { doFirst, ready, tasksOf } from './practice-helpers';
import { agents, builtPages, config, shownWays, standIn, t } from './helpers';

const others = (config.locales as string[]).filter((l) => l !== config.defaultLocale);
const ownLanguage = (p: string) => !others.some((o) => p.startsWith(`${o}/`));
const html = (p: string) => readFileSync(`dist/${p}index.html`, 'utf8');
/** A line under a step's title (not the one under the Open key, which has the class open-back too). */
const lineOf = (kind: string) => new RegExp(`<p class="way-back" [^>]*data-way-back="${kind}"`);
const steps = () => builtPages().filter((p) => ownLanguage(p) && /^lessons\/[^/]+\/\d+\/$/.test(p));

/** A step with the Open key on its first screen whose next step goes on in the opened tab. */
function openThenTab(): { open: string; next: string } | undefined {
  for (const p of steps()) {
    if (!/class="player-head"[\s\S]*data-open[\s>]/.test(html(p).split('class="player-body"')[0] ?? '')) continue;
    const next = p.replace(/(\d+)\/$/, (_, n) => `${Number(n) + 1}/`);
    try {
      if (lineOf('tab').test(html(next))) return { open: p, next };
    } catch {
      /* the last step */
    }
  }
  return undefined;
}

/** The words of a way back as the default locale writes them, with the key's name for {icon}. */
const written = (key: string, device: string) =>
  t(key)
    .replace('{icon}', `[${device === 'any' || device === 'computer' ? '' : t(`wayBack.icon.${device}`)}]`)
    .replace(/\s+/g, ' ')
    .trim();

test('open, two pages further in the new tab, back to the lesson: its next step says the way back by its tabs, on each device', async ({
  browser,
}, info) => {
  test.skip(info.project.name !== 'phone', 'one run: each device has its own browser here');
  const found = openThenTab();
  test.skip(!found, 'no step goes on in the tab its Open key opened');
  for (const [family, userAgent] of Object.entries(agents)) {
    const context = await browser.newContext({ userAgent, viewport: { width: 375, height: 667 } });
    await standIn(context);
    const page = await context.newPage();
    await page.goto(found!.open);
    const lesson = page.url();
    const [site] = await Promise.all([context.waitForEvent('page'), page.locator('[data-open]').click()]);
    await site.waitForLoadState();
    const opened = site.url();
    // The learner goes on in the new tab: two more pages (signing in, then the inbox).
    await site.goto(new URL('/one', opened).href);
    await site.goto(new URL('/two', opened).href);
    expect(page.url(), family).toBe(lesson);
    // Back in that tab walks back through those pages, then stops: it never reaches the lesson.
    await site.goBack();
    await site.goBack();
    expect(site.url(), family).toBe(opened);
    expect(await site.goBack(), `${family}: Back in the new tab has nowhere further to go`).toBeNull();
    // The way that works: the lesson's own tab. Its next step says it under the title.
    await page.bringToFront();
    await page.locator('.player-nav a[rel="next"]').click();
    await expect(page).toHaveURL(new RegExp(`${found!.next}$`));
    const line = page.locator('.player-head > [data-way-back="tab"]');
    await expect(line, family).toBeVisible();
    await expect(line.locator('strong')).toHaveText(t('wayBack.tab.label'));
    expect(await shownWays(page, '.player-head > [data-way-back="tab"]'), family).toEqual([
      { device: family, words: written(`wayBack.tab.${family}`, family) },
    ]);
    // Above the picture and the text: read before the learner goes to the other tab.
    const box = (await line.boundingBox())!;
    expect(box.y + box.height, family).toBeLessThanOrEqual((await page.locator('.step-text').boundingBox())!.y + 1);
    await context.close();
  }
});

test('a step done in another app says the way back from the app under its title', async ({ browser }, info) => {
  test.skip(info.project.name !== 'phone', 'one run: each device has its own browser here');
  const step = steps().find((p) => lineOf('app').test(html(p)));
  test.skip(!step, 'no step is done in another app');
  for (const [family, userAgent] of Object.entries(agents)) {
    const context = await browser.newContext({ userAgent });
    const page = await context.newPage();
    await page.goto(step!);
    await expect(page.locator('.player-head > [data-way-back="app"] strong'), family).toHaveText(t('wayBack.app.label'));
    expect(await shownWays(page, '.player-head > [data-way-back="app"]'), family).toEqual([
      { device: family, words: written(`wayBack.app.${family}`, family) },
    ]);
    await context.close();
  }
});

test('"Not back here? Show me how" opens over the step, the drawing for this device; the address stays', async ({ page }) => {
  const step = steps().find((p) => lineOf('tab').test(html(p)));
  test.skip(!step, 'no step goes on in an opened tab');
  await page.goto(step!);
  const lesson = page.url();
  const key = page.getByRole('button', { name: t('wayBack.how.open') });
  await key.click();
  const panel = page.getByRole('dialog', { name: t('wayBack.how.title') });
  await expect(panel).toBeVisible();
  expect(page.url()).toBe(lesson);
  await expect(panel.locator('h2')).toBeFocused();
  // This browser's device only (Pixel 7: Android; Desktop Chrome: a computer), its lines numbered like the drawing.
  const family = test.info().project.name === 'phone' ? 'android' : 'computer';
  const way = panel.locator('.way-back-device:visible');
  await expect(way).toHaveCount(1);
  await expect(way).toHaveAttribute('data-for', family);
  await expect(way.locator('img.way-back-drawing')).toBeVisible();
  const lines = await way.locator('.way-back-lines li').allInnerTexts();
  expect(lines.length).toBeGreaterThan(0);
  expect(lines).toEqual(lines.map((_, i) => t(`wayBack.how.${family}.${i + 1}`)));
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  await expect(key).toBeFocused();
  expect(page.url()).toBe(lesson);
});

test('without JavaScript, "Show me how" opens under its key with every device\'s way; the address stays', async ({ browser }, info) => {
  test.skip(info.project.name !== 'phone', 'one run');
  const step = steps().find((p) => lineOf('tab').test(html(p)));
  test.skip(!step, 'no step goes on in an opened tab');
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(step!);
  const lesson = page.url();
  await page.locator('details[data-way-back-how] > summary').click();
  const ways = page.locator('details[data-way-back-how] .way-back-device');
  await expect(ways).toHaveCount(Object.keys(agents).length);
  for (const way of await ways.all()) await expect(way).toBeVisible();
  expect(page.url()).toBe(lesson);
  await context.close();
});

/** Finish the step's practice, the way a learner does. */
async function finishPractice(page: Page) {
  await ready(page);
  const tasks = await tasksOf(page);
  await doFirst(page, tasks, tasks.length);
  await expect(page.locator('[data-try-open]')).toBeVisible();
}

for (const size of [
  { width: 320, height: 568 },
  { width: 375, height: 667 },
]) {
  test(`${size.width}x${size.height}: once Try it is finished, its Open key stands in sight above Back / Next, amber until pressed`, async ({
    page,
    context,
  }, info) => {
    test.skip(info.project.name !== 'phone', 'phone sizes');
    const step = steps().find((p) => html(p).includes('data-try-data') && html(p).includes('data-open'));
    test.skip(!step, 'no Try it step opens a website');
    await standIn(context);
    await page.setViewportSize(size);
    await page.goto(step!);
    const next = page.locator('.player-nav a[rel="next"]');
    await finishPractice(page);
    const key = page.locator('[data-try-open] [data-open]');
    await expect(key).toBeFocused();
    // Whole, on the screen, above the bar with Back / Next.
    const box = (await key.boundingBox())!;
    const bar = (await page.locator('.player-nav').boundingBox())!;
    expect(box.y, 'the Open key starts on the screen').toBeGreaterThanOrEqual(0);
    expect(box.y + box.height, `the Open key ends above Back / Next (${Math.round(bar.y)})`).toBeLessThanOrEqual(bar.y);
    // Its way back stands with it.
    await expect(page.locator('[data-try-open] .open-back')).toBeVisible();
    // The Open key is the amber one, "I did it, next" waits; once pressed, the main key leads.
    await expect(key).not.toHaveClass(/button-secondary/);
    await expect(next).toHaveClass(/button-secondary/);
    const [site] = await Promise.all([context.waitForEvent('page'), key.click()]);
    await site.close();
    await expect(next).not.toHaveClass(/button-secondary/);
    await expect(key).toHaveClass(/button-secondary/);
  });
}

test("a step's tab is named after the site and the step first, then the lesson", async ({ page }) => {
  const step = steps().find((p) => /\/2\/$/.test(p));
  test.skip(!step, 'no lesson has two steps');
  await page.goto(step!);
  const total = Number((await page.locator('.step-count').innerText()).match(/(\d+)\D*$/)![1]);
  const site = config.siteName[config.defaultLocale]!;
  const start = t('player.tabTitle', { site, n: 2, total, lesson: '' }).trim();
  expect((await page.title()).startsWith(start), `"${await page.title()}" starts with "${start}"`).toBe(true);
});

test("the device question on a step's address is named like that step (lesson 0 asks on its way-back step)", async ({ page }) => {
  const question = steps().find((p) => html(p).includes('data-device-question'));
  test.skip(!question, 'no lesson asks for the device on a step');
  await page.goto(question!);
  const site = config.siteName[config.defaultLocale]!;
  const n = Number(question!.match(/(\d+)\/$/)![1]);
  // The device's own version of the step: its place on the first device's link.
  await page.locator('[data-device-question] a').first().click();
  const total = Number((await page.locator('.step-count').innerText()).match(/(\d+)\D*$/)![1]);
  const place = Number((await page.locator('.step-count').innerText()).match(/(\d+)/)![1]);
  await page.goBack();
  const start = t('player.tabTitle', { site, n: place, total, lesson: '' }).trim();
  expect((await page.title()).startsWith(start), `step ${n}: "${await page.title()}" starts with "${start}"`).toBe(true);
});
