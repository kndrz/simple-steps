/**
 * A first right answer within a minute (docs/DESIGN.md, "Home"; decision 010). From home, "Start
 * here" opens a practice task at once (site.config.yaml › start.first, src/lib/start.ts), and the
 * learner sees "Right." after:
 * - at most 2 presses on the site's own keys, plus the task itself,
 * - with the task's words and what it asks to press on the first screen, nothing scrolled,
 * - in under 60 s of scripted time,
 * on a 320 × 568, 360 × 740 and 390 × 844 phone, in every language of the site. With the text twice
 * as big the page may scroll, but what the task asks to press never hides under Back / Next.
 * The task is pressed with a finger at its middle (a touch at that point, not a click on the
 * element), so whatever lies over it would take the press instead and the test fails.
 */
import { readFileSync } from 'node:fs';
import { expect, type Locator, type Page, test } from '@playwright/test';
import { config } from './helpers';
import { feedback, input, part, ready, type TaskData, taskOffView, tasksOf } from './practice-helpers';

const SIZES = [
  [320, 568],
  [360, 740],
  [390, 844],
] as const;
/** The site's own keys a newcomer may press before the task (decision 010: "Start here", then at most one more: "Before you start", decision 013). */
const MAX_PRESSES = 2;
const MINUTE = 60_000;

const words = (lang: string, key: string): string =>
  key.split('.').reduce((o: any, k) => o?.[k], JSON.parse(readFileSync(`locales/${lang}.json`, 'utf8'))) as string;
const home = (lang: string) => (lang === config.defaultLocale ? '' : `${lang}/`);
const firstTry = readFileSync('dist/welcome/index.html', 'utf8').match(/href="[^"]*\/lessons\/([^/"]+)\/1\/"[^>]*\sdata-welcome-go\b/)?.[1];

/** What the task asks to press: a part of the screen, our field (to type into), or the right answer. */
function targetOf(page: Page, task: TaskData): Locator {
  if (task.do === 'tap') return part(page, task.target[0]!);
  if (task.do === 'type') return input(page);
  return page.locator('[data-try-options]:visible [data-right]').first();
}

/** From home to the first practice task by the site's own keys: how many were pressed. */
async function toFirstTask(page: Page, lang: string): Promise<number> {
  await page.goto(home(lang));
  let presses = 0;
  while (!(await page.locator('[data-try]').count()) && presses <= MAX_PRESSES) {
    // The page's one big key: "Start here" on home, "Start the first task" on "Before you start".
    const key = page.locator('main .button-giant').first();
    const from = page.url();
    await key.tap();
    presses++;
    // A tap does not wait for the page it opens: wait for the address to change, then for its HTML.
    await page.waitForURL((url) => url.href !== from);
    await page.waitForLoadState('domcontentloaded');
  }
  return presses;
}

/** Where the Back / Next keys start (stuck to the bottom of a phone's screen), or the screen's end. */
const keysTop = (page: Page) =>
  page.evaluate(() => {
    const nav = document.querySelector<HTMLElement>('.player-nav');
    const stuck = nav && ['sticky', 'fixed'].includes(getComputedStyle(nav).position);
    return stuck ? Math.min(nav.getBoundingClientRect().top, window.innerHeight) : window.innerHeight;
  });

/** Empty when the element stands whole on the screen above the keys and is the top thing at its middle; else what is wrong. */
async function inSight(page: Page, target: Locator): Promise<string> {
  const top = await keysTop(page);
  return target.evaluate((el, keys) => {
    const r = el.getBoundingClientRect();
    if (r.top < -0.5 || r.bottom > keys + 0.5)
      return `at ${Math.round(r.top)}…${Math.round(r.bottom)}px, the room above the keys is 0…${Math.round(keys)}px`;
    if (getComputedStyle(el).visibility !== 'visible') return 'not shown (visibility)';
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return hit && (el === hit || el.contains(hit)) ? '' : `covered at its middle by ${hit?.tagName.toLowerCase()}.${hit?.className}`;
  }, top);
}

/** Do the task right, the way a learner does: a finger on what it asks to press, or the words typed. */
async function doTask(page: Page, task: TaskData, target: Locator) {
  if (task.do === 'type') {
    await target.fill(task.accept[0]!);
    await target.press('Enter');
    return;
  }
  const box = (await target.boundingBox())!;
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
}

/** Scroll as little as a learner would to bring the element whole above the keys (text twice as big). */
async function scrollTo(page: Page, target: Locator) {
  const top = await keysTop(page);
  await target.evaluate((el, keys) => {
    const r = el.getBoundingClientRect();
    if (r.bottom > keys) window.scrollBy(0, r.bottom - keys + 8);
    else if (r.top < 0) window.scrollBy(0, r.top - 8);
  }, top);
  // The step shows what was waiting under the keys once the page scrolls (src/scripts/try-it.ts).
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
}

test.describe('a first right answer within a minute of "Start here"', () => {
  test.skip(!firstTry, '"Start here" opens no practice on this site (no lesson with practiceFirst: true)');

  for (const lang of config.locales) {
    test(`${lang}: home, "Start here", the first task, "Right." at 320, 360 and 390 px, nothing scrolled`, async ({ page }, info) => {
      test.skip(info.project.name !== 'phone', 'phone sizes, set here');
      for (const [width, height] of SIZES) {
        const at = `${lang} ${width}x${height}`;
        await page.setViewportSize({ width, height });
        const started = Date.now();
        const presses = await toFirstTask(page, lang);
        expect(presses, `${at}: the site's keys pressed before the task`).toBeLessThanOrEqual(MAX_PRESSES);
        if (config.start?.first) expect(page.url(), at).toMatch(new RegExp(`/lessons/${config.start.first}/1/$`));
        await ready(page);
        const [task] = await tasksOf(page);
        expect(await page.evaluate(() => window.scrollY), `${at}: scrolled before the task`).toBe(0);
        expect(await taskOffView(page), `${at}: the task's words`).toBe('');
        const target = targetOf(page, task!);
        expect(await inSight(page, target), `${at}: what the task asks to press`).toBe('');
        await doTask(page, task!, target);
        await expect(feedback(page), at).toContainText(words(lang, 'practice.right'));
        await expect(feedback(page), at).toBeInViewport();
        expect(Date.now() - started, `${at}: from home to "Right." (ms)`).toBeLessThan(MINUTE);
      }
    });

    test(`${lang}: the same walk with the text twice as big may scroll, never with the task under Back / Next`, async ({ page }, info) => {
      test.skip(info.project.name !== 'phone', 'phone sizes, set here');
      // The text twice as big (the site's 20px root at 40px, as tests/e2e/a11y.spec.ts does it on a
      // phone), set before the page is drawn, as a learner has it set.
      await page.addInitScript(() => {
        new MutationObserver((_, watch) => {
          if (!document.documentElement) return;
          document.documentElement.style.fontSize = '250%';
          watch.disconnect();
        }).observe(document, { childList: true });
      });
      for (const [width, height] of SIZES) {
        const at = `${lang} ${width}x${height}, text twice as big`;
        await page.setViewportSize({ width, height });
        const started = Date.now();
        expect(await toFirstTask(page, lang), at).toBeLessThanOrEqual(MAX_PRESSES);
        await ready(page);
        const [task] = await tasksOf(page);
        const asks = page.locator(task!.do === 'type' ? '[data-try-type-ask]' : '[data-try-ask]').first();
        await scrollTo(page, asks);
        expect(await inSight(page, asks), `${at}: the task's words`).toBe('');
        const target = targetOf(page, task!);
        await scrollTo(page, target);
        expect(await inSight(page, target), `${at}: what the task asks to press`).toBe('');
        await doTask(page, task!, target);
        await expect(feedback(page), at).toContainText(words(lang, 'practice.right'));
        expect(Date.now() - started, `${at}: from home to "Right." (ms)`).toBeLessThan(MINUTE);
      }
    });
  }
});
