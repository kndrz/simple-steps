/**
 * "Stuck?" → "How do I take a screenshot?" (src/components/HelpPanel.astro): a detour in the same
 * tab to the lesson that teaches it (site.config.yaml › askAi › lesson), whose last key leads back
 * to the very step the learner left (src/scripts/detour.ts). Opened on its own, that lesson ends as
 * usual; with storage switched off the key still opens it, without the way back.
 */
import { readFileSync } from 'node:fs';
import { expect, type Page, test } from '@playwright/test';
import { agents, builtPages, config, openStuck, tIn } from './helpers';

const shot = config.askAi?.lesson;
/** A step with no `detour:` of its own, in each language: the sheet's key is the only one (lesson 12's paste step, a phone's). */
const STEP = 'lessons/12-scam-check/android/2/';
const prefix = (lang: string) => (lang === config.defaultLocale ? '' : `${lang}/`);
const langs = [config.defaultLocale, ...(config.locales as string[]).filter((l) => l !== config.defaultLocale && l === 'en')];
const kept = () => Object.keys(sessionStorage).filter((k) => k.endsWith(':detour'));
/**
 * A step's address with no device in it, where the lesson asks for the device
 * (src/components/DeviceQuestion.astro): a step of its lesson, with "Stuck?" too. Walk round 14
 * (lesson 5 step 2): its "How do I take a screenshot?" opened the screenshot lesson's first page and
 * kept nothing, so its end had no way back, and the line above it was Android's on every device.
 */
const asksDevice = (lang: string) =>
  builtPages().find((p) => {
    if (!p.startsWith(`${prefix(lang)}lessons/`) || !/\/lessons\/[^/]+\/\d+\/$/.test(`/${p}`) || p.includes(`/${shot}/`)) return false;
    const html = readFileSync(`dist/${p}index.html`, 'utf8');
    return html.includes('data-device-question') && html.includes('data-detour=');
  });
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
    // Back from "Stuck?": the step says what comes next, the screenshot and "Stuck?" again, not
    // "use what you learnt" (beginner walk on main, 2026-12-24).
    const t = tIn(lang);
    await expect(page.locator('[data-detour-home="help"]')).toHaveText(t('player.detourHomeHelp', { stuck: t('help.open') }));
    await expect(page.locator('[data-detour-home=""]')).toBeHidden();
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

for (const lang of langs) {
  test(`${lang}: on a step that asks for the device, "Stuck?" opens the screenshot lesson for this device, and its last key goes back to that step`, async ({
    page,
  }, info) => {
    const step = asksDevice(lang);
    test.skip(!step, 'no lesson asks for the device on a step');
    const { device, first, last } = deviceOf(info.project.name);
    const lessonAt = (n: number) => `${prefix(lang)}lessons/${shot}/${device}/${n}/`;
    await page.goto(step!);
    const n = Number((await page.locator('.step-count').innerText()).match(/\d+/)![0]);
    await (await shotKey(page, lang)).click();
    await expect(page).toHaveURL(new RegExp(`/${shot}/`));
    if (info.project.name === 'phone') await expect(page).toHaveURL(new RegExp(`${lessonAt(first)}$`));
    else await page.goto(lessonAt(first)); // no device in the browser's name: the lesson asks, the learner picks
    await expect(page.locator('[data-detour-back]').first()).toBeVisible();
    await page.goto(lessonAt(last));
    const next = page.locator('.player-nav [rel="next"]');
    await expect(next).toHaveText(tIn(lang)('player.detourDone', { n }));
    await next.click();
    await expect(page).toHaveURL(new RegExp(`${step}$`));
    const t = tIn(lang);
    await expect(page.locator('[data-detour-home="help"]')).toHaveText(t('player.detourHomeHelp', { stuck: t('help.open') }));
    await expect.poll(() => page.evaluate(kept)).toEqual([]);
  });
}

test('on a step that asks for the device, the screenshot line in "Stuck?" is the browser\'s device\'s', async ({ browser, page }, info) => {
  const step = asksDevice(config.defaultLocale);
  test.skip(!step, 'no lesson asks for the device on a step');
  const shown = async (p: Page) => {
    await p.goto(step!);
    await openStuck(p);
    return p
      .locator('[data-help] .help-shot-how > [data-for]:visible')
      .evaluateAll((els) => els.map((el) => (el as HTMLElement).dataset.for));
  };
  // Pixel 7: Android; Desktop Chrome: a computer; and an iPhone.
  expect(await shown(page)).toEqual([info.project.name === 'phone' ? 'android' : 'computer']);
  const iphone = await browser.newContext({ userAgent: agents.iphone });
  expect(await shown(await iphone.newPage())).toEqual(['iphone']);
  await iphone.close();
});

test('the screenshot lesson opened on its own ends as usual, with no way back and no key to itself', async ({ page }, info) => {
  const { device, first, last } = deviceOf(info.project.name);
  await page.goto(`lessons/${shot}/${device}/${first}/`);
  await expect(page.locator('[data-detour-back]')).toBeHidden();
  await openStuck(page);
  await expect(page.locator('[data-help] [data-detour]')).toHaveCount(0);
  // Stuck because the screenshot will not work: the AI gets a question in words, not "take a screenshot first".
  const t = tIn(config.defaultLocale);
  await expect(page.locator('[data-help]').getByText(t('help.askNoShot'))).toBeVisible();
  await expect(page.locator('[data-help]').getByText(t('help.shot'))).toHaveCount(0);
  await page.goto(`lessons/${shot}/${device}/${last}/`);
  await expect(page.locator('.player-nav [rel="next"]')).toHaveAttribute('href', new RegExp(`${shot}/check/`));
});

test('a detour into the screenshot lesson keeps its first way back, whatever is pressed there', async ({ page }, info) => {
  const { device, last } = deviceOf(info.project.name);
  // Lesson 26 sends learners there from its own step; "Stuck?" inside the lesson offers no second detour.
  const from = 'lessons/26-buy-cinema-ticket/3/';
  await page.goto(from);
  await page.locator('[data-detour]:not([data-help] [data-detour]):visible').click();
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
  // Nothing about the detour is left anywhere another site could read it (the tab's name).
  expect(await page.evaluate(() => window.name)).toBe('');
});

test("the browser's Back to the step and Forward again: the key back is still there", async ({ page }, info) => {
  const { device, last } = deviceOf(info.project.name);
  await page.goto(STEP);
  await (await shotKey(page, config.defaultLocale)).click();
  await expect(page).toHaveURL(new RegExp(`/${shot}/`));
  await page.goBack();
  await expect(page).toHaveURL(new RegExp(`${STEP}$`));
  await page.goForward();
  await expect(page).toHaveURL(new RegExp(`/${shot}/`));
  await expect(page.locator('[data-detour-back]').first()).toBeVisible();
  await page.goto(`lessons/${shot}/${device}/${last}/`);
  await expect(page.locator('.player-nav [rel="next"]')).toHaveAttribute('href', new RegExp(`${STEP}$`));
});

test('back on the step by the browser, then on in that lesson: the detour is over, and the screenshot lesson ends as usual', async ({
  page,
}, info) => {
  const { device, last } = deviceOf(info.project.name);
  await page.goto(STEP);
  await (await shotKey(page, config.defaultLocale)).click();
  await expect(page).toHaveURL(new RegExp(`/${shot}/`));
  await page.goBack();
  await expect(page).toHaveURL(new RegExp(`${STEP}$`));
  await page.locator('.player-nav [rel="next"]').click();
  // The next step of lesson 12, on its own or under the learner's device (android/4/).
  await expect(page).toHaveURL(/12-scam-check\/(?:[a-z]+\/)?\d+\/$/);
  await expect(page).not.toHaveURL(new RegExp(`${STEP}$`));
  // That page's own script ends the detour: let it run before leaving.
  await page.waitForLoadState('load');
  await page.goto(`lessons/${shot}/${device}/${last}/`);
  await expect(page.locator('[data-detour-back]')).toBeHidden();
  await expect(page.locator('.player-nav [rel="next"]')).toHaveAttribute('href', new RegExp(`${shot}/check/`));
});

test('text twice as big at 320 and 360px: a word of a detour key that fits its line stays whole', async ({ page }, info) => {
  test.skip(info.project.name === 'phone', 'the sizes are set here');
  const broken: string[] = [];
  // Lesson 26's own key on its step, and the "Stuck?" sheet's key on a step without one.
  for (const [path, sheet] of [
    ['lessons/26-buy-cinema-ticket/3/', false],
    [STEP, true],
  ] as const)
    for (const width of [320, 360]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
      if (sheet) await openStuck(page);
      await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
      const found = await page.evaluate(() => {
        const out: string[] = [];
        for (const key of document.querySelectorAll<HTMLElement>('.detour .button')) {
          if (!key.checkVisibility()) continue;
          const label = key.querySelector('span');
          if (!label?.firstChild) continue;
          const room = label.clientWidth;
          for (const word of (label.textContent ?? '').matchAll(/\S+/g)) {
            const range = document.createRange();
            range.setStart(label.firstChild, word.index ?? 0);
            range.setEnd(label.firstChild, (word.index ?? 0) + word[0].length);
            const parts = [...range.getClientRects()].filter((r) => r.width > 0);
            const width = parts.reduce((sum, r) => sum + r.width, 0);
            if (new Set(parts.map((r) => Math.round(r.top))).size > 1 && width < room - 1) out.push(`"${word[0]}" broken in two`);
          }
        }
        return out;
      });
      broken.push(...found.map((w) => `/${path} at ${width}px: ${w}`));
    }
  expect(broken).toEqual([]);
});
