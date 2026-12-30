/**
 * Larger text as people set it (a phone's "large" text, 1.4 times, and twice as big): no icon that is
 * hidden at the usual size shows. A quiz answer's tick or cross waits until it is opened, Copy's
 * "copied" tick until it has copied, the video's Pause until it plays (design council, access 1: in
 * a narrow column a rule for keys' icons outweighed the rules that hide them, and with the text
 * 1.34 times bigger every answer showed whether it was right).
 */
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { builtPages, inScope } from './helpers';

/** The first built page whose HTML holds the marker: a question page, a step with Copy, one with a video. */
function firstWith(marker: string): string | undefined {
  return builtPages()
    .filter((p) => /(^|\/)lessons\//.test(p))
    .filter(inScope)
    .find((p) => readFileSync(`dist/${p}index.html`, 'utf8').includes(marker));
}

const pages = [...new Set(['class="check-answer"', 'data-prompt', 'data-video-toggle'].map(firstWith))].filter(
  (p): p is string => p !== undefined,
);

test.beforeEach(() => {
  test.skip(test.info().project.name !== 'phone', 'a phone, where the column gets narrow');
});

for (const path of pages) {
  test(`/${path}: with larger text no hidden icon shows`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(path);
    const shown = () => page.evaluate(() => [...document.querySelectorAll('body svg.icon')].map((el) => el.getClientRects().length > 0));
    const usual = await shown();
    for (const size of [1.4, 2]) {
      await page.evaluate((s) => (document.documentElement.style.fontSize = `${s * 100}%`), size);
      await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
      const big = await shown();
      const appeared = await page.evaluate(
        (which) =>
          which.map((i) => {
            const el = document.querySelectorAll('body svg.icon')[i];
            const key = el?.closest('button, a, summary');
            return `icon ${i} in "${(key?.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 40)}"`;
          }),
        big.flatMap((on, i) => (on && !usual[i] ? [i] : [])),
      );
      expect(appeared, `text ${size} times bigger`).toEqual([]);
    }
  });
}
