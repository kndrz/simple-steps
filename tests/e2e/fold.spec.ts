/**
 * The first screen of every step (docs/DESIGN.md, "Lesson player"; what to do, in words, first since
 * 2026-12-23, docs/LESSONS.md): on a phone the learner sees, without scrolling, the step's title and
 * the first line of its text (on a "Try it" step: the practice screen and its task) above Back /
 * Next; the words to copy, the Open key and the picture follow. The two top keys keep one row, Back
 * and Next stand side by side in a bar no taller than 80px. On any screen the keys never cut the
 * zoom key or a key after the step's text or of "Try it" (its drawn keys too) in two (WCAG 2.5.8,
 * src/scripts/fit.ts), and the stones of the longest lesson keep one row. Not the Do block (Copy,
 * Open, a box to paste into): never moved down under the keys, it may stand cut by them, its amber
 * key in sight (live review 2026-12-24, F2; checked on its own below).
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
import { existsSync, readFileSync } from 'node:fs';
import { expect, type Page, test } from '@playwright/test';
import { PAD } from '../../src/lib/crop';
import { allMarks, pictureId } from '../../src/lib/picture-marks';
import { agents, builtPages, config, DO_BLOCK, guide } from './helpers';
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
  return page.evaluate((doBlock) => {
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
      // The cookie line a tight Open block put last may wait under the keys unsaid (more-below.ts › bottomOf).
      lastPart: Math.round(
        Math.max(
          0,
          ...[...document.querySelectorAll(':is(.player-say, .player-body) > *')]
            .filter((el) => el.getClientRects().length && !el.closest('dialog'))
            .flatMap((el) =>
              el.matches('.player.is-open-tight .open-site')
                ? [...el.children].filter((c) => !c.matches('.open-cookies') && c.getClientRects().length)
                : [el],
            )
            .map((el) => el.getBoundingClientRect().bottom),
        ),
      ),
      moreBelow: document.querySelector('.player-nav')?.hasAttribute('data-more-below') ?? false,
      // px the bar grows over a key it would cut through its words (src/scripts/fit.ts › coverCut).
      cover: Number.parseFloat(document.querySelector<HTMLElement>('.player-nav')?.style.getPropertyValue('--more-cover') ?? '') || 0,
      task: tryBlock ? firstLine(tryBlock.querySelector('[data-try-ask]')) : null,
      screen: tryBlock ? box(tryBlock.querySelector('[data-try-screen]')) : null,
      // What a learner presses after the step's text and in "Try it" (src/scripts/fit.ts moves them).
      // A part of the practice screen that waits unseen under the keys as the step opens (is-out,
      // src/scripts/try-it.ts) shows no half key: not counted. Nor the Do block, never moved (F2).
      keys: [...document.querySelectorAll(':is(.player-say, .player-body) > :not(.step-text), .player-try [data-try]:not([hidden]) > *')]
        .filter((block) => !block.matches(doBlock))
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
      // The Do block, never moved down under the keys (live review 2026-12-24, F2).
      // Nor any part of it (review of the player round); the read lines under the Open key
      // may wait whole under the keys (src/scripts/fit.ts › DO_LINES).
      moved: [...document.querySelectorAll<HTMLElement>(doBlock)]
        .flatMap((b) => [b, ...b.querySelectorAll<HTMLElement>('*')])
        .filter((b) => b.style.marginTop && !b.matches('.open-site > :is(.open-cookies, .open-then, .open-back)'))
        .map((b) => `.${b.classList[0]}`),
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
  }, DO_BLOCK);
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
  // "More below" over a phone's Open step adds one row of words, 32px at most (open.spec.ts), over the
  // keys, and grows over a key it would slice (less than 48px of it, coverCut).
  if (m.nav.height - (m.moreBelow ? m.cover : 0) > (m.moreBelow ? 112 : 80)) wrong(`the bar with Back / Next is ${m.nav.height}px tall`);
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
  // The Do block stays where the step's words leave it: moved whole under the keys, the step looked
  // finished (live review 2026-12-24, F2). Cut by them, it says there is more.
  for (const b of m.moved) wrong(`the Do block's ${b} moved down under the keys`);
  // Wherever they stand, the keys never cut the zoom key or another key in two (not the Do block's, F2).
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
 * it runs on under them, or the column beside the words runs past the screen's foot, "More below:
 * scroll down" stands over them (and nowhere else).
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
        // Words under the keys say so over them, and only then (walk round 11: line 4 waited there unseen);
        // so does the column beside the words running on past the screen's foot (PR 292 review:
        // lesson 6 step 1's example chat, src/scripts/more-below.ts).
        const columnPast = await page.evaluate(() =>
          [...document.querySelectorAll('.player-media > *')].some(
            (el) => el.getClientRects().length > 0 && el.getBoundingClientRect().bottom > window.innerHeight + 4,
          ),
        );
        if (m.moreBelow !== (m.lastPart > keys + 4 || columnPast))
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

/**
 * The come-back card on the smallest phone (review of PR 171: at 320 × 568 its words took three
 * lines and its keys two rows, 250px, and a step with a two-line title had its first line under
 * Back / Next): its keys in one row, no word broken inside a key, and the step's first line above
 * Back / Next with the card open (firstScreen checks that on every step; here every step with a card).
 */
for (const iphone of [false, true])
  test.describe(() => {
    if (iphone) test.use({ userAgent: agents.iphone });
    test(`phone 320x568${iphone ? ', iPhone' : ''}: the come-back card's keys in one row, its words whole, the step's first line above Back / Next`, async ({
      page,
    }, info) => {
      test.skip(info.project.name !== 'phone', 'phone sizes');
      const paths = locales.flatMap((l) => stepsOf(l)).filter((p) => hasCard(p, iphone ? 'iphone' : 'android') && !hasTry(p));
      test.skip(!paths.length, 'no step has the come-back card');
      test.setTimeout(timeFor(paths.length));
      await page.setViewportSize({ width: 320, height: 568 });
      const misses: string[] = [];
      for (const path of paths) {
        await page.goto(path);
        await page.evaluate(async () => {
          await document.fonts.ready;
          await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        });
        const found = await page.evaluate(() => {
          const out: string[] = [];
          const card = document.querySelector<HTMLElement>('[data-come-back]');
          if (!card?.getClientRects().length) return out;
          const keys = [...card.querySelectorAll<HTMLElement>('.come-back-keys .button')].filter((k) => k.getClientRects().length);
          if (new Set(keys.map((k) => Math.round(k.getBoundingClientRect().top))).size > 1) out.push('its keys take two rows');
          for (const k of keys) {
            // A word broken inside the key: one of its words wider than the key's room for words.
            const room =
              k.clientWidth - Number.parseFloat(getComputedStyle(k).paddingLeft) - Number.parseFloat(getComputedStyle(k).paddingRight);
            const probe = document.createElement('span');
            probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap';
            k.append(probe);
            for (const word of (k.textContent ?? '').trim().split(/\s+/)) {
              probe.textContent = word;
              if (probe.getBoundingClientRect().width > room + 0.5) out.push(`"${word}" broken in its key`);
            }
            probe.remove();
          }
          const bar = document.querySelector('.player-nav')!.getBoundingClientRect().top;
          const text = document.querySelector('.step-text');
          const walker = document.createTreeWalker(text!, NodeFilter.SHOW_TEXT);
          for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            if (!n.textContent?.trim()) continue;
            const range = document.createRange();
            range.selectNodeContents(n);
            const line = range.getClientRects()[0];
            if (line && line.bottom > bar + 0.5)
              out.push(`the step's first line ends at ${Math.round(line.bottom)} (keys at ${Math.round(bar)})`);
            break;
          }
          return out;
        });
        misses.push(...found.map((m) => `${path}: ${m}`));
      }
      expect(misses).toEqual([]);
    });
  });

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

/**
 * The Do block on the phones of the live review (2026-12-24, judged for a cheap Android): the first
 * iPhone SE (with an iPhone's longer way back), 360 × 640 and 412 × 760, the screens that are left
 * once a phone's own bars take their room.
 */
const DO_PHONES: { width: number; height: number; iphone?: boolean; big?: boolean }[] = [
  { width: 320, height: 568, iphone: true },
  { width: 360, height: 640 },
  { width: 412, height: 760 },
];
/** Steps whose Do block has words to copy and an Open key with line 3 (`prompt:`, `open:`, `there:`); not a Try it step. */
const copySteps = (l: string) =>
  stepsOf(l).filter((p) => {
    const page = readFileSync(html(p), 'utf8');
    return (
      /class="player-say"[\s\S]*data-prompt-copy[\s\S]*class="player-body"/.test(page) && page.includes('class="open-then"') && !hasTry(p)
    );
  });

/**
 * After Copy (live review 2026-12-24, F1): the learner follows the amber, Copy then Open, and must
 * read line 3 (what to do there) and line 4 (the way back) before they leave. At 360 × 640 both
 * stood under Back / Next on every Do step, so learners landed in ChatGPT with an empty box and no
 * way back in mind. Once copied, the Open key (amber now), line 3 and the way back stand whole
 * above Back / Next (src/scripts/fit.ts › showAboveKeys), on every Do step in every language, and
 * read as one: no room left over between them from the first screen's fit (review of PR 164, round
 * T11: on the live site line 3 and the way back stayed under the keys after Copy; lessons 6 and 40
 * are named so they can never drop out of the list unseen). 390 × 844 too: a common phone.
 */
const AFTER_COPY_PHONES = [...DO_PHONES, { width: 390, height: 844 }];
/** px: the most between two lines of the Open block after Copy (their own margins are 5 to 10px). */
const LINE_GAP = 16;
test('the after-Copy check walks the steps of the PR 164 review (lessons 6 and 40)', () => {
  const lt = copySteps(config.defaultLocale);
  for (const path of [
    'lessons/06-letter-photo/android/2/',
    'lessons/06-letter-photo/iphone/3/',
    'lessons/40-translate-photo/android/2/',
    'lessons/40-translate-photo/iphone/2/',
  ])
    if (existsSync(html(path))) expect(lt).toContain(path);
});
for (const { iphone, ...size } of AFTER_COPY_PHONES) {
  test.describe(() => {
    if (iphone) test.use({ userAgent: agents.iphone });
    for (const l of locales) {
      test(`phone ${size.width}x${size.height}, ${l}: after Copy, the Open key, line 3 and the way back stand whole above Back / Next`, async ({
        page,
      }, info) => {
        test.skip(info.project.name !== 'phone', 'phone sizes');
        const paths = copySteps(l);
        test.skip(!paths.length, 'no step of this language has words to copy and an Open key');
        test.setTimeout(timeFor(2 * paths.length));
        // A clipboard that takes the words (the test machine's may refuse): the amber walks on, as for a learner.
        await page.addInitScript(() =>
          Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.resolve() } }),
        );
        // No smooth scrolling: where the step ends up, measured at once.
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.setViewportSize(size);
        const misses: string[] = [];
        for (const path of paths) {
          await page.goto(path);
          await page.evaluate(() => document.fonts.ready);
          await page.locator('.player-say [data-prompt-copy]').click();
          await expect(page.locator('.player-say [data-prompt]')).toHaveAttribute('data-state', 'copied');
          await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
          const found = await page.evaluate((most) => {
            const keys = document.querySelector('.player-nav')!.getBoundingClientRect().top;
            const out: string[] = [];
            const open = document.querySelector('.player-say [data-open]');
            if (open?.classList.contains('button-secondary')) out.push('the Open key is not amber after Copy');
            for (const [name, sel] of [
              ['the Open key', '.player-say [data-open]'],
              ['line 3 (.open-then)', '.player-say .open-then'],
              ['the way back (.way-back)', '.player-say .open-site .way-back'],
            ]) {
              const el = document.querySelector(sel!);
              const r = el?.getBoundingClientRect();
              if (!r?.height) out.push(`${name} is not shown`);
              else if (r.top < -0.5 || r.bottom > keys + 0.5)
                out.push(`${name} at ${Math.round(r.top)}-${Math.round(r.bottom)} (keys at ${Math.round(keys)})`);
            }
            const shown = [...document.querySelectorAll('.player-say .open-site > *')].filter((el) => el.getClientRects().length);
            for (let i = 1; i < shown.length; i++) {
              const gap = shown[i]!.getBoundingClientRect().top - shown[i - 1]!.getBoundingClientRect().bottom;
              if (gap > most + 0.5) out.push(`${Math.round(gap)}px of room over ${shown[i]!.className}`);
            }
            return out;
          }, LINE_GAP);
          misses.push(...found.map((w) => `${path}: ${w}`));
        }
        expect(misses).toEqual([]);
      });
    }
  });
}

/**
 * Characters of a Do step's text that leave its amber key on the first screen, as lessons:check's
 * rule `do-step` counts them (src/lib/lesson-check.ts › DO_TEXT; docs/LESSONS.md: one short line).
 */
const DO_TEXT = 100;
/**
 * The Do steps the live review judged (2026-12-24): those with words to copy (the new shape, `prompt:`)
 * and the guide lesson's (its one action, the Open key of its tabs step). Not a Try it step.
 */
const reviewedDoSteps = (l: string) => [
  ...new Set([
    ...copySteps(l),
    ...stepsOf(l).filter(
      (p) => p.includes(`lessons/${guide}/`) && !hasTry(p) && /class="player-say"[\s\S]*data-open-site/.test(readFileSync(html(p), 'utf8')),
    ),
  ]),
];

/**
 * The Do block stays where the step's words leave it (live review 2026-12-24, F2). fit.ts moved a
 * block that Back / Next would cut down under them, whole, and the step looked finished: at
 * 320 × 568 no amber key was in sight after Copy, at 360 × 640 with the text 1.3 times bigger not
 * even Copy, and the guide's tabs step showed its Open key at y=640 under 12 lines of text; learners
 * pressed Continue past the task. No part of the Do block is ever moved (every step: firstScreen),
 * and on these steps its amber key shows at least its top above Back / Next as the step opens (cut
 * by them, it says there is more), or waits wholly under "More below", in every language, the come-back card closed: a step whose text
 * is longer than DO_TEXT is noted, not held to it (lessons:check warns about it). A key that turns
 * amber later comes into sight on its own (the test above).
 */
for (const { iphone, big, ...size } of [...DO_PHONES, { width: 360, height: 640, big: true }]) {
  test.describe(() => {
    if (iphone) test.use({ userAgent: agents.iphone });
    for (const l of locales) {
      test(`phone ${size.width}x${size.height}${big ? ', text 1.3 times bigger' : ''}, ${l}: the Do block is never moved under Back / Next, its amber key in sight`, async ({
        page,
      }, info) => {
        test.skip(info.project.name !== 'phone', 'phone sizes');
        const paths = reviewedDoSteps(l);
        expect(paths.length, "the review's Do steps: lessons 0, 12 and 26").toBeGreaterThan(0);
        test.setTimeout(timeFor(paths.length));
        await page.addInitScript((key) => localStorage.setItem(key, 'closed'), cardKey);
        await page.setViewportSize(size);
        const misses: string[] = [];
        for (const path of paths) {
          await page.goto(path);
          await page.evaluate(async (bigger) => {
            await document.fonts.ready;
            // The step fits itself again to the new text size (src/scripts/fit.ts).
            if (bigger) document.documentElement.style.fontSize = '130%';
            await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
          }, !!big);
          const found = await page.evaluate(
            ({ doBlock, most }) => {
              const keys = document.querySelector('.player-nav')!.getBoundingClientRect().top;
              const out: string[] = [];
              // The read lines under the Open key may wait whole under the keys (src/scripts/fit.ts › DO_LINES).
              for (const block of [...document.querySelectorAll<HTMLElement>(doBlock)].flatMap((b) => [
                b,
                ...b.querySelectorAll<HTMLElement>('*'),
              ]))
                if (block.style.marginTop && !block.matches('.open-site > :is(.open-cookies, .open-then, .open-back)'))
                  out.push(`.${block.classList[0]} moved down (margin-top: ${block.style.marginTop})`);
              const words =
                [...document.querySelectorAll<HTMLElement>('.step-text')].find((t) => t.checkVisibility())?.innerText.trim() ?? '';
              const amber = document.querySelector(
                '.player-say :is([data-prompt-copy], [data-open], [data-proof-pick]):not(.button-secondary, [hidden])',
              );
              const top = amber?.getBoundingClientRect().top;
              // 12px of it: its amber top edge shows. Or, with "More below" on, wholly under the line:
              // the line says there is more, and less than 48px of amber over it read as a broken key
              // (PR 292 follow-up: lesson 26 step 3 at 320 × 568; fit.ts › coverCut).
              const more = document.querySelector('.player-nav')!.hasAttribute('data-more-below');
              if (amber && top !== undefined && top > keys - 12 && !(more && top >= keys - 0.5)) {
                const where = `the amber key "${(amber.textContent ?? '').trim().slice(0, 30)}" starts at ${Math.round(top)} (keys at ${Math.round(keys)})`;
                return {
                  out,
                  long: words.length > most ? `${where}, after ${words.length} characters of text` : '',
                  miss: words.length > most ? '' : where,
                };
              }
              return { out, long: '', miss: '' };
            },
            { doBlock: DO_BLOCK, most: DO_TEXT },
          );
          misses.push(...[...found.out, found.miss].filter(Boolean).map((w) => `${path}: ${w}`));
          if (found.long) info.annotations.push({ type: 'Do step longer than DO_TEXT', description: `${path}: ${found.long}` });
        }
        expect(misses).toEqual([]);
      });
    }
  });
}

/**
 * A step's example chat or answer cards on a phone (PR 292 re-walk: lesson 5 step 1 at 320 × 568,
 * its chat ~900px under Back / Next with nothing to say so, the answer it shows unseen; the
 * follow-up: a compare step's cards under the keys at 360px): while they run on under the keys as
 * the step opens, "More below" is on, unless that would push the step's first line under them
 * (src/scripts/fit.ts › moreFirst, src/scripts/more-below.ts › phonePartsUnder).
 */
for (const kind of [
  { name: 'example chat', page: /class="example"/, part: '.player-media > .example' },
  { name: 'answer cards', page: /class="compare"/, part: '.player-media > .compare > .compare-item' },
])
  for (const size of [
    { width: 320, height: 568 },
    { width: 360, height: 740 },
  ]) {
    test(`phone ${size.width}x${size.height}: a step whose ${kind.name} run under Back / Next says "More below"`, async ({
      page,
    }, info) => {
      test.skip(info.project.name !== 'phone', 'phone sizes');
      const paths = locales.flatMap((l) => stepsOf(l)).filter((p) => kind.page.test(readFileSync(html(p), 'utf8')));
      test.skip(!paths.length, `no step has ${kind.name}`);
      test.setTimeout(60_000 + paths.length * 3_000);
      await page.addInitScript((key) => localStorage.setItem(key, 'closed'), cardKey);
      await page.setViewportSize(size);
      const misses: string[] = [];
      for (const path of paths) {
        await page.goto(path);
        const found = await page.evaluate(async (part) => {
          await document.fonts.ready;
          await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
          if (document.querySelector('.player-try')) return null;
          const nav = document.querySelector<HTMLElement>('.player-nav')!;
          const more = nav.hasAttribute('data-more-below');
          // The keys' edge without the line (it grows the bar upwards).
          nav.removeAttribute('data-more-below');
          const edge = nav.getBoundingClientRect().top;
          if (more) nav.setAttribute('data-more-below', '');
          const bottom = Math.max(
            0,
            ...[...document.querySelectorAll(part)]
              .filter((el) => el.getClientRects().length)
              .map((el) => el.getBoundingClientRect().bottom),
          );
          // The step's first line, as fit.ts keeps it: the line stays off rather than push it under the keys.
          const text = [...document.querySelectorAll<HTMLElement>('.step-text')].find((t) => t.checkVisibility());
          // Its first line in sight: a version for another device (data-step-way) is hidden.
          let first: DOMRect | undefined;
          const walker = text ? document.createTreeWalker(text, NodeFilter.SHOW_TEXT) : null;
          for (let node = walker?.nextNode(); node && !first; node = walker!.nextNode()) {
            if (!node.textContent?.trim() || !node.parentElement?.checkVisibility()) continue;
            const range = document.createRange();
            range.selectNodeContents(node);
            first = [...range.getClientRects()].find((r) => r.height > 0);
          }
          const roomy = !first || first.bottom + 30 <= edge;
          return { more, under: bottom > edge + 4, roomy, bottom: Math.round(bottom), edge: Math.round(edge) };
        }, kind.part);
        if (found?.under && !found.more && found.roomy)
          misses.push(`${path}: the ${kind.name} end at ${found.bottom} (keys at ${found.edge}), no "More below"`);
      }
      expect(misses).toEqual([]);
    });
  }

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

test('home: the featured lesson (featured: in site.config.yaml) is a short link on the first screen of a phone (375x667), in every language', async ({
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
    // Under "Start here" and its line, never above the title: one start, then the quieter way (walk 2026-12-26).
    const hint = (await page.locator('[data-start-hint]').boundingBox())!;
    expect((await link.boundingBox())!.y).toBeGreaterThanOrEqual(hint.y + hint.height);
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

/**
 * A step's warning on a small phone (review of PR 209, lesson 65 step 4 at 320 × 568: its box 410 to
 * 626, the keys at 497; at that size nearly every warning waited under the keys). It stands
 * whole above Back / Next: after the step's words where it fits there, else right before them
 * (src/scripts/fit.ts › fitAll). Only a warning too tall for that (with the words' first line under
 * it, above the keys) stays after the words, as their long text does.
 */
const warningSteps = (l: string) =>
  stepsOf(l).filter((p) => /class="player-say"[\s\S]*note-warning[\s\S]*class="player-body"/.test(readFileSync(html(p), 'utf8')));
for (const size of [
  { width: 320, height: 568 },
  { width: 360, height: 640 },
]) {
  for (const l of locales) {
    test(`phone ${size.width}x${size.height}, ${l}: a step's warning stands whole above Back / Next, before the words when it does not fit after them`, async ({
      page,
    }, info) => {
      test.skip(info.project.name !== 'phone', 'phone sizes');
      const paths = warningSteps(l);
      test.skip(!paths.length, 'no step of this language has a warning');
      test.setTimeout(timeFor(paths.length));
      await page.addInitScript((k) => localStorage.setItem(k, 'closed'), cardKey);
      await page.setViewportSize(size);
      const misses: string[] = [];
      let whole = 0;
      for (const path of paths) {
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
        const found = await page.evaluate(() => {
          const warning = document.querySelector('.player-say > .note-warning');
          const text = document.querySelector('.step-text');
          if (!warning || !text) return null;
          const keys = document.querySelector('.player-nav')!.getBoundingClientRect().top;
          const note = warning.getBoundingClientRect();
          const head = document.querySelector('.player-head')!.getBoundingClientRect().bottom;
          const first = !!(
            document.querySelector('.player-say > .note-warning')!.compareDocumentPosition(text) & Node.DOCUMENT_POSITION_FOLLOWING
          );
          // The words' first line: the first text's first row.
          const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
          let node = walker.nextNode();
          while (node && !node.textContent?.trim()) node = walker.nextNode();
          const range = document.createRange();
          if (node) range.selectNodeContents(node);
          const line = node ? range.getClientRects()[0] : undefined;
          return {
            keys,
            top: note.top,
            bottom: note.bottom,
            height: note.height,
            head,
            first,
            lineBottom: line?.bottom ?? 0,
            lineHeight: line?.height ?? 30,
          };
        });
        if (!found) continue;
        if (found.bottom <= found.keys + 0.5) {
          whole++;
          if (found.first && found.lineBottom > found.keys + 0.5)
            misses.push(
              `${path}: the warning before the words pushed their first line under the keys (${Math.round(found.lineBottom)}, keys at ${Math.round(found.keys)})`,
            );
          continue;
        }
        // Not whole: only a warning that could not stand before the words either (its margin 24px, the first line, 8px of air).
        if (found.first)
          misses.push(
            `${path}: the warning before the words, yet cut by the keys (${Math.round(found.top)}-${Math.round(found.bottom)}, keys at ${Math.round(found.keys)})`,
          );
        else if (found.head + found.height + 24 + found.lineHeight + 8 <= found.keys)
          misses.push(
            `${path}: the warning at ${Math.round(found.top)}-${Math.round(found.bottom)} under the keys at ${Math.round(found.keys)}, though it fits before the words`,
          );
      }
      expect(misses).toEqual([]);
      // The rule does its work: before it, few warnings stood whole at 320 × 568; now over half (the tallest wait).
      expect(whole).toBeGreaterThan(paths.length / 2);
    });
  }
}

test('phone 360x640: after Copy on lesson 40 step 3, line 3 and the picture it points at ((1), (2)) stand above Back / Next (round 17 walk)', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'phone', 'a phone size');
  const path = 'lessons/40-translate-photo/android/3/';
  test.skip(
    !existsSync(html(path)) || !readFileSync(html(path), 'utf8').includes('class="open-then"'),
    'lesson 40 step 3 has no line 3 (#218)',
  );
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.resolve() } }),
  );
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.player-say [data-prompt-copy]').click();
  await expect(page.locator('.player-say [data-prompt]')).toHaveAttribute('data-state', 'copied');
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  const at = await page.evaluate(() => {
    const keys = document.querySelector('.player-nav')!.getBoundingClientRect().top;
    const box = (s: string) => [...document.querySelectorAll(s)].find((el) => el.getClientRects().length)!.getBoundingClientRect();
    return {
      keys,
      open: box('.player-say [data-open]').top,
      line3: box('.player-say .open-then').bottom,
      picture: box('[data-fit-media] :is(img, video, .crop)').bottom,
    };
  });
  expect(at.open).toBeGreaterThanOrEqual(0);
  expect(at.line3).toBeLessThanOrEqual(at.keys + 0.5);
  expect(at.picture).toBeLessThanOrEqual(at.keys + 0.5);
});

/**
 * A laptop, 1366 × 768 (round 17 walk: lesson 25 step 2's (1), lesson 21 step 10's (1) to (5) under
 * Back / Next): a picture under the step's words (beside a worked example or a Try it) gives way
 * so its zoom key stands above the keys, when it keeps 160px; else it waits whole under them.
 * Lesson 25's picture now stands under its worked example, in the picture's column (#157), so the
 * walk's lesson 21 step 10 is the one held here.
 */
test('laptop 1366x768: a picture under the words has its zoom key above Back / Next, or waits whole under them when it would get under 160px', async ({
  browser,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'a laptop');
  const paths = stepsOf(config.defaultLocale).filter((p) =>
    /class="player-body"[\s\S]*class="player-figure"/.test(readFileSync(html(p), 'utf8')),
  );
  if (existsSync(html('lessons/21-ai-in-browser/10/'))) expect(paths).toContain('lessons/21-ai-in-browser/10/');
  test.setTimeout(timeFor(paths.length));
  const context = await browser.newContext({ userAgent: agents.computer, viewport: { width: 1366, height: 768 } });
  const page = await context.newPage();
  await page.addInitScript((k) => localStorage.setItem(k, 'closed'), cardKey);
  const misses: string[] = [];
  for (const path of paths) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    const at = await page.evaluate(() => {
      const keys = document.querySelector('.player-nav')!.getBoundingClientRect().top;
      const figure = document.querySelector('.player-body > .player-figure')!;
      const picture = [...figure.querySelectorAll('img, video')].find((el) => el.getClientRects().length)?.getBoundingClientRect();
      const zoom = figure.querySelector('.zoom-hint')?.getBoundingClientRect();
      const text = document.querySelector('.step-text')!.getBoundingClientRect();
      return {
        keys,
        top: picture?.top ?? 0,
        height: picture?.height ?? 0,
        zoom: zoom?.bottom ?? picture?.bottom ?? 0,
        zoomH: zoom?.height ?? 0,
        after: text.bottom,
      };
    });
    if (!at.height || at.zoom <= at.keys + 0.5) continue;
    // Under the keys: fine only when wholly under them and the room above them was under 160px of picture.
    if (at.top < at.keys - 0.5)
      misses.push(`${path}: the picture ${Math.round(at.top)}-${Math.round(at.zoom)} cut by the keys at ${Math.round(at.keys)}`);
    else if (at.keys - at.after - at.zoomH - 40 >= 160)
      misses.push(
        `${path}: the picture waits under the keys at ${Math.round(at.keys)}, though ${Math.round(at.keys - at.after)}px stood free under the words`,
      );
  }
  await context.close();
  expect(misses).toEqual([]);
});

/**
 * The 320 × 568 walk (lt): about 60 steps without the Open key ran on under Back / Next with nothing
 * to say so (lessons 27, 33, 36 and 37's settings steps, 12 step 7 and 31 step 5 on Android). Now any
 * phone step (not a Try it step) whose words, Do block, warning or picture wait under the keys as
 * it opens says "More below", unless that would leave its first line under them; and the line is a
 * solid band: no line of the step's words is cut by its edge.
 */
test('320 × 568, lt: a step whose parts wait under Back / Next says "More below", over no half line', async ({ browser }, info) => {
  test.skip(info.project.name !== 'phone', 'phone size');
  const steps = stepsOf(config.defaultLocale).filter((p) => forPhones(p) && !hasTry(p) && !/\/(?:windows|mac|chromebook)\//.test(p));
  test.setTimeout(timeFor(steps.length));
  const misses: string[] = [];
  for (const family of ['android', 'iphone'] as const) {
    const context = await browser.newContext({
      userAgent: agents[family],
      viewport: { width: 320, height: 568 },
      isMobile: true,
      hasTouch: true,
    });
    const page = await context.newPage();
    for (const p of steps.filter((s) => !/\/(?:android|iphone)\//.test(s) || s.includes(`/${family}/`))) {
      await page.goto(p);
      const found = await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        const nav = document.querySelector<HTMLElement>('.player-nav');
        if (!nav || getComputedStyle(nav).position !== 'sticky') return null;
        const edge = nav.getBoundingClientRect().top;
        const shown = (el: Element) => el.getClientRects().length > 0 && el.getBoundingClientRect().height > 1;
        const parts = [...document.querySelectorAll('.player-say > *, [data-fit-media], .player-body > .way-back')].filter(shown);
        const waits = parts.some((el) => el.getBoundingClientRect().bottom > edge + 4);
        // The first line of the step's words.
        const text = [...document.querySelectorAll<HTMLElement>('.player-say > .step-text')].find((el) => el.checkVisibility());
        const lines: DOMRect[] = [];
        if (text) {
          const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            if (!node.textContent?.trim() || !node.parentElement?.checkVisibility()) continue;
            const range = document.createRange();
            range.selectNodeContents(node);
            lines.push(...[...range.getClientRects()].filter((r) => r.height > 0));
          }
        }
        // The guard: the line's own row (about 1.5rem) would push a first line closer than that under the keys.
        const row = 1.5 * Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
        const firstUp = !lines[0] || lines[0].bottom <= edge - row;
        const halfLine = nav.hasAttribute('data-more-below') && lines.some((r) => r.top < edge - 0.5 && r.bottom > edge + 0.5);
        return { waits, firstUp, more: nav.hasAttribute('data-more-below'), halfLine, edge: Math.round(edge) };
      });
      if (!found) continue;
      if (found.waits && found.firstUp && !found.more)
        misses.push(`${family} ${p}: parts wait under the keys (at ${found.edge}), no "More below"`);
      if (found.halfLine) misses.push(`${family} ${p}: "More below" over half a line of the words`);
    }
    await context.close();
  }
  expect(misses).toEqual([]);
});

test('320 × 640, lt: "More below" lies over no half line of the words to copy or an example chat (lessons 35, 45, 12)', async ({
  browser,
}, info) => {
  test.skip(info.project.name !== 'phone', 'phone size');
  const context = await browser.newContext({
    userAgent: agents.android,
    viewport: { width: 320, height: 640 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  const halves: string[] = [];
  for (const path of ['/lessons/35-video-call/2/', '/lessons/45-set-alarm/android/1/', '/lessons/12-scam-check/android/1/']) {
    await page.goto(path);
    const half = await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      const nav = document.querySelector<HTMLElement>('.player-nav');
      if (!nav?.hasAttribute('data-more-below')) return 'no "More below"';
      const edge = nav.getBoundingClientRect().top;
      const walker = document.createTreeWalker(document.querySelector('.player') ?? document.body, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const parent = node.parentElement;
        if (
          !node.textContent?.trim() ||
          !parent?.checkVisibility() ||
          parent.closest('button, .button, [hidden], .player-nav, .player-try, svg')
        )
          continue;
        const clip = parent.closest('.prompt-text:not(.is-open)')?.getBoundingClientRect().bottom ?? Number.POSITIVE_INFINITY;
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const r of range.getClientRects())
          if (r.height > 0 && r.top < clip - 0.5 && r.top < edge - 0.5 && r.bottom > edge + 0.5)
            return node.textContent.trim().slice(0, 40);
      }
      return '';
    });
    if (half) halves.push(`${path}: ${half}`);
  }
  await context.close();
  expect(halves).toEqual([]);
});
