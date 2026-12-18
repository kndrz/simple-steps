/**
 * A lesson's first page starts with Start (docs/DESIGN.md, "Lesson, first page"): the giant key to
 * the steps ("Show me step by step", "Continue from step n") stands whole on the first screen of a
 * 390 x 844 phone in every language and starts on the first screen of a 360 x 640 one (a key's
 * height of it in sight, under a five-line title too), before the short version, which follows right under it with its
 * "Explain it simply" key: the answer and the comparison stay one press away. A lesson that asks
 * for the device first keeps the short version above the question (nobody has to choose to read it).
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

test('a lesson that asks for the device keeps the short version above the question', async ({ page }) => {
  const asks = builtPages().find((p) => /^lessons\/[^/]+\/$/.test(p) && html(p).includes('data-device-pick'));
  test.skip(!asks, 'no lesson asks for the device on its first page');
  await page.goto(asks!);
  expect((await page.locator('.short').boundingBox())!.y).toBeLessThan((await page.locator('[data-device-pick]').boundingBox())!.y);
  await expect(page.locator('[data-go]')).toHaveCount(0);
});

test('a lesson that opens with its Try it (practiceFirst) says so on its key, and the key opens the practice', async ({ page }) => {
  const first = covers.find((p) => /^lessons\/[^/]+\/$/.test(p) && html(p).includes(`>${t('lessons.tryFirst')}</a>`));
  test.skip(!first, 'no lesson opens with its Try it');
  await page.goto(first!);
  await page.getByRole('link', { name: t('lessons.tryFirst') }).click();
  await expect(page).toHaveURL(/\/1\/$/);
  await expect(page.locator('.player-media [data-try]')).toBeVisible();
});
