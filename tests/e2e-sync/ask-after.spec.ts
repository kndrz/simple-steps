/**
 * Ask after, never before (decision 010; docs/DESIGN.md, "Home"). With "save my progress" on, a
 * newcomer meets no offer to save by email on the way to a first lesson's end page: not on home,
 * the start question, "Before you start", the lesson's first page or any of its steps, practice and questions included. The offer
 * waits on My progress. (Without the backend there is no offer anywhere: nothing to test.)
 */
import { expect, type Page, test } from '@playwright/test';
import { config, t } from './helpers';

/** Anything on the page that offers to save the progress by email: a link to the save page, its key, an email field, its words. */
async function offers(page: Page): Promise<string[]> {
  const found: string[] = [];
  for (const [what, where] of [
    ['a link to the save page', page.locator(`a[href$="${config.basePath}save/"], a[href*="/save/"]`)],
    ['the save key of My progress', page.locator('[data-save-link]')],
    ['an email field', page.locator('input[type="email"]')],
    ["the save page's title", page.getByText(t('save.title'), { exact: true })],
  ] as const) {
    if (await where.count()) found.push(`${page.url()}: ${what}`);
  }
  return found;
}

test('a newcomer meets no offer to save by email before the end page of a first lesson', async ({ page }) => {
  test.skip(!config.features.progressSync, 'no backend: no offer to save anywhere');
  const seen: string[] = [];
  await page.goto('');
  seen.push(...(await offers(page)));
  if (config.start?.choices?.length) {
    await page.goto('start/');
    seen.push(...(await offers(page)));
    await page.goto('');
  }
  // "Start here", then on through the first lesson with its own keys, every step, to its end page.
  await page.locator('[data-start]').click();
  // "Start here" opens "Before you start" first (2026-12-28), whose one key opens the first practice.
  if (/\/welcome\/$/.test(new URL(page.url()).pathname)) {
    seen.push(...(await offers(page)));
    await page.locator('[data-welcome-go]').click();
  }
  const lesson = new URL(page.url()).pathname.match(/\/lessons\/([^/]+)\//)?.[1];
  expect(lesson, `"Start here" opened ${page.url()}`).toBeTruthy();
  await page.goto(`lessons/${lesson}/`);
  seen.push(...(await offers(page)));
  await page.goto(`lessons/${lesson}/1/`);
  for (let steps = 0; !/\/done\/$/.test(page.url()); steps++) {
    expect(steps, 'more steps than a lesson has').toBeLessThan(40);
    seen.push(...(await offers(page)));
    // A step that differs by device asks for it first (lessons 23 and 25 from their first task): the first device it lists.
    // After the last step, the questions: their one key, "Finish the lesson", leads to the end page (2026-12-23).
    const asks = page.locator('[data-device-question] a');
    const finish = page.locator('[data-check-finish]');
    await ((await asks.count()) ? asks.first() : (await finish.count()) ? finish : page.locator('.player-nav a[rel="next"]')).click();
    await page.waitForLoadState('domcontentloaded');
  }
  expect(seen).toEqual([]);
  // The offer is there, where a learner who wants it looks: My progress.
  await page.goto('progress/');
  await expect(page.locator('[data-save-link]')).toBeVisible();
});
