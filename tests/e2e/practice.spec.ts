/**
 * "Try it" (a look-alike screen under a step) and "Check yourself" (questions after a lesson):
 * every task answers the learner, the hint rings the part, keys and typing work without a mouse,
 * nothing is stored, counted or sent, and without JavaScript the steps stay as they are.
 * The screens of the real lessons; tests/e2e-devices/practice.spec.ts covers the other screens.
 */
import { existsSync, readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, type Locator, test, type Page } from '@playwright/test';
import { isAddress } from '../../src/lib/practice-match';
import { inScope, langOf, scrollsSideways, t as tDefault, tIn } from './helpers';
import {
  cutOff,
  doFirst,
  doReturns,
  doRight,
  feedback,
  feedbackText,
  holdFinger,
  input,
  offView,
  part,
  practicePages,
  press,
  ready,
  says,
  sharedNames,
  taskOffView,
  smallTargets,
  storage,
  taskNow,
  tasksOf,
  tryBlock,
  wrongParts,
  type TaskData,
} from './practice-helpers';

const { tries, checks } = practicePages();

test.beforeEach(() => {
  test.skip(!tries.length, 'no lesson of this site has a "Try it" screen (practice.yaml)');
});

/**
 * What has the focus when a practice ends: the step's "Open …" key (way-back.spec.ts); else an answer written in
 * advance, in view (a chat's `reply:`, AI's in lesson 5: the task was for it); else "Practise again".
 */
async function endFocus(page: Page, restart: Locator): Promise<Locator> {
  const open = page.locator('[data-try-open] [data-open]');
  if (await open.count()) return open;
  const reply = page.locator('[data-try-state]:not([hidden]) .try-reply');
  return (await reply.count()) ? reply : restart;
}

async function axe(page: Page) {
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();
  return result.violations
    .filter((v) => v.impact === 'serious' || v.impact === 'critical')
    .map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(' ')).join(', ')})`);
}

/**
 * axe on the practice with its screen scrolled to the top of the window. With the first screen as
 * the page opens and wherever the page stands after each press (the learner's own scrolling, the
 * script's), it is checked in the places a learner sees it: a drawn key half under the sticky
 * Back / Next is too small to press (WCAG 2.5.8). src/scripts/fit.ts moves the practice down on the
 * first screen until the keys' edge falls between two keys; the script scrolls what it asks about
 * or puts the focus on clear of them.
 */
async function axeInView(page: Page) {
  await tryBlock(page).evaluate((el) => el.scrollIntoView({ block: 'start' }));
  return axe(page);
}

/** Per task of the screen on this page: its variant (data-try-data › variants), or null. */
async function variantsOf(page: Page): Promise<(TaskData | null)[]> {
  const raw = await page.locator('[data-try-data]').textContent();
  return (JSON.parse(raw ?? '{}').variants ?? []) as (TaskData | null)[];
}

/** UI strings of the default language: the tests outside the walk of every Try it page. */
const t = tDefault;

// A lesson's pull request walks its own Try it pages (helpers.ts, inScope).
for (const path of tries.filter(inScope)) {
  // Every language's pages: the page's own UI strings.
  const t = tIn(langOf(path));
  test.describe(`/${path}`, () => {
    test('the right answers: each says so and moves on; the end offers to practise again', async ({ page }) => {
      await page.goto(path);
      await ready(page);
      const tasks = await tasksOf(page);
      const count = page.locator('[data-try-count]');
      for (const [i, task] of tasks.entries()) {
        await expect(count).toHaveText(t('practice.taskOf', { n: i + 1, total: tasks.length }));
        await doRight(page, task);
        await expect(feedback(page)).toContainText(await says(page, `right-${i}`));
      }
      await expect(feedback(page)).toContainText(await says(page, 'done'));
      const restart = page.getByRole('button', { name: t('practice.restart') });
      await expect(restart).toBeVisible();
      // The focus goes to what comes next: the step's "Open …" key, now under "Practice finished"
      // (tests/e2e/way-back.spec.ts), else an answer written in advance (AI's, lesson 5), else "Practise again".
      await expect(await endFocus(page, restart)).toBeFocused();
      await expect(page.getByRole('button', { name: t('practice.hint') })).toBeHidden();

      await restart.click();
      await expect(count).toHaveText(t('practice.taskOf', { n: 1, total: tasks.length }));
      await expect(feedback(page)).toBeEmpty();
      await expect(page.locator('[data-try-ask]')).toBeFocused();
    });

    test('each new task is on view: 320 and 375 wide, and with a phone keyboard open', async ({ page }, info) => {
      test.skip(info.project.name !== 'phone', 'phone sizes');
      for (const [width, height] of [
        [320, 568],
        [375, 667],
      ] as const) {
        // A phone keyboard takes about 45% of the screen: the window is that much lower.
        for (const keyboard of [false, true]) {
          await page.setViewportSize({ width, height: keyboard ? Math.round(height * 0.55) : height });
          await page.goto(path);
          await ready(page);
          const tasks = await tasksOf(page);
          for (const [i, task] of tasks.entries()) {
            await doRight(page, task);
            if (i + 1 === tasks.length) break;
            const where = `${width} × ${height}${keyboard ? ' with a keyboard' : ''}, task ${i + 2}`;
            await expect.poll(() => taskOffView(page), where).toBe('');
          }
        }
      }
    });

    test('no two keys share a name, in every state (a screen reader could not tell them apart)', async ({ page }) => {
      await page.goto(path);
      await ready(page);
      const tasks = await tasksOf(page);
      for (const [i, task] of tasks.entries()) {
        expect(await sharedNames(page), `task ${i + 1}`).toEqual([]);
        await doRight(page, task);
      }
      expect(await sharedNames(page), 'the end').toEqual([]);
    });

    test('a wrong press says where to look, never just "wrong"; the hint rings the part', async ({ page }) => {
      await page.goto(path);
      await ready(page);
      const tasks = await tasksOf(page);
      const i = tasks.findIndex((task) => task.do === 'tap');
      test.skip(i < 0, 'no task here asks to press a part');
      await doFirst(page, tasks, i);
      const task = tasks[i]!;

      const wrong = (await wrongParts(page, task))[0];
      if (wrong) {
        await part(page, wrong).click();
        const key = task.wrong.includes(wrong) ? `wrong-${i}-${wrong}` : `again-${i}`;
        expect(await feedbackText(page)).toBe(await says(page, key));
        await expect(page.locator('[data-try-count]')).toHaveText(t('practice.taskOf', { n: i + 1, total: tasks.length }));
      }

      await page.getByRole('button', { name: t('practice.hint') }).click();
      expect(await feedbackText(page)).toBe(await says(page, `hint-${i}`));
      await expect(part(page, task.target[0]!)).toHaveClass(/is-hinted/);
      expect(await page.locator('[data-try-screen] .is-hinted').count()).toBeGreaterThan(0);
    });

    test('a tap beside every part says where to look, and is no miss: the task does not come back', async ({ page }, info) => {
      if (info.project.name === 'phone') await page.setViewportSize({ width: 360, height: 740 });
      await page.goto(path);
      await ready(page);
      const tasks = await tasksOf(page);
      const i = tasks.findIndex((task) => task.do === 'tap');
      test.skip(i < 0, 'no task here asks to press a part');
      await doFirst(page, tasks, i);
      const task = tasks[i]!;
      // The lowest point of the drawn screen on view that no part covers (a page under its button,
      // a gap, the page of a browser): on a screen taller than the phone, the part to press is far
      // above it (review of this hint, lesson 26 at 360 x 740).
      const screen = page.locator('[data-try-screen]');
      await screen.evaluate((el) => el.scrollIntoView({ block: 'end' }));
      const spot = await screen.evaluate((el) => {
        const r = el.getBoundingClientRect();
        const nav = document.querySelector('.player-nav')?.getBoundingClientRect().top ?? innerHeight;
        for (let y = Math.min(r.bottom, innerHeight, nav) - 4; y > Math.max(r.top, 0) + 4; y -= 8)
          for (let x = r.left + 4; x < r.right - 4; x += 8) {
            const hit = document.elementFromPoint(x, y);
            if (hit && el.contains(hit) && !hit.closest('[data-part], button, a, input')) return { x: x - r.left, y: y - r.top };
          }
        return null;
      });
      test.skip(!spot, 'every point of this screen is a part');
      await screen.click({ position: spot! });
      expect(await feedbackText(page)).toBe(await says(page, `again-${i}`));
      // The part the words point at is in sight, whole, under the top of the window.
      const target = await part(page, task.target[0]!).boundingBox();
      expect(target!.y, 'the part to press is in sight').toBeGreaterThanOrEqual(-0.5);
      await expect(page.locator('[data-try-count]')).toHaveText(t('practice.taskOf', { n: i + 1, total: tasks.length }));
      for (const task of tasks.slice(i)) await doRight(page, task);
      await expect(feedback(page)).toContainText(await says(page, 'done'));
      expect(await taskNow(page), 'no task comes back').toBeUndefined();
    });

    test('a part named for its own words (an ad) gets those words', async ({ page }) => {
      await page.goto(path);
      await ready(page);
      const tasks = await tasksOf(page);
      const i = tasks.findIndex((task) => task.wrong.length > 0);
      test.skip(i < 0, 'no task here has words for a wrong part');
      await doFirst(page, tasks, i);
      for (const id of tasks[i]!.wrong) {
        await part(page, id).click();
        expect(await feedbackText(page)).toBe(await says(page, `wrong-${i}-${id}`));
      }
    });

    test('typing: case, accents and extra spaces do not matter (a web address: the very same site); other words say so', async ({
      page,
    }) => {
      await page.goto(path);
      await ready(page);
      const tasks = await tasksOf(page);
      const i = tasks.findIndex((task) => task.do === 'type');
      test.skip(i < 0, 'no task here asks to type');
      await doFirst(page, tasks, i);
      const task = tasks[i]!;
      await expect(input(page)).toBeFocused();

      await input(page).fill('qqqq xxxx');
      await input(page).press('Enter');
      expect(await feedbackText(page)).toBe(await says(page, `again-${i}`));

      // One letter swapped: forgiven, or "Almost" where no typo may be forgiven (a web address).
      const answer = task.accept[0]!;
      const swapped = answer.length > 3 ? `${answer.slice(0, 1)}${answer[2]}${answer[1]}${answer.slice(3)}` : answer;
      if (!task.typos && swapped !== answer) {
        await input(page).fill(swapped);
        await input(page).press('Enter');
        const close = await says(page, `close-${i}`).catch(() => says(page, `again-${i}`));
        expect(await feedbackText(page)).toBe(close);
      }

      // A web address with one look-alike letter (chátgpt.com), "www." or dots after it names another
      // host: "Almost", and the task stays (review 2026-12-20).
      const address = isAddress(answer);
      if (address) {
        const at = Math.max(0, answer.search(/[aeiou]/i));
        const lookAlike = `${answer.slice(0, at + 1)}\u0301${answer.slice(at + 1)}`.normalize('NFC');
        for (const other of [lookAlike, `www.${answer}`, `${answer}...`]) {
          await input(page).fill(other);
          await input(page).press('Enter');
          const close = await says(page, `close-${i}`).catch(() => says(page, `again-${i}`));
          expect(await feedbackText(page), other).toBe(close);
          await expect(page.locator('[data-try-count]')).toHaveText(t('practice.taskOf', { n: i + 1, total: tasks.length }));
        }
      }

      // What is typed shows on the look-alike screen as it is typed. Words: without their accents
      // (a keyboard without them); an address: as the browser takes it too (capitals, https://).
      const typed = address ? `HTTPS://${answer.toUpperCase()}` : answer.normalize('NFD').replace(/\p{M}/gu, '').toUpperCase();
      await input(page).fill(`  ${typed}  `);
      await expect(page.locator(`[data-try-screen] [data-part="${task.target[0]}"]:visible`).first()).toContainText(typed);
      await input(page).press('Enter');
      await expect(feedback(page)).toContainText(await says(page, `right-${i}`));
    });

    test('keyboard only: Tab to the part, Enter to press it, type, choose; to the end', async ({ page }, info) => {
      // On a phone at 360px, the width the finger test uses (a keyboard on a tablet or a phone).
      if (info.project.name === 'phone') await page.setViewportSize({ width: 360, height: 780 });
      await page.goto(path);
      await ready(page);
      const tasks = await tasksOf(page);
      await page.locator('[data-try-ask]').focus();
      for (const [i, task] of tasks.entries()) {
        if (task.do === 'type') {
          await expect(input(page)).toBeFocused();
          // Words already in the field (a mistake to fix): deleted letter by letter, as a learner does.
          for (const _ of task.start ?? '') await page.keyboard.press('Backspace');
          await page.keyboard.type(task.accept[0]!);
          await page.keyboard.press('Enter');
        } else {
          const wanted = task.do === 'tap' ? part(page, task.target[0]!) : page.locator('[data-try-options]:visible [data-right]').first();
          let found = false;
          for (let n = 0; n < 40 && !found; n++) {
            await page.keyboard.press('Tab');
            found = await wanted.evaluate((el) => el === document.activeElement);
          }
          expect(found, `task ${i + 1}: reached by Tab`).toBe(true);
          await page.keyboard.press('Enter');
        }
        await expect(feedback(page)).toContainText(await says(page, `right-${i}`));
      }
      // Then on to what comes next: the step's "Open …" key when it has one, else "Practise again".
      await expect(await endFocus(page, page.getByRole('button', { name: t('practice.restart') }))).toBeFocused();
    });

    test('a finger at 360px: each wrong answer says its words, each right one moves on, to the end', async ({ page }, info) => {
      test.skip(info.project.name !== 'phone', 'a phone, pressed with a finger');
      await page.setViewportSize({ width: 360, height: 780 });
      await page.goto(path);
      await ready(page);
      const tasks = await tasksOf(page);
      const enter = page.locator('form[data-try-type] button[type="submit"]');
      /** Tasks answered wrong first: each comes back once after the last one, in this order. */
      const missed: number[] = [];
      for (const [i, task] of tasks.entries()) {
        const said = async (key: string) => expect.poll(() => feedbackText(page), `task ${i + 1}: ${key}`).toBe(await says(page, key));
        if (task.do !== 'tap' || task.hold || task.wrong.length || (await wrongParts(page, task)).length) missed.push(i);
        if (task.do === 'tap') {
          // Each part with words of its own (an ad, a look-alike), then one without: "where to look".
          for (const id of task.wrong) {
            await press(part(page, id));
            await said(`wrong-${i}-${id}`);
          }
          const plain = (await wrongParts(page, task)).find((id) => !task.wrong.includes(id));
          if (plain) {
            await press(part(page, plain));
            await said(`again-${i}`);
          }
          if (task.hold) {
            // A part to press and hold: a short tap says to hold it longer; held, it counts.
            await press(part(page, task.target[0]!));
            await said(`hold-${i}`);
            await holdFinger(page, part(page, task.target[0]!));
          } else await press(part(page, task.target[0]!));
        } else if (task.do === 'choose') {
          for (const option of await page.locator('[data-try-options]:visible [data-option]:not([data-right])').all()) {
            await press(option);
            await said(`again-${i}`);
          }
          await press(page.locator('[data-try-options]:visible [data-right]').first());
        } else {
          await input(page).fill('qqqq xxxx');
          await press(enter);
          await said(`again-${i}`);
          await input(page).fill(task.accept[0]!);
          await press(enter);
        }
        await expect(feedback(page), `task ${i + 1}: right`).toContainText(await says(page, `right-${i}`));
        expect(await scrollsSideways(page), `task ${i + 1}`).toBe(false);
      }
      // Each task answered wrong comes back once, in that order, "Once more: 1 of 2"; then the end. The last
      // task, without a variant, does not come back first: never the same screen twice in a row (lesson 5).
      const variants = await variantsOf(page);
      if (missed[0] === tasks.length - 1 && !variants[missed[0]]) missed.shift();
      for (const [n, i] of missed.entries()) {
        const now = await taskNow(page);
        expect(now?.key, `coming back ${n + 1}`).toBe(variants[i] ? `v${i}` : `${i}`);
        await expect(page.locator('[data-try-count]')).toHaveText(t('practice.onceMore', { n: n + 1, total: missed.length }));
        await doRight(page, now!.task);
        expect(await scrollsSideways(page), `task ${i + 1} coming back`).toBe(false);
      }
      await expect(feedback(page)).toContainText(await says(page, 'done'));
    });

    test('practising sends nothing and stores nothing', async ({ page }) => {
      await page.goto(path);
      await ready(page);
      const before = await storage(page);
      const requests: string[] = [];
      page.on('request', (r) => requests.push(r.url()));
      const tasks = await tasksOf(page);
      const tap = tasks.findIndex((task) => task.do === 'tap');
      if (tap >= 0) {
        await doFirst(page, tasks, tap);
        const wrong = (await wrongParts(page, tasks[tap]!))[0];
        if (wrong) await part(page, wrong).click();
        await page.getByRole('button', { name: t('practice.hint') }).click();
      }
      await doFirst(page, tasks.slice(Math.max(tap, 0)), tasks.length);
      await doReturns(page);
      await page.getByRole('button', { name: t('practice.restart') }).click();
      expect(requests).toEqual([]);
      expect(await storage(page)).toEqual(before);
      // Nothing moves by itself: no animation runs on the screen. A key's short colour change under
      // the test's own press (a CSS transition) answers the press, so it does not count.
      expect(
        await tryBlock(page).evaluate((el) => el.getAnimations({ subtree: true }).filter((a) => !(a instanceof CSSTransition)).length),
      ).toBe(0);
    });

    for (const colorScheme of ['light', 'dark'] as const) {
      test(`axe (${colorScheme}): on the first screen, at the start, after a wrong press with the hint, at the end`, async ({ page }) => {
        await page.emulateMedia({ colorScheme });
        await page.goto(path);
        await ready(page);
        expect(await axe(page), 'the first screen, as the page opens').toEqual([]);
        expect(await axeInView(page)).toEqual([]);
        const tasks = await tasksOf(page);
        const tap = tasks.findIndex((task) => task.do === 'tap');
        if (tap >= 0) {
          await doFirst(page, tasks, tap);
          const wrong = (await wrongParts(page, tasks[tap]!))[0];
          if (wrong) await part(page, wrong).click();
          await page.getByRole('button', { name: t('practice.hint') }).click();
          expect(await axe(page), 'after the hint, where the page stands').toEqual([]);
        }
        await doFirst(page, tasks.slice(Math.max(tap, 0)), tasks.length);
        await doReturns(page);
        await expect(page.getByRole('button', { name: t('practice.restart') })).toBeVisible();
        // Where the script leaves the page: the key in focus scrolled clear of Back / Next. Next has just
        // turned amber (src/scripts/marker.ts): its colour change settles first (a 100 ms transition).
        await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
        expect(await axe(page), 'at the end, where the page stands').toEqual([]);
      });
    }

    test('the practice screen comes first: right under the title, on the first screen', async ({ page }, info) => {
      const phone = info.project.name === 'phone';
      if (phone) await page.setViewportSize({ width: 412, height: 915 });
      await page.goto(path);
      await ready(page);
      const top = async (selector: string) => (await page.locator(selector).first().boundingBox())?.y ?? Number.NaN;
      const screen = await top('[data-try-screen]');
      // On a phone the Back / Next keys stick to the bottom: the screen starts well above them.
      const end = phone ? await top('.player-nav') : page.viewportSize()!.height;
      expect(screen, `the practice screen starts at ${screen}px, the first screen ends at ${end}px`).toBeLessThan(end - 48);
      // What the step says comes after the screen (one column) or beside it (a wide screen), never
      // between the title and it.
      const text = (await page.locator('.step-text').boundingBox())!;
      const box = (await page.locator('[data-try-screen]').first().boundingBox())!;
      expect(text.y > screen || text.x >= box.x + box.width, 'the text stands under or beside the screen').toBe(true);
      expect(await top('h1')).toBeLessThan(screen);
    });

    test('every state: keys at least 48px, nothing cut off; 320px wide and text twice as big', async ({ page }, info) => {
      const phone = info.project.name === 'phone';
      const check = async (where: string) => {
        expect(await scrollsSideways(page), where).toBe(false);
        expect(await cutOff(page), where).toEqual([]);
        expect(await smallTargets(page), where).toEqual([]);
      };
      for (const size of ['normal', 'big'] as const) {
        if (size === 'big' && !phone)
          await page.setViewportSize({ width: 640, height: 450 }); // browser zoom 200%
        else if (!phone) await page.setViewportSize({ width: 320, height: 568 });
        await page.goto(path);
        if (size === 'big' && phone) await page.evaluate(() => (document.documentElement.style.fontSize = '250%'));
        await ready(page);
        const tasks = await tasksOf(page);
        for (const [i, task] of tasks.entries()) {
          await check(`${size}, task ${i + 1}`);
          expect(await offView(page, task), `${size}, task ${i + 1}: what it names is on view`).toEqual([]);
          await doRight(page, task);
        }
        await check(`${size}, the end`);
      }
    });
  });
}

/**
 * A missed task comes back once (decision 010; src/lib/practice-run.ts): on the pages whose screen
 * has a task with a `variant:` (lessons 4 and 22), in every language. The walk of every page above
 * already sees each task answered wrong come back once, in order.
 */
const withVariant = tries.filter((p) => {
  const json = readFileSync(`dist/${p}index.html`, 'utf8').match(
    /<script type="application\/json" data-try-data>([\s\S]*?)<\/script>/,
  )?.[1];
  return ((json ? JSON.parse(json).variants : []) as unknown[]).some(Boolean);
});

/** Move the focus with Tab (then Shift+Tab) until `target` has it, as a keyboard user does. */
async function tabTo(page: Page, target: ReturnType<Page['locator']>, what: string) {
  for (const key of ['Tab', 'Shift+Tab']) {
    for (let n = 0; n < 60; n++) {
      if (await target.evaluate((el) => el === document.activeElement)) return;
      await page.keyboard.press(key);
    }
  }
  expect(await target.evaluate((el) => el === document.activeElement), `${what}: reached by Tab`).toBe(true);
}

/** Do the task asked now right with the keyboard only: Tab to the part or the answer and Enter, or type and Enter. */
async function byKeyboard(page: Page, task: TaskData, key: string) {
  if (task.do === 'type') {
    await tabTo(page, input(page), `task ${key}`);
    for (const _ of task.start ?? '') await page.keyboard.press('Backspace');
    await page.keyboard.type(task.accept[0]!);
  } else {
    const wanted = task.do === 'tap' ? part(page, task.target[0]!) : page.locator('[data-try-options]:visible [data-right]').first();
    await tabTo(page, wanted, `task ${key}`);
  }
  await page.keyboard.press('Enter');
  await expect(feedback(page)).toContainText(await says(page, `right-${key}`));
}

/** With a finger: a wrong part or answer (one with words of its own first), then the words that say where to look. */
async function tapWrong(page: Page, task: TaskData, key: string) {
  if (task.do === 'choose') {
    await press(page.locator('[data-try-options]:visible [data-option]:not([data-right])').first());
    return expect.poll(() => feedbackText(page)).toBe(await says(page, `again-${key}`));
  }
  const id = task.wrong[0] ?? (await wrongParts(page, task))[0]!;
  await press(part(page, id));
  await expect.poll(() => feedbackText(page)).toBe(await says(page, task.wrong.includes(id) ? `wrong-${key}-${id}` : `again-${key}`));
}

/** With a finger: the right part or answer (typing: the words, then the Enter key under the screen). */
async function tapRight(page: Page, task: TaskData) {
  if (task.do === 'tap') await press(part(page, task.target[0]!));
  else if (task.do === 'choose') await press(page.locator('[data-try-options]:visible [data-right]').first());
  else {
    await input(page).fill(task.accept[0]!);
    await press(page.locator('form[data-try-type] button[type="submit"]'));
  }
}

for (const path of withVariant) {
  const t = tIn(langOf(path));
  test.describe(`/${path}: a missed task comes back once`, () => {
    test('keyboard only: the hint, then right; after the last task it comes back as its variant, under one line, then "Practice finished."', async ({
      page,
    }, info) => {
      if (info.project.name === 'phone') await page.setViewportSize({ width: 360, height: 780 });
      await page.goto(path);
      await ready(page);
      const tasks = await tasksOf(page);
      const i = (await variantsOf(page)).findIndex(Boolean);
      await page.locator('[data-try-ask]').focus();
      for (const [n, task] of tasks.entries()) {
        if (n === i) {
          await tabTo(page, page.getByRole('button', { name: t('practice.hint') }), 'the hint');
          await page.keyboard.press('Enter');
          expect(await feedbackText(page)).toBe(await says(page, `hint-${n}`));
        }
        await byKeyboard(page, task, `${n}`);
      }
      // Not finished: the task comes back, as its variant, with its own count and one line why.
      await expect(feedback(page)).not.toContainText(await says(page, 'done'));
      const now = await taskNow(page);
      expect(now?.key).toBe(`v${i}`);
      await expect(page.locator('[data-try-count]')).toHaveText(t('practice.onceMore', { n: 1, total: 1 }));
      await expect(page.locator('[data-try-ask] .try-back')).toHaveText(t('practice.comesBackOther'));
      await expect(page.locator('[data-try-ask]')).toContainText(await says(page, `ask-v${i}`));
      // The hint is one press away and rings nothing by itself; the Open key waits for the end.
      await expect(page.getByRole('button', { name: t('practice.hint') })).toBeVisible();
      await expect(page.locator('[data-try-screen] .is-hinted')).toHaveCount(0);
      await expect(page.locator('[data-try-open]')).toBeHidden();
      expect(await axe(page), 'a task coming back').toEqual([]);
      await byKeyboard(page, now!.task, `v${i}`);
      await expect(feedback(page)).toContainText(await says(page, 'done'));
      await expect(await endFocus(page, page.getByRole('button', { name: t('practice.restart') }))).toBeFocused();
    });

    test('a finger at 360px: a wrong answer, then right: it comes back after the last task; wrong again, never a third time', async ({
      page,
    }, info) => {
      test.skip(info.project.name !== 'phone', 'a phone, pressed with a finger');
      await page.setViewportSize({ width: 360, height: 780 });
      await page.goto(path);
      await ready(page);
      const tasks = await tasksOf(page);
      const variants = await variantsOf(page);
      const i = variants.findIndex(Boolean);
      for (const [n, task] of tasks.entries()) {
        if (n === i) await tapWrong(page, task, `${n}`);
        await tapRight(page, task);
        await expect(feedback(page), `task ${n + 1}: right`).toContainText(await says(page, `right-${n}`));
      }
      const now = await taskNow(page);
      expect(now?.key).toBe(`v${i}`);
      await expect(page.locator('[data-try-count]')).toHaveText(t('practice.onceMore', { n: 1, total: 1 }));
      // A variant that changes the screen's words has a screen of its own: the first one is hidden.
      if ((variants[i] as TaskData & { screen?: boolean }).screen) {
        await expect(page.locator(`[data-try-variant="${i}"]`)).toBeVisible();
        await expect(page.locator('[data-try-screen] > :not([data-try-variant])')).toBeHidden();
      }
      expect(await scrollsSideways(page)).toBe(false);
      await tapWrong(page, now!.task, `v${i}`);
      // Another right part than the first go's (another recipe): the end shows that one, not the first pick.
      const other = now!.task.do === 'tap' ? now!.task.target.find((id) => id !== tasks[i]!.target[0]) : undefined;
      if (other) await press(part(page, other));
      else await tapRight(page, now!.task);
      await expect(feedback(page)).toContainText(await says(page, 'done'));
      expect(await taskNow(page)).toBeUndefined();
      await expect(page.locator('[data-try-screen] > :not([data-try-variant])')).toBeVisible();
      const opened = page.locator(`[data-try-screen] > :not([data-try-variant]) [data-try-item="${other}"]`);
      if (other && (await opened.count())) {
        await expect(opened.first(), 'the recipe opened the second time').toBeVisible();
        await expect(
          page.locator(`[data-try-screen] > :not([data-try-variant]) [data-try-item="${tasks[i]!.target[0]}"]`).first(),
        ).toBeHidden();
      }
    });

    test('all right: "Practice finished." at once; a reload forgets the hint pressed before it', async ({ page }) => {
      await page.goto(path);
      await ready(page);
      const tasks = await tasksOf(page);
      await page.getByRole('button', { name: t('practice.hint') }).click();
      await page.reload();
      await ready(page);
      await expect(page.locator('[data-try-count]')).toHaveText(t('practice.taskOf', { n: 1, total: tasks.length }));
      await doFirst(page, tasks, tasks.length);
      await expect(feedback(page)).toContainText(await says(page, 'done'));
      expect(await taskNow(page)).toBeUndefined();
      await expect(page.locator('[data-try-ask] .try-back')).toHaveCount(0);
    });
  });
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the screen stays hidden, a line says the steps work, Next is a link', async ({ page }) => {
    await page.goto(tries[0]!);
    await expect(tryBlock(page)).toBeHidden();
    const note = page.locator('.try-noscript');
    await expect(note).toBeVisible();
    await expect(note).toHaveText(t('practice.noScript'));
    await expect(page.locator('.player-nav a[rel="next"]')).toBeVisible();
  });

  test('a screen with a task that comes back as its variant: hidden too, the step works as before', async ({ page }) => {
    test.skip(!withVariant.length, 'no screen here has a variant');
    await page.goto(withVariant[0]!);
    await expect(tryBlock(page)).toBeHidden();
    await expect(page.locator('.try-noscript')).toBeVisible();
    await expect(page.locator('.player-nav a[rel="next"]')).toBeVisible();
  });

  test('"Check yourself" answers open without it too', async ({ page }) => {
    test.skip(!checks.length, 'no lesson of this site has questions');
    await page.goto(checks[0]!);
    const right = page.locator('details.check-answer:has(.is-right)').first();
    await right.locator('summary').click();
    await expect(right.locator('.try-says')).toBeVisible();
    await expect(right.locator('.try-says')).toContainText(t('check.right'));
  });
});

test.describe('"Check yourself"', () => {
  test.beforeEach(() => {
    test.skip(!checks.length, 'no lesson of this site has questions');
  });

  test('the last step of the lesson leads to it; each answer says right or not, and why; nothing is stored', async ({ page }) => {
    const lesson = checks[0]!.replace(/check\/$/, '');
    // The lesson's last step that every device shares, then on with its key as a learner goes (a step
    // that differs by device asks for it first: the first device it lists), up to the questions.
    const builtStep = (n: number) => `dist/${lesson}${n}/index.html`;
    let last = 1;
    while (existsSync(builtStep(last + 1)) && !readFileSync(builtStep(last + 1), 'utf8').includes('data-device-question')) last++;
    await page.goto(`${lesson}${last}/`);
    for (let i = 0; i < 20 && !new URL(page.url()).pathname.endsWith('/check/'); i++) {
      const asks = page.locator('[data-device-question] a');
      await ((await asks.count()) ? asks.first() : page.locator('.player-nav a[rel="next"]')).click();
      await page.waitForLoadState();
    }
    await expect(page).toHaveURL(/\/check\/#from=lesson/);
    await expect(page.getByRole('heading', { level: 1, name: t('check.title') })).toBeVisible();
    const before = await storage(page);

    const questions = page.locator('.check-question');
    const n = await questions.count();
    expect(n).toBeGreaterThanOrEqual(1);
    for (let i = 0; i < n; i++) {
      const q = questions.nth(i);
      await expect(q.locator('.check-count')).toHaveText(t('check.questionOf', { n: i + 1, total: n }));
      const wrong = q.locator('details.check-answer:has(.is-again)').first();
      await wrong.locator('summary').click();
      await expect(wrong.locator('.try-says')).toContainText(t('check.wrong'));
      const right = q.locator('details.check-answer:has(.is-right)').first();
      await right.locator('summary').click();
      await expect(right.locator('.try-says')).toContainText(t('check.right'));
    }
    expect(await storage(page)).toEqual(before);
  });

  for (const colorScheme of ['light', 'dark'] as const) {
    test(`axe (${colorScheme}) with every answer open; keys 48px+; nothing scrolls sideways at 320px`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.setViewportSize({ width: 320, height: 568 });
      await page.goto(checks[0]!);
      for (const summary of await page.locator('details.check-answer > summary').all()) await summary.click();
      expect(await axe(page)).toEqual([]);
      expect(await scrollsSideways(page)).toBe(false);
      const small = await page
        .locator('details.check-answer > summary')
        .evaluateAll((els) => els.filter((el) => el.getBoundingClientRect().height < 48).map((el) => el.textContent?.trim()));
      expect(small).toEqual([]);
    });
  }
});
