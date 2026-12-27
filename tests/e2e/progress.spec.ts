/**
 * Static mode (no backend): My progress, the printable card and restoring from its QR link.
 * Runs on any fork's build (texts come from the default locale's strings).
 */
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { builtPages, config, finishGuide, goOnFrom, guideStepsToDo, root, t, tIn } from './helpers';

const lesson = `lessons/00-how-to-use/`;
const key = `${config.siteId}:progress:v1`;

async function deviceProgress(page: import('@playwright/test').Page) {
  const state = JSON.parse((await page.evaluate((k) => localStorage.getItem(k), key)) ?? 'null');
  return state ? (state.progress[state.activeProfileId]?.lessons ?? {}) : {};
}

const stepsToDo = guideStepsToDo;

test('My progress counts the ticked steps; a lesson is finished only when every step to do is ticked', async ({ page }) => {
  const toDo = stepsToDo();
  test.skip(toDo.length < 3, 'the guide lesson has fewer than three steps to do');
  const row = page.locator('[data-lesson-id="00-how-to-use"]');
  const lessons = async () => page.locator('[data-lesson-id]').count();
  // Two ticked with the main key at the bottom, "Continue".
  for (const path of toDo.slice(0, 2)) {
    await page.goto(path);
    await goOnFrom(page);
  }
  await page.goto(`progress/`);
  await expect(row).toHaveAttribute('data-state', 'started');
  await expect(row.locator('[data-state-text]')).toHaveText(t('progress.started'));
  await expect(row.locator('[data-count-text]')).toHaveText(t('progress.ticked', { n: 2, total: toDo.length }));

  // Finish pressed with steps left unticked: the end is reached, the lesson is not finished.
  await page.goto(`${lesson}done/`);
  await page.getByRole('link', { name: t('nav.progress'), exact: true }).click();
  await expect(row).toHaveAttribute('data-state', 'end');
  await expect(row.locator('[data-state-text]')).toHaveText(t('progress.reachedEnd'));
  await expect(row.locator('[data-count-text]')).toHaveText(t('progress.ticked', { n: 2, total: toDo.length }));
  await expect(page.locator('[data-summary]')).toHaveText(t('progress.summary', { done: 0, total: await lessons() }));

  // The rest ticked: finished.
  for (const path of toDo.slice(2)) {
    await page.goto(path);
    await goOnFrom(page);
  }
  await page.goto(`progress/`);
  await expect(row).toHaveAttribute('data-state', 'done');
  await expect(row.locator('[data-state-text]')).toHaveText(t('progress.done'));
  await expect(row.locator('[data-count-text]')).toBeHidden();
  await expect(page.locator('[data-summary]')).toHaveText(t('progress.summary', { done: 1, total: await lessons() }));
});

/**
 * Finding 7 of the 2026-12-20 review: with the first task skipped, the lessons said "Done" and the
 * card "Finished" while My progress said 4 of 5. Now every screen says the same, and "Continue"
 * leads back to the task skipped (src/lib/progress/state.ts › lessonView).
 */
test('a skipped task: no screen says finished, and Continue leads back to it', async ({ page }) => {
  const [skipped, ...rest] = stepsToDo();
  test.skip(!skipped || rest.length === 0, 'the guide lesson has fewer than two steps to do');
  // Opened, then left without its "Continue" (Back, the Lessons key, a closed tab): no tick.
  await page.goto(skipped!);
  for (const path of rest) {
    await page.goto(path);
    await goOnFrom(page);
  }
  await page.goto(`${lesson}done/`);
  // The end page too: the end reached, not finished, and the way back to the task skipped (recheck 2026-12-21).
  await expect(page.locator('h1')).toHaveText(t('player.lessonEnd'));
  await expect(page.locator('[data-done-count]')).toHaveText(t('progress.ticked', { n: rest.length, total: rest.length + 1 }));
  // The learner's device version of that step when the lesson has one (…/android/3/), like the lessons list.
  const n = skipped!.match(/(\d+)\/$/)![1];
  await expect(page.locator('[data-done-continue]')).toHaveAttribute('href', new RegExp(`/${n}/$`));
  // Some tasks ticked: "Continue from step n" (with none ticked it says "Start from step n").
  await expect(page.locator('[data-done-continue]')).toHaveText(new RegExp(`^${t('lessons.continue', { n: '@' }).split('@')[0]}\\d`));

  await page.goto('progress/');
  const row = page.locator('[data-lesson-id="00-how-to-use"]');
  await expect(row).toHaveAttribute('data-state', 'end');
  await expect(row.locator('[data-count-text]')).toHaveText(t('progress.ticked', { n: rest.length, total: rest.length + 1 }));

  await page.goto('card/');
  const line = page.locator('[data-card-lessons] li');
  await expect(line).toHaveAttribute('data-done', 'false');
  await expect(line).toContainText(t('progress.reachedEnd'));
  await expect(line).not.toContainText(t('progress.done'));

  await page.goto('lessons/');
  const card = page.locator('[data-lesson-list] [data-lesson-id="00-how-to-use"]').first();
  await expect(card.locator('[data-done]')).toBeHidden();
  await card.locator('[data-go]').click();
  await expect(page).toHaveURL(new RegExp(`/${n}/$`));
  await goOnFrom(page); // its "Continue" ticks it: finished everywhere
  await page.goto('lessons/');
  await expect(card.locator('[data-done]')).toBeVisible();
});

test('My progress: "Continue where you stopped" on the first screen of a phone, then the lessons under way, finished, not started', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('progress/');
  await expect(page.locator('[data-continue]')).toBeHidden();
  const rows = await page.locator('[data-lesson-id]').evaluateAll((list) =>
    list.map((r) => {
      const el = r as HTMLElement;
      return {
        id: el.dataset.lessonId!,
        steps: Number(el.dataset.steps),
        ticks: JSON.parse(el.dataset.ticks ?? '[]') as number[],
        split: !!el.dataset.variants,
      };
    }),
  );
  test.skip(rows.length < 3, 'fewer than three lessons');
  // Started in the player: the last lesson of the list (the same on every device), two steps seen.
  const started = rows.filter((r) => !r.split && r.steps >= 2).at(-1)!;
  const finished = rows.find((r) => r.id !== started.id && !r.split)!;
  await page.goto(`lessons/${started.id}/1/`);
  await page.goto(`lessons/${started.id}/2/`);
  await expect.poll(async () => (await deviceProgress(page))[started.id]?.seenSteps).toEqual([1, 2]);
  // Finished earlier: every step seen and every task ticked.
  await page.evaluate(
    ({ k, f }) => {
      const state = JSON.parse(localStorage.getItem(k)!);
      const day = '2026-12-01T10:00:00.000Z';
      const all = Array.from({ length: f.steps }, (_, i) => i + 1);
      state.progress[state.activeProfileId].lessons[f.id] = { seenSteps: all, doneSteps: f.ticks, finishedAt: day, updatedAt: day };
      localStorage.setItem(k, JSON.stringify(state));
    },
    { k: key, f: finished },
  );

  await page.goto('progress/');
  const go = page.locator('[data-continue-link]');
  await expect(go).toHaveText(t('lessons.continue', { n: 2 }));
  await expect(go).toBeInViewport({ ratio: 1 });
  await expect(go).toHaveAttribute('href', new RegExp(`lessons/${started.id}/2/$`));
  const title = (await page.locator(`[data-lesson-id="${started.id}"] a`).innerText()).trim();
  await expect(page.locator('[data-continue-hint]')).toHaveText(title);
  // The lists: under way, finished, not started; the lesson under way first.
  await expect(page.locator('.progress-group:not([hidden]) h2')).toHaveText([
    t('progress.listStarted'),
    t('progress.listDone'),
    t('progress.listNew'),
  ]);
  await expect(page.locator('[data-group="started"] [data-lesson-id]')).toHaveCount(1);
  await expect(page.locator('[data-group="started"] [data-lesson-id]')).toHaveAttribute('data-lesson-id', started.id);
  await expect(page.locator(`[data-group="done"] [data-lesson-id="${finished.id}"]`)).toHaveAttribute('data-state', 'done');
  await expect(page.locator('[data-group="new"] [data-lesson-id]')).toHaveCount(rows.length - 2);
  await go.click();
  await expect(page).toHaveURL(new RegExp(`lessons/${started.id}/2/$`));
});

// Finding 12 of the 2026-12-20 review: My progress offered email saving on a site without it.
test('email saving off: "Continue on another device" offers the card only, not a word of email', async ({ page }) => {
  test.skip(config.features.progressSync && config.features.emailCodeLogin, 'this site saves progress with email (sync-e2e checks it)');
  // Nothing begun: no card to print yet, only "I have a card".
  await page.goto('progress/');
  await expect(page.locator('[data-other-device-text]')).toBeHidden();
  await expect(page.locator('[data-print-link]')).toBeHidden();
  await expect(page.getByRole('link', { name: t('progress.restore') })).toBeVisible();
  await page.goto(`${lesson}1/`);
  await page.goto('progress/');
  await expect(page.locator('[data-other-device-text]')).toHaveText(t('progress.otherDeviceText'));
  await expect(page.locator('[data-print-link]')).toBeVisible();
  await expect(page.getByText(t('progress.otherDeviceEmail'))).toHaveCount(0);
  await expect(page.locator('[data-save-link]')).toHaveCount(0);
  await expect(page.locator('[data-saved-as]')).toBeHidden();
});

/** The file "Download my data" gives. */
async function downloadMyData(page: import('@playwright/test').Page) {
  await page.goto(`progress/`);
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: t('progress.download') }).click()]);
  expect(download.suggestedFilename()).toMatch(new RegExp(`^${config.siteId}-my-data-\\d{4}-\\d{2}-\\d{2}\\.json$`));
  return JSON.parse(await (await download.createReadStream()).toArray().then((c) => Buffer.concat(c).toString()));
}

test('download my data gives a JSON file with the device progress', async ({ page }) => {
  await page.goto(`${lesson}1/`);
  const data = await downloadMyData(page);
  expect(data.account).toBeNull();
  expect(data.device.progress.lessons).toHaveProperty('00-how-to-use');
});

// Finding 4 of the 2026-12-20 review: the second learner's file held both learners.
test('download my data holds only the learner who is learning, not the others on the device', async ({ page }) => {
  await page.goto(`${lesson}1/`); // the first learner
  await page.goto(`who/`);
  await page.getByRole('button', { name: t('who.add') }).click();
  await page.getByLabel(t('who.nameLabel')).fill('Ona');
  await page.getByRole('button', { name: t('who.save'), exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${root}$`));
  await page.goto(`${lesson}2/`);
  const data = await downloadMyData(page);
  expect(data.device.learner.label).toBe('Ona');
  expect(data.device.progress.lessons['00-how-to-use'].seenSteps).toEqual([2]);
  expect(JSON.stringify(data)).not.toContain('"seenSteps":[1]');
  expect(data.device).not.toHaveProperty('profiles');
});

test('delete my progress on this device asks once, then deletes', async ({ page }) => {
  await page.goto(`${lesson}1/`);
  await page.goto(`progress/`);
  await page.getByRole('button', { name: t('progress.deleteDevice') }).click();
  await page.getByRole('button', { name: t('progress.cancel') }).click();
  expect(await deviceProgress(page)).toHaveProperty('00-how-to-use');
  await page.getByRole('button', { name: t('progress.deleteDevice') }).click();
  await page.getByRole('button', { name: t('progress.deleteDeviceYes') }).click();
  await expect(page.getByRole('status')).toHaveText(t('progress.deletedDevice'));
  expect(await deviceProgress(page)).toEqual({});
});

test('delete my progress also brings the come-back card back, so the lessons start as on a new device', async ({ page }) => {
  await page.goto(`${lesson}1/`);
  const key = `${config.siteId}:come-back:v1`;
  await page.evaluate((k) => localStorage.setItem(k, 'closed'), key);
  await page.goto(`progress/`);
  await page.getByRole('button', { name: t('progress.deleteDevice') }).click();
  await page.getByRole('button', { name: t('progress.deleteDeviceYes') }).click();
  await expect(page.getByRole('status')).toHaveText(t('progress.deletedDevice'));
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBeNull();
});

/**
 * The whole review of 2026-12-26: a learner who opened every step and left the last task undone (went
 * off to do it in another app) read "Continue from step 5" on home and the lists, and "Start the
 * lesson" on the lesson's own first page, back to step 1. And after the browser's Back from step 3 that
 * page still said "Start the lesson". It says what the lists say, and is drawn again as they are.
 */
test("the lesson's first page continues where the lists do: every step opened, the last task not done; and after Back", async ({
  page,
}) => {
  // A lesson with one list of steps, its first page with the key, and a task to do on its last step.
  const cover = builtPages()
    .filter((p) => /^lessons\/[^/]+\/$/.test(p))
    .map((p) => ({ p, html: readFileSync(`dist/${p}index.html`, 'utf8') }))
    .map(({ p, html }) => ({
      id: p.split('/')[1]!,
      steps: Number(html.match(/data-cover="[^"]+"[^>]* data-steps="(\d+)"/)?.[1]),
      ticks: JSON.parse(html.match(/data-cover="[^"]+"[^>]* data-ticks="([^"]*)"/)?.[1] || '[]') as number[],
      go: html.includes('data-go'),
    }))
    .find((c) => c.go && c.steps > 1 && c.ticks.includes(c.steps));
  test.skip(!cover, 'no lesson with one list of steps ends on a task');
  const { id, steps, ticks } = cover!;
  const go = page.locator('[data-go]');
  await page.goto(`lessons/${id}/`);
  const start = await go.innerText();
  for (let n = 1; n <= steps; n++) await page.goto(`lessons/${id}/${n}/`);
  expect((await deviceProgress(page))[id].seenSteps).toHaveLength(steps);
  await page.goto('lessons/');
  const href = await page.locator(`[data-lesson-id="${id}"] [data-go]`).getAttribute('href');
  expect(href).toMatch(new RegExp(`/${id}/${steps}/$`));
  await page.goto(`lessons/${id}/`);
  await expect(go).toHaveText(t('lessons.continue', { n: steps }));
  await expect(go).toHaveAttribute('href', href!);
  // The same page shown again from the browser's memory, after the progress changed: drawn again, both ways.
  const shownAgain = async (lesson: object | null) => {
    await page.evaluate(
      ({ k, id, lesson }) => {
        const state = JSON.parse(localStorage.getItem(k)!);
        const lessons = state.progress[state.activeProfileId].lessons;
        if (lesson) lessons[id] = lesson;
        else delete lessons[id];
        localStorage.setItem(k, JSON.stringify(state));
        window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
      },
      { k: key, id, lesson },
    );
  };
  const day = '2026-12-01T10:00:00.000Z';
  const all = Array.from({ length: steps }, (_, i) => i + 1);
  await shownAgain({ seenSteps: all, doneSteps: ticks, finishedAt: day, updatedAt: day });
  await expect(page.locator('[data-cover-done]')).toBeVisible();
  await expect(go).toHaveText((await go.getAttribute('data-again'))!);
  await shownAgain(null);
  await expect(page.locator('[data-cover-done]')).toBeHidden();
  await expect(go).toHaveText(start);
  await expect(go).toHaveAttribute('href', new RegExp(`/${id}/1/$`));
});

/**
 * A browser that keeps nothing (its storage switched off for the site, or full): the lessons work, and
 * no page says "saved" where nothing is (the whole review of 2026-12-26: the end of every lesson said
 * "Your progress is saved on this device", and a card was "added").
 */
for (const [how, breakIt] of [
  [
    'switched off',
    () => {
      const refuse = {
        get(): never {
          throw new DOMException('denied', 'SecurityError');
        },
      };
      Object.defineProperty(window, 'localStorage', refuse);
      Object.defineProperty(window, 'sessionStorage', refuse);
    },
  ],
  [
    'full',
    () => {
      Storage.prototype.setItem = () => {
        throw new DOMException('full', 'QuotaExceededError');
      };
    },
  ],
] as const) {
  test(`storage ${how}: the end of a lesson, My progress and a card say that nothing is saved`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    // A card from a browser that works, taken before this one's storage goes.
    await page.goto(`${lesson}1/`);
    await page.goto('card/');
    const link = (await page.locator('[data-card]').getAttribute('data-restore'))!;
    await page.evaluate(() => localStorage.clear());
    await page.addInitScript(breakIt);

    await page.goto(guideStepsToDo()[0]!);
    await goOnFrom(page); // the steps work as before
    await page.goto(`${lesson}done/`);
    await expect(page.locator('[data-not-saved]')).toHaveText(t('progress.notKept'));
    await expect(page.locator('[data-saved]')).toBeHidden();
    await expect(page.locator('[data-done-left]')).toBeHidden(); // no "0 of 5 done": the ticks were not kept
    await page.goto('progress/');
    await expect(page.locator('[data-on-device]')).toHaveText(t('progress.notKept'));
    await page.goto(link.slice(link.indexOf('restore/')));
    await expect(page.getByRole('status')).toHaveText(t('restore.notKept'));
    await expect(page.locator('[data-ask-qr]')).toBeHidden();
    expect(errors).toEqual([]);
  });
}

test('without JavaScript the end of a lesson does not say that anything is saved; with it, it does', async ({ browser, page }) => {
  await page.goto(`${lesson}done/`);
  await expect(page.locator('[data-saved]')).toHaveText(t('player.lessonDoneText'));
  await expect(page.locator('[data-saved]')).toBeVisible();
  await expect(page.locator('[data-not-saved]')).toBeHidden();
  const plain = await browser.newContext({ javaScriptEnabled: false, baseURL: test.info().project.use.baseURL });
  const off = await plain.newPage();
  await off.goto(`${lesson}done/`);
  await expect(off.locator('h1')).toBeVisible();
  await expect(off.getByText(t('player.lessonDoneText'))).toBeHidden();
  await plain.close();
});

/**
 * "Done. Your progress is deleted.", then the browser's Back: the end page behind it opened again and
 * wrote its lesson down once more (the whole review of 2026-12-26). The page behind writes nothing by
 * itself (src/lib/progress/local.ts › hold); the learner's next press on a page starts afresh.
 */
test('after "Delete my progress" the browser\'s Back brings nothing back; the next press starts afresh', async ({ page }) => {
  await finishGuide(page);
  await page.getByRole('link', { name: t('nav.progress') }).click();
  await page.getByRole('button', { name: t('progress.deleteDevice') }).click();
  await page.getByRole('button', { name: t('progress.deleteDeviceYes') }).click();
  await expect(page.getByRole('status')).toHaveText(t('progress.deletedDevice'));
  await page.goBack();
  await expect(page.locator('main[data-finished]')).toBeVisible();
  await page.waitForLoadState('load');
  expect(await deviceProgress(page)).toEqual({});
  await expect(page.locator('[data-saved]')).toBeHidden(); // nothing was written, so nothing says so
  await page.goBack(); // the last step
  await page.waitForLoadState('load');
  expect(await deviceProgress(page)).toEqual({});
  await goOnFrom(page); // a press: from now on it counts again
  await expect.poll(async () => Object.keys(await deviceProgress(page))).toEqual(['00-how-to-use']);
});

/**
 * Finding 1 of the 2026-12-20 review: a tab opened earlier kept a copy of the progress and wrote
 * it back. A tick there erased what a newer tab saved, and after "Delete my progress" in another
 * tab it brought the deleted history back (src/lib/progress/local.ts).
 */
test('two tabs: a tick in the older tab keeps what the newer tab saved', async ({ context, page }) => {
  const [first, second] = stepsToDo();
  test.skip(!second, 'the guide lesson has fewer than two steps to do');
  await page.goto(first!); // the older tab, left open on a step to do
  const newer = await context.newPage();
  await newer.goto(`${lesson}${1}/`);
  await newer.goto(second!);
  await goOnFrom(newer);
  await newer.goto(`${lesson}done/`);
  await goOnFrom(page); // its "Continue", in the older tab
  const now = (await deviceProgress(page))['00-how-to-use'];
  expect(now.finishedAt).toBeTruthy();
  expect(now.seenSteps).toContain(1);
  expect(now.doneSteps).toHaveLength(2);
});

test('two tabs: after "Delete my progress" in one, the other shows the truth and a tick there restores nothing', async ({
  context,
  page,
}) => {
  const [first] = stepsToDo();
  test.skip(!first, 'the guide lesson has no step to do');
  for (const n of [1, 2, 3]) await page.goto(`${lesson}${n}/`);
  await page.goto(`${lesson}done/`);
  await page.goto(first!); // the older tab, open on a step to do
  await page.evaluate(() => Object.assign(window, { notReloaded: true }));
  const other = await context.newPage();
  await other.goto(`progress/`);
  await other.getByRole('button', { name: t('progress.deleteDevice') }).click();
  await other.getByRole('button', { name: t('progress.deleteDeviceYes') }).click();
  await expect(other.getByRole('status')).toHaveText(t('progress.deletedDevice'));
  // The older tab loads again by itself (the browser tells it about the change).
  // A check that runs while the page loads again throws (its old page is gone): poll again.
  await expect.poll(() => page.evaluate(() => 'notReloaded' in window).catch(() => true)).toBe(false);
  await page.waitForLoadState('load');
  expect(await deviceProgress(page)).toEqual({}); // loaded again by itself: it recorded nothing
  await goOnFrom(page); // the step's "Continue": its tick, then the step it leads to
  const opened = await page.locator('main[data-step]').getAttribute('data-step');
  const now = await deviceProgress(page);
  expect(Object.keys(now)).toEqual(['00-how-to-use']);
  expect(now['00-how-to-use'].finishedAt).toBeUndefined();
  // Not even the step open then (the learner did not open it again): only the one the key opened.
  expect(now['00-how-to-use'].seenSteps).toEqual(opened ? [Number(opened)] : []);
  expect(now['00-how-to-use'].doneSteps).toHaveLength(1); // only the tick made now
});

/**
 * The 2026-12-21 recheck: an end page left open loaded again after "Delete my progress" in another
 * tab and marked its lesson finished again; after "Add a learner" the new learner had a finished
 * lesson, and a step left open put its visit in their download. A page that loads again by itself
 * writes nothing until the learner acts on it (src/lib/progress/local.ts › held).
 */
test('two tabs: an end page and a step left open bring nothing back after Delete, and give a new learner nothing', async ({
  context,
  page,
}) => {
  await finishGuide(page); // finished; its end page stays open
  const step = await context.newPage();
  await step.goto(`${lesson}2/`); // and a step, in another old tab
  const old = [page, step];
  /** Waits until every old tab has loaded again by itself (the browser tells it about the change) and run its scripts. */
  const watch = async () => {
    for (const p of old) await p.evaluate(() => Object.assign(window, { notReloaded: true }));
    return async () => {
      for (const p of old) {
        await expect.poll(() => p.evaluate(() => 'notReloaded' in window).catch(() => true)).toBe(false);
        await p.waitForLoadState('load');
      }
    };
  };

  const other = await context.newPage();
  await other.goto('progress/');
  const lessons = await other.locator('[data-lesson-id]').count();
  let reloaded = await watch();
  await other.getByRole('button', { name: t('progress.deleteDevice') }).click();
  await other.getByRole('button', { name: t('progress.deleteDeviceYes') }).click();
  await expect(other.getByRole('status')).toHaveText(t('progress.deletedDevice'));
  await reloaded();
  expect(await deviceProgress(other)).toEqual({});

  reloaded = await watch();
  await other.goto('who/');
  await other.getByRole('button', { name: t('who.add') }).click();
  await other.getByLabel(t('who.nameLabel')).fill('Ona');
  await other.getByRole('button', { name: t('who.save'), exact: true }).click();
  await expect(other).toHaveURL(new RegExp(`${root}$`));
  await reloaded();
  await other.goto('progress/');
  await expect(other.locator('[data-summary]')).toHaveText(t('progress.summary', { done: 0, total: lessons }));
  expect(await deviceProgress(other)).toEqual({});
  const data = await downloadMyData(other);
  expect(data.device.learner.label).toBe('Ona');
  expect(data.device.progress.lessons).toEqual({});
});

/**
 * The second 2026-12-21 recheck: after a learner was added (and so picked) in another tab, the old
 * tab loaded again and its next press made it work for the new learner: a tick there went into
 * their progress. Each tab keeps its own learner (src/lib/progress/local.ts › learnerOf).
 */
test('two tabs: a learner added in another tab never takes over an open step; its tick and download stay with its learner', async ({
  context,
  page,
}) => {
  const [first] = stepsToDo();
  test.skip(!first, 'the guide lesson has no step to do');
  await page.goto(first!);
  await page.evaluate(() => Object.assign(window, { notReloaded: true }));
  const other = await context.newPage();
  await other.goto('who/');
  await other.getByRole('button', { name: t('who.add') }).click();
  await other.getByLabel(t('who.nameLabel')).fill('Ona');
  await other.getByRole('button', { name: t('who.save'), exact: true }).click();
  await expect(other).toHaveURL(new RegExp(`${root}$`));
  // The old tab loads again by itself, then the learner ticks there with the step's "Continue".
  await expect.poll(() => page.evaluate(() => 'notReloaded' in window).catch(() => true)).toBe(false);
  await page.waitForLoadState('load');
  await goOnFrom(page);
  type Saved = {
    activeProfileId: string;
    profiles: { id: string; label: string }[];
    progress: Record<string, { lessons: Record<string, { doneSteps?: number[] }> }>;
  };
  const saved = JSON.parse((await page.evaluate((k) => localStorage.getItem(k), key)) ?? 'null') as Saved;
  const ona = saved.profiles.find((p) => p.label === 'Ona')!;
  const mine = saved.profiles.find((p) => p.id !== ona.id)!;
  expect(saved.activeProfileId).toBe(ona.id); // picked last: a new tab starts with Ona
  expect(saved.progress[ona.id]?.lessons ?? {}).toEqual({});
  expect(saved.progress[mine.id]?.lessons['00-how-to-use']?.doneSteps).toHaveLength(1);
  // "Download my data" in each tab: that tab's learner, never the other's.
  const theirs = await downloadMyData(other);
  expect(theirs.device.learner.id).toBe(ona.id);
  expect(theirs.device.progress.lessons).toEqual({});
  const ours = await downloadMyData(page);
  expect(ours.device.learner.id).toBe(mine.id);
  expect(ours.device.progress.lessons['00-how-to-use'].doneSteps).toHaveLength(1);
});

test('progress card: lessons, QR code, and the QR link restores progress on another device', async ({ page, browser }) => {
  await page.goto(`${lesson}1/`);
  await page.goto(`${lesson}2/`);
  await page.goto(`${lesson}done/`);
  await page.goto(`progress/`);
  const lessons = await page.locator('[data-lesson-id]').count();
  await page.getByRole('link', { name: t('progress.print') }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('card.title'));
  await expect(page.locator('[data-qr] svg[role="img"]')).toHaveAttribute('aria-label', t('card.qrLabel'));
  // Only the lessons started or finished, and one line for the rest (one sheet with any number of lessons).
  await expect(page.locator('[data-card-lessons] li')).toHaveCount(1);
  // Its end reached with no task ticked: "Reached the end" on the card too, not finished (src/lib/progress/state.ts).
  await expect(page.locator('[data-card-lessons] li[data-state="end"]')).toHaveCount(1);
  await expect(page.locator('[data-card-lessons] li[data-done="true"]')).toHaveCount(0);
  await expect(page.locator('[data-not-started]')).toHaveText(t('card.notStarted', { n: lessons - 1 }));
  await expect(page.locator('[data-empty]')).toBeHidden();
  await expect(page.locator('[data-left-out]')).toBeHidden(); // everything fits the code
  const link = await page.locator('[data-card]').getAttribute('data-restore');
  // The card's revision (m + how many step moves it follows, src/lib/progress/card.ts), then the lesson.
  expect(link).toMatch(new RegExp(`^${config.url}${config.basePath}restore/#p=v4~m\\d+~0=1-2!$`));
  // Static site: no word code section.
  await expect(page.locator('[data-words]')).toHaveCount(config.features.progressSync ? 1 : 0);

  // "Another device": a fresh browser context opens the QR link (on this test server).
  const other = await browser.newContext();
  const phone = await other.newPage();
  await phone.goto(`restore/#p=${link!.split('#p=')[1]}`);
  // Asked first: a link alone never changes the progress.
  await expect(phone.getByRole('heading', { name: t('restore.askQr') })).toBeFocused();
  expect(await deviceProgress(phone)).toEqual({});
  await phone.getByRole('button', { name: t('restore.askYes') }).click();
  await expect(phone.getByRole('status')).toHaveText(t('restore.fromQr'));
  await expect(phone).toHaveURL(new RegExp(`${root}restore/$`)); // fragment cleared
  const restored = await deviceProgress(phone);
  expect(restored['00-how-to-use'].seenSteps).toEqual([1, 2]);
  expect(restored['00-how-to-use'].finishedAt).toBeTruthy();
  await other.close();
});

/**
 * Decision 012: a finished lesson stays finished when we change it. Lesson 23 was rewritten whole
 * (step move 2026-12-rework-23, after the rows of clarity round 7 and 2026-12-devices-23): a card
 * printed before brings it back finished, its old ticks gone with its old steps
 * (src/lib/progress/moves.ts; what a device saved before does is in tests/unit/step-moves.test.ts).
 * No screen leads back to it, and it says "Updated" until its new steps were opened.
 */
test('a lesson finished before it was rewritten stays finished: "Updated" beside it, and nothing leads back to it', async ({ page }) => {
  const id = '23-type-text';
  // A card printed with round 7's rows (m15): steps 1-4, 6 and 8 seen, tasks 1, 4, 6 and 8 ticked, finished.
  await page.goto('restore/#p=v4~m15~23=1-4,6,8.1,4,6,8!');
  await page.getByRole('button', { name: t('restore.askYes') }).click();
  await expect(page.getByRole('status')).toHaveText(t('restore.fromQr'));
  const saved = (await deviceProgress(page))[id];
  test.skip(!saved, 'this site has no lesson 23');
  expect([saved.seenSteps, saved.doneSteps ?? []]).toEqual([[], []]);

  // My progress: finished, "Updated", and one line says how many there are; no "Continue" on top.
  const row = page.locator(`[data-progress-page] [data-lesson-id="${id}"]`);
  const count = page.locator('[data-updated-count]');
  await page.goto('progress/');
  await expect(row).toHaveAttribute('data-state', 'done');
  await expect(row.locator('.progress-state')).toHaveText(`${t('progress.done')} ${t('lessons.updated')}`);
  await expect(row.locator('[data-updated]')).toBeVisible();
  await expect(count).toHaveText(t('progress.updatedCount', { n: 1 }));
  await expect(page.locator('[data-continue]')).toBeHidden();
  const variants = JSON.parse((await row.getAttribute('data-variants')) ?? 'null') as Record<string, number[]> | null;
  // The lists: done, "Updated", no key; home goes on to another lesson.
  await page.goto('lessons/');
  const card = page.locator(`[data-lesson-list] [data-lesson-id="${id}"]`).first();
  await expect(card.locator('[data-done]')).toHaveText(`${t('lessons.done')} ${t('lessons.updated')}`);
  await expect(card.locator('[data-updated]')).toBeVisible();
  await expect(card.locator('[data-go]')).toBeHidden();
  await page.goto('');
  await expect(page.locator('[data-start]')).toHaveText(t('home.nextLesson'));
  await expect(page.locator('[data-start]')).not.toHaveAttribute('href', new RegExp(id));
  // Its own first page says that it changed, and that it stays done.
  const note = page.locator('[data-cover-updated]');
  await page.goto(`lessons/${id}/#choose`);
  await expect(page.locator('[data-cover-done]')).toBeVisible();
  await expect(note).toHaveText(t('lessons.updatedNote'));
  await expect(note).toBeVisible();

  // Its new steps looked at, no task done: finished as before, and nothing new in it any more.
  const device = test.info().project.name === 'phone' ? 'android' : 'windows';
  const own = variants ? `lessons/${id}/${device}/` : `lessons/${id}/`;
  const steps = variants?.[device] ?? Array.from({ length: Number(await row.getAttribute('data-steps')) }, (_, i) => i + 1);
  for (const n of steps) {
    await page.goto(`${own}${n}/`);
    await expect.poll(async () => (await deviceProgress(page))[id].seenSteps).toContain(n);
  }
  await page.goto(`${own}done/`);
  await expect(page.locator('main')).toHaveAttribute('data-state', 'finished');
  await page.goto('progress/');
  await expect(row).toHaveAttribute('data-state', 'done');
  await expect(row.locator('[data-updated]')).toBeHidden();
  await expect(count).toBeHidden();
  await page.goto(own);
  await expect(page.locator('[data-cover-done]')).toBeVisible();
  await expect(note).toBeHidden();
});

// The 2026-12-21 recheck: a card left open in another tab printed 0 of 5 after a tick.
test('a card left open draws itself again after a tick in another tab, its square code too', async ({ context, page }) => {
  const toDo = stepsToDo();
  test.skip(toDo.length === 0, 'the guide lesson has no step to do');
  await page.goto(`${lesson}1/`);
  const card = await context.newPage();
  await card.goto('card/');
  const line = card.locator('[data-card-lessons] li');
  await expect(line).toContainText(t('progress.ticked', { n: 0, total: toDo.length }));
  const before = (await card.locator('[data-card]').getAttribute('data-restore'))!;
  await page.goto(toDo[0]!);
  await goOnFrom(page);
  await expect(line).toContainText(t('progress.ticked', { n: 1, total: toDo.length }));
  await expect(card.locator('[data-card]')).not.toHaveAttribute('data-restore', before);
});

// Safari deletes a site's storage after seven days of use without a visit, and a computer cannot scan
// paper (review O-12): the card's own link, kept in the learner's email or messages, brings it back.
test('"Send the link to myself" on the card: the link it shares brings the same progress back in a new browser', async ({
  browser,
  page,
}) => {
  await page.addInitScript(() => {
    // The device's share sheet, as a phone has it: what it is given is kept for the test.
    Object.defineProperty(navigator, 'share', {
      configurable: true,
      value: async (data: ShareData) => {
        (window as unknown as { shared?: ShareData }).shared = data;
      },
    });
  });
  await finishGuide(page);
  await page.goto('card/');
  const send = page.getByRole('button', { name: t('card.sendButton') });
  await expect(send).toBeVisible();
  await send.click();
  const shared = (await page.evaluate(() => (window as unknown as { shared?: ShareData }).shared))!;
  expect(shared.text).toBe(t('card.sendText'));
  expect(shared.url).toBe(await page.locator('[data-card]').getAttribute('data-restore'));
  const link = new URL(shared.url!);
  expect(`${link.origin}${link.pathname}`).toBe(`${config.url}${config.basePath}restore/`);
  const before = await deviceProgress(page);
  expect(before['00-how-to-use']?.finishedAt).toBeTruthy();

  // Another browser with nothing in it: Safari a week later, or a computer.
  const other = await browser.newContext();
  const fresh = await other.newPage();
  await fresh.goto(`restore/${link.hash}`);
  await fresh.getByRole('button', { name: t('restore.askYes') }).click();
  await expect(fresh.getByRole('status')).toHaveText(t('restore.fromQr'));
  const after = await deviceProgress(fresh);
  expect(Object.keys(after).sort()).toEqual(Object.keys(before).sort());
  const sorted = (steps?: number[]) => [...(steps ?? [])].sort((a, b) => a - b);
  for (const [id, was] of Object.entries(before) as [string, { finishedAt?: string; seenSteps?: number[]; doneSteps?: number[] }][]) {
    expect(Boolean(after[id].finishedAt), id).toBe(Boolean(was.finishedAt));
    expect(sorted(after[id].doneSteps), id).toEqual(sorted(was.doneSteps));
    expect(sorted(after[id].seenSteps), id).toEqual(sorted(was.seenSteps));
  }
  await other.close();

  // No share sheet (a computer's browser): the link is copied, and the line under the key says so.
  const desk = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
  const deskPage = await desk.newPage();
  await deskPage.goto(`restore/${link.hash}`);
  await deskPage.getByRole('button', { name: t('restore.askYes') }).click();
  await deskPage.goto('card/');
  const copyKey = deskPage.getByRole('button', { name: t('card.sendButton') });
  await copyKey.click();
  await expect(deskPage.locator('[data-send-status]')).toHaveText(t('card.sendCopied'));
  expect(await deskPage.evaluate(() => navigator.clipboard.readText())).toBe(
    await deskPage.locator('[data-card]').getAttribute('data-restore'),
  );
  await desk.close();
});

test('progress that does not fit the code: the card says how many lessons are left out', async ({ page }) => {
  await page.goto(`${lesson}1/`);
  await page.goto(`progress/`);
  const ids = (await page.locator('[data-lesson-id]').evaluateAll((els) => els.map((e) => e.getAttribute('data-lesson-id')!)))
    .filter((id) => id !== '00-how-to-use')
    .slice(0, 4);
  // Four started lessons, each with every second step of 500 seen: far more than one code holds.
  await page.evaluate(
    ({ key, ids }) => {
      const state = JSON.parse(localStorage.getItem(key) ?? 'null');
      const lessons = state.progress[state.activeProfileId].lessons;
      for (const id of ids)
        lessons[id] = { seenSteps: Array.from({ length: 250 }, (_, i) => 2 * i + 1), updatedAt: new Date().toISOString() };
      localStorage.setItem(key, JSON.stringify(state));
    },
    { key, ids },
  );
  await page.goto(`card/`);
  const left = page.locator('[data-left-out]');
  await expect(left).toBeVisible();
  const n = Number((await left.innerText()).match(/\d+/)?.[0]);
  expect(n).toBeGreaterThan(0);
  await expect(left).toHaveText(t('card.leftOut', { n }));
  // The code holds the others: every lesson with progress is in it or counted in that line.
  const link = (await page.locator('[data-card]').getAttribute('data-restore'))!;
  expect(link.split('#p=')[1]!.split('~').length - 2 + n).toBe(ids.length + 1); // less "v4" and its revision
  // Printed too, next to the code.
  await page.emulateMedia({ media: 'print' });
  await expect(left).toBeVisible();
});

test('a broken QR link says so and changes nothing', async ({ page }) => {
  await page.goto(`restore/#p=v1~BROKEN`);
  await expect(page.getByRole('status')).toHaveText(t('restore.badQr'));
  expect(await deviceProgress(page)).toEqual({});
  await page.goto('');
  await page.goto(`restore/#p=v1%25`); // a broken escape: no script error, same message
  await expect(page.getByRole('status')).toHaveText(t('restore.badQr'));
});

test('a QR link is asked about; "No" changes nothing; unknown lessons and steps are dropped', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`restore/#p=v1~00-how-to-use=1-2`);
  await page.getByRole('button', { name: t('restore.askNo') }).click();
  await expect(page.getByRole('status')).toHaveText(t('restore.askDeclined'));
  // The key pressed is gone: the focus is on the way on, not lost to the page.
  await expect(page.getByRole('link', { name: t('restore.toLessons') })).toBeFocused();
  expect(await deviceProgress(page)).toEqual({});

  // A crafted link: a lesson this site does not have and steps beyond the real ones.
  await page.goto(''); // (a fresh load: a hash change alone does not run the page again)
  await page.goto(`restore/#p=v1~00-how-to-use=1-2,400-500~99-not-here=1-500`);
  await page.getByRole('button', { name: t('restore.askYes') }).click();
  await expect(page.getByRole('link', { name: t('restore.toLessons') })).toBeFocused();
  const stored = await deviceProgress(page);
  expect(Object.keys(stored)).toEqual(['00-how-to-use']);
  expect(stored['00-how-to-use'].seenSteps).toEqual([1, 2]);

  // Far longer than any QR code: refused at once.
  await page.goto('');
  await page.goto(`restore/#p=v1~${'00-how-to-use=1,'.repeat(400)}1`);
  await expect(page.getByRole('status')).toHaveText(t('restore.badQr'));
  expect(errors).toEqual([]);
});

test('the card prints on A4 without header, footer or buttons', async ({ page }) => {
  await page.goto(`${lesson}1/`);
  await page.goto(`card/`);
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.site-header')).toBeHidden();
  await expect(page.locator('.site-footer')).toBeHidden();
  await expect(page.locator('[data-print]')).toBeHidden();
  await expect(page.locator('[data-card]')).toBeVisible();
  const pdf = await page.pdf({ format: 'A4', preferCSSPageSize: true });
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
  expect(pages).toBe(1);
  // The code comes first on paper, so a long list of lessons never pushes it off the first sheet.
  const top = async (selector: string) => (await page.locator(selector).boundingBox())!.y;
  expect(await top('[data-qr]')).toBeLessThan(await top('[data-card-lessons]'));
});

test('a finished lesson that asks the device first says "Done" above the question, and its list card agrees (walkthrough round 8, lessons 33 and 34)', async ({
  page,
}) => {
  // A lesson whose own page asks the device (lesson 0, say, asks only on the step that differs).
  const asks = (id: string) => readFileSync(`dist/lessons/${id}/index.html`, 'utf8').includes('data-device-choices');
  const id = builtPages()
    .map((p) => p.match(/^lessons\/([^/]+)\/$/)?.[1])
    .find((l): l is string => !!l && asks(l));
  test.skip(!id, 'no lesson asks the device first');
  await page.goto(`lessons/${id}/`);
  await expect(page.locator('[data-device-choices]')).toBeVisible();
  await expect(page.locator('[data-cover-done]')).toBeHidden();
  const cover = page.locator('[data-cover]');
  const variants = JSON.parse((await cover.getAttribute('data-variants')) ?? '{}') as Record<string, number[]>;
  const ticks = JSON.parse((await cover.getAttribute('data-ticks')) ?? '[]') as number[];
  // Finished on one device: its steps seen, its tasks ticked (a step opened first, so the device keeps a record).
  // On the device the browser reads as (a computer's here; decision 011 asks when read on another kind).
  const phones = ['android', 'iphone'];
  const mine = test.info().project.name === 'phone' ? (d: string) => d === 'android' : (d: string) => !phones.includes(d);
  const [device, own] = Object.entries(variants).find(([d]) => mine(d)) ?? Object.entries(variants)[0]!;
  await page.goto(`lessons/${id}/${device}/${own[0]}/`);
  await expect.poll(async () => (await deviceProgress(page))[id!]?.seenSteps).toEqual([own[0]]);
  await page.evaluate(
    ({ k, id, own, ticks }) => {
      const state = JSON.parse(localStorage.getItem(k)!);
      const day = '2026-12-01T10:00:00.000Z';
      state.progress[state.activeProfileId].lessons[id] = {
        seenSteps: own,
        doneSteps: ticks.filter((n) => own.includes(n)),
        finishedAt: day,
        updatedAt: day,
      };
      localStorage.setItem(k, JSON.stringify(state));
    },
    { k: key, id: id!, own, ticks },
  );
  // When the steps seen tell the device (only it has that list; decision 011), the lesson's page goes
  // on to that device's, which says Done; when two devices share the list (a Mac and a Chromebook), it asks.
  const told = !Object.entries(variants).some(([d, l]) => d !== device && JSON.stringify(l) === JSON.stringify(own));
  await page.goto(`lessons/${id}/`);
  await expect(page).toHaveURL(new RegExp(`lessons/${id}/${told ? `${device}/` : ''}$`));
  await expect(page.locator('[data-cover-done]')).toBeVisible();
  // Asked on purpose ("Not your device? Choose another"): Done above the question too.
  await page.goto(`lessons/${id}/#choose`);
  await expect(page.locator('[data-cover-done]')).toHaveText(t('lessons.done'));
  await expect(page.locator('[data-cover-done]')).toBeVisible();
  await expect(page.locator('[data-device-choices]')).toBeVisible();
  await page.goto('lessons/');
  await expect(page.locator(`[data-lesson-id="${id}"] [data-done]`)).toBeVisible();
});

test('"Not checked on a real screen yet" waits after the lesson\'s content, never under Start or Done (round 17 walk, lessons 01, 03, 39)', async ({
  page,
}) => {
  // A lesson marked `unverified:` with the Start key on its own first page.
  const id = builtPages()
    .map((p) => p.match(/^lessons\/([^/]+)\/$/)?.[1])
    .find((l): l is string => {
      const h = l ? readFileSync(`dist/lessons/${l}/index.html`, 'utf8') : '';
      return h.includes('data-unverified-note') && h.includes('data-go');
    });
  test.skip(!id, 'no lesson carries unverified:');
  await page.goto(`lessons/${id}/`);
  const note = page.locator('[data-unverified-note]');
  await expect(note).toHaveCount(1);
  await expect(note).toBeVisible();
  // After the list of steps ("What you will do"), and below the Start key and the short version.
  expect(await note.evaluate((el) => !!el.previousElementSibling?.matches('.step-list'))).toBe(true);
  const start = (await page.locator('[data-go]').boundingBox())!;
  const short = (await page.locator('.short').boundingBox())!;
  const at = (await note.boundingBox())!;
  expect(at.y).toBeGreaterThan(start.y + start.height);
  if ((page.viewportSize()?.width ?? 0) < 700) expect(at.y).toBeGreaterThan(short.y + short.height);
  // Finished (every step seen, every task ticked): "Done" above the key, and no note any more.
  const cover = page.locator('[data-cover]');
  const steps = Number(await cover.getAttribute('data-steps'));
  const ticks = JSON.parse((await cover.getAttribute('data-ticks')) ?? '[]') as number[];
  await page.goto(`lessons/${id}/1/`);
  await expect.poll(async () => (await deviceProgress(page))[id!]?.seenSteps).toEqual([1]);
  await page.evaluate(
    ({ k, id, steps, ticks }) => {
      const state = JSON.parse(localStorage.getItem(k)!);
      const day = '2026-12-01T10:00:00.000Z';
      state.progress[state.activeProfileId].lessons[id] = {
        seenSteps: Array.from({ length: steps }, (_, i) => i + 1),
        doneSteps: ticks,
        finishedAt: day,
        updatedAt: day,
      };
      localStorage.setItem(k, JSON.stringify(state));
    },
    { k: key, id: id!, steps, ticks },
  );
  await page.goto(`lessons/${id}/`);
  await expect(page.locator('[data-cover-done]')).toBeVisible();
  await expect(note).toBeHidden();
});

/**
 * Every other language end to end, the way a learner goes (the tests above use the default's strings
 * only): the guide lesson through the device question, each step with its main key, its questions,
 * the end page; My progress; the card's link on another device; "Delete my progress". The words on
 * each page are that language's (2026-12-25 sweep: English had no test of its progress pages).
 */
for (const code of config.locales.filter((l) => l !== config.defaultLocale)) {
  const tl = tIn(code);
  const pre = `${code}/`;
  test(`${code}: the guide lesson to its end, My progress, the card on another device, Delete`, async ({ page, browser }, info) => {
    test.skip(!builtPages().includes(`${pre}${lesson}`), `no guide lesson in ${code}`);
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(`${pre}${lesson}`);
    // The device question: the first device the page offers; then the Start key.
    await page.locator('[data-device-choices] li a').first().click();
    await page.locator('a[data-go]').first().click();
    for (let n = 0; n < 30 && !new URL(page.url()).pathname.endsWith('/done/'); n++) {
      const asks = page.locator('[data-device-question] a');
      const finish = page.getByRole('link', { name: tl('check.finish'), exact: true });
      if (await finish.count()) await Promise.all([page.waitForURL(/\/done\/$/), finish.click()]);
      else if (await asks.count()) {
        const from = page.url();
        await Promise.all([page.waitForURL((u) => u.href !== from), asks.first().click()]);
      } else await goOnFrom(page);
    }
    await expect(page).toHaveURL(new RegExp(`${root}${pre}${lesson}(?:[^/]+/)?done/$`));

    await page.goto(`${pre}progress/`);
    const row = page.locator('[data-lesson-id="00-how-to-use"]');
    await expect(row).toHaveAttribute('data-state', 'done');
    await expect(row.locator('[data-state-text]')).toHaveText(tl('progress.done'));

    await page.getByRole('link', { name: tl('progress.print') }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(tl('card.title'));
    await expect(page.locator('[data-card]')).toHaveAttribute('data-restore', new RegExp(`${config.basePath}${pre}restore/#p=`));
    const link = (await page.locator('[data-card]').getAttribute('data-restore'))!;
    const other = await browser.newContext(info.project.use);
    const phone = await other.newPage();
    await phone.goto(`${pre}restore/#p=${link.split('#p=')[1]}`);
    await expect(phone.getByRole('heading', { name: tl('restore.askQr') })).toBeFocused();
    await phone.getByRole('button', { name: tl('restore.askYes') }).click();
    await expect(phone.getByRole('status')).toHaveText(tl('restore.fromQr'));
    await phone.goto(`${pre}progress/`);
    await expect(phone.locator('[data-lesson-id="00-how-to-use"]')).toHaveAttribute('data-state', 'done');
    await other.close();

    await page.goto(`${pre}progress/`);
    await page.getByRole('button', { name: tl('progress.deleteDevice') }).click();
    await page.getByRole('button', { name: tl('progress.deleteDeviceYes') }).click();
    await expect(page.getByRole('status')).toHaveText(tl('progress.deletedDevice'));
    expect(await deviceProgress(page)).toEqual({});
    await expect(row).toHaveAttribute('data-state', 'new');
    expect(errors).toEqual([]);
  });
}
