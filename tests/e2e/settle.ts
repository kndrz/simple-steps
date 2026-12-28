import type { Page } from '@playwright/test';

/**
 * Waits for the page instead of the clock: a fixed sleep is too short on a busy runner (a flaky
 * Gate) and too long everywhere else.
 */

/** `n` frames drawn: what the page's scripts changed in the last one is laid out and painted. */
export const frames = (page: Page, n = 2) =>
  page.evaluate(
    (n) =>
      new Promise<void>((done) => {
        const tick = (left: number) => (left ? requestAnimationFrame(() => tick(left - 1)) : done());
        tick(n);
      }),
    n,
  );

/**
 * The step as it opens, settled: the fonts in, the scripts that wait for them run (fit.ts, try-it.ts
 * fit again on `document.fonts.ready`, registered before this one), and the frames after.
 */
export async function opened(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  await frames(page, 3);
}

/** The text made twice as big, and the step fitted again (fit.ts sees it at the next frame). The site's root is
 * already 125% (20px, base.css): twice as big is 250% (40px); 200% would be only 1.6 times. */
export async function textTwiceAsBig(page: Page) {
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '250%';
  });
  await frames(page, 3);
}

const SETTLED = '__settledAfterResize';

/**
 * The window set to `size`, then settled. A small change of height refits once it stops for 150ms
 * (src/scripts/fit.ts and try-it.ts, each a `resize` listener added as the page opened). This
 * listener, added later, waits a little longer after the same last `resize`, so its timer runs after
 * theirs whatever the machine's speed; then two frames lay out what they changed.
 */
export async function resizeTo(page: Page, size: { width: number; height: number }) {
  const now = page.viewportSize();
  if (now && now.width === size.width && now.height === size.height) return;
  await page.evaluate((key) => {
    (window as unknown as Record<string, Promise<void>>)[key] = new Promise<void>((done) => {
      let wait = 0;
      const settled = () => requestAnimationFrame(() => requestAnimationFrame(() => done()));
      window.addEventListener('resize', () => {
        window.clearTimeout(wait);
        wait = window.setTimeout(settled, 200);
      });
    });
  }, SETTLED);
  await page.setViewportSize(size);
  await page.evaluate((key) => (window as unknown as Record<string, Promise<void>>)[key], SETTLED);
}
