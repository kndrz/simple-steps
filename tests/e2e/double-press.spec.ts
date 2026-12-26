/**
 * A key pressed twice in a row (a double click, a habit from the desktop; an unsteady finger) does
 * what one press does (public/frame-guard.js). The second press fell on what the first had just
 * brought: "Stuck?" and an answer shut again, a website opened in two tabs, the next task of a
 * practice was answered wrong, and "Delete my progress" pressed "Yes, delete" by itself.
 * A real double press: the browser counts it (`detail` 2), as `dblclick()` and two quick taps do.
 */
import { readFileSync } from 'node:fs';
import { expect, type Locator, type Page, test } from '@playwright/test';
import { builtPages, guideStepWith, guideUrl, standIn, storedProgress, t } from './helpers';
import { doFirst, feedback, input, part, practicePages, ready, says, type TaskData, tasksOf } from './practice-helpers';

/** The tasks of a "Try it" page, read from its file. */
function tasksIn(path: string): TaskData[] {
  const raw = readFileSync(`dist/${path}index.html`, 'utf8').match(/data-try-data[^>]*>([^<]+)</)?.[1];
  return JSON.parse(raw ?? '{}').tasks ?? [];
}

/** Two presses in a row on one place: the mouse, or on the phone a finger. */
async function pressTwice(page: Page, key: Locator, touch = test.info().project.name === 'phone') {
  if (!touch) return key.dblclick();
  await key.scrollIntoViewIfNeeded();
  const box = (await key.boundingBox())!;
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  await page.touchscreen.tap(x, y);
  await page.touchscreen.tap(x, y);
}

test('"Stuck?" pressed twice stays open, pressed again later it shuts; by keyboard each press counts', async ({ page }) => {
  await page.goto(`${guideUrl}1/`);
  const help = page.locator('[data-help]');
  const key = page.locator('[data-help-open]');
  await pressTwice(page, key);
  await expect(help).toBeVisible();
  await page.waitForTimeout(500); // the time of a double click is over
  await expect(help).toBeVisible();
  await page.locator('[data-help-close]').click();
  await expect(help).toBeHidden();
  await key.focus();
  await page.keyboard.press('Enter');
  await expect(help).toBeVisible();
});

test('an iPhone counts no presses (`detail` is always 1): a finger twice at one place is one press there too', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'a finger');
  const check = practicePages().checks[0];
  test.skip(!check, 'no lesson of this site has questions');
  await page.addInitScript(() => Object.defineProperty(UIEvent.prototype, 'detail', { get: () => 1 }));
  await page.goto(check!);
  const [first, second] = [page.locator('details.check-answer').first(), page.locator('details.check-answer').nth(1)];
  await pressTwice(page, first.locator('summary'));
  await expect(first).toHaveAttribute('open', '');
  await second.locator('summary').tap(); // another place at once: a press of its own
  await expect(second).toHaveAttribute('open', '');
  await page.waitForTimeout(500);
  await first.locator('summary').tap(); // the same place later: it shuts
  await expect(first).not.toHaveAttribute('open');
});

test('an answer of "Check yourself" pressed twice stays open; Enter opens and shuts it', async ({ page }) => {
  const check = practicePages().checks[0];
  test.skip(!check, 'no lesson of this site has questions');
  await page.goto(check!);
  const answer = page.locator('details.check-answer').first();
  await pressTwice(page, answer.locator('summary'));
  await expect(answer).toHaveAttribute('open', '');
  await expect(answer.locator('.try-says')).toBeVisible();
  await answer.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(answer).not.toHaveAttribute('open');
  await page.keyboard.press('Enter');
  await expect(answer).toHaveAttribute('open', '');
});

test('"Try it": the right part pressed twice is one right answer, not a miss of the next task', async ({ page }) => {
  let found = false;
  for (const path of practicePages().tries.slice(0, 30)) {
    const [task, next] = tasksIn(path);
    if (task?.do !== 'tap' || task.hold || next?.do !== 'tap') continue;
    found = true;
    await page.goto(path);
    await ready(page);
    expect((await tasksOf(page)).length).toBeGreaterThan(1);
    await pressTwice(page, part(page, task.target[0]!));
    await expect(feedback(page), path).toContainText(await says(page, 'right-0'));
    await expect(page.locator('[data-try]'), path).toHaveAttribute('data-try-turn', '1');
    break;
  }
  test.skip(!found, 'no "Try it" screen starts with two parts to press');
});

test('"Try it": Enter held down a little long is one answer, not a miss of the next word to type', async ({ page }) => {
  const path = practicePages().tries.find((p) => tasksIn(p).some((task, i, all) => task.do === 'type' && all[i + 1]?.do === 'type'));
  test.skip(!path, 'no "Try it" screen asks for two words in a row');
  await page.goto(path!);
  await ready(page);
  const tasks = await tasksOf(page);
  const typed = tasks.findIndex((task, i) => task.do === 'type' && tasks[i + 1]?.do === 'type');
  await doFirst(page, tasks, typed);
  await input(page).fill(tasks[typed]!.accept[0]!);
  for (let i = 0; i < 4; i++) await page.keyboard.down('Enter'); // the keyboard's own repeats
  await page.keyboard.up('Enter');
  await expect(feedback(page)).toContainText(await says(page, `right-${typed}`));
  await expect(page.locator('[data-try]')).toHaveAttribute('data-try-turn', String(typed + 1));
});

test('"Open …" pressed twice opens the website in one new tab', async ({ context, page }) => {
  const path = builtPages().find(
    (p) => /^lessons\/[^/]+\/\d+\/$/.test(p) && /<a[^>]* data-open[ >]/.test(readFileSync(`dist/${p}index.html`, 'utf8')),
  );
  test.skip(!path, 'no step of this site has an "Open" key');
  await standIn(context);
  await page.goto(path!);
  let opened = 0;
  context.on('page', () => opened++);
  await pressTwice(page, page.locator('[data-open]').first());
  await expect.poll(() => opened).toBe(1);
  await page.waitForTimeout(500);
  expect(opened).toBe(1);
});

test('"Delete my progress" pressed twice asks and deletes nothing; "Yes" then deletes', async ({ page }) => {
  await page.goto(`${guideUrl}1/`);
  await page.goto('progress/');
  const root = page.locator('[data-confirm-root="device"]');
  const ask = root.getByRole('button', { name: t('progress.deleteDevice') });
  // Wherever "Yes" and "No" come to stand: pressed at the lower edge of the key, where they appear.
  await ask.scrollIntoViewIfNeeded();
  const box = (await ask.boundingBox())!;
  await page.mouse.dblclick(box.x + 40, box.y + box.height - 6);
  const yes = root.getByRole('button', { name: t('progress.deleteDeviceYes') });
  await expect(yes).toBeVisible();
  expect(Object.keys((await storedProgress(page)).lessons)).toHaveLength(1);
  await yes.click();
  await expect(page.getByRole('status')).toHaveText(t('progress.deletedDevice'));
});

test('"Bigger" is there to press again and again: two quick presses, two sizes', async ({ page }) => {
  await page.goto(`${guideUrl}${guideStepWith('data-zoom')}/`);
  await page.locator('a[data-zoom]').click();
  const bigger = page.getByRole('button', { name: t('player.zoomBigger') });
  const width = () => page.locator('[data-zoom-img]').evaluate((el) => el.getBoundingClientRect().width);
  const opened = await width();
  await bigger.click();
  const once = await width();
  await page.getByRole('button', { name: t('player.zoomSmaller') }).click();
  expect(await width()).toBeCloseTo(opened, 0);
  await bigger.dblclick();
  expect(await width()).toBeGreaterThan(once + 1);
});
