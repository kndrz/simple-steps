/**
 * The start flow on a phone (docs/DESIGN.md, "Start flow"; decision 014): from home, "Start here", three
 * questions and "Start the first lesson" reach step 1 of a lesson in five presses, in every language, on a
 * 320 × 568, 360 × 740 and 390 × 844 phone. On each question page the question and its first answer stand
 * on the first screen, nothing scrolled; on the answer page, the key to the first lesson does. Each press is
 * a finger at the middle of what is pressed (a touch, not a click on the element), so whatever lies over it
 * would take the press instead and the test fails.
 */
import { expect, type Locator, type Page, test } from '@playwright/test';
import { config } from './helpers';

const SIZES = [
  [320, 568],
  [360, 740],
  [390, 844],
] as const;
const home = (lang: string) => (lang === config.defaultLocale ? '' : `${lang}/`);

/** Empty when the element stands whole on the first screen and is the top thing at its middle; else what is wrong. */
async function onFirstScreen(target: Locator): Promise<string> {
  return target.evaluate((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < -0.5 || r.bottom > window.innerHeight + 0.5)
      return `at ${Math.round(r.top)}…${Math.round(r.bottom)}px of ${window.innerHeight}px`;
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return hit && (el === hit || el.contains(hit)) ? '' : `covered at its middle by ${hit?.tagName.toLowerCase()}.${hit?.className}`;
  });
}

async function press(page: Page, target: Locator) {
  const from = page.url();
  const box = (await target.boundingBox())!;
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForURL((url) => url.href !== from);
  await page.waitForLoadState('domcontentloaded');
}

for (const lang of config.locales) {
  test(`${lang}: home, "Start here", three answers, the first lesson's step 1, at 320, 360 and 390 px`, async ({ page }, info) => {
    test.skip(info.project.name !== 'phone', 'phone sizes, set here');
    for (const [width, height] of SIZES) {
      const at = `${lang} ${width}x${height}`;
      await page.setViewportSize({ width, height });
      await page.goto(home(lang));
      // A newcomer each time: the step opened at the size before would turn the key into "Continue".
      await page.evaluate(() => localStorage.clear());
      await page.reload();
      const start = page.locator('main [data-start]');
      expect(await onFirstScreen(start), `${at}: "Start here"`).toBe('');
      await press(page, start);
      for (const n of [1, 2, 3]) {
        await expect(page.locator(`[data-start-flow="${n}"]`), at).toHaveCount(1);
        expect(await page.evaluate(() => window.scrollY), `${at}: question ${n} scrolled`).toBe(0);
        expect(await onFirstScreen(page.locator('main h1')), `${at}: question ${n}`).toBe('');
        const first = page.locator('main .choice').first();
        expect(await onFirstScreen(first), `${at}: question ${n}, its first answer`).toBe('');
        await press(page, first);
      }
      const go = page.locator('[data-start-go]');
      expect(await onFirstScreen(go), `${at}: "Start the first lesson"`).toBe('');
      await press(page, go);
      expect(page.url(), at).toMatch(/\/lessons\/[^/]+\/1\/$/);
    }
  });
}
