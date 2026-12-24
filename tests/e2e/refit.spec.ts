/**
 * A step fits itself again when the window changes a little (src/scripts/fit.ts): the outside review
 * of look round 3 resized three steps by 24 to 44px without scrolling, and Back / Next then cut the
 * Open key, the way back or a key of the text in two (fit.ts refitted only on a 60px change, for a
 * phone's sliding address bar). Each step, its window made a little taller and a little lower: once
 * the change settles, no control is cut in two by the keys.
 */
import { readFileSync } from 'node:fs';
import { expect, type Page, test } from '@playwright/test';
import { builtPages, config, DO_BLOCK } from './helpers';
import { practicePages } from './practice-helpers';

/** What Back / Next stuck to the bottom cut in two, the page at its top (a11y.spec's rule; not the Do block, never moved). */
const cuts = (page: Page) =>
  page.evaluate((doBlock) => {
    const nav = document.querySelector('.player-nav')!;
    const keys = nav.getBoundingClientRect().top;
    if (Math.abs(nav.getBoundingClientRect().bottom - window.innerHeight) > 2) return [];
    return [
      ...document.querySelectorAll(
        '.player :is(a[href], button, input, select, textarea, summary):not(.zoom-link, [data-did-it] input), .player :is(.zoom-hint, [data-did-it])',
      ),
    ]
      .filter((el) => el.getClientRects().length && !el.closest(`.player-nav, .player-bar, dialog, [hidden], template, ${doBlock}`))
      .filter((el) => [...el.getClientRects()].some((r) => r.top < keys - 0.5 && r.bottom > keys + 0.5))
      .map((el) => `"${(el.textContent ?? '').trim().slice(0, 30)}" (keys at ${Math.round(keys)})`);
  }, DO_BLOCK);

const steps = builtPages().filter((p) => /^lessons\/[^/]+\/\d+\/$/.test(p));
/** The first step whose page has the marker, so a fork's own lessons get the same check. */
const stepWith = (marker: string) => steps.find((p) => readFileSync(`dist/${p}index.html`, 'utf8').includes(marker));
/** Some steps by their kind: the review's own three where this site has them. */
const cases = [
  // An Open key, the text twice as big on a laptop (the review: 15-choose-ai/7 at 1280 × 800 → 844).
  { path: steps.find((p) => p === 'lessons/15-choose-ai/7/') ?? stepWith('data-open-first'), width: 1280, height: 800, big: true },
  { path: steps.find((p) => p === 'lessons/15-choose-ai/7/') ?? stepWith('data-open-first'), width: 1280, height: 800, big: false },
  // A step that goes on in the opened tab on the smallest phone (06-letter-photo/2 at 320 × 568 → 596).
  { path: steps.find((p) => p === 'lessons/06-letter-photo/2/') ?? stepWith('data-way-back="site"'), width: 320, height: 568, big: false },
  // A tablet (15-choose-ai/2 at 768 × 1024 → 1000).
  { path: steps.find((p) => p === 'lessons/15-choose-ai/2/') ?? stepWith('data-open-first'), width: 768, height: 1024, big: false },
  // A small laptop and the most common one, with the text as it is and twice as big (look round 5:
  // the brief's sizes, the outside review found them missing).
  { path: steps.find((p) => p === 'lessons/15-choose-ai/7/') ?? stepWith('data-open-first'), width: 1024, height: 768, big: false },
  { path: steps.find((p) => p === 'lessons/15-choose-ai/7/') ?? stepWith('data-open-first'), width: 1024, height: 768, big: true },
  { path: steps.find((p) => p === 'lessons/06-letter-photo/2/') ?? stepWith('data-way-back="site"'), width: 1366, height: 768, big: false },
  { path: steps.find((p) => p === 'lessons/06-letter-photo/2/') ?? stepWith('data-way-back="site"'), width: 1366, height: 768, big: true },
].filter((c): c is typeof c & { path: string } => c.path !== undefined);

for (const { path, width, height, big } of cases)
  test(`/${path} at ${width} × ${height}${big ? ', text twice as big' : ''}: a little taller or lower, nothing cut by Back / Next once it settles`, async ({
    page,
  }) => {
    const wrong: string[] = [];
    for (const by of [-44, -28, -24, 24, 28, 44]) {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      if (big) await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
      await page.waitForTimeout(300);
      await page.setViewportSize({ width, height: height + by });
      // The step refits once the change settles (fit.ts waits 150ms for the last resize).
      await page.waitForTimeout(500);
      wrong.push(...(await cuts(page)).map((cut) => `${height} → ${height + by}: ${cut}`));
    }
    expect(wrong).toEqual([]);
  });

/**
 * Try it on a phone places its own screen (src/scripts/try-it.ts, `is-placed`), and again after a
 * small change of the window's height once it settles: what the first task asks to press (one of
 * its parts, the right answer, our field) is whole above Back / Next as the step opens and 24 or
 * 44px taller or lower. Every Try it of the site in every language (look round 5: the outside review
 * of round 3 asked for the right target on the first screen in both languages; one page was checked).
 */
const tries = practicePages().tries;
const PHONES = [
  [320, 568],
  [360, 740],
  [412, 839],
] as const;
/** A small laptop and the most common one: Try it stands beside the step's words there. */
const LAPTOPS = [
  [1024, 768],
  [1366, 768],
] as const;
const cardKey = `${config.siteId}:come-back:v1`;

/** The task asked now: what it asks to press is whole above the keys, on view (one of them for parts). */
const targetMiss = (page: Page) =>
  page.evaluate(() => {
    const root = document.querySelector<HTMLElement>('[data-try]')!;
    const key = root.dataset.tryTurn ?? '';
    if (!key) return '';
    type Task = { do: string; target: string | string[] };
    const data = JSON.parse(document.querySelector('[data-try-data]')!.textContent ?? '{}') as {
      tasks: Task[];
      variants?: (Task | null)[];
    };
    const i = Number(key.replace(/^v/, ''));
    const task = (key.startsWith('v') ? data.variants?.[i] : data.tasks[i]) ?? data.tasks[i]!;
    const nav = document.querySelector('.player-nav')!.getBoundingClientRect();
    const keys = nav.top;
    /** Where it must end: above the keys, or the window's foot beside them (a laptop). */
    const floor = (r: DOMRect) => (r.right <= nav.left || r.left >= nav.right ? window.innerHeight : keys);
    const shown = (el: Element) =>
      el.getClientRects().length > 0 && !el.closest('[hidden]') && el.checkVisibility({ opacityProperty: true });
    const parts = (
      task.do === 'tap'
        ? [task.target].flat().flatMap((id) => [...document.querySelectorAll(`[data-try-screen] [data-part="${CSS.escape(id)}"]`)])
        : task.do === 'type'
          ? [...document.querySelectorAll('form[data-try-type] input')]
          : [...document.querySelectorAll('[data-try-options]:not([hidden]) [data-right]')]
    ).filter(shown);
    const whole = parts.some((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < -0.5 || r.bottom > floor(r) + 0.5) return false;
      // Inside the screen's page and frame when they are cut (a window around the part).
      for (let box = el.parentElement; box && box !== root; box = box.parentElement) {
        if (getComputedStyle(box).overflowY === 'visible') continue;
        const c = box.getBoundingClientRect();
        if (r.top < c.top + box.clientTop - 0.5 || r.bottom > c.bottom + 0.5) return false;
      }
      return true;
    });
    return whole
      ? ''
      : `task ${i + 1} (${task.do}): ${parts.map((el) => Math.round(el.getBoundingClientRect().top)).join(', ') || 'none shown'} (keys at ${Math.round(keys)})`;
  });

/** What of the practice Back / Next cut in two (the page at any scroll): a key, an answer, a part on view. */
const practiceCuts = (page: Page) =>
  page.evaluate(() => {
    const nav = document.querySelector('.player-nav')!.getBoundingClientRect();
    if (Math.abs(nav.bottom - window.innerHeight) > 2) return [];
    const out: string[] = [];
    for (const el of document.querySelectorAll<HTMLElement>(
      '.player-try [data-try]:not([hidden]) :is(button, a[href], input, summary, [data-part])',
    )) {
      if (!el.getClientRects().length || el.closest('[hidden]') || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true }))
        continue;
      const r = el.getBoundingClientRect();
      if (r.right <= nav.left || r.left >= nav.right) continue;
      // Only what shows: a part of a cut page shows as far as its page does.
      let top = r.top;
      let bottom = r.bottom;
      for (let box = el.parentElement; box && !box.matches('[data-try]'); box = box.parentElement) {
        if (getComputedStyle(box).overflowY === 'visible') continue;
        const c = box.getBoundingClientRect();
        top = Math.max(top, c.top + box.clientTop);
        bottom = Math.min(bottom, c.bottom);
      }
      if (bottom - top >= 1 && top < nav.top - 0.5 && bottom > nav.top + 0.5)
        out.push(
          `"${(el.dataset.part ?? el.textContent ?? '').trim().slice(0, 24)}" at ${Math.round(top)}-${Math.round(bottom)} (keys at ${Math.round(nav.top)})`,
        );
    }
    return out;
  });

/**
 * A key, a field or a part of the practice that is not seen (opacity 0, hidden from sight) but would
 * take a finger: a tap on it where it stands on view lands on it (look round 5, the outside review:
 * a part waiting unseen under Back / Next took a tap with its top above them).
 */
const unseenTaps = (page: Page) =>
  page.evaluate(() => {
    const out: string[] = [];
    for (const el of document.querySelectorAll<HTMLElement>(
      '.player-try [data-try]:not([hidden]) :is(button, a[href], input, summary, label, [data-part])',
    )) {
      if (!el.getClientRects().length || el.closest('[hidden]')) continue;
      if (el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      const r = el.getBoundingClientRect();
      const x = (r.left + r.right) / 2;
      const hit = [r.top + 2, (r.top + r.bottom) / 2, r.bottom - 2]
        .filter((y) => y >= 0 && y < window.innerHeight)
        .some((y) => {
          const at = document.elementFromPoint(x, y);
          return !!at && (at === el || el.contains(at));
        });
      if (hit) out.push(`"${(el.dataset.part ?? el.textContent ?? '').trim().slice(0, 24)}"`);
    }
    return out;
  });

for (const [width, height] of [...PHONES, ...LAPTOPS])
  test(`Try it at ${width} × ${height}, every one: the first task's target above Back / Next as it opens and 24 or 44px taller or lower`, async ({
    page,
  }) => {
    test.skip(!tries.length, 'no Try it');
    test.setTimeout(60_000 + tries.length * 5 * 2_000);
    // The come-back card closed: what is under it is checked (the card has its own tests).
    await page.addInitScript((k) => localStorage.setItem(k, 'closed'), cardKey);
    const wrong: string[] = [];
    for (const path of tries)
      for (const by of [0, -44, -24, 24, 44]) {
        await page.setViewportSize({ width, height });
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(300);
        if (by) {
          await page.setViewportSize({ width, height: height + by });
          await page.waitForTimeout(500);
        }
        const miss = await targetMiss(page);
        if (miss) wrong.push(`/${path} at ${width} × ${height + by}: ${miss}`);
      }
    expect(wrong).toEqual([]);
  });

/**
 * Try it on a phone, done right task by task: after each press nothing of the practice stands cut
 * in two by Back / Next (look round 5: once a screen grew, a row of it or **Show me a hint** stood
 * half under them, lessons 1 and 19 among them), and what the next task asks to press is in sight.
 */
for (const [width, height] of PHONES)
  test(`Try it at ${width} × ${height}, every one done task by task: nothing of it cut in two by Back / Next after a press`, async ({
    page,
  }) => {
    test.skip(!tries.length, 'no Try it');
    test.setTimeout(60_000 + tries.length * 8_000);
    await page.addInitScript((k) => localStorage.setItem(k, 'closed'), cardKey);
    await page.setViewportSize({ width, height });
    const wrong: string[] = [];
    for (const path of tries) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(200);
      type Task = { do: string; target: string | string[]; accept: string[] };
      const data = JSON.parse((await page.locator('[data-try-data]').textContent()) ?? '{}') as {
        tasks: Task[];
        variants?: (Task | null)[];
      };
      for (let n = 0; n < 2 * data.tasks.length; n++) {
        const key = await page.locator('[data-try]').evaluate((root: HTMLElement) => root.dataset.tryTurn ?? '');
        if (!key) break;
        const i = Number(key.replace(/^v/, ''));
        const task = (key.startsWith('v') ? data.variants?.[i] : data.tasks[i]) ?? data.tasks[i]!;
        if (task.do === 'tap')
          await page
            .locator(`[data-try-screen] [data-part="${[task.target].flat()[0]}"]:visible`)
            .first()
            .click();
        else if (task.do === 'type') {
          await page.locator('#try-input').fill(task.accept[0]!);
          await page.locator('#try-input').press('Enter');
        } else await page.locator('[data-try-options]:not([hidden]) [data-right]').click();
        // Two frames: the parts under the keys wait unseen once the move has scrolled.
        await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
        const after = `/${path} after task ${i + 1}`;
        wrong.push(...(await practiceCuts(page)).map((cut) => `${after}: ${cut} cut in two`));
        const miss = await targetMiss(page);
        if (miss) wrong.push(`${after}: the next one, ${miss}`);
      }
    }
    expect(wrong).toEqual([]);
  });

/**
 * Try it, the first task done: on a phone the step has scrolled to the next one (bringIntoView). Then
 * the window gets 24 or 44px lower (a browser's bar shown), then back as it was (the bar hidden):
 * each time, once it settles, what that task asks to press is whole above Back / Next again, and
 * nothing of the practice is cut in two by them (look round 5, the outside review: the refit only
 * ran with the page at its top; look round 6: back at the old height while the field had the
 * focus, **Show me a hint** stood half under the keys). The small laptops too (round 5's review).
 * What waits unseen under the keys takes no finger there.
 */
for (const [width, height] of [...PHONES, ...LAPTOPS])
  test(`Try it at ${width} × ${height}, every one: after a press, 24 or 44px lower and back, the next target above Back / Next`, async ({
    page,
  }) => {
    test.skip(!tries.length, 'no Try it');
    test.setTimeout(60_000 + tries.length * 2 * 4_000);
    await page.addInitScript((k) => localStorage.setItem(k, 'closed'), cardKey);
    const wrong: string[] = [];
    let scrolled = 0;
    for (const path of tries)
      for (const by of [-24, -44]) {
        await page.setViewportSize({ width, height });
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(200);
        type Task = { do: string; target: string | string[]; accept: string[] };
        const task = (JSON.parse((await page.locator('[data-try-data]').textContent()) ?? '{}') as { tasks: Task[] }).tasks[0]!;
        if (task.do === 'tap')
          await page
            .locator(`[data-try-screen] [data-part="${[task.target].flat()[0]}"]:visible`)
            .first()
            .click();
        else if (task.do === 'type') {
          await page.locator('#try-input').fill(task.accept[0]!);
          await page.locator('#try-input').press('Enter');
          // The field lets the focus go, as a finger on the step would (the refit waits while one types).
          await page.locator('#try-input').blur();
        } else await page.locator('[data-try-options]:not([hidden]) [data-right]').click();
        await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
        if ((await page.evaluate(() => window.scrollY)) > 0) scrolled++;
        for (const to of [height + by, height]) {
          await page.setViewportSize({ width, height: to });
          await page.waitForTimeout(500);
          const at = `/${path} after task 1, ${to === height ? `${height + by} → ${height}` : `${height} → ${to}`}`;
          wrong.push(...(await practiceCuts(page)).map((cut) => `${at}: ${cut} cut in two`));
          const miss = await targetMiss(page);
          if (miss) wrong.push(`${at}: the next one, ${miss}`);
          wrong.push(...(await unseenTaps(page)).map((part) => `${at}: ${part}, unseen, takes a finger`));
          const pressable = await page.evaluate(
            () =>
              [...document.querySelectorAll('.try-screen [data-part].is-out')].filter((el) => getComputedStyle(el).pointerEvents !== 'none')
                .length,
          );
          if (pressable) wrong.push(`${at}: ${pressable} unseen part(s) under the keys still take a finger`);
        }
      }
    expect(wrong).toEqual([]);
    if (width < 700) expect(scrolled, 'some first presses scroll the step (else this checks nothing new)').toBeGreaterThan(0);
  });

/**
 * Text twice as big on a laptop (look round 4, the outside review of round 3): the step is one
 * column, as on a tablet. As it opens, an Open key under the title stands whole above Back / Next
 * or whole under them, never cut in two, and no line of the way back under the title stands half
 * under them. The Do block after the step's words (read, copy, open since 2026-12-23) is never
 * moved down under them: it may stand cut, which says there is more (live review 2026-12-24, F2;
 * on a phone, tests/e2e/fold.spec.ts). On a Try it step the task and what it asks to press are
 * above them (src/scripts/try-it.ts places its screen in one column; it took the laptop for two columns).
 */
test("text twice as big on a laptop: the Open key and the way back under the title never cut by Back / Next, the Do block never moved, Try it's first target above them", async ({
  page,
}) => {
  const all = steps.filter((p) => /data-open-site|data-try-data|data-way-back/.test(readFileSync(`dist/${p}index.html`, 'utf8')));
  test.setTimeout(60_000 + all.length * 2 * 3_000);
  const wrong: string[] = [];
  for (const size of [
    { width: 1280, height: 800, tryIt: true },
    { width: 1366, height: 768, tryIt: false },
  ]) {
    await page.setViewportSize(size);
    for (const path of all) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      // The come-back card closed: what is under it is checked (the card has its own tests).
      const close = page.locator('[data-come-back-close]');
      if (await close.isVisible()) await close.click();
      await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
      await page.waitForTimeout(300);
      const found = await page.evaluate((tryIt) => {
        const out: string[] = [];
        const nav = document.querySelector('.player-nav')!.getBoundingClientRect();
        if (Math.abs(nav.bottom - window.innerHeight) > 2) return out; // the keys wait at the end
        const keys = nav.top;
        // The Open key under the title (a Try it step: after the practice, plain until it is done).
        const open = document.querySelector('.player:not(.has-try) .player-head [data-open]')?.getBoundingClientRect();
        if (open && open.top < keys - 0.5 && open.bottom > keys + 0.5)
          out.push(`the Open key cut in two at ${Math.round(open.top)}-${Math.round(open.bottom)}`);
        for (const line of document.querySelectorAll('.player-head .way-back')) {
          const range = document.createRange();
          range.selectNodeContents(line);
          const cut = [...range.getClientRects()].find((r) => r.height > 0 && r.top < keys - 0.5 && r.bottom > keys + 0.5);
          if (cut) out.push(`a line of the way back at ${Math.round(cut.top)}-${Math.round(cut.bottom)}`);
        }
        const data = document.querySelector('[data-try-data]');
        if (tryIt && data) {
          type Task = { do: string; target: string | string[] };
          const task = (JSON.parse(data.textContent ?? '{}').tasks as Task[])[0]!;
          const shown = (el: Element) =>
            el.getClientRects().length > 0 && !el.closest('[hidden]') && el.checkVisibility({ opacityProperty: true });
          const parts = (
            task.do === 'tap'
              ? [task.target].flat().flatMap((id) => [...document.querySelectorAll(`[data-try-screen] [data-part="${CSS.escape(id)}"]`)])
              : task.do === 'type'
                ? [...document.querySelectorAll('form[data-try-type] input')]
                : [...document.querySelectorAll('[data-try-options]:not([hidden]) [data-right]')]
          ).filter(shown);
          const whole = parts.some((el) => {
            const r = el.getBoundingClientRect();
            return r.top >= -0.5 && r.bottom <= keys + 0.5;
          });
          if (!whole) out.push(`Try it: what the first task asks to press is not above them (${parts.length} shown)`);
          const ask = document.querySelector('[data-try-ask]')!.getBoundingClientRect();
          if (ask.bottom > keys + 0.5) out.push(`Try it: the task at ${Math.round(ask.top)}-${Math.round(ask.bottom)}`);
        }
        return out.map((w) => `${w} (keys at ${Math.round(keys)})`);
      }, size.tryIt);
      wrong.push(...found.map((w) => `/${path} at ${size.width} × ${size.height}: ${w}`));
      const moved = await page.evaluate(
        (doBlock) => [...document.querySelectorAll<HTMLElement>(doBlock)].filter((b) => b.style.marginTop).map((b) => b.classList[0]),
        DO_BLOCK,
      );
      wrong.push(...moved.map((b) => `/${path} at ${size.width} × ${size.height}: the Do block's .${b} moved down`));
    }
  }
  expect(wrong).toEqual([]);
});
