/**
 * For the browser tests of "Try it" (src/components/TryIt.astro, src/scripts/try-it.ts): read a
 * screen's tasks from the page and do them the way a learner does. Shared by tests/e2e/ (the real
 * lessons) and tests/e2e-devices/ (test lessons for the screens no real lesson uses yet).
 */
import { readFileSync } from 'node:fs';
import { expect, type Locator, type Page } from '@playwright/test';
import { builtPages, lang, langOf } from './helpers';

export interface TaskData {
  do: 'tap' | 'type' | 'choose';
  show?: string;
  target: string[];
  accept: string[];
  typos: boolean;
  wrong: string[];
  /** Press and hold: a finger must stay on the part (a mouse click and Enter count as they are). */
  hold?: boolean;
  /** What our field holds as the task starts (words with a mistake to fix). */
  start?: string;
}

/**
 * Step pages of this site with a "Try it" screen, in every language (the default's first), and the
 * default language's lesson pages with "Check yourself" questions.
 */
export function practicePages(): { tries: string[]; checks: string[] } {
  const pages = builtPages().filter((p) => /^(?:[^/]+\/)?lessons\/.+\/$/.test(p));
  const has = (p: string, marker: string) => readFileSync(`dist/${p}index.html`, 'utf8').includes(marker);
  const own = (p: string) => langOf(p) === lang;
  const tries = pages.filter((p) => /\/\d+\/$/.test(p) && has(p, 'data-try-data'));
  return {
    tries: [...tries.filter(own), ...tries.filter((p) => !own(p))],
    checks: pages.filter((p) => own(p) && /\/check\/$/.test(p)),
  };
}

export const tryBlock = (page: Page) => page.locator('[data-try]');
export const feedback = (page: Page) => page.locator('[data-try-feedback]');
export const input = (page: Page) => page.locator('#try-input');

/** The tasks of the screen on this page, as the script reads them. */
export async function tasksOf(page: Page): Promise<TaskData[]> {
  const raw = await page.locator('[data-try-data]').textContent();
  return JSON.parse(raw ?? '{}').tasks as TaskData[];
}

/** The words a task says (right-0, again-1, hint-2, wrong-2-pots, done): from the page's <template>. */
export async function says(page: Page, key: string): Promise<string> {
  const text = await page
    .locator('template[data-try-texts]')
    .evaluate((tpl: HTMLTemplateElement, k) => tpl.content.querySelector(`[data-text="${k}"]`)?.textContent ?? null, key);
  if (text === null) throw new Error(`no words for ${key}`);
  return text.replace(/\s+/g, ' ').trim();
}

/** A part of the screen as it is on view now (a part may be drawn in several states). */
export const part = (page: Page, id: string): Locator => page.locator(`[data-try-screen] [data-part="${id}"]:visible`).first();

/** Parts the task names (its targets, its wrong parts with their own words) that are not on view now. */
export async function offView(page: Page, task: TaskData): Promise<string[]> {
  const off: string[] = [];
  for (const id of [...task.target, ...task.wrong]) if (!(await part(page, id).count())) off.push(id);
  return off;
}

/** Parts on view now that are not the answer to the task. */
export async function wrongParts(page: Page, task: TaskData): Promise<string[]> {
  const ids = await page
    .locator('[data-try-screen] [data-part]:visible')
    .evaluateAll((els) => els.map((el) => (el as HTMLElement).dataset.part ?? ''));
  return [...new Set(ids)].filter((id) => !task.target.includes(id));
}

/** Where and when a finger last pressed on a page (`press`). */
const pressed = new WeakMap<Page, { at: number; x: number; y: number }>();

/**
 * A finger presses a part or a key. Two presses on one spot within half a second are one double tap,
 * and its second half does nothing (public/frame-guard.js). A learner reads the next task before
 * pressing the same spot again, so the test waits there too; anywhere else it goes on at once.
 */
export async function press(where: Locator) {
  const page = where.page();
  await where.scrollIntoViewIfNeeded();
  const box = await where.boundingBox();
  if (!box) throw new Error('the part to press is not on view');
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  const last = pressed.get(page);
  const since = last && Math.hypot(x - last.x, y - last.y) < 24 ? Date.now() - last.at : 500;
  if (since < 500) await page.waitForTimeout(500 - since);
  await where.tap();
  pressed.set(page, { at: Date.now(), x, y });
}

/**
 * A finger held on a part (a real touch, the way a phone gets it: touch and pointer events, no
 * mouse), for `ms` before it lifts; a press and hold, or a short tap with a small `ms`.
 */
export async function holdFinger(page: Page, where: Locator, ms = 800) {
  await where.scrollIntoViewIfNeeded();
  const box = await where.boundingBox();
  if (!box) throw new Error('the part to hold is not on view');
  const point = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
  await page.waitForTimeout(ms);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await cdp.detach();
}

/**
 * The task asked now, as the script asks it (src/scripts/try-it.ts, src/lib/practice-run.ts): the
 * key of its words (`2` for task 3, `v2` for its variant), whether it is one coming back, and its
 * data; undefined once the practice is finished.
 */
export async function taskNow(page: Page): Promise<{ key: string; back: boolean; task: TaskData } | undefined> {
  return page.locator('[data-try]').evaluate((root: HTMLElement) => {
    const key = root.dataset.tryTurn ?? '';
    if (!key) return undefined;
    const data = JSON.parse(root.querySelector('[data-try-data]')?.textContent ?? '{}');
    const n = Number(key.replace(/^v/, ''));
    const task = key.startsWith('v') ? data.variants[n] : data.tasks[n];
    // A task coming back carries the line why (src/components/TryIt.astro, data-text="back").
    const back = Boolean(root.querySelector('[data-try-ask] .try-back'));
    return { key, back, task };
  });
}

/** The tasks that come back after a miss, each done right, to "Practice finished.". How many there were. */
export async function doReturns(page: Page): Promise<number> {
  let n = 0;
  for (let now = await taskNow(page); now; now = await taskNow(page)) {
    expect(now.back, `task ${now.key} is one coming back`).toBe(true);
    await doRight(page, now.task);
    n++;
  }
  return n;
}

/** Do the task right, with the mouse (or a finger). */
export async function doRight(page: Page, task: TaskData) {
  if (task.do === 'tap') await part(page, task.target[0]!).click();
  else if (task.do === 'type') {
    await input(page).fill(task.accept[0]!);
    await input(page).press('Enter');
  } else await page.locator('[data-try-options]:visible [data-right]').first().click();
}

/** Do the first n tasks right. */
export async function doFirst(page: Page, tasks: TaskData[], n: number) {
  for (const task of tasks.slice(0, n)) await doRight(page, task);
}

/** The feedback now, as one line. */
export async function feedbackText(page: Page): Promise<string> {
  return ((await feedback(page).textContent()) ?? '').replace(/\s+/g, ' ').trim();
}

/** Everything the page has stored or set (to show that practising stores nothing). */
export async function storage(page: Page) {
  return page.evaluate(() => ({
    local: Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)])),
    session: Object.fromEntries(Object.keys(sessionStorage).map((k) => [k, sessionStorage.getItem(k)])),
    cookie: document.cookie,
  }));
}

/** Text or keys of the "Try it" block that are cut off or stick out of the page. */
export async function cutOff(page: Page): Promise<string[]> {
  return tryBlock(page).evaluate((root) => {
    const edge = document.documentElement.clientWidth + 1;
    return [...root.querySelectorAll<HTMLElement>('h2, p, li, button, input, .try-field, .try-window, .try-phone')]
      .filter((el) => el.getClientRects().length > 0)
      .filter((el) => el.scrollWidth > el.clientWidth + 1 || el.getBoundingClientRect().right > edge)
      .map((el) => el.innerText?.trim().slice(0, 30) || el.className);
  });
}

/** Pressable things of the block on view that are smaller than 48px either way. */
export async function smallTargets(page: Page): Promise<string[]> {
  return tryBlock(page).evaluate((root) =>
    [...root.querySelectorAll<HTMLElement>('button, input')]
      .filter((el) => el.getClientRects().length > 0)
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width < 48 || r.height < 48;
      })
      .map((el) => `${el.innerText.trim().slice(0, 30) || el.dataset.part || el.id}`),
  );
}

/**
 * Names that two or more keys of the block share, as a screen reader hears them (the accessibility
 * tree of what is on view): two keys both called "Search" cannot be told apart.
 */
export async function sharedNames(page: Page): Promise<string[]> {
  const tree = await tryBlock(page).ariaSnapshot();
  const names = [...tree.matchAll(/^\s*- (?:button|link|textbox|checkbox|switch) "((?:[^"\\]|\\.)*)"/gm)].map((m) => m[1] ?? '');
  return [...new Set(names.filter((n, i) => names.indexOf(n) !== i))];
}

/**
 * Is the task the learner works on fully on view? Its words stand above the screen, or, for a task
 * to type, over our field (the field's label). On view: inside the window and above the Back /
 * Next keys when they are stuck to the bottom. Empty when it is; else where it is and where the room is.
 */
export async function taskOffView(page: Page): Promise<string> {
  return tryBlock(page).evaluate((root) => {
    const form = root.querySelector<HTMLElement>('form[data-try-type]');
    const words =
      form && !form.hidden ? form.querySelector<HTMLElement>('[data-try-type-ask]') : root.querySelector<HTMLElement>('[data-try-ask]');
    if (!words?.textContent?.trim()) return 'no task words on the page';
    const r = words.getBoundingClientRect();
    let bottom = window.innerHeight;
    const nav = document.querySelector<HTMLElement>('.player-nav');
    if (nav && ['sticky', 'fixed'].includes(getComputedStyle(nav).position)) bottom = Math.min(bottom, nav.getBoundingClientRect().top);
    return r.top >= -0.5 && r.bottom <= bottom + 0.5
      ? ''
      : `"${words.textContent.trim().slice(0, 40)}" is at ${Math.round(r.top)}…${Math.round(r.bottom)}px, the room is 0…${Math.round(bottom)}px`;
  });
}

/** The block is on view and ready (the script has shown it). */
export async function ready(page: Page) {
  await expect(tryBlock(page)).toBeVisible();
}
