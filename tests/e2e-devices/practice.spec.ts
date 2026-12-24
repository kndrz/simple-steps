/**
 * "Try it" on the look-alike screens no real lesson uses yet: app-store, phone-home, settings, browser, search, messages
 * (test lessons in tests/fixtures/practice/, added to the scratch copy by scripts/devices-e2e.mjs).
 * What each screen shows in each state, switches, wrong parts, a choice; axe in both themes; 320px
 * and text twice as big. The engine itself (hint, keyboard, nothing stored) is in tests/e2e/practice.spec.ts.
 */
import { expect, test, type Page } from '@playwright/test';
import { axe, scrollsSideways, t } from './helpers';
import {
  cutOff,
  doFirst,
  doReturns,
  doRight,
  feedback,
  feedbackText,
  offView,
  part,
  ready,
  says,
  sharedNames,
  smallTargets,
  taskNow,
  tasksOf,
} from '../e2e/practice-helpers';

const store = 'lessons/950-practice-store/1/';
const home = 'lessons/951-practice-home/1/';
const settings = 'lessons/952-practice-settings/1/';
const browser = 'lessons/953-practice-browser/1/';
const search = 'lessons/954-practice-search/1/';
const messages = 'lessons/955-practice-messages/1/';
const state = (page: Page, name: string) => page.locator(`[data-try-screen] [data-try-state="${name}"]`);

test('app-store: search, results with an ad, installing, Open, the app opened', async ({ page }) => {
  await page.goto(store);
  await ready(page);
  const tasks = await tasksOf(page);
  await expect(state(page, 'home')).toBeVisible();
  await doFirst(page, tasks, 2);

  // The results: the typed words in the search box, an install key per app, the ad labelled.
  await expect(state(page, 'results')).toBeVisible();
  await expect(state(page, 'results').locator('[data-mirror="search-box"]')).toHaveText(tasks[1]!.accept[0]!);
  await expect(state(page, 'results').locator('.try-ad')).toHaveCount(1);
  await part(page, 'torch').click();
  expect(await feedbackText(page)).toBe(await says(page, 'wrong-2-torch'));
  await doRight(page, tasks[2]!);

  // Installing: the app pressed, a bar that does not move, and a choice under the screen.
  await expect(state(page, 'installing')).toBeVisible();
  const installing = state(page, 'installing').locator('[data-try-item]:visible');
  await expect(installing).toHaveCount(1);
  await expect(installing).toHaveAttribute('data-try-item', 'weather');
  await page.locator('[data-try-options]:visible button:not([data-right])').click();
  expect(await feedbackText(page)).toBe(await says(page, 'again-3'));
  await expect(page.locator('[data-try-options]:visible button')).toHaveCount(2);
  await doRight(page, tasks[3]!);

  await expect(state(page, 'installed')).toBeVisible();
  await doRight(page, tasks[4]!);
  // The two tasks answered wrong first come back once (src/lib/practice-run.ts), then the end.
  expect(await doReturns(page)).toBe(2);
  await expect(state(page, 'opened')).toBeVisible();
  await expect(state(page, 'opened').locator('[data-try-item]:visible')).toHaveAttribute('data-try-item', 'weather');
  await expect(feedback(page)).toContainText(await says(page, 'done'));
});

test('phone-home: a grid of apps with their names; the one pressed opens', async ({ page }) => {
  await page.goto(home);
  await ready(page);
  const apps = page.locator('[data-try-screen] [data-try-state="home"] [data-part]');
  await expect(apps).toHaveCount(4);
  for (const app of await apps.all()) await expect(app).not.toHaveText(/^\s*$/); // every app is named
  await part(page, 'phone').click();
  expect(await feedbackText(page)).toBe(await says(page, 'again-0'));
  await page.getByRole('button', { name: t('practice.hint') }).click();
  await expect(part(page, 'camera')).toHaveClass(/is-hinted/);
  await doRight(page, (await tasksOf(page))[0]!);
  // Missed first (a wrong app, then the hint): the task comes back once on the grid, then the end.
  await expect(state(page, 'home')).toBeVisible();
  expect(await doReturns(page)).toBe(1);
  await expect(state(page, 'opened')).toBeVisible();
  await expect(state(page, 'opened').locator('[data-try-item]:visible')).toHaveAttribute('data-try-item', 'camera');
});

test('settings: a page per state, Back, switches, a tick box and a key; Practise again puts them back', async ({ page }) => {
  await page.goto(settings);
  await ready(page);
  const tasks = await tasksOf(page);
  await expect(state(page, 'main')).toBeVisible();
  await part(page, 'wifi').click();
  expect(await feedbackText(page)).toBe(await says(page, 'wrong-0-wifi'));
  await doRight(page, tasks[0]!);

  await expect(state(page, 'display-page')).toBeVisible();
  const dark = part(page, 'dark');
  await expect(dark).toHaveAttribute('data-switch', 'false');
  await expect(dark).toContainText(t('practice.parts.off'));
  await part(page, 'back').click();
  expect(await feedbackText(page)).toBe(await says(page, 'again-1'));
  await doRight(page, tasks[1]!);
  await expect(dark).toHaveAttribute('data-switch', 'true');
  await expect(dark).toContainText(t('practice.parts.on'));

  // A switch that starts on stays on when it is not the answer (its own words); a tick box shows
  // the ticked box and says so, and the right press unticks it.
  const bright = part(page, 'bright');
  const clock = part(page, 'clock');
  await expect(bright).toHaveAttribute('data-switch', 'true');
  await bright.click();
  expect(await feedbackText(page)).toBe(await says(page, 'wrong-2-bright'));
  await expect(bright).toHaveAttribute('data-switch', 'true');
  await expect(clock).toContainText(t('practice.parts.ticked'));
  await expect(clock.locator('[data-tick="true"]')).toBeVisible();
  await expect(clock.locator('[data-tick="false"]')).toBeHidden();
  await doRight(page, tasks[2]!);
  await expect(clock).toHaveAttribute('data-switch', 'false');
  await expect(clock).toContainText(t('practice.parts.unticked'));
  await expect(clock.locator('[data-tick="false"]')).toBeVisible();
  await expect(clock.locator('[data-tick="true"]')).toBeHidden();

  // A key in the list: a key of its own (no arrow, no switch), pressed like any part.
  const save = part(page, 'save');
  await expect(save).toHaveClass(/try-pill/);
  await expect(save.locator('svg')).toHaveCount(0);
  await doRight(page, tasks[3]!);

  // The three tasks answered wrong first come back once, each on the screen as it was when it was
  // first asked: the switch is off again for its own task, on once it is pressed.
  expect((await taskNow(page))?.key).toBe('0');
  await expect(state(page, 'main')).toBeVisible();
  await doRight(page, tasks[0]!);
  expect((await taskNow(page))?.key).toBe('1');
  await expect(part(page, 'dark')).toHaveAttribute('data-switch', 'false');
  await doRight(page, tasks[1]!);
  await expect(part(page, 'dark')).toHaveAttribute('data-switch', 'true');
  expect(await doReturns(page)).toBe(1);
  await expect(feedback(page)).toContainText(await says(page, 'done'));
  // The end as the first go left it.
  await expect(part(page, 'dark')).toHaveAttribute('data-switch', 'true');
  await expect(part(page, 'clock')).toHaveAttribute('data-switch', 'false');

  await page.getByRole('button', { name: t('practice.restart') }).click();
  await expect(state(page, 'main')).toBeVisible();
  await doRight(page, tasks[0]!);
  await expect(part(page, 'dark')).toHaveAttribute('data-switch', 'false');
  await expect(part(page, 'clock')).toHaveAttribute('data-switch', 'true');
  await expect(part(page, 'clock').locator('[data-tick="true"]')).toBeVisible();
});

test('browser: the address bar shows the page; a wrong link says why; the next page opens', async ({ page }) => {
  await page.goto(browser);
  await ready(page);
  const tasks = await tasksOf(page);
  await expect(state(page, 'sign-in')).toBeVisible();
  await part(page, 'next').click();
  expect(await feedbackText(page)).toBe(await says(page, 'wrong-0-next'));
  await doRight(page, tasks[0]!);
  await expect(state(page, 'who')).toBeVisible();
  await doRight(page, tasks[1]!);
  // Missed first: the task comes back once on the sign-in page, then the end.
  expect(await doReturns(page)).toBe(1);
  await expect(state(page, 'name')).toBeVisible();
});

test('messages: press the box, type, fix the mistake already in it, send', async ({ page }) => {
  await page.goto(messages);
  await ready(page);
  const tasks = await tasksOf(page);
  await expect(state(page, 'chat')).toBeVisible();
  // The third task starts with a mistake in the box: the learner fixes it, here the right words go in.
  for (const task of tasks) await doRight(page, task);
  await expect(state(page, 'sent')).toBeVisible();
  await expect(feedback(page)).toContainText(await says(page, 'done'));
});

for (const path of [store, home, settings, browser, messages]) {

test('search: the address bar, the typed words, results with an ad; a wrong part says why; a recipe opens', async ({ page }) => {
  await page.goto(search);
  await ready(page);
  const tasks = await tasksOf(page);
  // The variant (the ad elsewhere) has a screen of its own with the same states: the one on view counts.
  const shown = (name: string) => page.locator(`[data-try-screen] [data-try-state="${name}"]:visible`);
  await expect(shown('home')).toBeVisible();
  await part(page, 'search-box').click();
  expect(await feedbackText(page)).toBe(await says(page, 'wrong-0-search-box'));
  await doFirst(page, tasks, 2);
  await expect(shown('results')).toBeVisible();
  await expect(shown('results').locator('.try-ad')).toHaveCount(1);
  await part(page, 'pots').click();
  expect(await feedbackText(page)).toBe(await says(page, 'wrong-2-pots'));
  await doRight(page, tasks[2]!);
  // Both tasks missed first come back once (the ad elsewhere the second time), then the end.
  expect(await doReturns(page)).toBe(2);
  await expect(shown('page')).toBeVisible();
});

for (const path of [store, home, settings, browser, search]) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${path} (${colorScheme}): axe in every state`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      await ready(page);
      const tasks = await tasksOf(page);
      // One axe run per task and one at the end: on a busy machine a few took the default 30 s.
      test.setTimeout(60_000 + (tasks.length + 1) * 10_000);
      for (const [i, task] of tasks.entries()) {
        expect(await axe(page), `task ${i + 1}`).toEqual([]);
        expect(await offView(page, task), `task ${i + 1}: what it names is on view`).toEqual([]);
        expect(await sharedNames(page), `task ${i + 1}: no two keys share a name`).toEqual([]);
        await doRight(page, task);
      }
      expect(await axe(page), 'the end').toEqual([]);
      expect(await sharedNames(page), 'the end: no two keys share a name').toEqual([]);
    });
  }

  test(`${path}: 320px wide and text twice as big, in every state`, async ({ page }) => {
    for (const viewport of [
      { width: 320, height: 568 },
      { width: 640, height: 450 }, // browser zoom 200%
    ]) {
      await page.setViewportSize(viewport);
      await page.goto(path);
      await ready(page);
      const tasks = await tasksOf(page);
      const check = async (where: string) => {
        expect(await scrollsSideways(page), where).toBe(false);
        expect(await cutOff(page), where).toEqual([]);
        expect(await smallTargets(page), where).toEqual([]);
      };
      for (const [i, task] of tasks.entries()) {
        await check(`${viewport.width}px, task ${i + 1}`);
        await doRight(page, task);
      }
      await check(`${viewport.width}px, the end`);
    }
  });
}
