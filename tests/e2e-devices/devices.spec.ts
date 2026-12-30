/**
 * One lesson, several devices (docs/LESSONS.md, "One lesson, several devices"), in the browser:
 * the address names the device; every number a learner reads, every "Continue" and "finished"
 * follow the steps of their device, with and without JavaScript. With JavaScript the device a
 * learner presses is kept, and the next pages that would ask go straight to it (decision 011).
 */
import { expect, test } from '@playwright/test';
import { allowList, config, lesson, nextLesson, root, steps, storedProgress, t, visit } from './helpers';

/** On with the one main key ("Continue", "Finish"): on a step to do it ticks the step on the way. */
async function goOn(page: import('@playwright/test').Page) {
  await page.locator('.player-nav a[rel="next"]').click();
}
const stepOf = (n: number, total: number) => t('player.stepOf', { n, total });
const card = (page: import('@playwright/test').Page) => page.locator('[data-lesson-id="900-device-test"]');

for (const javaScriptEnabled of [true, false]) {
  test.describe(javaScriptEnabled ? 'with JavaScript' : 'without JavaScript', () => {
    test.use({ javaScriptEnabled });

    test('the lesson asks "Which device do you have?" instead of the start key; each answer opens that device', async ({ page }) => {
      await page.goto(lesson);
      await expect(page.locator('[data-go]')).toHaveCount(0);
      const pick = page.getByRole('region', { name: t('devices.title') });
      await expect(pick.locator('a .choice-title')).toHaveText([t('platforms.android.long'), t('platforms.iphone.long')]);
      await pick.getByRole('link', { name: t('platforms.iphone.long') }).click();
      await expect(page).toHaveURL(new RegExp(`${root}${lesson}iphone/$`));
      await expect(page.locator('[data-devices]')).toHaveText(t('devices.stepsFor', { device: t('platforms.iphone.name') }));
      await expect(page.locator('.step-list li')).toHaveCount(5);
      // The way back to the question, and search engines are pointed to the lesson's own first page.
      await expect(page.getByRole('link', { name: t('devices.other') })).toHaveAttribute('href', `${config.basePath}${lesson}#choose`);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${config.url}${config.basePath}${lesson}`);
      await page.getByRole('link', { name: t('lessons.stepByStep') }).click();
      await expect(page).toHaveURL(new RegExp(`${root}${lesson}iphone/1/$`));
    });

    for (const device of ['iphone', 'android'] as const) {
      test(`${device}: Next walks the device's own steps, counted 1 to 5, to the end of the lesson`, async ({ page }) => {
        await page.goto(`${lesson}${device}/1/`);
        for (const [i, n] of steps[device].entries()) {
          await expect(page).toHaveURL(new RegExp(`${root}${lesson}${device}/${n}/$`));
          await expect(page.locator('.step-count')).toHaveText(stepOf(i + 1, 5));
          await expect(page.locator('.player-head .stones .stone')).toHaveCount(5);
          await expect(page.locator('.player-head .stones .stone.is-now')).toHaveText(String(i + 1));
          await expect(page.locator('main')).toHaveAttribute('data-step', String(n));
          await goOn(page);
        }
        await expect(page).toHaveURL(new RegExp(`${root}${lesson}${device}/done/$`));
        await expect(page.locator('.stones .stone')).toHaveCount(5);
        // "Next lesson" keeps the device: the next lesson has steps for it too.
        await expect(page.locator('[data-next-lesson]')).toHaveAttribute('href', `${config.basePath}${nextLesson}${device}/`);
        await page.getByRole('link', { name: t('player.lessonStart') }).click();
        await expect(page).toHaveURL(new RegExp(`${root}${lesson}${device}/$`));
      });
    }

    test('Back from a device step goes to the step before it on that device', async ({ page }) => {
      await page.goto(`${lesson}iphone/6/`);
      await page.getByRole('link', { name: t('player.back'), exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${root}${lesson}iphone/4/$`));
      await page.goto(`${lesson}android/6/`);
      await page.getByRole('link', { name: t('player.back'), exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${root}${lesson}android/5/$`));
      await page.goto(`${lesson}android/1/`);
      await page.getByRole('link', { name: t('player.back'), exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${root}${lesson}android/$`));
    });

    test('a step address without a device asks for it and leads to the same step on each device', async ({ page }) => {
      await page.goto(`${lesson}4/`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('devices.title'));
      await expect(page.locator('[data-lesson]')).toHaveCount(0); // not a player: nothing is marked seen
      const links = page.locator('[data-device-choices] a');
      await expect(links).toHaveText([t('platforms.android.long'), t('platforms.iphone.long')]);
      await expect(page.locator('[data-here]')).toHaveCount(0);
      // Android has no step 4 (iPhone only): Android's own version of it, step 5 (Android only).
      await expect(links.nth(0)).toHaveAttribute('href', `${config.basePath}${lesson}android/5/`);
      await expect(links.nth(1)).toHaveAttribute('href', `${config.basePath}${lesson}iphone/4/`);
      await page.goto(`${lesson}6/`);
      await expect(links.nth(0)).toHaveAttribute('href', `${config.basePath}${lesson}android/6/`);
      await links.nth(1).click();
      await expect(page).toHaveURL(new RegExp(`${root}${lesson}iphone/6/$`));
      await expect(page.locator('.step-count')).toHaveText(stepOf(5, 5));
    });

    test('the print sheet: one per device, its steps numbered as the player counts them', async ({ page }) => {
      await page.goto(`${lesson}print/`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('devices.title'));
      await page.getByRole('link', { name: t('platforms.iphone.long') }).click();
      await expect(page).toHaveURL(new RegExp(`${root}${lesson}iphone/print/$`));
      const headings = page.locator('.print-step h2');
      await expect(headings).toHaveCount(5);
      await expect(headings.nth(3)).toContainText('4.');
      await expect(headings.nth(4)).toContainText('5.');
      await page.goto(`${lesson}android/print/`);
      await expect(headings).toHaveCount(5);
      // The Stuck? sheet of a device step prints that device's sheet.
      await page.goto(`${lesson}android/5/`);
      await expect(page.locator('#help a[href$="/print/"]')).toHaveAttribute('href', `${config.basePath}${lesson}android/print/`);
    });
  });
}

test('step 4 is for iPhone only: Android has no such page', async ({ page }) => {
  expect((await page.goto(`${lesson}android/4/`))?.status()).toBe(404);
  expect((await page.goto(`${lesson}iphone/5/`))?.status()).toBe(404);
  expect((await page.goto(`${lesson}windows/`))?.status()).toBe(404);
  expect((await page.goto(`${lesson}iphone/4/`))?.status()).toBe(200);
});

test('the other language has the same pages, in its own words', async ({ page }) => {
  const other = config.locales.find((l: string) => l !== config.defaultLocale);
  test.skip(!other, 'one language only');
  await page.goto(`${other}/${lesson}iphone/4/`);
  await expect(page.locator('html')).toHaveAttribute('lang', other!);
  await expect(page.locator('main')).toHaveAttribute('data-step', '4');
  // The language switch stays on the device's step.
  await page.locator(`.lang-switch a[hreflang="${config.defaultLocale}"]`).click();
  await expect(page).toHaveURL(new RegExp(`${root}${lesson}iphone/4/$`));
});

test('an old address with the default language in it forwards to the device page', async ({ page }) => {
  await page.goto(`${config.defaultLocale}/${lesson}iphone/4/`);
  await expect(page).toHaveURL(new RegExp(`${root}${lesson}iphone/4/$`));
});

test.describe('where to continue (with JavaScript)', () => {
  test('an iPhone learner who saw steps 1 to 4: every way back in leads to step 4, where they stopped', async ({ page }) => {
    await visit(page, 'iphone', [1, 2, 3, 4]);
    expect((await storedProgress(page)).lessons['900-device-test'].seenSteps).toEqual([1, 2, 3, 4]);

    // The device's own first page.
    await page.goto(`${lesson}iphone/`);
    const go = page.locator('[data-go]');
    await expect(go).toHaveText(t('lessons.continue', { n: 4 }));
    await expect(go).toHaveAttribute('href', `${config.basePath}${lesson}iphone/4/`);
    // The lesson's first page: the steps seen tell the device, kept from now on (decision 011),
    // so it opens the iPhone's page instead of asking.
    await page.goto(lesson);
    await expect(page).toHaveURL(new RegExp(`${root}${lesson}iphone/$`));
    // Asked on purpose: iPhone first, "You were here last time"; no jump, no marker key.
    await page.goto(`${lesson}#choose`);
    const choices = page.locator('[data-device-choices] li');
    await expect(choices.first()).toHaveAttribute('data-device', 'iphone');
    await expect(choices.first().locator('[data-here]')).toBeVisible();
    await expect(choices.last().locator('[data-here]')).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`${root}${lesson}#choose$`));
    // The lessons list.
    await page.goto('lessons/');
    await expect(card(page).locator('[data-go]')).toHaveText(t('lessons.continue', { n: 4 }));
    await expect(card(page).locator('[data-go]')).toHaveAttribute('href', `${config.basePath}${lesson}iphone/4/`);
    // Home.
    await page.goto('');
    await expect(page.locator('[data-start]')).toHaveAttribute('href', `${config.basePath}${lesson}iphone/4/`);
    const name = (await page.locator(`[data-home-lesson][href="${config.basePath}${lesson}"]`).textContent())?.trim() ?? '';
    await expect(page.locator('[data-start]')).toHaveText(t('lessons.continue', { n: 4 }));
    await expect(page.locator('[data-start-hint]')).toHaveText(name);
    // My progress and the card count the device's tasks in the same words: the steps to do (with
    // the tick) of the iPhone are 4 of the lesson's 5.
    await page.goto('progress/');
    await expect(card(page).locator('[data-state-text]')).toHaveText(t('progress.started'));
    await expect(card(page).locator('[data-count-text]')).toHaveText(t('progress.ticked', { n: 0, total: 4 }));
    await page.goto('card/');
    await expect(page.locator('[data-card-lessons] li', { hasText: t('progress.ticked', { n: 0, total: 4 }) })).toHaveCount(1);
  });

  test('steps every device has do not tell the device: "Continue" asks for it', async ({ page }) => {
    await visit(page, 'android', [1, 2, 3]);
    await page.goto('lessons/');
    await expect(card(page).locator('[data-go]')).toHaveAttribute('href', `${config.basePath}${lesson}`);
    await expect(card(page).locator('[data-go]')).toHaveText(t('lessons.continue', { n: 3 }));
    await page.goto('');
    await expect(page.locator('[data-start]')).toHaveAttribute('href', `${config.basePath}${lesson}`);
    await page.goto(lesson);
    await expect(page.locator('[data-here]:visible')).toHaveCount(0);
    // On the device's own page the address says it.
    await page.goto(`${lesson}android/`);
    await expect(page.locator('[data-go]')).toHaveAttribute('href', `${config.basePath}${lesson}android/3/`);
  });

  test('a learner who changed device: counts use the best guess, "Continue" asks for the device', async ({ page }) => {
    await visit(page, 'iphone', [1, 2, 3, 4]);
    await visit(page, 'android', [5]);
    await page.goto('progress/');
    await expect(card(page).locator('[data-count-text]')).toHaveText(t('progress.ticked', { n: 0, total: 4 }));
    await page.goto('lessons/');
    await expect(card(page).locator('[data-go]')).toHaveAttribute('href', `${config.basePath}${lesson}`);
  });

  test('the end page alone is not "finished": every list leads back to the first task left; all ticked, done', async ({ page }) => {
    await visit(page, 'iphone', steps.iphone);
    await page.goto(`${lesson}iphone/done/`);
    // Nothing ticked (one definition of done, src/lib/progress/state.ts): "Continue" to the iPhone's first task.
    await page.goto('lessons/');
    await expect(card(page)).not.toHaveClass(/is-done/);
    await expect(card(page).locator('[data-done]')).toBeHidden();
    await expect(card(page).locator('[data-go]')).toHaveText(t('lessons.continue', { n: 1 }));
    await expect(card(page).locator('[data-go]')).toHaveAttribute('href', `${config.basePath}${lesson}iphone/1/`);
    // My progress says the learner reached the end, not that it is finished.
    await page.goto('progress/');
    await expect(card(page).locator('[data-state-text]')).toHaveText(t('progress.reachedEnd'));
    await expect(card(page).locator('[data-count-text]')).toHaveText(t('progress.ticked', { n: 0, total: 4 }));
    // Every step to do of the iPhone ticked (its "Continue" key): finished.
    for (const n of steps.iphone.slice(0, 4)) {
      await page.goto(`${lesson}iphone/${n}/`);
      await page.locator('.player-nav a[rel="next"]').click();
      await page.waitForURL((url) => !url.pathname.endsWith(`/iphone/${n}/`));
    }
    await page.goto('progress/');
    await expect(card(page).locator('[data-state-text]')).toHaveText(t('progress.done'));
    await page.goto('lessons/#lesson-900-device-test'); // the card may sit in its group's fold
    await expect(card(page)).toHaveClass(/is-done/);
    await expect(card(page).locator('[data-done]')).toBeVisible();
    const stored = (await storedProgress(page)).lessons['900-device-test'];
    expect(stored.seenSteps).toEqual([1, 2, 3, 4, 6]);
    expect(stored.finishedAt).toBeTruthy();
  });

  test('a progress card restores the steps; the device is read from them again', async ({ page }) => {
    await page.goto('restore/#p=v2~900=1-4');
    await page.getByRole('button', { name: t('restore.askYes') }).click();
    await expect(page.getByRole('status')).toHaveText(t('restore.fromQr'));
    expect((await storedProgress(page)).lessons['900-device-test'].seenSteps).toEqual([1, 2, 3, 4]);
    await page.goto('lessons/');
    await expect(card(page).locator('[data-go]')).toHaveAttribute('href', `${config.basePath}${lesson}iphone/4/`);
    await expect(card(page).locator('[data-go]')).toHaveText(t('lessons.continue', { n: 4 }));
    // And the card made on this device carries the same step numbers.
    await page.goto('card/');
    await expect(page.locator('[data-card]')).toHaveAttribute('data-restore', /#p=v4~m\d+~900=1-4$/);
  });

  test('finished on the iPhone, then the Android task only opened: every list still says finished', async ({ page }) => {
    // Every iPhone task ticked and Finish pressed (a card), then Android's own task opened, not ticked:
    // both devices now have 5 steps seen, and Android, first in platforms:, used to win the tie.
    await page.goto('restore/#p=v3~900=1-4,6.1-4!');
    await page.getByRole('button', { name: t('restore.askYes') }).click();
    await expect(page.getByRole('status')).toHaveText(t('restore.fromQr'));
    await visit(page, 'android', [5]);
    await page.goto('progress/');
    await expect(card(page).locator('[data-state-text]')).toHaveText(t('progress.done'));
    await page.goto('lessons/');
    await expect(card(page)).toHaveClass(/is-done/);
    await page.goto('card/');
    await expect(page.locator('[data-card-lessons] li[data-done="true"]')).toHaveCount(1);
    await expect(page.locator('[data-card-lessons] li[data-state="end"]')).toHaveCount(0);
  });

  test('nothing is stored but the allow-listed keys, no cookie; the progress record holds no device', async ({ page, context }) => {
    await visit(page, 'iphone', [1, 2, 3, 4]);
    await page.goto(lesson);
    await page.goto(`${lesson}iphone/`);
    await page.goto(`${lesson}iphone/done/`);
    await page.goto(`${nextLesson}iphone/`);
    await page.goto('lessons/');
    await page.goto('');
    await page.goto('progress/');
    await page.goto('card/');
    const allowed = allowList(config.features?.progressSync === true);
    expect(allowed.local.length, 'the allow-list in docs/SECURITY-MODEL.md was found').toBeGreaterThan(0);
    const stored = await page.evaluate(() => ({ local: Object.keys(localStorage), session: Object.keys(sessionStorage) }));
    expect(stored.local.filter((k) => !allowed.local.includes(k))).toEqual([]);
    expect(stored.session.filter((k) => !allowed.session.includes(k))).toEqual([]);
    expect(await context.cookies()).toEqual([]);
    // The progress record itself: step numbers and times, no device. The device the steps seen
    // tell is kept under its own key only (decision 011), never in what sync or a card reads.
    const raw = await page.evaluate((key) => localStorage.getItem(key) ?? '', `${config.siteId}:progress:v1`);
    expect(raw).not.toMatch(/iphone|android/i);
  });
});

test.describe('asked once (decision 011)', () => {
  const kept = (page: import('@playwright/test').Page) =>
    page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? '{}'), `${config.siteId}:device:v1`);

  test('the device pressed once opens straight away in the next lessons, on their pages and their step addresses', async ({ page }) => {
    await page.goto(lesson);
    const pick = page.getByRole('region', { name: t('devices.title') });
    await expect(pick.getByText(t('devices.remember'))).toBeVisible();
    await pick.getByRole('link', { name: t('platforms.iphone.long') }).click();
    await expect(page).toHaveURL(new RegExp(`${root}${lesson}iphone/$`));
    expect(Object.values(await kept(page))).toEqual([{ phone: 'iphone' }]);
    await page.goto(nextLesson);
    await expect(page).toHaveURL(new RegExp(`${root}${nextLesson}iphone/$`));
    await page.goto(lesson);
    await expect(page).toHaveURL(new RegExp(`${root}${lesson}iphone/$`));
    await page.goto(`${lesson}4/`);
    await expect(page).toHaveURL(new RegExp(`${root}${lesson}iphone/4/$`));
    await page.goto(`${lesson}print/`);
    await expect(page).toHaveURL(new RegExp(`${root}${lesson}iphone/print/$`));
  });

  test('"Not your device? Choose another" asks again, and the new pick replaces the old one', async ({ page }) => {
    await page.goto(lesson);
    await page.getByRole('link', { name: t('platforms.iphone.long') }).click();
    await page.getByRole('link', { name: t('devices.other') }).click();
    await expect(page).toHaveURL(new RegExp(`${root}${lesson}#choose$`));
    const pick = page.getByRole('region', { name: t('devices.title') });
    await pick.getByRole('link', { name: t('platforms.android.long') }).click();
    await expect(page).toHaveURL(new RegExp(`${root}${lesson}android/$`));
    await page.goto(nextLesson);
    await expect(page).toHaveURL(new RegExp(`${root}${nextLesson}android/$`));
    expect(Object.values(await kept(page))).toEqual([{ phone: 'android' }]);
  });

  test('"Not sure which one you have?" says how to tell, and which device the page seems to be read on', async ({ page }) => {
    await page.goto(lesson);
    const how = page.locator('[data-device-how]');
    await how.locator('summary').click();
    await expect(how).toContainText(t('devices.howTo.phones'));
    await expect(how).not.toContainText(t('devices.howTo.computers'));
  });

  test('the question never shows while the page goes on to the kept device; it shows when asked again', async ({ page }) => {
    await page.goto(lesson);
    await page.getByRole('link', { name: t('platforms.iphone.long') }).click();
    await expect(page).toHaveURL(new RegExp(`${root}${lesson}iphone/$`));
    // From the next page on: when the question first enters the page, it is already out of sight.
    await page.addInitScript(() => {
      const w = window as unknown as { questionHidden?: boolean };
      new MutationObserver((_, me) => {
        if (!document.querySelector('.device-pick, .device-question')) return;
        w.questionHidden = document.documentElement.classList.contains('device-wait');
        localStorage.setItem('test:question-hidden', String(w.questionHidden));
        me.disconnect();
      }).observe(document, { subtree: true, childList: true });
    });
    await page.goto(nextLesson);
    await expect(page).toHaveURL(new RegExp(`${root}${nextLesson}iphone/$`));
    expect(await page.evaluate(() => localStorage.getItem('test:question-hidden'))).toBe('true');
    // "Not your device?": the question shows at once.
    await page.goto(`${nextLesson}#choose`);
    await expect(page.locator('.device-pick')).toBeVisible();
    await expect(page.locator('html')).not.toHaveClass(/device-wait/);
  });

  test('a learner whose progress from before tells the device is not asked', async ({ page }) => {
    await visit(page, 'android', [1, 2, 3, 5]);
    await page.goto(nextLesson);
    await expect(page).toHaveURL(new RegExp(`${root}${nextLesson}android/$`));
    expect(Object.values(await kept(page))).toEqual([expect.objectContaining({ phone: 'android' })]);
  });

  test('Back from the device page leads where the learner came from, not to the question', async ({ page }) => {
    await page.goto(lesson);
    await page.getByRole('link', { name: t('platforms.iphone.long') }).click();
    await page.goto('lessons/');
    await page.goto(nextLesson);
    await expect(page).toHaveURL(new RegExp(`${root}${nextLesson}iphone/$`));
    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`${root}lessons/$`));
  });
});
