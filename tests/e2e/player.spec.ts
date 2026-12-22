/** The lesson player: one step per screen, Back / Next, the tick, the bigger picture, video, help. */
import { expect, test } from '@playwright/test';
import { config, guide, guideStepWith, guideUrl, lang, storedProgress, t } from './helpers';

const back = { name: t('player.back'), exact: true };
const skip = { name: t('player.skip'), exact: true };
/** The main key at the bottom: "Next", or "I did it, next" on a step with the tick. */
const mainKey = (page: import('@playwright/test').Page) => page.locator('.player-nav a[rel="next"]');
/**
 * On without ticking: "Skip this step" on a step to do, the main key ("Next", "Finish") elsewhere.
 * A step that differs by device asks for it first (lesson 0's new tab): the first device it lists.
 */
async function goOn(page: import('@playwright/test').Page) {
  const plain = page.locator('[data-plain-next]');
  await ((await plain.count()) ? plain : mainKey(page)).click();
  await page.waitForLoadState();
  const asks = page.locator('[data-device-question] a');
  if (await asks.count()) await asks.first().click();
}

test('player: step x of n, Next, Back, finish, progress saved', async ({ page }) => {
  await page.goto(guideUrl);
  await page.getByRole('link', { name: t('lessons.stepByStep') }).click();
  const total = await page
    .locator('.step-count')
    .innerText()
    .then((s) => Number(s.match(/(\d+)\D*$/)![1]));
  await expect(page.locator('.step-count')).toHaveText(t('player.stepOf', { n: 1, total }));

  await goOn(page);
  await expect(page.locator('.step-count')).toHaveText(t('player.stepOf', { n: 2, total }));
  await page.getByRole('link', back).click();
  await expect(page.locator('.step-count')).toHaveText(t('player.stepOf', { n: 1, total }));

  for (let n = 1; n <= total; n++) await goOn(page);
  // Every task skipped: the end of the lesson, not the win (tests/e2e/lesson-end.spec.ts).
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('player.lessonEnd'));

  // The heading is static HTML; the page script saves "finished" right after, so wait for it.
  await expect.poll(async () => (await storedProgress(page)).lessons[guide]?.finishedAt).toBeTruthy();
  const { lessons } = await storedProgress(page);
  expect(lessons[guide].seenSteps).toHaveLength(total);

  // Every task skipped on the way: the list does not call it done, it offers "Continue" back to the
  // first one (tests/e2e/progress.spec.ts follows that link; a ticked lesson: tests/e2e/levels.spec.ts).
  await page.getByRole('link', { name: t('player.backToLessons') }).click();
  const card = page.locator(`[data-lesson-id="${guide}"]`);
  await expect(card.locator('[data-go]')).toBeVisible();
  await expect(card.locator('[data-done]')).toBeHidden();
});

test('Back and Next stay at the same place on every step', async ({ page }) => {
  const place = async (n: number) => {
    await page.goto(`${guideUrl}${n}/`);
    const box = await mainKey(page).boundingBox();
    return { x: Math.round(box!.x), fromBottom: Math.round(page.viewportSize()!.height - box!.y) };
  };
  const first = await place(1);
  expect(await place(2)).toEqual(first);
  expect(await place(3)).toEqual(first);
  await expect(mainKey(page)).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole('link', back)).toBeInViewport({ ratio: 1 });
});

test('"I did it": the tick is remembered and answered with praise', async ({ page }) => {
  const n = guideStepWith('data-did-it');
  await page.goto(`${guideUrl}${n}/`);
  const box = page.getByRole('checkbox', { name: t('player.didIt') });
  await expect(box).not.toBeChecked();
  await box.check();
  await expect(page.locator('[data-praise]')).toHaveText(t('player.praise'));
  expect((await storedProgress(page)).lessons[guide].doneSteps).toEqual([n]);

  await page.reload();
  await expect(box).toBeChecked();
  await box.uncheck();
  await expect(page.locator('[data-praise]')).toHaveText('');
  expect((await storedProgress(page)).lessons[guide].doneSteps).toEqual([]);
});

test('a step to do: the main key says "I did it, next" and ticks; "Skip this step" under the tick does not', async ({ page }) => {
  const n = guideStepWith('data-did-it');
  await page.goto(`${guideUrl}${n}/`);
  await expect(mainKey(page)).toHaveText(t('player.didItNext'));
  // The plain one stands right under the tick and goes on without ticking. It is not called "Next":
  // the lesson's text may ask to press an app's own Next right above it.
  const plain = page.locator('.player-body').getByRole('link', skip);
  await expect(plain).toHaveAccessibleDescription(t('player.skipHint'));
  await plain.click();
  await expect(page.locator('main')).toHaveAttribute('data-step', String(n + 1));
  expect((await storedProgress(page)).lessons[guide].doneSteps ?? []).toEqual([]);
  await page.goto(`${guideUrl}${n}/`);
  await mainKey(page).click();
  await expect(page.locator('main')).toHaveAttribute('data-step', String(n + 1));
  expect((await storedProgress(page)).lessons[guide].doneSteps).toEqual([n]);
  // Back on the step, the tick shows it; the main key never unticks.
  await page.goto(`${guideUrl}${n}/`);
  await expect(page.getByRole('checkbox', { name: t('player.didIt') })).toBeChecked();
  await mainKey(page).click();
  await expect(page.locator('main')).toHaveAttribute('data-step', String(n + 1));
  expect((await storedProgress(page)).lessons[guide].doneSteps).toEqual([n]);
});

test('Back after "I did it, next": the step shows its tick, also when the browser keeps the page in memory', async ({ page }) => {
  const n = guideStepWith('data-did-it');
  await page.goto(`${guideUrl}${n}/`);
  await mainKey(page).click();
  await expect(page.locator('main')).toHaveAttribute('data-step', String(n + 1));
  await page.goBack();
  await expect(page.getByRole('checkbox', { name: t('player.didIt') })).toBeChecked();
  await expect(page.locator('[data-praise]')).toHaveText(t('player.praise'));

  // The page from the back/forward cache, as it looked before the tick (the test browser may not
  // keep pages there, so the same is played here): showing it again reads the saved tick.
  await page.goto(`${guideUrl}${n}/`);
  await page.evaluate(() => {
    const box = document.querySelector<HTMLInputElement>('#did-it')!;
    box.checked = false;
    window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
  });
  await expect(page.getByRole('checkbox', { name: t('player.didIt') })).toBeChecked();
  // A tick taken away on another page counts too: the page reads the storage again.
  await page.evaluate(
    ([key, lesson]) => {
      const state = JSON.parse(localStorage.getItem(key)!);
      state.progress[state.activeProfileId].lessons[lesson].doneSteps = [];
      localStorage.setItem(key, JSON.stringify(state));
      window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
    },
    [`${config.siteId}:progress:v1`, guide] as const,
  );
  await expect(page.getByRole('checkbox', { name: t('player.didIt') })).not.toBeChecked();
});

test('stones: a tick only on a step ticked "I did it"; a step skipped or read is a grey stone, one not seen is empty', async ({ page }) => {
  const n = guideStepWith('data-did-it');
  // The stones shown: under "Step 3 of 8", or in the top bar on a laptop.
  const stone = (k: number) => page.locator('[data-stones]:visible [data-stone]').nth(k - 1);
  // Opened straight on a later step: the steps before were never seen, so none of them has a tick.
  await page.goto(`${guideUrl}${n + 1}/`);
  for (let k = 1; k <= n; k++) {
    await expect(stone(k), `step ${k}`).not.toHaveClass(/is-done/);
    await expect(stone(k), `step ${k}`).not.toHaveClass(/is-passed/);
  }
  // Skip the step to do: on the next step its stone is grey, without a tick.
  for (let k = 1; k <= n; k++) {
    await page.goto(`${guideUrl}${k}/`);
    await goOn(page);
  }
  await expect(page.locator('main')).toHaveAttribute('data-step', String(n + 1));
  await expect(stone(n)).toHaveClass(/is-passed/);
  await expect(stone(n)).not.toHaveClass(/is-done/);
  await expect(stone(n).locator('svg')).toBeHidden();
  for (let k = 1; k < n; k++) await expect(stone(k), `step ${k} (read)`).toHaveClass(/is-passed/);
  // Ticked with the main key: now it has its tick.
  await page.goto(`${guideUrl}${n}/`);
  await mainKey(page).click();
  await expect(page.locator('main')).toHaveAttribute('data-step', String(n + 1));
  await expect(stone(n)).toHaveClass(/is-done/);
  // Small stones (a lesson of up to 8 steps) carry the tick sign itself.
  if (await stone(n).locator('svg').count()) await expect(stone(n).locator('svg')).toBeVisible();
});

test('a step to read or spot: the main key is the plain Next', async ({ page }) => {
  for (let n = 1; n <= 3; n++) {
    await page.goto(`${guideUrl}${n}/`);
    if (await page.locator('[data-did-it]').count()) continue;
    await expect(mainKey(page)).toHaveText(t('player.next'));
    await expect(page.locator('[data-plain-next]')).toHaveCount(0);
    return;
  }
  throw new Error(`no step without the tick among the first steps of ${guide}`);
});

test('keyboard: nothing in focus hides under the Back / Next keys', async ({ page }) => {
  for (const n of [guideStepWith('data-zoom'), guideStepWith('<video')]) {
    await page.goto(`${guideUrl}${n}/`);
    const stops = await page.locator('main a, main button, main input, .player-bar a').count();
    for (let i = 0; i < stops + 2; i++) {
      await page.keyboard.press('Tab');
      const hidden = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        const nav = document.querySelector('.player-nav');
        if (!el || el === document.body || !nav || nav.contains(el) || !el.closest('main')) return null;
        const a = el.getBoundingClientRect();
        const b = nav.getBoundingClientRect();
        const overlap = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        return overlap > 2
          ? `${el.tagName} ${(el.textContent || el.id).trim().slice(0, 30)}: ${Math.round(overlap)}px under the keys`
          : null;
      });
      expect(hidden, `step ${n}`).toBeNull();
    }
  }
});

test('picture: a press opens it bigger, Bigger / Smaller / Close work', async ({ page }) => {
  await page.goto(`${guideUrl}${guideStepWith('data-zoom')}/`);
  const picture = page.locator('a[data-zoom]');
  // Named by what it does, short; what the picture shows is its description.
  await expect(picture).toHaveAccessibleName(new RegExp(`^(${t('player.zoom')}|${t('player.zoomWhole')})$`));
  await expect(picture).toHaveAccessibleDescription((await picture.locator('img').getAttribute('alt')) ?? 'no alt');
  const small = (await picture.locator('img').boundingBox())!.width;
  await picture.click();

  const dialog = page.getByRole('dialog', { name: t('player.zoomTitle') });
  await expect(dialog).toBeVisible();
  const img = dialog.locator('img');
  await expect(img).toHaveAttribute('alt', /\S/);
  const width = async () => (await img.evaluate((el) => el.getBoundingClientRect().width)) as number;
  const opened = await width();
  expect(opened).toBeGreaterThanOrEqual(small);

  const bigger = dialog.getByRole('button', { name: t('player.zoomBigger') });
  const smaller = dialog.getByRole('button', { name: t('player.zoomSmaller') });
  await bigger.click();
  const grown = await width();
  expect(grown).toBeGreaterThan(opened);
  await smaller.click();
  expect(await width()).toBeLessThan(grown);
  while (await bigger.isEnabled()) await bigger.click();
  await expect(bigger).toBeDisabled();
  await expect(smaller).toBeFocused(); // a key that switches off hands the focus to its neighbour
  while (await smaller.isEnabled()) await smaller.click();
  await expect(bigger).toBeFocused();

  await dialog.getByRole('button', { name: t('player.zoomClose') }).click();
  await expect(dialog).toBeHidden();
  await expect(picture).toBeFocused();

  await picture.click();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('"Stuck?" opens help over the step: print the lesson, or go back to the step', async ({ page }) => {
  await page.goto(`${guideUrl}2/`);
  const opener = page.getByRole('button', { name: t('help.open') }); // a link without JavaScript, a button with it
  await opener.click();
  const sheet = page.getByRole('dialog', { name: t('help.title') });
  await expect(sheet).toBeVisible();
  await expect(sheet.getByRole('heading', { name: t('help.title') })).toBeFocused();
  await sheet.getByRole('button', { name: t('help.close') }).click();
  await expect(sheet).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(page).toHaveURL(new RegExp(`${guideUrl}2/$`));

  await opener.click();
  await sheet.getByRole('link', { name: t('help.print') }).click();
  await expect(page).toHaveURL(new RegExp(`${guideUrl}print/$`));
  // A lesson with a step per device (lesson 0's new tab): the sheet asks for the device first.
  const device = page.locator('[data-device-question] a');
  if (await device.count()) await device.first().click();
  await expect(page).toHaveURL(new RegExp(`${guideUrl}([a-z]+/)?print/$`));
  const steps = await page.locator('.print-step').count();
  expect(steps).toBeGreaterThan(2);
  await expect(page.getByRole('button', { name: t('print.button') })).toBeVisible();
  await page.getByRole('link', { name: t('print.back') }).click();
  await expect(page).toHaveURL(new RegExp(`${guideUrl}([a-z]+/)?$`));
});

test('help: "send this step to a helper" copies the link where there is no share sheet', async ({ page, browserName }, info) => {
  test.skip(browserName !== 'chromium' || info.project.name !== 'desktop', 'clipboard permission is a Chromium desktop feature');
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(`${guideUrl}2/`);
  await page.getByRole('button', { name: t('help.open') }).click();
  await page.getByRole('button', { name: t('help.share') }).click();
  await expect(page.locator('[data-share-status]')).toHaveText(t('help.copied'));
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(new RegExp(`${guideUrl}2/$`));
});

test('video: captions on by default, nothing plays by itself, big Play and "Show me again" keys', async ({ page }) => {
  await page.goto(`${guideUrl}${guideStepWith('<video')}/`);
  const video = page.locator('video');
  await expect(video.locator('track[kind="captions"]')).toHaveAttribute('default', '');
  expect(await video.evaluate((v: HTMLVideoElement) => v.textTracks[0]?.mode)).toBe('showing');
  expect(await video.evaluate((v: HTMLVideoElement) => v.autoplay || !v.paused)).toBe(false);
  await expect(page.getByRole('button', { name: t('player.replay') })).toBeVisible();

  const play = page.getByRole('button', { name: t('player.play'), exact: true });
  await play.click();
  await expect(page.getByRole('button', { name: t('player.pause'), exact: true })).toBeVisible();
  await page.getByRole('button', { name: t('player.pause'), exact: true }).click();
  await expect(play).toBeVisible();
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('Next and Back still work (plain links)', async ({ page }) => {
    await page.goto(`${guideUrl}1/`);
    await mainKey(page).click();
    await expect(page).toHaveURL(new RegExp(`${guideUrl}2/$`));
    await page.getByRole('link', back).click();
    await expect(page).toHaveURL(new RegExp(`${guideUrl}1/$`));
  });

  test('help is a plain section, the picture opens as a file, the video has its own controls', async ({ page }) => {
    await page.goto(`${guideUrl}${guideStepWith('data-zoom')}/`);
    await page.getByRole('link', { name: t('help.open') }).click();
    await expect(page).toHaveURL(/#help$/);
    await expect(page.getByRole('link', { name: t('help.print') })).toBeVisible();
    expect(await page.locator('a[data-zoom]').getAttribute('href')).toMatch(/\.(svg|png|webp|avif|jpe?g)$/);

    await page.goto(`${guideUrl}${guideStepWith('<video')}/`);
    await expect(page.locator('video')).toHaveAttribute('controls', '');

    // The tick still ticks (it is a plain checkbox); only remembering it needs JavaScript.
    await page.goto(`${guideUrl}${guideStepWith('data-did-it')}/`);
    await page.getByRole('checkbox', { name: t('player.didIt') }).check();
    await expect(page.getByRole('checkbox', { name: t('player.didIt') })).toBeChecked();
  });
});

test('language switch keeps you on the same page', async ({ page }) => {
  test.skip(config.locales.length < 2, 'one language only');
  const other = config.locales.find((l: string) => l !== lang) ?? lang;
  await page.goto(`${guideUrl}2/`);
  await page.locator(`.lang-switch a[hreflang="${other}"]`).click();
  await expect(page).toHaveURL(new RegExp(`/${other}/lessons/${guide}/2/$`));
  await expect(page.locator('html')).toHaveAttribute('lang', other);
});
