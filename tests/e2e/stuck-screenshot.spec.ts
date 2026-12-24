/**
 * "Stuck?" → "How do I take a screenshot?" (src/components/HelpPanel.astro): a detour in the same
 * tab to the lesson that teaches it (site.config.yaml › askAi › lesson), whose last key leads back
 * to the very step the learner left (src/scripts/detour.ts). Opened on its own, that lesson ends as
 * usual; with storage switched off the key still opens it, without the way back.
 */
import { expect, type Page, test } from '@playwright/test';
import { config, openStuck, tIn } from './helpers';

const shot = config.askAi?.lesson;
/** A step with no `detour:` of its own, in each language: the sheet's key is the only one. */
const STEP = 'lessons/12-scam-check/2/';
const prefix = (lang: string) => (lang === config.defaultLocale ? '' : `${lang}/`);
const langs = [config.defaultLocale, ...(config.locales as string[]).filter((l) => l !== config.defaultLocale && l === 'en')];
const kept = () => Object.keys(sessionStorage).filter((k) => k.endsWith(':detour'));
/**
 * The screenshot lesson's steps on the test's device: Pixel 7 is Android; Desktop Chrome on Linux
 * names no device, so Windows' steps (its own "see your screenshot", step 6).
 */
const deviceOf = (project: string) =>
  project === 'phone' ? { device: 'android', first: 1, last: 5 } : { device: 'windows', first: 3, last: 6 };

async function shotKey(page: Page, lang: string) {
  await openStuck(page);
  return page.locator('[data-help]').getByRole('link', { name: tIn(lang)('help.shotHow') });
}

test.skip(!shot, 'the site names no lesson for the screenshot');

for (const lang of langs) {
  const step = `${prefix(lang)}${STEP}`;
  const lessonAt = (device: string, n: number | string) => `${prefix(lang)}lessons/${shot}/${device}/${n}/`;

  test(`${lang}: "Stuck?" opens the screenshot lesson in the same tab, and its last key goes back to the same step`, async ({
    page,
  }, info) => {
    const { device, first, last } = deviceOf(info.project.name);
    await page.goto(step);
    const key = await shotKey(page, lang);
    await expect(key).not.toHaveAttribute('target', /.+/);
    const pages = page.context().pages().length;
    await key.click();
    await expect(page).toHaveURL(new RegExp(`/${shot}/`));
    expect(page.context().pages()).toHaveLength(pages);
    if (info.project.name === 'phone') await expect(page).toHaveURL(new RegExp(`${lessonAt(device, first)}$`));
    else await page.goto(lessonAt(device, first)); // no device in the browser's name: the lesson asks, the learner picks
    await expect(page.locator('[data-detour-back]').first()).toBeVisible();
    await page.goto(lessonAt(device, last));
    const next = page.locator('.player-nav [rel="next"]');
    await expect(next).toHaveText(tIn(lang)('player.detourDone', { n: 2 }));
    await next.click();
    await expect(page).toHaveURL(new RegExp(`${step}$`));
    await expect.poll(() => page.evaluate(kept)).toEqual([]);
  });

  test(`${lang}: changed their mind on the lesson's first step, "Back to your lesson" leads to the same step`, async ({ page }, info) => {
    const { device, first } = deviceOf(info.project.name);
    await page.goto(step);
    await (await shotKey(page, lang)).click();
    await expect(page).toHaveURL(new RegExp(`/${shot}/`));
    await page.goto(lessonAt(device, first));
    const back = page.locator('[data-detour-back]:not(.is-main) a');
    await expect(back).toHaveText(tIn(lang)('player.detourBackShort'));
    await back.click();
    await expect(page).toHaveURL(new RegExp(`${step}$`));
    await expect.poll(() => page.evaluate(kept)).toEqual([]);
  });
}

test('the screenshot lesson opened on its own ends as usual, with no way back and no key to itself', async ({ page }, info) => {
  const { device, first, last } = deviceOf(info.project.name);
  await page.goto(`lessons/${shot}/${device}/${first}/`);
  await expect(page.locator('[data-detour-back]')).toBeHidden();
  await openStuck(page);
  await expect(page.locator('[data-help] [data-detour]')).toHaveCount(0);
  await page.goto(`lessons/${shot}/${device}/${last}/`);
  await expect(page.locator('.player-nav [rel="next"]')).toHaveAttribute('href', new RegExp(`${shot}/check/`));
});

test('a detour into the screenshot lesson keeps its first way back, whatever is pressed there', async ({ page }, info) => {
  const { device, last } = deviceOf(info.project.name);
  // Lesson 26 sends learners there from its own step; "Stuck?" inside the lesson offers no second detour.
  const from = 'lessons/26-buy-cinema-ticket/3/';
  await page.goto(from);
  await page.locator('[data-detour]:not([data-help] [data-detour])').click();
  await expect(page).toHaveURL(new RegExp(`/${shot}/`));
  await page.goto(`lessons/${shot}/${device}/${last}/`);
  await openStuck(page);
  await expect(page.locator('[data-help] [data-detour]')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await page.locator('.player-nav [rel="next"]').click();
  await expect(page).toHaveURL(new RegExp(`${from}$`));
});

test('with storage switched off the key still opens the lesson, which then ends as usual', async ({ page }, info) => {
  const { device, last } = deviceOf(info.project.name);
  await page.addInitScript(() => {
    Object.defineProperty(window, 'sessionStorage', {
      get() {
        throw new DOMException('The storage is switched off.', 'SecurityError');
      },
    });
  });
  await page.goto(STEP);
  await (await shotKey(page, config.defaultLocale)).click();
  await expect(page).toHaveURL(new RegExp(`/${shot}/`));
  await page.goto(`lessons/${shot}/${device}/${last}/`);
  await expect(page.locator('[data-detour-back]')).toBeHidden();
  await expect(page.locator('.player-nav [rel="next"]')).toHaveAttribute('href', new RegExp(`${shot}/check/`));
});
