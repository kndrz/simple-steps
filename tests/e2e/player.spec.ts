/** The lesson player: one step per screen, Back / Continue (it ticks a step to do), the bigger picture, video, help. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { builtPages, config, guide, guideStepWith, guideUrl, lang, practise, root, storedProgress, t } from './helpers';

const back = { name: t('player.back'), exact: true };
/** The one main key at the bottom: "Continue" (the last step: "Finish"); on a step to do it ticks the step on the way. */
const mainKey = (page: import('@playwright/test').Page) => page.locator('.player-nav a[rel="next"]');
/**
 * On with the main key, as a learner goes. A step that differs by device asks for it first
 * (lesson 0's new tab): the first device it lists.
 */
async function goOn(page: import('@playwright/test').Page) {
  await practise(page); // a task's practice done, so its "Continue" ticks it
  await mainKey(page).click();
  await page.waitForLoadState();
  const asks = page.locator('[data-device-question] a');
  if (await asks.count()) await asks.first().click();
}
/** The guide lesson has questions (practice.yaml › check): its last step's key opens them. */
const guideHasCheck = existsSync(`dist/${guideUrl}check/index.html`);
/** Its print sheet asks for the device first when its steps differ per device (lesson 0's new tab). */
const printAsksDevice = readFileSync(`dist/${guideUrl}print/index.html`, 'utf8').includes('data-device-question');

test('player: step x of n, Continue, Back, the last step to the test, its key to the end, progress saved', async ({ page }) => {
  await page.goto(guideUrl);
  // A lesson with steps per device asks first, on its first page: the first device it lists.
  const pick = page.locator('[data-device-pick] a');
  if (await pick.count()) await pick.first().click();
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

  for (let n = 1; n < total; n++) await goOn(page);
  await expect(page.locator('.step-count')).toHaveText(t('player.stepOf', { n: total, total }));
  // The last step: "Continue" to the lesson's test when it has one (on the learner's device), else "Finish" to its end.
  await expect(mainKey(page)).toHaveText(guideHasCheck ? t('player.next') : t('player.finish'));
  await goOn(page);
  if (guideHasCheck) {
    await expect(page).toHaveURL(new RegExp(`${guideUrl}check/#from=lesson(&device=[a-z]+)?$`));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('check.title'));
    // Its one key ends the lesson, on the same device's end page.
    const device = new URLSearchParams(new URL(page.url()).hash.slice(1)).get('device');
    await page.getByRole('link', { name: t('check.finish') }).click();
    await expect(page).toHaveURL(new RegExp(`${guideUrl}${device ? `${device}/` : ''}done/$`));
  }
  // Every task done and left with its "Continue" key, so ticked: the win (tests/e2e/lesson-end.spec.ts).
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('player.lessonDone'));

  // The heading is filled in by the page script, which saves "finished" too: wait for it.
  await expect.poll(async () => (await storedProgress(page)).lessons[guide]?.finishedAt).toBeTruthy();
  const { lessons } = await storedProgress(page);
  expect(lessons[guide].seenSteps).toHaveLength(total);

  // The list calls it done (a lesson with a task left: tests/e2e/progress.spec.ts follows its "Continue").
  await page.getByRole('link', { name: t('player.backToLessons') }).click();
  const card = page.locator(`[data-lesson-id="${guide}"]`);
  await expect(card.locator('[data-done]')).toBeVisible();
  await expect(card.locator('[data-go]')).toBeHidden();
});

test('Back and Next stay at the same place on every step', async ({ page }) => {
  // At the same height on every step. Sideways, at the foot of the words' column (docs/DESIGN.md):
  // on a wide screen it stands beside the picture, or alone in the middle on a step without one
  // (lesson 0's step 3 since 2026-12-23).
  const place = async (n: number) => {
    await page.goto(`${guideUrl}${n}/`);
    const box = await mainKey(page).boundingBox();
    const picture = (await page.locator('.player.has-media').count()) > 0;
    return { picture, x: Math.round(box!.x), fromBottom: Math.round(page.viewportSize()!.height - box!.y) };
  };
  const places = [await place(1), await place(2), await place(3), await place(4)];
  for (const [i, at] of places.entries()) {
    expect(at.fromBottom, `step ${i + 1}`).toBe(places[0]!.fromBottom);
    expect(at.x, `step ${i + 1}`).toBe(places.find((p) => p.picture === at.picture)!.x);
  }
  await expect(mainKey(page)).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole('link', back)).toBeInViewport({ ratio: 1 });
});

test('a step to do: its one key, "Continue", saves the tick on the way; no tick box, no skip, no untick', async ({ page }) => {
  const n = guideStepWith('data-did-it-next');
  await page.goto(`${guideUrl}${n}/`);
  await expect(mainKey(page)).toHaveText(t('player.next'));
  await expect(mainKey(page)).toHaveAttribute('data-did-it-next', '');
  // One key for "done" (redesign 2026-12-23): no box beside it, no "Skip this step" under it.
  await expect(page.locator('.player').getByRole('checkbox')).toHaveCount(0);
  await expect(page.locator('[data-did-it], [data-plain-next]')).toHaveCount(0);
  expect((await storedProgress(page)).lessons[guide]?.doneSteps ?? []).toEqual([]);
  await mainKey(page).click();
  await expect(page.locator('main')).toHaveAttribute('data-step', String(n + 1));
  expect((await storedProgress(page)).lessons[guide].doneSteps).toEqual([n]);
  // Back on the step and on again: still the one tick, never taken away.
  await page.goto(`${guideUrl}${n}/`);
  await mainKey(page).click();
  await expect(page.locator('main')).toHaveAttribute('data-step', String(n + 1));
  expect((await storedProgress(page)).lessons[guide].doneSteps).toEqual([n]);
});

test('a second quick press on "Continue" skips no step: a step that has just opened takes no press on its keys yet', async ({ page }) => {
  // A double click by habit, or one more press because nothing seemed to happen: the second press
  // lands on the next step's keys, which stand in the same place. It skipped that step unread and
  // ticked it as done. Now a clear sheet lies over Back / Next for a step's first half second
  // (player.css › nav-arm). Here every step is held in its first moment, so the test does not
  // race the clock: the half second ends when the test says so.
  await page.addInitScript(() => {
    document.addEventListener(
      'animationstart',
      (event) => {
        if (event.animationName !== 'nav-arm') return;
        for (const animation of document.getAnimations()) {
          if ((animation as CSSAnimation).animationName !== 'nav-arm') continue;
          animation.pause();
          animation.currentTime = 0;
        }
      },
      true,
    );
  });
  /** The half second is over: the learner has read the step. */
  const halfSecondOver = () =>
    page.evaluate(() => {
      for (const animation of document.getAnimations()) if ((animation as CSSAnimation).animationName === 'nav-arm') animation.finish();
    });
  const sheet = () => page.locator('.player-nav').evaluate((nav) => getComputedStyle(nav, '::after').visibility);
  const ticks = async () => (await storedProgress(page)).lessons[guide]?.doneSteps ?? [];

  const n = guideStepWith('data-did-it-next');
  await page.goto(`${guideUrl}${n}/`);
  await expect.poll(sheet).toBe('visible');
  const box = (await mainKey(page).boundingBox())!;
  const at = [box.x + box.width / 2, box.y + box.height / 2] as const;
  // What a finger at the key's place presses (a press by place, as a finger's: not Playwright's click, which waits for the key).
  const under = () => page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest('a, nav')?.tagName, at);

  // The step's first moment: the press meets the sheet, not the key. Nothing is ticked, the step stays.
  expect(await under()).toBe('NAV');
  await page.mouse.click(...at);
  expect(await ticks()).toEqual([]);
  await expect(page.locator('main')).toHaveAttribute('data-step', String(n));

  // Half a second on, the same press works as ever: the tick, then the next step.
  await halfSecondOver();
  await expect.poll(sheet).toBe('hidden');
  expect(await under()).toBe('A');
  await page.mouse.click(...at);
  await expect(page.locator('main')).toHaveAttribute('data-step', String(n + 1));
  expect(await ticks()).toEqual([n]);

  // The second press of the pair, at the same place on the step that has just opened: the learner
  // stays on it, and it is not ticked.
  await expect.poll(sheet).toBe('visible');
  await page.mouse.click(...at);
  expect(await ticks()).toEqual([n]);
  await expect(page.locator('main')).toHaveAttribute('data-step', String(n + 1));
  // The keyboard is not held: Enter on the key goes on at once.
  const held = page.url();
  await mainKey(page).focus();
  await page.keyboard.press('Enter');
  await expect(page).not.toHaveURL(held);
});

test('after "Continue" on a step to do, its stone shows the tick, also on a page the browser kept in memory', async ({ page }) => {
  const n = guideStepWith('data-did-it-next');
  // The stones shown: under "Step 3 of 8", or in the top bar on a laptop.
  const stone = (k: number) => page.locator('[data-stones]:visible [data-stone]').nth(k - 1);
  await page.goto(`${guideUrl}${n}/`);
  await mainKey(page).click();
  await expect(page.locator('main')).toHaveAttribute('data-step', String(n + 1));
  await expect(stone(n)).toHaveClass(/is-done/);

  // The page from the back/forward cache, as it looked before the tick (the test browser may not
  // keep pages there, so the same is played here): showing it again reads the saved tick.
  await page.evaluate(() => {
    for (const s of document.querySelectorAll('[data-stone]')) s.classList.remove('is-done');
    window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
  });
  await expect(stone(n)).toHaveClass(/is-done/);
  // A tick gone from the storage counts too (another tab, a card restored): the page reads it again.
  await page.evaluate(
    ([key, lesson]) => {
      const state = JSON.parse(localStorage.getItem(key)!);
      state.progress[state.activeProfileId].lessons[lesson].doneSteps = [];
      localStorage.setItem(key, JSON.stringify(state));
      window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
    },
    [`${config.siteId}:progress:v1`, guide] as const,
  );
  await expect(stone(n)).not.toHaveClass(/is-done/);
  await expect(stone(n)).toHaveClass(/is-passed/);
});

test('stones: green on a step to read once seen and on a step to do left with "Continue"; a step to do only seen is grey; one not seen is empty', async ({
  page,
}) => {
  const n = guideStepWith('data-did-it-next');
  // The stones shown: under "Step 3 of 8", or in the top bar on a laptop.
  const stone = (k: number) => page.locator('[data-stones]:visible [data-stone]').nth(k - 1);
  // Opened straight on a later step: the steps before were never seen, so none of them has a tick.
  await page.goto(`${guideUrl}${n + 1}/`);
  for (let k = 1; k <= n; k++) {
    await expect(stone(k), `step ${k}`).not.toHaveClass(/is-done/);
    await expect(stone(k), `step ${k}`).not.toHaveClass(/is-passed/);
  }
  // Every step seen, the step to do left without its key (Back, the Lessons key, a closed tab):
  // on the next step its stone is grey, without a tick.
  for (let k = 1; k <= n + 1; k++) await page.goto(`${guideUrl}${k}/`);
  await expect(page.locator('main')).toHaveAttribute('data-step', String(n + 1));
  await expect(stone(n)).toHaveClass(/is-passed/);
  await expect(stone(n)).not.toHaveClass(/is-done/);
  await expect(stone(n).locator('svg')).toBeHidden();
  // The steps to read before it ask only to be read: seen, they are done.
  for (let k = 1; k < n; k++) await expect(stone(k), `step ${k} (read)`).toHaveClass(/is-done/);
  // Left with its "Continue": now it has its tick.
  await page.goto(`${guideUrl}${n}/`);
  await mainKey(page).click();
  await expect(page.locator('main')).toHaveAttribute('data-step', String(n + 1));
  await expect(stone(n)).toHaveClass(/is-done/);
  // Small stones (a lesson of up to 8 steps) carry the tick sign itself.
  if (await stone(n).locator('svg').count()) await expect(stone(n).locator('svg')).toBeVisible();
});

test('a device question between steps knows the steps to do, so the steps to read before it stay green', () => {
  // Without data-ticks every seen step without a tick was painted grey (design council: player 2).
  const questions = builtPages()
    .filter((p) => /lessons\/[^/]+\/\d+\/$/.test(p))
    .map((p) => ({ p, html: readFileSync(`dist/${p}index.html`, 'utf8') }))
    .filter(({ html }) => html.includes('data-device-question'));
  test.skip(!questions.length, 'no lesson of this site asks the device between steps');
  const without = questions.filter(({ html }) =>
    (html.match(/<div [^>]*data-stones[^>]*>/g) ?? []).some((row) => !row.includes('data-ticks=')),
  );
  expect(without.map(({ p }) => p)).toEqual([]);
});

test('a step to read or spot: the same "Continue" key, and leaving with it ticks nothing', async ({ page }) => {
  for (let n = 1; n <= 3; n++) {
    await page.goto(`${guideUrl}${n}/`);
    if (await page.locator('[data-did-it-next]').count()) continue;
    await expect(mainKey(page)).toHaveText(t('player.next'));
    await mainKey(page).click();
    await expect(page.locator('main')).toHaveAttribute('data-step', String(n + 1));
    expect((await storedProgress(page)).lessons[guide]?.doneSteps ?? []).toEqual([]);
    return;
  }
  throw new Error(`no step to read among the first steps of ${guide}`);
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
  // What it shows is read in order too: a line before the link (NVDA reads a named link's name only), the small picture itself silent.
  const said = page.locator(`#${await picture.getAttribute('aria-describedby')}`);
  await expect(said).toHaveText(/\S{3,}/);
  await expect(picture).toHaveAccessibleDescription((await said.textContent())?.trim() ?? 'no description');
  await expect(picture.locator('img')).toHaveAttribute('alt', '');
  const small = (await picture.locator('img').boundingBox())!.width;
  await picture.click();

  const dialog = page.getByRole('dialog', { name: t('player.zoomTitle') });
  await expect(dialog).toBeVisible();
  const img = dialog.locator('img');
  await expect(img).toHaveAttribute('alt', /\S/);
  const width = async () => (await img.evaluate((el) => el.getBoundingClientRect().width)) as number;
  const opened = await width();
  expect(opened).toBeGreaterThanOrEqual(small);
  // It opens whole: fitted to the screen, nothing cut at the sides (owner on an iPhone, lesson 33).
  const sides = await img.evaluate((el) => {
    const box = el.getBoundingClientRect();
    return { left: box.left, right: box.right, width: window.innerWidth };
  });
  expect(sides.left).toBeGreaterThanOrEqual(-0.5);
  expect(sides.right).toBeLessThanOrEqual(sides.width + 0.5);

  const bigger = dialog.getByRole('button', { name: t('player.zoomBigger') });
  const smaller = dialog.getByRole('button', { name: t('player.zoomSmaller') });
  // One amber key: Bigger while fitting hardly made the picture bigger (a phone), else Close.
  const amber = dialog.locator('.button:not(.button-secondary)');
  await expect(amber).toHaveCount(1);
  await expect(amber).toHaveAccessibleName(t(opened < small * 1.25 ? 'player.zoomBigger' : 'player.zoomClose'));
  await bigger.click();
  await expect(amber).toHaveAccessibleName(t('player.zoomClose'));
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
  const sheet = page.getByRole('dialog', { name: t('help.open') });
  await expect(sheet).toBeVisible();
  await expect(sheet.getByRole('heading', { name: t('help.open') })).toBeFocused();
  await sheet.getByRole('button', { name: t('help.close') }).click();
  await expect(sheet).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(page).toHaveURL(new RegExp(`${guideUrl}2/$`));

  await opener.click();
  await sheet.getByRole('link', { name: t('help.print') }).click();
  await expect(page).toHaveURL(new RegExp(`${guideUrl}print/$`));
  // A lesson with a step per device (lesson 0's new tab): the sheet asks for the device first. Known from the
  // built page, not counted on the screen: a click returns as soon as the next page starts, before it is
  // drawn (the question even waits behind public/device-wait.js), and a busy machine counted nothing there.
  if (printAsksDevice) {
    await page.locator('[data-device-question] a').first().click();
    await expect(page).toHaveURL(new RegExp(`${guideUrl}[a-z]+/print/$`));
  }
  await expect.poll(() => page.locator('.print-step').count()).toBeGreaterThan(2);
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

test('video: a file that does not load hands over to the other; the note only when none plays', async ({ page }) => {
  const step = guideStepWith('<video');
  const video = page.locator('video');
  const note = page.locator('[data-video-error]');
  const play = page.getByRole('button', { name: t('player.play'), exact: true });
  // The MP4 is missing: the WebM plays, and nothing says the video did not load.
  await page.route('**/*.mp4', (route) => route.fulfill({ status: 404 }));
  await page.goto(`${guideUrl}${step}/`);
  await play.click();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
  expect(await video.evaluate((v: HTMLVideoElement) => v.currentSrc)).toMatch(/\.webm$/);
  await expect(note).toBeHidden();
  // Both are missing: the note shows, and the key says Play, not Pause.
  await page.route('**/*.webm', (route) => route.fulfill({ status: 404 }));
  await page.goto(`${guideUrl}${step}/`);
  await play.click();
  await expect(note).toBeVisible();
  await expect(play).toBeVisible();
  await expect(page.getByRole('button', { name: t('player.pause'), exact: true })).toHaveCount(0);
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

    // A step to do goes on with its "Continue" all the same (a plain link); only the tick needs JavaScript.
    const n = guideStepWith('data-did-it-next');
    await page.goto(`${guideUrl}${n}/`);
    await mainKey(page).click();
    await expect(page.locator('main')).toHaveAttribute('data-step', String(n + 1));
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

test('"Lessons" on a step opens the list at that lesson\'s card, its "Continue" in sight', async ({ page }) => {
  await page.goto(`${guideUrl}1/`);
  await page.goto(`${guideUrl}2/`);
  await page.locator('.player-bar a').first().click();
  await expect(page).toHaveURL(new RegExp(`${root}lessons/#lesson-${guide}$`));
  const card = page.locator(`[data-lesson-id="${guide}"]`);
  await expect(card).toBeInViewport();
  await expect(card.locator('[data-go]')).toBeInViewport({ ratio: 1 });
  // A phone lower than the card: its "Continue" is in view too, not under the screen's edge.
  await page.setViewportSize({ width: 320, height: 400 });
  await page.goto(`${guideUrl}2/`);
  await page.locator('.player-bar a').first().click();
  // Measured once the list's script shows the card's "Your next lesson" and "Continue" (src/scripts/lessons.ts):
  // a busy machine measured the card before it, without them (386px, not 521px).
  await expect(card.locator('[data-go]')).toBeVisible();
  expect((await card.boundingBox())!.height, 'the card is taller than the screen').toBeGreaterThan(400);
  await expect(card.locator('[data-go]')).toBeInViewport({ ratio: 1 });
});

test('the lesson list: nothing on top on a first visit; once begun, "Your next lesson: …" leads down to its card', async ({ page }) => {
  await page.goto(`lessons/`);
  await expect(page.locator('[data-list-next]')).toBeHidden();
  await page.goto(`${guideUrl}1/`);
  await page.goto(`lessons/`);
  const jump = page.locator('[data-list-next] a');
  await expect(jump).toBeInViewport();
  const card = page.locator('.lesson-card.is-next');
  await expect(jump).toHaveText(t('lessons.jumpNext', { title: (await card.locator('[data-lesson-link]').textContent())!.trim() }));
  await jump.click();
  await expect(card.locator('[data-go]')).toBeInViewport({ ratio: 1 });
  // A second press, on a screen too short for the card: the hash is already there, so no hashchange.
  await page.setViewportSize({ width: 320, height: 400 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await jump.click();
  await expect(card.locator('[data-go]')).toBeInViewport({ ratio: 1 });
});

test("the footer's links never stand right under Back / Next: a finger that slips off Next lands on nothing", async ({ page }) => {
  await page.goto(`${guideUrl}1/`);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const nav = (await page.locator('.player-nav').boundingBox())!;
  const first = (await page.locator('.site-footer a').first().boundingBox())!;
  expect(first.y - (nav.y + nav.height)).toBeGreaterThanOrEqual(64);
});

test('the lesson list: a hidden part of a card is hidden from a screen reader too (cards out of sight are not styled)', async ({
  page,
}) => {
  await page.goto(`${guideUrl}1/`);
  await page.goto(`lessons/`);
  await expect(page.locator('.lesson-card.is-next')).toHaveCount(1);
  const parts = page.locator('.lesson-card :is([data-done], [data-updated], [data-next], [data-go])');
  const wrong = await parts.evaluateAll(
    (els) => els.filter((e) => (e as HTMLElement).hidden !== (e.getAttribute('aria-hidden') === 'true')).length,
  );
  expect(wrong).toBe(0);
});

test('the printed lesson has what the steps show beside their words: examples and comparisons; no lazy picture', async ({
  page: _,
}, info) => {
  test.skip(info.project.name === 'phone', 'built pages, the same for every device');
  const missing: string[] = [];
  const other = (config.locales as string[]).find((l) => l !== lang);
  for (const base of ['dist/lessons', ...(other ? [`dist/${other}/lessons`] : [])]) {
    for (const slug of readdirSync(base)) {
      const print = `${base}/${slug}/print/index.html`;
      if (!existsSync(print)) continue;
      const sheet = readFileSync(print, 'utf8');
      if (!sheet.includes('print-steps')) continue; // asks for the device first
      const steps = readdirSync(`${base}/${slug}`).filter((n) => /^\d+$/.test(n));
      const pages = steps.map((n) => readFileSync(`${base}/${slug}/${n}/index.html`, 'utf8')).join('');
      if (pages.includes('class="example-') && !sheet.includes('class="example-')) missing.push(`${print}: example`);
      if (pages.includes('class="compare') && !sheet.includes('class="compare')) missing.push(`${print}: compare`);
      if (/loading="lazy"/.test(sheet.split('print-steps')[1] ?? '')) missing.push(`${print}: a lazy picture (Safari prints it empty)`);
    }
  }
  expect(missing).toEqual([]);
});
