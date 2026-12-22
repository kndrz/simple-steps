/**
 * A step fits itself again when the window changes a little (src/scripts/fit.ts): the outside review
 * of look round 3 resized three steps by 24 to 44px without scrolling, and Back / Next then cut the
 * Open key, the way back or a key of the text in two (fit.ts refitted only on a 60px change, for a
 * phone's sliding address bar). Each step, its window made a little taller and a little lower: once
 * the change settles, no control is cut in two by the keys.
 */
import { readFileSync } from 'node:fs';
import { expect, type Page, test } from '@playwright/test';
import { builtPages } from './helpers';

/** What Back / Next stuck to the bottom cut in two, the page at its top (a11y.spec's rule). */
const cuts = (page: Page) =>
  page.evaluate(() => {
    const nav = document.querySelector('.player-nav')!;
    const keys = nav.getBoundingClientRect().top;
    if (Math.abs(nav.getBoundingClientRect().bottom - window.innerHeight) > 2) return [];
    return [
      ...document.querySelectorAll(
        '.player :is(a[href], button, input, select, textarea, summary):not(.zoom-link, [data-did-it] input), .player :is(.zoom-hint, [data-did-it])',
      ),
    ]
      .filter((el) => el.getClientRects().length && !el.closest('.player-nav, .player-bar, dialog, [hidden], template'))
      .filter((el) => [...el.getClientRects()].some((r) => r.top < keys - 0.5 && r.bottom > keys + 0.5))
      .map((el) => `"${(el.textContent ?? '').trim().slice(0, 30)}" (keys at ${Math.round(keys)})`);
  });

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
].filter((c): c is typeof c & { path: string } => c.path !== undefined);

for (const { path, width, height, big } of cases)
  test(`/${path} at ${width} × ${height}${big ? ', text twice as big' : ''}: a little taller or lower, nothing cut by Back / Next once it settles`, async ({
    page,
  }, info) => {
    test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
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
 * Try it on a phone places its own screen (src/scripts/try-it.ts, `is-placed`): after a small
 * change of the window's height it places it again once the change settles, so what the first
 * task asks to press stays whole above Back / Next.
 */
const tryIt = steps.find((p) => p === 'lessons/01-email/1/') ?? stepWith('data-try-data');
test(`Try it on a phone (${tryIt ? `/${tryIt}` : 'none'}), a little taller or lower: the first task's target still above Back / Next`, async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  test.skip(!tryIt, 'no Try it');
  const wrong: string[] = [];
  for (const [width, height] of [
    [360, 740],
    [412, 839],
    [320, 568],
  ] as const)
    for (const by of [-44, -28, 28, 44]) {
      await page.setViewportSize({ width, height });
      await page.goto(tryIt!);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(300);
      await page.setViewportSize({ width, height: height + by });
      await page.waitForTimeout(500);
      const miss = await page.evaluate(() => {
        const task = JSON.parse(document.querySelector('[data-try-data]')!.textContent ?? '{}').tasks[0] as {
          do: string;
          target: string[];
        };
        if (task.do !== 'tap') return '';
        const keys = document.querySelector('.player-nav')!.getBoundingClientRect().top;
        const parts = task.target
          .flatMap((id) => [...document.querySelectorAll<HTMLElement>(`[data-try-screen] [data-part="${CSS.escape(id)}"]`)])
          .filter((el) => el.getClientRects().length && !el.closest('[hidden]'));
        const whole = parts.some((el) => {
          const r = el.getBoundingClientRect();
          return r.top >= 0 && r.bottom <= keys + 0.5 && el.checkVisibility({ opacityProperty: true });
        });
        return whole
          ? ''
          : `${task.target.join(' or ')} at ${parts.map((el) => Math.round(el.getBoundingClientRect().top)).join(', ')} (keys at ${Math.round(keys)})`;
      });
      if (miss) wrong.push(`${width} × ${height} → ${height + by}: ${miss}`);
    }
  expect(wrong).toEqual([]);
});

/**
 * Text twice as big on a laptop (look round 4, the outside review of round 3): the step is one
 * column, as on a tablet. As it opens, the Open key is whole above Back / Next (the step's head
 * gives way when it must, src/scripts/fit.ts › `is-snug`), no line of the way back stands half
 * under them, and on a Try it step the task and what it asks to press are above them too
 * (src/scripts/try-it.ts places its screen in one column; it took the laptop for two columns).
 */
test("text twice as big on a laptop: the Open key, the way back and Try it's first target above Back / Next", async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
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
        const open = document.querySelector('.player-head [data-open]')?.getBoundingClientRect();
        if (open && open.bottom > keys + 0.5) out.push(`the Open key at ${Math.round(open.top)}-${Math.round(open.bottom)}`);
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
    }
  }
  expect(wrong).toEqual([]);
});
