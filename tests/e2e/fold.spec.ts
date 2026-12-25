/**
 * The first screen of every step (docs/DESIGN.md, "Lesson player"; what to do, in words, first since
 * 2026-12-23, docs/LESSONS.md): on a phone the learner sees, without scrolling, the step's title and
 * the first line of its text (on a "Try it" step: the practice screen and its task) above Back /
 * Next; the words to copy, the Open key and the picture follow. The two top keys keep one row, Back
 * and Next stand side by side in a bar no taller than 80px. On any screen the keys never cut the
 * zoom key or a key after the step's text (Copy, Open, a box to paste into) or of "Try it" (its
 * drawn keys too) in two (WCAG 2.5.8, src/scripts/fit.ts), and the stones of the longest lesson
 * keep one row.
 * Every step of every lesson in every language, on five phones from the first iPhone SE (320 × 568)
 * up, so a new lesson, a longer title or a longer language can't break it; and once more in a
 * made-up language whose words are 40% longer (what a German or Finnish fork brings).
 * A step that sends the learner away shows the come-back card under its title (src/lib/come-back.ts):
 * there the card is on the first screen, read before the step's text; once closed, the step's own
 * first screen is checked as on any other step. On a "Try it" step the card follows the practice
 * (src/components/ComeBack.astro): the practice is walked as the learner first sees it, card open. A
 * step that goes on in the opened tab has the first line of "Back to this lesson: …"
 * (src/components/WayBack.astro) under its title, then the step's words.
 * On a "Try it" step every task is done as a learner does it, without scrolling: before each press,
 * what the task asks to press is whole above Back / Next and nothing lies over it (src/scripts/try-it.ts),
 * and a wrong try first gets its answer whole above them.
 */
import { readFileSync } from 'node:fs';
import { expect, type Page, test } from '@playwright/test';
import { PAD } from '../../src/lib/crop';
import { allMarks, pictureId } from '../../src/lib/picture-marks';
import { agents, builtPages, config } from './helpers';
import { stretched, stretcher } from './long-words';

const locales = config.locales as string[];
const others = locales.filter((l) => l !== config.defaultLocale);
const inLocale = (l: string) => (p: string) =>
  l === config.defaultLocale ? !others.some((o) => p.startsWith(`${o}/`)) : p.startsWith(`${l}/`);
const pages = builtPages();
const html = (p: string) => `dist/${p}index.html`;
/**
 * Every step page (lessons/<id>/<n>/, lessons/<id>/<device>/<n>/) of one language. Not the
 * "Which device do you have?" page a step without a device shows when it differs by device
 * (lesson 0's new tab): no player there, its device versions are the steps.
 */
const stepsOf = (l: string) =>
  pages
    .filter((p) => /lessons\/[^/]+\/(?:[^/]+\/)?\d+\/$/.test(p))
    .filter(inLocale(l))
    .filter((p) => !readFileSync(html(p), 'utf8').includes('data-device-question'));
/** True when the step's page has a "Try it" screen. */
const hasTry = (p: string) => readFileSync(html(p), 'utf8').includes('data-try-data');
/** True when the step's lesson is for phones too (its `platforms:` names one, or it names none). */
const forPhones = (p: string) => {
  const [, lang = config.defaultLocale, id] = p.match(/^(?:([^/]+)\/)?lessons\/([^/]+)\//) ?? [];
  const platforms = readFileSync(`content/${lang}/lessons/${id}/index.md`, 'utf8').match(/^platforms:\s*\[([^\]]*)\]/m)?.[1];
  return platforms === undefined || /\b(android|iphone)\b/.test(platforms);
};
/** The step's come-back card, as built (src/components/ComeBack.astro), if it has one. */
const cardOf = (p: string) => readFileSync(html(p), 'utf8').match(/<div class="come-back"[^>]*>/)?.[0];
/**
 * True when the step's page has the come-back card and a browser that follows the `own` device's
 * steps shows it (it shows until the learner closes it): not on another device's own steps
 * (ComeBack.astro › path, data-path), nor a phone task on a computer (data-phone-task).
 */
const hasCard = (p: string, own: 'android' | 'iphone' | 'computer') => {
  const card = cardOf(p);
  const path = card?.match(/data-path="([a-z]+)"/)?.[1];
  return card !== undefined && (path === undefined || path === own) && !(own === 'computer' && card.includes('data-phone-task'));
};
/** localStorage: the come-back card was closed with "Got it" (src/scripts/come-back.ts). */
const cardKey = `${config.siteId}:come-back:v1`;
/** Time for a test that opens `n` pages: 3s a page (a busy machine), at least a minute. */
const timeFor = (n: number) => 60_000 + n * 3_000;
/** A UI string in the language of a page. */
const say = (l: string, key: string) => key.split('.').reduce((o: any, k) => o?.[k], JSON.parse(readFileSync(`locales/${l}.json`, 'utf8')));

/**
 * Phones the first screen is checked on: the first iPhone SE, small and common Androids, the iPhone
 * SE, a big phone. The two iPhones say the iPhone's way back, the longest words (src/scripts/open-link.ts).
 */
const PHONES = [
  { width: 320, height: 568, iphone: true },
  { width: 360, height: 740 },
  { width: 375, height: 667, iphone: true },
  { width: 393, height: 727 },
  { width: 412, height: 915 },
];

/** Where the parts of the first screen are, with the page at its top, once fonts and fitting are done. */
async function measure(page: Page, path: string) {
  await page.goto(path);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  });
  return page.evaluate(() => {
    const box = (el: Element | null) => {
      if (!el?.getClientRects().length) return null; // not shown
      const r = el.getBoundingClientRect();
      return {
        top: Math.round(r.top),
        bottom: Math.round(r.bottom),
        height: Math.round(r.height),
        left: Math.round(r.left),
        right: Math.round(r.right),
      };
    };
    const firstLine = (el: Element | null) => {
      if (!el) return null;
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (!n.textContent?.trim()) continue;
        const range = document.createRange();
        range.selectNodeContents(n);
        const line = range.getClientRects()[0];
        if (line)
          return {
            top: Math.round(line.top),
            bottom: Math.round(line.bottom),
            height: Math.round(line.height),
            left: Math.round(line.left),
            right: Math.round(line.right),
          };
      }
      return null;
    };
    const tryBlock = document.querySelector('.player-media [data-try]:not([hidden])');
    const keysOf = (sel: string) => [...document.querySelectorAll<HTMLElement>(`${sel} > *`)].filter((el) => el.getClientRects().length);
    /** True when the keys of a row stand side by side (every key starts above the bottom of every other). */
    const oneRow = (sel: string) => {
      const boxes = keysOf(sel).map((k) => k.getBoundingClientRect());
      return Math.max(...boxes.map((b) => b.top)) < Math.min(...boxes.map((b) => b.bottom)) - 1;
    };
    return {
      height: window.innerHeight,
      scrollY: window.scrollY,
      nav: box(document.querySelector('.player-nav'))!,
      h1: box(document.querySelector('.player-head h1'))!,
      zoom: box(document.querySelector('.player-media .zoom-hint')),
      text: firstLine(document.querySelector('.step-text')),
      textBox: box(document.querySelector('.step-text')),
      // The foot of the step's last shown part (text, keys, card), and whether "More below" is on (src/scripts/more-below.ts).
      lastPart: Math.round(
        Math.max(
          0,
          ...[...document.querySelectorAll(':is(.player-say, .player-body) > *')]
            .filter((el) => el.getClientRects().length && !el.closest('dialog'))
            .map((el) => el.getBoundingClientRect().bottom),
        ),
      ),
      moreBelow: document.querySelector('.player-nav')?.hasAttribute('data-more-below') ?? false,
      task: tryBlock ? firstLine(tryBlock.querySelector('[data-try-ask]')) : null,
      screen: tryBlock ? box(tryBlock.querySelector('[data-try-screen]')) : null,
      // What a learner presses after the step's text and in "Try it" (src/scripts/fit.ts moves them).
      // A part of the practice screen that waits unseen under the keys as the step opens (is-out,
      // src/scripts/try-it.ts) shows no half key: not counted.
      keys: [...document.querySelectorAll(':is(.player-say, .player-body) > :not(.step-text), .player-try [data-try]:not([hidden]) > *')]
        .flatMap((block) => [
          ...block.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"])'),
        ])
        .filter((el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true }))
        .map((el) => ({
          name: `${el.tagName.toLowerCase()} "${(el.textContent ?? '').trim().slice(0, 30)}"`,
          box: box(el),
        }))
        .filter((k) => k.box && k.box.height > 0),
      card: box(document.querySelector('[data-come-back]:not([hidden])')),
      // "Back to this lesson: …" under the title of a step that goes on in the opened tab or an app.
      line: firstLine(document.querySelector('.player-head > [data-way-back]:not([hidden])')),
      // The rows of words in "Work in the Google tab. Press ⋯ …" under the title (wayBack.site.short + go).
      tabRows: (() => {
        const line = document.querySelector('.player-head > .way-back-short');
        if (!line?.getClientRects().length) return 0;
        const range = document.createRange();
        range.selectNodeContents(line);
        const rows: number[] = [];
        for (const r of range.getClientRects())
          if (r.width > 1 && !rows.some((b) => Math.abs(b - r.bottom) < r.height / 2)) rows.push(r.bottom);
        return rows.length;
      })(),
      cardTitle: firstLine(document.querySelector('[data-come-back]:not([hidden]) .come-back-title')),
      barOneRow: oneRow('.player-bar'),
      navOneRow: oneRow('.player-nav'),
      // Every key whole: its words do not spill out of it.
      keysWhole: keysOf('.player-bar, .player-nav').every((k) => k.scrollWidth <= k.clientWidth + 1),
      // Links inside the step's text, line by line, and the come-back card's keys (look round 3):
      // the text reads on under Back / Next, its links never stand cut in two (src/scripts/fit.ts).
      inText: [
        ...[...document.querySelectorAll('.step-text a[href]')].flatMap((a) =>
          [...a.getClientRects()].map((r) => ({
            name: `link "${(a.textContent ?? '').trim().slice(0, 30)}"`,
            box: {
              top: Math.round(r.top),
              bottom: Math.round(r.bottom),
              height: Math.round(r.height),
              left: Math.round(r.left),
              right: Math.round(r.right),
            },
          })),
        ),
        ...[...document.querySelectorAll('[data-come-back]:not([hidden]) button')].map((b) => ({
          name: `the come-back card's key "${(b.textContent ?? '').trim().slice(0, 30)}"`,
          box: box(b),
        })),
      ],
    };
  });
}

type Box = { top: number; bottom: number; height: number; left: number; right: number } | null;
/** True when the keys' top edge runs through the box (part of it shows, part is under the keys). */
const cut = (b: Box, keysTop: number) => b !== null && b.top < keysTop && b.bottom > keysTop + 1;
/** On a laptop Back / Next stand under the words' column: what stands beside them is not under them (src/scripts/fit.ts). */
const under = (b: Box, keys: NonNullable<Box>) => b !== null && b.right > keys.left && b.left < keys.right;

/** What is wrong with the first screen of a step on a phone (nothing: an empty list). */
async function firstScreen(page: Page, path: string): Promise<string[]> {
  const m = await measure(page, path);
  const keys = m.nav.top;
  const misses: string[] = [];
  const wrong = (what: string) => misses.push(`${path}: ${what} (keys at ${keys})`);
  if (m.scrollY !== 0) wrong(`opens scrolled to ${m.scrollY}`);
  if (!m.barOneRow) wrong('the top keys take two rows');
  if (!m.navOneRow) wrong('Back and Next take two rows');
  if (m.nav.height > 80) wrong(`the bar with Back / Next is ${m.nav.height}px tall`);
  if (!m.keysWhole) wrong('the words of a key spill out of it');
  for (const k of m.inText) if (cut(k.box, keys)) wrong(`${k.name} cut in two at ${k.box!.top}-${k.box!.bottom}`);
  if (m.h1.top < 0 || m.h1.bottom > keys) wrong(`title at ${m.h1.top}-${m.h1.bottom}`);
  if (m.card && (m.screen || m.task)) {
    // A Try it step: the practice first, the card after it (look round 6: the card stood first and
    // only the empty top of the practice showed). The task as on any Try it step (practiceWalk).
    if (!m.screen || m.card.top < m.screen.bottom) wrong(`the come-back card starts at ${m.card.top}, before the end of the practice`);
    if (!m.task || m.task.bottom > keys) wrong(`task line ends at ${m.task?.bottom}`);
  } else if (m.card) {
    // The come-back card: under the title, its one line above the keys, and the first line of the
    // step's text still in sight under it (one slim line since 2026-12-24). The picture is checked
    // with the card closed.
    if (m.card.top < m.h1.bottom) wrong(`the come-back card starts at ${m.card.top}, above the end of the title`);
    if (!m.cardTitle || m.cardTitle.bottom > keys) wrong(`the come-back card's title ends at ${m.cardTitle?.bottom}`);
    if (m.text && m.text.bottom > keys) wrong(`first line of the text ends at ${m.text.bottom} under the open card`);
  } else if (m.screen || m.task) {
    // "Try it": the task right under the title; what it asks to press follows (practiceWalk).
    if (!m.task || m.task.bottom > keys) wrong(`task line ends at ${m.task?.bottom}`);
  } else {
    // What to do, in words, first (2026-12-23): under the title (and the first line of "Back to this
    // lesson: …" of a step that goes on in the opened tab), the first line of the step's text. The
    // words to copy, the Open key and the picture follow it, as far as the text leaves room.
    if (m.line) {
      if (m.line.top < m.h1.bottom || m.line.bottom > keys) wrong(`the way back's first line at ${m.line.top}-${m.line.bottom}`);
      // The tab line names the tab and the phone's key in three rows on the smallest phone, or it
      // pushes the step's words down (review of clarity round 7: four or five rows at 320px). Not in a
      // lesson for computers only (lesson 20's long store name): a phone reads it but does not do it.
      if (m.tabRows > 3 && page.viewportSize()?.width === 320 && forPhones(path))
        wrong(`the tab line under the title takes ${m.tabRows} rows (3 at most)`);
    }
    if (m.text && m.text.bottom > keys) wrong(`first line of the text ends at ${m.text.bottom}`);
  }
  // Wherever they stand, the keys never cut the zoom key, the Open key or another key in two.
  if (cut(m.zoom, keys)) wrong(`zoom key cut in two at ${m.zoom!.top}-${m.zoom!.bottom}`);
  for (const k of m.keys) if (cut(k.box, keys)) wrong(`${k.name} cut in two at ${k.box!.top}-${k.box!.bottom}`);
  return misses;
}

/**
 * A "Try it" step done as a learner does it, never scrolling by hand (review 2026-12-20: at
 * 360 × 740 lesson 1's **Create account** and lesson 4's answers were under the keys; at 320 × 568
 * lesson 3's right answer was). Before each press, what the task asks to press is whole above
 * Back / Next, inside the screen, and is what a finger on its middle hits: the part of the screen
 * (one of them, when any is right), our field and its Enter key, every answer of a question. The
 * first task as the step opens (with the come-back card open, as on the first visit: it waits
 * after the practice), the next ones where the site brought them. Each task is first answered wrong (a wrong answer of a question,
 * wrong words typed, a part of the screen that is not the one): the answer to that is whole above
 * the keys and on top (review: it stood behind them, as if nothing happened). Then right. So each
 * task missed comes back once after the last one (src/lib/practice-run.ts), its variant's screen
 * when it has one: each of those is checked the same way before it is pressed, then done right.
 */
async function practiceWalk(page: Page, path: string, card: boolean): Promise<string[]> {
  await page.goto(path);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  });
  if (card && !(await page.locator('[data-come-back]').isVisible())) return [`${path}: the come-back card does not show`];
  type Task = { do: 'tap' | 'type' | 'choose'; target: string[]; accept: string[] };
  const data = JSON.parse((await page.locator('[data-try-data]').textContent()) ?? '{}') as { tasks: Task[]; variants?: (Task | null)[] };
  const misses: string[] = [];
  const frame = () => page.evaluate(() => new Promise((done) => requestAnimationFrame(() => done(null))));
  // The task asked now, as the script asks it: `2`, or `v2` for task 3's variant coming back; '' at the end.
  const turn = () => page.locator('[data-try]').evaluate((root: HTMLElement) => root.dataset.tryTurn ?? '');
  for (let key = await turn(), n = 0; key && n < 2 * data.tasks.length; key = await turn(), n++) {
    const i = Number(key.replace(/^v/, ''));
    const task = (key.startsWith('v') ? data.variants?.[i] : data.tasks[i]) ?? data.tasks[i]!;
    const back = n >= data.tasks.length;
    const miss = await page.evaluate((task) => {
      const shown = (el: Element) => el.getClientRects().length > 0 && !el.closest('[hidden]');
      const nav = document.querySelector('.player-nav')!.getBoundingClientRect();
      const keys = Math.min(nav.top, window.innerHeight);
      const of = (sel: string) => [...document.querySelectorAll<HTMLElement>(sel)].filter(shown);
      const groups =
        task.do === 'tap'
          ? [task.target.flatMap((id) => of(`[data-try-screen] [data-part="${CSS.escape(id)}"]`))] // any one of them
          : task.do === 'type'
            ? of('form[data-try-type] :is(input, button)').map((el) => [el]) // each
            : of('[data-try-options]:not([hidden]) button').map((el) => [el]);
      /** What is wrong with one thing to press: under the keys, cut off by the screen, or covered. */
      const problem = (el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        const name = (el.dataset.part ?? el.textContent?.trim().slice(0, 24)) || el.tagName.toLowerCase();
        const at = `${Math.round(r.top)}-${Math.round(r.bottom)} (keys at ${Math.round(keys)})`;
        if (r.top < 0 || r.bottom > keys + 0.5) return `"${name}" at ${at}`;
        // Inside the frame and the page that show it, when they are scrolled (a window around the part).
        for (let box = el.parentElement; box && !box.matches('[data-try]'); box = box.parentElement) {
          if (getComputedStyle(box).overflowY === 'visible') continue;
          const c = box.getBoundingClientRect();
          if (r.top < c.top + box.clientTop - 0.5 || r.bottom > c.bottom + 0.5) return `"${name}" is cut off by ${box.className}`;
        }
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return hit && el.contains(hit) ? '' : `"${name}" is under ${hit?.className || hit?.tagName}`;
      };
      if (!groups.length || groups.some((g) => !g.length)) return 'nothing to press on view';
      return groups
        .map((g) => g.map(problem))
        .filter((problems) => problems.every(Boolean))
        .map((problems) => problems[0])
        .join('; ');
    }, task);
    const where = `${path}: task ${i + 1}${back ? ' coming back' : ''} (${task.do})`;
    const after = card ? ' [card open]' : '';
    if (miss) misses.push(`${where}: ${miss}${after}`);
    // A wrong try first: a wrong answer of the question, words that are not it, or a part of the
    // screen that is not the one (one on view and on top, where a finger finds it; none: no try).
    // A task coming back is pressed right at once: the answer to a wrong try stands as on its first go.
    let tried = !back;
    if (back) tried = false;
    else if (task.do === 'choose') await page.locator('[data-try-options]:not([hidden]) [data-option]:not([data-right])').first().click();
    else if (task.do === 'type') {
      await page.locator('#try-input').fill('qqqqqqqqqqqq');
      await page.locator('#try-input').press('Enter');
    } else {
      const spot = await page.evaluate((target) => {
        const keys = document.querySelector('.player-nav')!.getBoundingClientRect().top;
        for (const part of document.querySelectorAll<HTMLElement>('[data-try-screen] [data-part]')) {
          if (target.includes(part.dataset.part ?? '') || part.closest('[hidden]')) continue;
          const r = part.getBoundingClientRect();
          const x = r.left + r.width / 2;
          const y = r.top + r.height / 2;
          if (!r.height || y < 0 || y > keys - 1) continue;
          const hit = document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-part]');
          if (hit && !target.includes(hit.dataset.part ?? '')) return { x, y };
        }
        return null;
      }, task.target);
      if (spot) await page.mouse.click(spot.x, spot.y);
      else tried = false;
    }
    await frame();
    const said = tried
      ? await page.evaluate(() => {
          const box = document.querySelector<HTMLElement>('[data-try-feedback]')!;
          const r = box.getBoundingClientRect();
          const keys = Math.min(document.querySelector('.player-nav')!.getBoundingClientRect().top, window.innerHeight);
          if (!r.height || !box.textContent?.trim()) return 'no answer to the wrong try';
          if (r.top < -0.5 || r.bottom > keys + 0.5)
            return `the answer to the wrong try at ${Math.round(r.top)}-${Math.round(r.bottom)} (keys at ${Math.round(keys)})`;
          const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          return hit && box.contains(hit) ? '' : `the answer to the wrong try is under ${hit?.className || hit?.tagName}`;
        })
      : '';
    if (said) misses.push(`${where}: ${said}${after}`);
    // Then right, as the learner does.
    if (task.do === 'tap') await page.locator(`[data-try-screen] [data-part="${task.target[0]}"]:visible`).first().click();
    else if (task.do === 'type') {
      await page.locator('#try-input').fill(task.accept[0]!);
      await page.locator('#try-input').press('Enter');
    } else await page.locator('[data-try-options]:not([hidden]) [data-right]').click();
    await frame();
  }
  return misses;
}

/**
 * Every step of a list on this phone. A step with the come-back card twice: as a learner sees it
 * first (the card on the first screen; on a "Try it" step after the practice) and after "Got it"
 * (the step's own first screen). A "Try it" step is then done task by task (practiceWalk), from either.
 */
async function firstScreens(page: Page, paths: string[], own: 'android' | 'iphone'): Promise<string[]> {
  const misses: string[] = [];
  for (const path of paths) {
    const card = hasCard(path, own);
    misses.push(...(await firstScreen(page, path)));
    if (card && !(await page.locator('[data-come-back]').isVisible())) misses.push(`${path}: the come-back card does not show`);
    if (hasTry(path)) misses.push(...(await practiceWalk(page, path, card)));
    if (!card) continue;
    await page.evaluate((key) => localStorage.setItem(key, 'closed'), cardKey);
    misses.push(...(await firstScreen(page, path)).map((m) => `${m} [card closed]`));
    if (hasTry(path)) misses.push(...(await practiceWalk(page, path, false)).map((m) => `${m} [card closed]`));
    await page.evaluate((key) => localStorage.removeItem(key), cardKey);
  }
  return misses;
}

for (const { iphone, ...size } of PHONES) {
  test.describe(() => {
    if (iphone) test.use({ userAgent: agents.iphone });
    for (const l of locales) {
      test(`phone ${size.width}x${size.height}, ${l}: title and the first line (or the practice) above Back / Next`, async ({
        page,
      }, info) => {
        test.skip(info.project.name !== 'phone', 'phone sizes');
        const paths = stepsOf(l);
        const own = iphone ? 'iphone' : 'android';
        test.setTimeout(timeFor(paths.length + paths.filter((p) => hasCard(p, own)).length + 5 * paths.filter(hasTry).length));
        await page.setViewportSize(size);
        expect(await firstScreens(page, paths, own)).toEqual([]);
      });
    }
  });
}

/**
 * A laptop (1280 × 800): the picture left, the words right, Back / Next at the foot of the words
 * (docs/DESIGN.md, "Wide screens"). The title and the first line of the step's text stand above
 * Back / Next on every step, in every language; with the come-back card, its title (then the text
 * once it is closed). And on nearly every step (at least 88%) the whole text stands above them; where
 * it runs on under them, "More below: scroll down" stands over them (and nowhere else).
 */
for (const l of locales) {
  test(`laptop 1280x800, ${l}: the title and the first line of the text above Back / Next`, async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'a laptop size');
    const paths = stepsOf(l);
    test.setTimeout(timeFor(paths.length + paths.filter((p) => hasCard(p, 'computer')).length));
    await page.setViewportSize({ width: 1280, height: 800 });
    const misses: string[] = [];
    const runsUnder: string[] = [];
    const unsaid: string[] = [];
    for (const path of paths) {
      for (const closed of hasCard(path, 'computer') ? [false, true] : [false]) {
        if (closed) await page.evaluate((key) => localStorage.setItem(key, 'closed'), cardKey);
        const m = await measure(page, path);
        const keys = m.nav.top;
        const where = `${path}${closed ? ' [card closed]' : ''}`;
        if (!m.card && m.textBox && m.textBox.bottom > keys + 4) runsUnder.push(`${where} by ${m.textBox.bottom - keys}px`);
        // Words under the keys say so over them, and only then (walk round 11: line 4 waited there unseen).
        if (m.moreBelow !== m.lastPart > keys + 4)
          unsaid.push(`${where}: "More below" ${m.moreBelow ? 'on' : 'off'}, the step ends at ${m.lastPart} (keys at ${keys})`);
        if (m.h1.top < 0 || m.h1.bottom > keys) misses.push(`${where}: title at ${m.h1.top}-${m.h1.bottom} (keys at ${keys})`);
        const first = m.card ? m.cardTitle : m.text;
        const what = m.card ? "the come-back card's title" : 'the first line of the text';
        if (first && first.bottom > keys) misses.push(`${where}: ${what} ends at ${first.bottom} (keys at ${keys})`);
        if (closed) await page.evaluate((key) => localStorage.removeItem(key), cardKey);
      }
    }
    expect(misses).toEqual([]);
    expect(unsaid).toEqual([]);
    // The whole text above the keys on nearly every step (look round 2: 67 of 161 ran under them;
    // with the stones in the top bar 10 in Lithuanian, 2 in English). A long step may scroll; few do.
    expect(runsUnder.length, `steps whose text runs under Back / Next:\n${runsUnder.join('\n')}`).toBeLessThanOrEqual(
      Math.ceil(paths.length * 0.12),
    );
  });
}

test('a language with 40% longer words (360x740): the same first screen, the keys still in one row each, the come-back card in it', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'phone', 'phone size');
  test.skip(!locales.includes('en'), 'the made-up language is made from English');
  test.setTimeout(
    timeFor(stepsOf('en').length + stepsOf('en').filter((p) => hasCard(p, 'android')).length + 2 * stepsOf('en').filter(hasTry).length),
  );
  const stretch = stretcher('locales/en.json');
  await page.route('**/*', async (route) => {
    if (route.request().resourceType() !== 'document') return route.continue();
    const response = await route.fetch();
    await route.fulfill({ response, body: stretch(await response.text()) });
  });
  await page.setViewportSize({ width: 360, height: 740 });
  const paths = stepsOf('en');
  // The texts did change: the key for the lessons list says its longer word.
  await page.goto(paths[0]!);
  await expect(page.locator('.player-bar .key-label').first()).toHaveText(stretched(say('en', 'nav.lessons')));
  expect(await firstScreens(page, paths, 'android')).toEqual([]);
});

test('home on every phone and in every language: the title and the main key ("Start here") on the first screen', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'phone sizes');
  test.setTimeout(timeFor(PHONES.length * locales.length));
  const misses: string[] = [];
  for (const size of PHONES) {
    await page.setViewportSize({ width: size.width, height: size.height });
    for (const l of locales) {
      await page.goto(l === config.defaultLocale ? '' : `${l}/`);
      await page.evaluate(() => document.fonts.ready);
      const { key, title } = await page.evaluate(() => ({
        key: document.querySelector('[data-start]')!.getBoundingClientRect().bottom,
        title: document.querySelector('h1')!.getBoundingClientRect().top,
      }));
      if (title < 0 || key > size.height) misses.push(`${size.width}x${size.height} ${l}: the main key ends at ${Math.round(key)}`);
    }
  }
  expect(misses).toEqual([]);
});

test('home: the featured lesson (site.config.yaml › featured:) is a short link on the first screen of a phone (375x667), in every language', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'phone', 'phone size');
  test.skip(!config.featured, 'this site features no lesson');
  await page.setViewportSize({ width: 375, height: 667 });
  for (const l of locales) {
    await page.goto(l === config.defaultLocale ? '' : `${l}/`);
    await page.evaluate(() => document.fonts.ready);
    const link = page.locator('[data-home-featured] a');
    await expect(link, l).toBeInViewport({ ratio: 1 });
    await expect(link, l).toHaveAttribute('href', new RegExp(`lessons/${config.featured}/$`));
    await expect(link, l).toContainText(
      say(l, 'home.featured')
        .replace(/\{title\}.*/, '')
        .trim(),
    );
    // Above the title, and "Start here" keeps its place on the first screen.
    expect((await link.boundingBox())!.y).toBeLessThan((await page.locator('h1').boundingBox())!.y);
    await expect(page.locator('[data-start]'), l).toBeInViewport({ ratio: 1 });
  }
  await page.locator('[data-home-featured] a').click();
  await expect(page).toHaveURL(new RegExp(`lessons/${config.featured}/$`));
});

/**
 * "Which device do you have?" on a step's address (src/components/DeviceQuestion.astro,
 * src/scripts/device-fit.ts): no sliver of a device's key above Back. A key that shows 48px or more
 * stays: it can be pressed, and a key half in sight tells that more devices follow. One component,
 * so the page with the longest device list in each language is enough.
 */
for (const size of [
  { width: 320, height: 568 },
  { width: 360, height: 640 },
  { width: 412, height: 915 },
])
  test(`phone ${size.width}x${size.height}: the device question leaves no sliver of a key above Back`, async ({ page }, info) => {
    test.skip(info.project.name !== 'phone', 'phone sizes');
    await page.setViewportSize(size);
    const misses: string[] = [];
    for (const l of locales) {
      const keysOf = (p: string) => readFileSync(html(p), 'utf8').split('device-choice"').length - 1;
      const questions = pages
        .filter((p) => /lessons\/[^/]+\/\d+\/$/.test(p))
        .filter(inLocale(l))
        .filter(
          (p) => readFileSync(html(p), 'utf8').includes('data-device-choices') && readFileSync(html(p), 'utf8').includes('player-nav'),
        );
      expect(questions.length, `${l}: no device question on a step's address found`).toBeGreaterThan(0);
      const longest = questions.sort((a, b) => keysOf(b) - keysOf(a))[0] as string;
      await page.goto(longest);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      });
      const { top, boxes } = await page.evaluate(() => ({
        top: document.querySelector('.player-nav')!.getBoundingClientRect().top,
        boxes: [...document.querySelectorAll('.device-choice')].map((a) => {
          const r = a.getBoundingClientRect();
          return { name: a.textContent?.trim() ?? '', top: r.top, bottom: r.bottom };
        }),
      }));
      expect(boxes[0]!.bottom, `${longest}: the first device's key whole above Back`).toBeLessThanOrEqual(top + 0.5);
      for (const b of boxes)
        if (b.top < top - 0.5 && b.bottom > top + 0.5 && top - b.top < 48)
          misses.push(`${longest}: only ${Math.round(top - b.top)}px of "${b.name}" above Back (at ${top})`);
    }
    expect(misses).toEqual([]);
  });

for (const size of [
  { width: 768, height: 1024 },
  { width: 1280, height: 800 },
])
  test(`tablet and laptop ${size.width}x${size.height}: the keys never cut a key or a link in the text in two`, async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'one size per test');
    test.setTimeout(timeFor(locales.flatMap(stepsOf).length));
    await page.setViewportSize(size);
    const misses: string[] = [];
    for (const l of locales) {
      for (const path of stepsOf(l)) {
        const m = await measure(page, path);
        if (m.h1.top < 0 || m.h1.bottom > m.nav.top) misses.push(`${path}: title at ${m.h1.top}-${m.h1.bottom}`);
        for (const k of [...m.keys, ...m.inText])
          if (cut(k.box, m.nav.top) && under(k.box, m.nav))
            misses.push(`${path}: ${k.name} cut in two at ${k.box!.top}-${k.box!.bottom}, keys at ${m.nav.top}`);
      }
    }
    expect(misses).toEqual([]);
  });

test('"Step 3 of 8" stands beside the stones (above them where they do not fit beside it), and the stones of every lesson keep one row (360px)', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'phone', 'phone size');
  await page.setViewportSize({ width: 360, height: 740 });
  const firstSteps = locales.flatMap((l) => stepsOf(l).filter((p) => /\/1\/$/.test(p)));
  test.setTimeout(timeFor(firstSteps.length));
  const misses: string[] = [];
  for (const path of firstSteps) {
    await page.goto(path);
    const { rows, placed } = await page.evaluate(() => {
      // The stone of "now" is bigger: a row is told by the middles.
      const tops = [...document.querySelectorAll('.player-head .stones .stone')].map((s) => {
        const r = s.getBoundingClientRect();
        return Math.round((r.top + r.bottom) / 2);
      });
      const count = document.querySelector('.player-head .step-count')!.getBoundingClientRect();
      const stones = document.querySelector('.player-head .stones')!.getBoundingClientRect();
      // Beside: in the stones' row, before them (the phone's one-row head, 2026-12-23). Above: wholly over them.
      const beside = count.right <= stones.left + 1 && count.top < stones.bottom && count.bottom > stones.top;
      return { rows: new Set(tops).size, placed: beside || count.bottom <= stones.top + 1 };
    });
    if (rows !== 1) misses.push(`${path}: ${rows} rows of stones`);
    if (!placed) misses.push(`${path}: "Step x of y" is neither beside the stones nor above them`);
  }
  expect(misses).toEqual([]);
});

test('pictures on a phone (393px): a screenshot shows at 0.6 of its size or more, or a bigger window around its marks', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'phone', 'phone size');
  await page.setViewportSize({ width: 393, height: 727 });
  const withPicture = locales
    .flatMap(stepsOf)
    .filter((p) => /<img [^>]*src="[^"]+\.(?:webp|png|jpe?g|avif)"/.test(readFileSync(html(p), 'utf8')));
  expect(withPicture.length).toBeGreaterThan(0);
  test.setTimeout(timeFor(withPicture.length));
  const misses: string[] = [];
  const spread: string[] = [];
  for (const path of withPicture) {
    await page.goto(path);
    const shown = await page.locator('.zoom-link').evaluate((link) => {
      const visible = (el: Element | null) => !!el && el.getClientRects().length > 0;
      const img = link.querySelector('img')!;
      const crop = link.querySelector<SVGSVGElement>('svg.crop');
      const box = (visible(crop) ? crop! : img).getBoundingClientRect();
      // The part of the file on screen: the window (viewBox) or the whole file; drawn "contain".
      const [w, h] = visible(crop) ? [crop!.viewBox.baseVal.width, crop!.viewBox.baseVal.height] : [img.naturalWidth, img.naturalHeight];
      return {
        crop: visible(crop),
        scale: Math.min(box.width / w, box.height / h),
        spread: link.hasAttribute('data-marks-spread'),
        hint: (link.querySelector('.zoom-hint') as HTMLElement).innerText.trim(),
      };
    });
    if (shown.spread) spread.push(path);
    else if (!shown.crop && shown.scale < 0.6)
      misses.push(`${path}: shown at ${shown.scale.toFixed(2)} of its size, no window around marks`);
    // A window says what the key does: it opens the whole picture.
    const l = locales.find((x) => inLocale(x)(path))!;
    if (shown.crop && shown.hint !== say(l, 'player.zoomWhole')) misses.push(`${path}: the key says "${shown.hint}"`);
  }
  // Marks over nearly the whole picture: it shows whole (the zoom key makes it bigger).
  info.annotations.push({ type: 'marks over the whole picture', description: spread.join(', ') });
  expect(misses).toEqual([]);
});

test('a window around the marks on a small phone: 140px tall or more, every mark whole and 24px or more', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'phone sizes');
  const withWindow = locales.flatMap(stepsOf).filter((p) => readFileSync(html(p), 'utf8').includes('class="crop"'));
  test.skip(!withWindow.length, 'no picture of this site has a window');
  test.setTimeout(timeFor(withWindow.length * 2));
  const marks = allMarks();
  const misses: string[] = [];
  for (const size of [
    { width: 320, height: 568 },
    { width: 375, height: 667 },
  ]) {
    await page.setViewportSize(size);
    for (const path of withWindow) {
      await measure(page, path);
      // Under the title, or after the text on a Try it step (the practice screen takes the top).
      const shown = await page
        .locator('.player-media svg.crop, .player-figure svg.crop')
        .first()
        .evaluate((svg: SVGSVGElement) => {
          const box = svg.getBoundingClientRect();
          const v = svg.viewBox.baseVal;
          return {
            width: box.width,
            height: box.height,
            view: [v.x, v.y, v.width, v.height],
            href: svg.querySelector('image')!.getAttribute('href')!,
          };
        });
      const file = `public/${shown.href.slice(config.basePath.length)}`;
      const entry = marks[pictureId(readFileSync(file))]!;
      const [vx = 0, vy = 0, vw = 1, vh = 1] = shown.view;
      const scale = Math.min(shown.width / vw, shown.height / vh);
      const at = `${size.width}x${size.height} ${path}`;
      // The window fills its box (no grey bars): its shape is the box's.
      if (Math.abs(shown.width / shown.height - vw / vh) > 0.02) misses.push(`${at}: the window is not the shape of its box`);
      if (shown.height < 140) misses.push(`${at}: the window is ${Math.round(shown.height)}px tall`);
      const margin = PAD * entry.size[0];
      for (const [x, y, w, h] of entry.marks) {
        // Each mark whole, with room around it (as far as the picture goes).
        const left = Math.max(0, x - margin);
        const top = Math.max(0, y - margin);
        const right = Math.min(entry.size[0], x + w + margin);
        const bottom = Math.min(entry.size[1], y + h + margin);
        if (left < vx - 1 || top < vy - 1 || right > vx + vw + 1 || bottom > vy + vh + 1) misses.push(`${at}: mark ${[x, y, w, h]} is cut`);
        if (Math.max(w, h) * scale < 24) misses.push(`${at}: mark ${[x, y, w, h]} is ${Math.round(Math.max(w, h) * scale)}px`);
      }
    }
  }
  expect(misses).toEqual([]);
});

test('wide screens show the whole picture, never the phone window', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'wide screen');
  const path = locales.flatMap(stepsOf).find((p) => readFileSync(html(p), 'utf8').includes('class="crop"'));
  test.skip(!path, 'no picture of this site has a window');
  for (const width of [800, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(path!);
    await expect(page.locator('.zoom-link img')).toBeVisible();
    await expect(page.locator('.zoom-link svg.crop')).toBeHidden();
    await expect(page.locator('.zoom-bigger')).toBeVisible();
    await expect(page.locator('.zoom-whole')).toBeHidden();
  }
});
