/**
 * A lesson's first page starts with Start (docs/DESIGN.md, "Lesson, first page"): the giant key to
 * the steps ("Show me step by step", "Continue from step n") stands whole on the first screen of a
 * 390 x 844 phone in every language and starts on the first screen of a 360 x 640 one (a key's
 * height of it in sight, under a five-line title too), before the short version, which follows right under it with its
 * "Explain it simply" key: the answer and the comparison stay one press away. A lesson that asks
 * for the device asks where the Start key stands, the short version right under the question.
 */
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { builtPages, t } from './helpers';

const html = (p: string) => readFileSync(`dist/${p}index.html`, 'utf8');
/** Every lesson's first page with the giant key: /lessons/<id>/ and a device's /lessons/<id>/<device>/, in every language. */
const covers = builtPages().filter(
  (p) => /^(?:[a-z-]+\/)?lessons\/[^/]+\/(?:[a-z]+\/)?$/.test(p) && html(p).includes('data-cover=') && html(p).includes('data-go'),
);

/** A key is pressable from 64 px in sight (AGENTS.md, Accessibility). */
const KEY = 64;

test('the Start key stands on the first screen of a phone, before the short version, on every lesson', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'a phone size');
  test.setTimeout(30_000 + covers.length * 3_000);
  expect(covers.length).toBeGreaterThan(10);
  const misses: string[] = [];
  // Whole on a 390 x 844 phone; on a 360 x 640 one at least a key's height of it in sight.
  for (const [width, height, whole] of [
    [390, 844, true],
    [360, 640, false],
  ] as const) {
    await page.setViewportSize({ width, height });
    for (const p of covers) {
      await page.goto(p);
      const key = (await page.locator('[data-go]').boundingBox())!;
      const short = (await page.locator('.short').boundingBox())!;
      const end = whole ? key.y + key.height : key.y + KEY;
      if (key.y < 0 || end > height)
        misses.push(`${width}x${height} ${p}: the Start key at ${Math.round(key.y)}-${Math.round(key.y + key.height)}`);
      if (short.y < key.y + key.height) misses.push(`${p}: the short version starts at ${Math.round(short.y)}, above the end of the key`);
      if (
        html(p).includes('data-explain') &&
        !(await page.locator('.short [data-explain-open], .short details[data-explain] > summary').count())
      )
        misses.push(`${p}: no "Explain it simply" key in the short version`);
    }
  }
  expect(misses).toEqual([]);
});

test('a lesson that asks for the device asks on the first screen of a phone, before the short version', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'a phone size');
  const asks = builtPages().filter((p) => /^(?:[a-z-]+\/)?lessons\/[^/]+\/$/.test(p) && html(p).includes('data-device-pick'));
  test.skip(!asks.length, 'no lesson asks for the device on its first page');
  await page.setViewportSize({ width: 360, height: 640 });
  const misses: string[] = [];
  // Pages that are walked one by one: more of them than a test's own time is meant for.
  test.setTimeout(30_000 + asks.length * 3_000);
  for (const p of asks) {
    await page.goto(p);
    const first = (await page.locator('[data-device-pick] a').first().boundingBox())!;
    if (first.y < 0 || first.y + KEY > 640) misses.push(`${p}: the first device at ${Math.round(first.y)}`);
    if ((await page.locator('.short').boundingBox())!.y < first.y) misses.push(`${p}: the short version above the question`);
    if (await page.locator('[data-go]').count()) misses.push(`${p}: a Start key besides the question`);
  }
  expect(misses).toEqual([]);
});

test('a lesson that opens with its Try it (practiceFirst) says so on its key, and the key opens the practice', async ({ page }) => {
  const first = covers.find((p) => /^lessons\/[^/]+\/$/.test(p) && html(p).includes(`>${t('lessons.tryFirst')}</a>`));
  test.skip(!first, 'no lesson opens with its Try it');
  await page.goto(first!);
  await page.getByRole('link', { name: t('lessons.tryFirst') }).click();
  await expect(page).toHaveURL(/\/1\/$/);
  await expect(page.locator('.player-media [data-try]')).toBeVisible();
});

test("a lesson for every device asks on its first page too, and the question on a step's address is a step of the lesson", async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'phone', 'a phone size');
  await page.setViewportSize({ width: 360, height: 640 });
  // Lesson 0 has the same first steps on every device, yet its first page asks: no Start key.
  await page.goto('lessons/00-how-to-use/');
  await expect(page.locator('[data-device-pick] a').first()).toBeInViewport();
  await expect(page.locator('[data-go]')).toHaveCount(0);
  // Its step 8 without a device (an old link): the stones, "Stuck?" and Back to step 7, as on a step.
  await page.goto('lessons/00-how-to-use/8/');
  await expect(page.locator('.player-bar [data-help-open]')).toBeVisible();
  await expect(page.locator('.step-progress .step-count')).toHaveText(t('player.stepOf', { n: 8, total: 8 }));
  await expect(page.locator('.step-progress [data-stone]')).toHaveCount(8);
  await expect(page.locator('a[rel="prev"]')).toHaveAttribute('href', /\/lessons\/00-how-to-use\/7\/$/);
  await expect(page.locator('a[rel="next"]')).toHaveCount(0);
  // Every device fits the width of a 360 phone.
  for (const box of await page.locator('[data-device-question] a').evaluateAll((as) => as.map((a) => a.getBoundingClientRect().right)))
    expect(box).toBeLessThanOrEqual(360);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.locator('.player-bar [data-help-open]').click();
  await expect(page.locator('#help')).toBeInViewport();
});
