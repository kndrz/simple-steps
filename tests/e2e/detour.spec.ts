import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { builtPages } from './helpers';

/** A step can send the learner to learn a skill, and bring them back to that very step (src/scripts/detour.ts). */
const STEP = 'lessons/26-buy-cinema-ticket/3/';
const kept = () => Object.keys(sessionStorage).filter((k) => k.endsWith(':detour'));

test('the detour key leads to the lesson, and its end back to the same step', async ({ page }) => {
  await page.goto(STEP);
  await page.locator('[data-detour]').click();
  await expect(page).toHaveURL(/31-take-screenshot/);
  await expect(page.locator('[data-detour-back]')).toBeVisible();
  await page.goto('lessons/31-take-screenshot/android/done/');
  await page.locator('[data-detour-back] a').click();
  await expect(page).toHaveURL(new RegExp(`${STEP}$`));
  await expect.poll(() => page.evaluate(kept)).toEqual([]);
});

test('nobody who came by themselves sees a way back', async ({ page }) => {
  await page.goto('lessons/31-take-screenshot/android/1/');
  await expect(page.locator('[data-detour-back]')).toBeHidden();
});

test('a detour left for another lesson is forgotten', async ({ page }) => {
  await page.goto(STEP);
  await page.locator('[data-detour]').click();
  await page.goto('lessons/01-email/');
  // The step's script forgets it once it runs: the address changes first (a slow phone read it before).
  await expect.poll(() => page.evaluate(kept)).toEqual([]);
  await page.goto('lessons/31-take-screenshot/android/1/');
  await expect(page.locator('[data-detour-back]')).toBeHidden();
});

test('on a detour the last step goes straight back, after the learner sees their own screenshot', async ({ page }) => {
  await page.goto(STEP);
  await page.locator('[data-detour]').click();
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

/**
 * The detour key stands right under the step's words, before the Copy and Open keys (live review
 * 2026-12-24, F7): after the Open key it stood under Back / Next at 360 × 640, and a learner who
 * could not take a screenshot left for the site without seeing it. Every step with a detour, in
 * every language; on the review's step it starts above Back / Next.
 */
test("the detour key stands right under the step's words, before the Copy and Open keys", async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'phone size');
  await page.setViewportSize({ width: 360, height: 640 });
  const steps = builtPages().filter(
    (p) => /lessons\/[^/]+\/(?:[^/]+\/)?\d+\/$/.test(p) && readFileSync(`dist/${p}index.html`, 'utf8').includes('class="detour"'),
  );
  expect(steps).toContain(STEP);
  test.setTimeout(30_000 + steps.length * 3_000);
  const misses: string[] = [];
  for (const path of steps) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const found = await page.evaluate(() => {
      const say = document.querySelector('.player-say')!;
      const detour = say.querySelector<HTMLElement>(':scope > .detour');
      if (!detour) return 'no detour key in the step’s words';
      const before = detour.previousElementSibling;
      if (!before?.matches('.step-text')) return `the detour key follows .${before?.classList[0] ?? 'nothing'}, not the step's words`;
      const key = detour.querySelector('a, button')!.getBoundingClientRect();
      const first = say.querySelector(':is([data-prompt-copy]:not([hidden]), [data-open])');
      if (first && first.getBoundingClientRect().top < key.top) return 'the detour key stands under the Copy or Open key';
      return { top: key.top, keys: document.querySelector('.player-nav')!.getBoundingClientRect().top };
    });
    if (typeof found === 'string') misses.push(`${path}: ${found}`);
    else if (path === STEP && found.top > found.keys - 12)
      misses.push(`${path}: the detour key starts at ${Math.round(found.top)}, under Back / Next at ${Math.round(found.keys)}`);
  }
  expect(misses).toEqual([]);
});
