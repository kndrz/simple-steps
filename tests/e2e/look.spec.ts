/**
 * How the pages look, where a machine can keep it (docs/DESIGN.md, "Look-and-feel round 1"):
 * the footer's parts side by side on a wide screen, its small print short, and its page links in even columns on a phone;
 * home's lessons in one sheet per level, each row a link from edge to edge; a lesson's first page
 * with its list of steps beside the short version on a laptop; lists of lessons two by two on a
 * laptop; and one amber key per page, the marker (docs/DESIGN.md, "Three ideas"). Runs on any
 * fork's build: it reads the layout, not words.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { expect, type Locator, type Page, test } from '@playwright/test';
import { builtPages, guideCover, guideStepWith, guideUrl } from './helpers';

const LAPTOP = { width: 1280, height: 800 };
const PHONE = { width: 360, height: 740 };

async function box(page: Page, selector: string) {
  const b = await page.locator(selector).first().boundingBox();
  if (!b) throw new Error(`${selector} is not shown on ${page.url()}`);
  return b;
}

test('footer: a band of its own; on a wide screen the links left, the contact right, the small print one short line with a link; on a phone the page links two by two', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  await page.setViewportSize(LAPTOP);
  await page.goto('');
  // A band of its own: the footer's fill is not the page's.
  const fills = await page.evaluate(() =>
    [document.body, document.querySelector('.site-footer')!].map((el) => getComputedStyle(el).backgroundColor),
  );
  expect(fills[1], 'the footer stands on a band of its own').not.toBe(fills[0]);
  const nav = await box(page, '.footer-nav');
  const contact = await box(page, '.footer-contact');
  expect(contact.x, 'the contact stands right of the links').toBeGreaterThanOrEqual(nav.x + nav.width);
  // The small print: one sentence, "not affiliated", and under it one link to the trademarks and
  // licences (they stand on the imprint page): a few lines on a laptop, not a screen of text.
  await expect(page.locator('.footer-fine > *')).toHaveCount(2);
  await expect(page.locator('.footer-fine a')).toHaveCount(1);
  const fine = page.locator('.footer-fine > p').first();
  const lineHeight = await fine.evaluate((p) => Number.parseFloat(getComputedStyle(p).lineHeight));
  expect((await fine.boundingBox())!.height, 'the "not affiliated" sentence is short').toBeLessThanOrEqual(lineHeight * 2 + 1);

  const links = page.locator('.site-footer .footer-links a');
  if ((await links.count()) === 4) {
    // Two by two, not three and one alone on a second row.
    const tops = await links.evaluateAll((all) => all.map((a) => Math.round(a.getBoundingClientRect().top)));
    expect(new Set(tops).size, 'the four page links in two rows of two').toBe(2);
  }

  // A tablet: the contact beside the links takes the room left over, so no link breaks its line.
  await page.setViewportSize({ width: 768, height: 1024 });
  const broken = await links.evaluateAll((all) =>
    all
      .filter((a) => {
        const range = document.createRange();
        range.selectNodeContents(a);
        return new Set([...range.getClientRects()].filter((r) => r.width > 1).map((r) => Math.round(r.top))).size > 1;
      })
      .map((a) => a.textContent?.trim()),
  );
  expect(broken, 'at 768px every page link on one line').toEqual([]);

  // A phone: two by two, and a link on two lines starts on the line of its one-line neighbour.
  await page.setViewportSize(PHONE);
  const firstLines = await links.evaluateAll((all) =>
    all.slice(0, 2).map((a) => {
      const range = document.createRange();
      range.selectNodeContents(a);
      return Math.min(...[...range.getClientRects()].filter((r) => r.width > 1).map((r) => r.top));
    }),
  );
  expect(Math.abs(firstLines[0]! - firstLines[1]!), 'the first two page links share a row, their first lines on one line').toBeLessThan(2);
});

/**
 * Rows of one sheet in two columns read down, the columns no more than a row apart in length (walk
 * 2026-12-26: two sheets side by side, 16 lessons beside 58, left one ~2,000px of empty sheet).
 */
async function twoEvenColumns(sheet: Locator, rows: string, what: string) {
  const boxes = await sheet.locator(rows).evaluateAll((items) =>
    items.map((li) => {
      const r = li.getBoundingClientRect();
      return { x: Math.round(r.left), bottom: r.bottom, height: r.height };
    }),
  );
  if (boxes.length < 2) return;
  const lefts = [...new Set(boxes.map((b) => b.x))].sort((a, b) => a - b);
  expect(lefts.length, `${what}: its rows in two columns`).toBe(2);
  const end = (x: number) => Math.max(...boxes.filter((b) => b.x === x).map((b) => b.bottom));
  const tallest = Math.max(...boxes.map((b) => b.height));
  expect(Math.abs(end(lefts[0]!) - end(lefts[1]!)), `${what}: the two columns end within a row of each other`).toBeLessThanOrEqual(
    tallest + 2,
  );
}

test("home: one sheet per level, its lessons in two columns on a wide screen; every lesson's row is its link from edge to edge", async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  await page.setViewportSize(LAPTOP);
  await page.goto('');
  const sheets = page.locator('.topic');
  for (let i = 0; i < (await sheets.count()); i++) await twoEvenColumns(sheets.nth(i), ':scope > .link-list li', `level ${i + 1}`); // the rows in sight, the rest folded
  for (const size of [LAPTOP, PHONE]) {
    await page.setViewportSize(size);
    const rows = await page.locator('.topic > .link-list li').evaluateAll((items) =>
      items.map((li) => ({
        row: Math.round(li.getBoundingClientRect().width),
        link: Math.round(li.querySelector('a')!.getBoundingClientRect().width),
        name: li.textContent?.trim(),
      })),
    );
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.filter((r) => r.link < r.row - 1)).toEqual([]);
  }
});

test('home: the ways into the lessons in one row; the links for some visitors each with its icon', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  await page.setViewportSize(LAPTOP);
  await page.goto('');
  const key = await box(page, '.home-ways .home-all a');
  const links = page.locator('.home-ways .link-list a');
  for (let i = 0; i < (await links.count()); i++) {
    const link = (await links.nth(i).boundingBox())!;
    expect(Math.abs(link.y + link.height / 2 - (key.y + key.height / 2)), 'beside the key, on its middle').toBeLessThan(8);
    expect(link.x).toBeGreaterThan(key.x + key.width);
  }
  const bare = await page.locator('.home-also a').evaluateAll((all) => all.filter((a) => !a.querySelector('svg.icon')).length);
  expect(bare, 'every link has its icon, like the ones above').toBe(0);
});

/** Lines of text a key takes (its words, measured where they wrap). */
async function linesOf(page: Page, selector: string) {
  return page
    .locator(selector)
    .first()
    .evaluate((el) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      return new Set([...range.getClientRects()].filter((r) => r.width > 1).map((r) => Math.round(r.bottom))).size;
    });
}

test('phone: the menu keeps to about 140px, and the giant key takes two lines at most', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  await page.setViewportSize(PHONE);
  for (const path of ['', 'lessons/', 'progress/']) {
    await page.goto(path);
    const header = await box(page, '.site-header');
    expect(header.height, `/${path}: the menu's height`).toBeLessThanOrEqual(140);
  }
  await page.goto('');
  expect(await linesOf(page, '.button-giant'), 'home').toBeLessThanOrEqual(2);
  await page.goto(guideCover());
  expect(await linesOf(page, '.cover .button-giant'), guideCover()).toBeLessThanOrEqual(2);
});

test("a lesson's first page on a laptop: the list of steps beside the short version, on the first screen", async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  await page.setViewportSize(LAPTOP);
  await page.goto(guideCover());
  const short = await box(page, '.short');
  const steps = await box(page, '.cover-steps');
  expect(steps.x, 'the steps stand right of the short version').toBeGreaterThanOrEqual(short.x + short.width);
  expect(steps.y, 'and beside it, not under it').toBeLessThan(short.y + short.height);
  expect(steps.y + 48).toBeLessThan(LAPTOP.height);
});

test("a lesson's end on a laptop: the result left, the next lesson right beside it", async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  await page.setViewportSize(LAPTOP);
  await page.goto(`${guideUrl}done/`);
  const result = await box(page, '.done-result');
  const next = await box(page, '.done-next');
  expect(next.x, 'what comes next stands right of the result').toBeGreaterThanOrEqual(result.x + result.width);
  expect(Math.abs(next.y - result.y), 'beside it, from the top').toBeLessThan(2);
  const key = page.locator('[data-next-lesson]');
  if (await key.count()) expect((await key.boundingBox())!.y + 48, 'the next lesson on the first screen').toBeLessThan(LAPTOP.height);
});

test('"Check yourself" on a laptop: each picture left, its question and answers right', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const lesson = existsSync('dist/lessons')
    ? readdirSync('dist/lessons').find((id) => existsSync(`dist/lessons/${id}/check/index.html`))
    : undefined;
  test.skip(!lesson, 'no lesson has questions');
  await page.setViewportSize(LAPTOP);
  await page.goto(`lessons/${lesson}/check/`);
  const question = page.locator('.check-question:has(> .step-figure)').first();
  test.skip((await question.count()) === 0, 'no question with a picture');
  const figure = (await question.locator('> .step-figure').boundingBox())!;
  const answers = (await question.locator('> .check-answers').boundingBox())!;
  expect(answers.x, 'the answers stand right of the picture').toBeGreaterThanOrEqual(figure.x + figure.width);
  expect(answers.y, 'beside it').toBeLessThan(figure.y + figure.height);
});

test("the site's own pages on a laptop: the text left, the other pages beside it; on a phone only the footer has them", async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  await page.setViewportSize(LAPTOP);
  await page.goto('');
  const href = await page.locator('.site-footer .footer-links a').first().getAttribute('href');
  test.skip(!href, 'no page in the footer');
  await page.goto(href!);
  const text = await box(page, '.info-main');
  const aside = await box(page, '.info-aside');
  expect(aside.x, 'the list stands right of the text').toBeGreaterThanOrEqual(text.x + text.width);
  expect(aside.y, 'beside the title').toBeLessThan(text.y + 120);
  await expect(page.locator('.info-aside a[aria-current="page"]'), 'this page is marked').toHaveCount(1);
  await page.setViewportSize(PHONE);
  await expect(page.locator('.info-aside')).toBeHidden();
});

test('My progress: the lessons not started on one plain sheet of rows, not key-shaped cards', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  await page.setViewportSize(LAPTOP);
  // One step opened: with nothing begun the page shows the way in instead of the lists (design council).
  await page.goto('lessons/00-how-to-use/1/');
  await page.goto('progress/');
  // Folded under "Show the lessons not started yet" (live review 2026-12-28, finding 7).
  await page.locator('[data-group="new"] summary').click();
  const rows = page.locator('[data-group="new"] .progress-row');
  await expect(rows.first()).toBeVisible();
  const looks = await rows.evaluateAll((all) => [...new Set(all.map((r) => getComputedStyle(r).boxShadow))]);
  expect(looks, 'no key edge under a row').toEqual(['none']);
  const sheet = await page.locator('[data-group="new"] .progress-list').evaluate((ul) => getComputedStyle(ul).borderTopStyle);
  expect(sheet, 'one sheet around them').toBe('solid');
});

test("not found: besides home, the lessons' list one press away", async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the same on every size');
  await page.goto('no-such-page/');
  await expect(page.locator('main .not-found-ways a[href$="/lessons/"]')).toHaveCount(1);
});

/** Every built step of every lesson, per device too (found in dist/, so a fork's lessons count), with its page. */
let stepsCache: { path: string; page: string }[] | undefined;
function builtSteps(): { path: string; page: string }[] {
  stepsCache ??= existsSync('dist/lessons')
    ? builtPages()
        .filter((p) => /^lessons\/[^/]+\/(?:[a-z]+\/)?\d+\/$/.test(p))
        .map((path) => ({ path, page: readFileSync(`dist/${path}index.html`, 'utf8') }))
    : [];
  return stepsCache;
}

/** The first built step whose player has just these classes (`has-media has-try`; `` for none), or undefined. */
function stepOfKind(classes: string): string | undefined {
  const mark = `class="${['player', classes].filter(Boolean).join(' ')}"`;
  return builtSteps().find((s) => s.page.includes(mark))?.path;
}

/** The first built step with a "Try it" practice, or undefined. */
function tryItStep(): string | undefined {
  return builtSteps().find((s) => s.page.includes('class="player has-media has-try'))?.path;
}

test('a Try it step on a laptop: the lesson\'s name and "Step 1 of n" share a row over the practice', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const path = tryItStep();
  test.skip(!path, 'no Try it step');
  await page.setViewportSize(LAPTOP);
  await page.goto(path!);
  const name = await box(page, '.player-head .lesson-name');
  const count = await box(page, '.player-head .step-count');
  const screen = await box(page, '.player-try');
  // A long name wraps in its column (lesson 21's, since lesson 20 lost its practice): the row is its first line.
  const firstLine = Math.min(name.height, count.height);
  expect(Math.abs(name.y + firstLine - (count.y + count.height)), 'on one row').toBeLessThan(8);
  expect(count.x + count.width, 'the count ends where the practice ends').toBeLessThanOrEqual(screen.x + screen.width + 2);
});

test('a laptop: Back and Next stand in one place on a step with a picture, a Try it, no picture and Check yourself', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const kinds = {
    picture: stepOfKind('has-media'),
    tryIt: tryItStep(),
    text: stepOfKind(''),
    check: existsSync(`dist/${guideUrl}check/index.html`) ? `${guideUrl}check/` : undefined,
  };
  await page.setViewportSize(LAPTOP);
  const places: Record<string, string> = {};
  for (const [kind, path] of Object.entries(kinds)) {
    if (!path) continue;
    await page.goto(path);
    const next = await box(page, '.player-nav [rel="next"]');
    const back = await box(page, '.player-nav [rel="prev"]');
    places[kind] = [back.x, next.x, next.width].map(Math.round).join(' ');
  }
  test.skip(Object.keys(places).length < 2, 'one kind of step only');
  expect(new Set(Object.values(places)).size, JSON.stringify(places)).toBe(1);
});

test("a Try it step on a phone: its heading is smaller than the step's title", async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const path = tryItStep();
  test.skip(!path, 'no Try it step');
  await page.setViewportSize(PHONE);
  await page.goto(path!);
  const size = (selector: string) =>
    page
      .locator(selector)
      .first()
      .evaluate((el) => Number.parseFloat(getComputedStyle(el).fontSize));
  expect(await size('.try-title')).toBeLessThan(await size('.player-head h1'));
});

test('a step on a laptop: the stones in the top bar between the two keys; on a phone under "Step 3 of 8"', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  await page.setViewportSize(LAPTOP);
  await page.goto(`${guideUrl}2/`);
  const keys = page.locator('.player-bar > .button');
  const first = (await keys.nth(0).boundingBox())!;
  const last = (await keys.nth(1).boundingBox())!;
  const stones = await box(page, '.player-bar .stones');
  expect(stones.x, 'after the first key').toBeGreaterThan(first.x + first.width);
  expect(stones.x + stones.width, 'before the second key').toBeLessThan(last.x);
  const middle = (b: { y: number; height: number }) => b.y + b.height / 2;
  expect(Math.abs(middle(stones) - middle(first)), 'one row with the keys').toBeLessThan(4);
  await expect(page.locator('.player-head .stones')).toBeHidden();
  await page.setViewportSize(PHONE);
  await expect(page.locator('.player-bar .stones')).toBeHidden();
  await expect(page.locator('.player-head .stones')).toBeVisible();
});

test('lists of lessons on a laptop: the cards two by two, in the walking order row by row', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  await page.setViewportSize(LAPTOP);
  await page.goto('lessons/');
  const cards = page.locator('.lesson-list:not(.level-list)').first().locator(':scope > li');
  test.skip((await cards.count()) < 2, 'the first level has one lesson');
  const [a, b] = [(await cards.nth(0).boundingBox())!, (await cards.nth(1).boundingBox())!];
  expect(Math.abs(a.y - b.y), 'the first two cards stand side by side').toBeLessThan(2);
  expect(b.x).toBeGreaterThan(a.x + a.width);
});

test('one amber key per page: the one thing to press next', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the same on every size');
  const amber = page.locator('.button:visible:not(.button-secondary):not(.button-careful):not([disabled])');
  const pages = ['', 'lessons/', 'levels/', 'where/', guideUrl, `${guideUrl}2/`, `${guideUrl}done/`, 'card/', 'no-such-page/'];
  const counts: string[] = [];
  for (const path of pages) {
    if (path === 'where/' && !existsSync('dist/where/index.html')) continue;
    await page.goto(path);
    const n = await amber.count();
    if (n > 1) counts.push(`${path || 'home'}: ${n}`);
  }
  // My progress with a lesson under way (one with the same steps on every device, two seen):
  // "Continue where you stopped" is the amber one.
  await page.goto('progress/');
  const started = await page
    .locator('[data-lesson-id]')
    .evaluateAll((rows) => rows.map((r) => (r as HTMLElement).dataset).find((d) => !d.variants && Number(d.steps) >= 2)?.lessonId);
  test.skip(!started, 'no lesson with two steps');
  await page.goto(`lessons/${started}/1/`);
  await page.goto(`lessons/${started}/2/`);
  await page.goto('progress/');
  await expect(page.locator('[data-continue]')).toBeVisible();
  const n = await amber.count();
  if (n !== 1) counts.push(`progress/: ${n}`);
  expect(counts).toEqual([]);
});

/**
 * Amber is safe only by habit (`.button` is amber unless told otherwise, and two amber keys have
 * shipped before): on every kind of page, phone and laptop, light and dark, at most one pressable
 * thing in view is painted the marker's colour, whatever its class (design council 2026-12-30,
 * visual 10). "You are here" (the current stone, aria-current) is the marker's other job, not a key.
 */
test('at most one amber key in view on every kind of page, phone and laptop, light and dark', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  test.setTimeout(240_000);
  const steps = builtSteps();
  const stepWith = (mark: string) => steps.find((s) => s.page.includes(mark))?.path;
  const kinds: Record<string, string | undefined> = {
    home: '',
    lessons: 'lessons/',
    topics: existsSync('dist/lessons/topics/index.html') ? 'lessons/topics/' : undefined,
    levels: 'levels/',
    start: existsSync('dist/start/index.html') ? 'start/' : undefined,
    practice: existsSync('dist/practice/index.html') ? 'practice/' : undefined,
    progress: 'progress/',
    cover: guideCover(),
    step: `${guideUrl}2/`,
    'step with Open': stepWith('data-open-site'),
    'step with Copy': stepWith('data-prompt-copy'),
    'step with a box': stepWith('class="practice-field'),
    'step with Try it': tryItStep(),
    'device question': steps.find((s) => s.page.includes('data-device-choices') && s.page.includes('player-nav'))?.path,
    check: existsSync(`dist/${guideUrl}check/index.html`) ? `${guideUrl}check/` : undefined,
    done: `${guideUrl}done/`,
    card: 'card/',
    'not found': 'no-such-page/',
  };
  const misses: string[] = [];
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    for (const size of [PHONE, LAPTOP]) {
      await page.setViewportSize(size);
      for (const [kind, path] of Object.entries(kinds)) {
        if (path === undefined) continue;
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        const keys = await page.evaluate(() => {
          const probe = document.createElement('i');
          probe.style.color = 'var(--marker)';
          document.body.append(probe);
          const marker = getComputedStyle(probe).color;
          probe.remove();
          return [...document.querySelectorAll<HTMLElement>('a, button, label, summary, [role="button"]')]
            .filter((el) => {
              if (el.closest('[aria-current]') || el.checkVisibility?.() === false) return false;
              const r = el.getBoundingClientRect();
              const inView = r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
              return inView && getComputedStyle(el).backgroundColor === marker;
            })
            .map((el) => (el.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40));
        });
        if (keys.length > 1) misses.push(`${kind} (${path || 'home'}), ${size.width}px, ${colorScheme}: ${keys.join(' | ')}`);
      }
    }
  }
  expect(misses).toEqual([]);
});
test('phone: the skip key under "Where do I start?" reads from the left, its arrow at the end', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  test.skip(!existsSync('dist/where/index.html'), 'no "Where do I start?"');
  await page.setViewportSize(PHONE);
  await page.goto('where/');
  const key = page.locator('.start-skip .button');
  const { align, keyWidth, rowWidth } = await key.evaluate((a) => ({
    align: getComputedStyle(a).textAlign,
    keyWidth: a.getBoundingClientRect().width,
    rowWidth: (a.parentElement as HTMLElement).getBoundingClientRect().width,
  }));
  expect(align).toBe('start');
  expect(keyWidth, 'as wide as the text').toBeGreaterThan(rowWidth - 2);
});

test('phone: "Print this page" on the card reads from the left, as wide as the text', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  await page.setViewportSize(PHONE);
  // A card with nothing begun shows no print key: open a step first.
  await page.goto(`${guideUrl}2/`);
  await page.goto('card/');
  const key = page.locator('[data-print-row] .button');
  await expect(key).toBeVisible();
  // "Send the link to myself" under it, the same way (where the browser can share or copy).
  const send = page.locator('[data-send]');
  if (await send.isVisible()) expect((await send.boundingBox())!.width).toBeGreaterThan((await key.boundingBox())!.width - 2);
  const { justify, align, keyWidth, rowWidth } = await key.evaluate((b) => ({
    justify: getComputedStyle(b).justifyContent,
    align: getComputedStyle(b).textAlign,
    keyWidth: b.getBoundingClientRect().width,
    rowWidth: (b.parentElement as HTMLElement).getBoundingClientRect().width,
  }));
  // Chromium may give flex-start back as "flow-start".
  expect(['flex-start', 'flow-start', 'start']).toContain(justify);
  expect(align).toBe('start');
  expect(keyWidth, 'as wide as the text').toBeGreaterThan(rowWidth - 2);
});

/**
 * "Where do I start?" on a phone (look round 3; the outside review of round 2: the first phone
 * screen barely showed the first answer): every question with its first answer whole on the first
 * screen of the first iPhone SE (320 × 568), both answers on 360 × 740.
 */
test('phone: "Where do I start?", every question with its first answer on the first screen (both answers at 360 x 740)', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const questions = readdirSync('dist', { recursive: true, encoding: 'utf8' })
    .map((f) => f.replace(/\\/g, '/'))
    .filter((f) => /^(?:[^/]+\/)?where\/(?:\d+\/)?index\.html$/.test(f))
    .map((f) => f.replace(/index\.html$/, ''))
    .sort();
  test.skip(questions.length === 0, 'no start questions');
  test.setTimeout(60_000 + questions.length * 2 * 3_000);
  const misses: string[] = [];
  for (const [size, both] of [
    [{ width: 320, height: 568 }, false],
    [{ width: 360, height: 740 }, true],
  ] as const) {
    await page.setViewportSize(size);
    for (const path of questions) {
      await page.goto(path);
      const ends = await page.locator('.where .choice').evaluateAll((keys) => keys.map((k) => k.getBoundingClientRect().bottom));
      const shown = both ? ends : ends.slice(0, 1);
      if (!ends.length || shown.some((end) => end > size.height))
        misses.push(`/${path} at ${size.width}x${size.height}: answers end at ${ends.map(Math.round).join(', ')}`);
    }
  }
  expect(misses).toEqual([]);
});

/**
 * A step with the text twice as big on a laptop (look round 3; the outside review's way: the root
 * font at 200%, which the screen's em queries do not see): the step in one column as on a tablet,
 * the two top keys in one row with the stones under "Step 3 of 8", not squeezed between them.
 */
test('a step with the text twice as big on a laptop: one column, the top keys in one row, the stones under "Step 3 of 8"', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  await page.setViewportSize(LAPTOP);
  await page.goto(`${guideUrl}${guideStepWith('data-zoom')}/`);
  await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
  await expect(page.locator('.player-bar .stones')).toBeHidden();
  await expect(page.locator('.player-head .stones')).toBeVisible();
  const keys = page.locator('.player-bar > .button');
  const [first, last] = [(await keys.nth(0).boundingBox())!, (await keys.nth(1).boundingBox())!];
  expect(Math.abs(first.y - last.y), 'one row').toBeLessThan(2);
  // In reading order, as on a phone: the step's words, the picture, then the rest of the step.
  const media = await box(page, '.player-media');
  const words = await box(page, '.player-say');
  expect(words.y + words.height, "the step's words above the picture").toBeLessThanOrEqual(media.y + 1);
  const rest = await box(page, '.player-body');
  expect(rest.y, 'the rest under the picture').toBeGreaterThanOrEqual(media.y + media.height - 1);
});

/** Step pages with Try it's drawn browser: each address of their address bars (as built). */
function drawnAddresses() {
  const found: { path: string; address: string }[] = [];
  for (const file of readdirSync('dist', { recursive: true, encoding: 'utf8' })) {
    if (!/^(?:[^/]+\/)?lessons\/[^/]+\/\d+\/index\.html$/.test(file)) continue;
    for (const match of readFileSync(`dist/${file}`, 'utf8').matchAll(/data-address-bar[^>]*>(.*?)<\/span>/g)) {
      const address = (match[1] ?? '').replace(/<wbr\s*\/?>/g, '');
      // An empty one fills with what the learner types.
      if (address) found.push({ path: file.replace(/index\.html$/, ''), address });
    }
  }
  return found;
}

/**
 * Try it's drawn browser (look round 3 and its outside review): the whole address always shows,
 * never "account…" (320px, text twice as big) or without its ".com" (441px). One line when it fits,
 * else it wraps after a dot or a slash, as a browser breaks it, never inside a piece that fits a line.
 */
test('Try it: the drawn address bar shows the whole address, wrapped only after a dot or a slash (320 to 1280px, text twice as big too)', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const all = drawnAddresses();
  test.skip(!all.length, 'no drawn browser');
  // One step per address and language (the longest first): lesson 1, the password and the recipe lessons.
  const steps = [...new Map(all.map((a) => [`${a.path.split('lessons/')[0]}${a.address}`, a])).values()]
    .sort((a, b) => b.address.length - a.address.length)
    .slice(0, 8);
  test.setTimeout(30_000 + steps.length * 8 * 4_000);
  const wrong: string[] = [];
  for (const [width, big] of [
    [320, true],
    [320, false],
    [360, false],
    [390, false],
    [412, false],
    [441, false],
    [768, true],
    [1280, true],
  ] as const) {
    await page.setViewportSize({ width, height: 839 });
    for (const { path, address } of steps) {
      await page.goto(path);
      if (big) await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
      const bar = page.locator('[data-address-bar]').filter({ hasText: address }).first();
      await expect(bar).toBeVisible();
      const miss = await bar.evaluate((el, address) => {
        if (el.scrollWidth > el.clientWidth + 1 || el.textContent !== address) return 'not whole';
        // Each line of it ends after a dot or a slash, or is a piece too long for any line.
        const range = document.createRange();
        range.selectNodeContents(el);
        const room = el.closest('.try-field')!.getBoundingClientRect();
        if ([...range.getClientRects()].some((r) => r.right > room.right + 1)) return 'runs past its field';
        const lines: string[] = [];
        let top = Number.NaN;
        const text = el.textContent ?? '';
        const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        for (let node = walk.nextNode(); node; node = walk.nextNode()) {
          const letters = node.textContent ?? '';
          for (let i = 0; i < letters.length; i++) {
            range.setStart(node, i);
            range.setEnd(node, i + 1);
            const y = Math.round(range.getBoundingClientRect().top);
            if (y !== top) lines.push(letters.charAt(i));
            else lines.push(`${lines.pop() ?? ''}${letters.charAt(i)}`);
            top = y;
          }
        }
        const broken = lines.slice(0, -1).find((line) => !/[./]$/.test(line));
        return broken === undefined ? '' : `broken inside a piece: ${lines.join(' | ')} (${text})`;
      }, address);
      if (miss) wrong.push(`/${path} at ${width}px${big ? ', text twice as big' : ''}: ${address} ${miss}`);
    }
  }
  expect(wrong).toEqual([]);
});

/**
 * Try it with the drawn browser on a phone (outside review of look round 3, IR-42/IR-51: at 412 ×
 * 839 the address bar had a row of its own and lesson 1's **Create account** waited under Back /
 * Next, only the wrong answer in sight): what the first task asks to press is whole above the keys
 * as the step opens, and a finger on its middle hits it. A long address takes two lines beside the
 * keys instead.
 */
test('Try it with the drawn browser, 412 × 839: what the first task asks to press is above Back / Next', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const paths = [...new Set(drawnAddresses().map((a) => a.path))].filter((path) => {
    const data = /<script[^>]*data-try-data[^>]*>(.*?)<\/script>/s.exec(readFileSync(`dist/${path}index.html`, 'utf8'))?.[1];
    return data !== undefined && JSON.parse(data).tasks?.[0]?.do === 'tap';
  });
  test.skip(!paths.length, 'no drawn browser whose first task is a press on it');
  await page.setViewportSize({ width: 412, height: 839 });
  const wrong: string[] = [];
  for (const path of paths) {
    await page.goto(path);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    });
    const miss = await page.evaluate(() => {
      const task = JSON.parse(document.querySelector('[data-try-data]')!.textContent ?? '{}').tasks[0] as { target: string[] };
      const keys = document.querySelector('.player-nav')!.getBoundingClientRect().top;
      const parts = task.target
        .flatMap((id) => [...document.querySelectorAll<HTMLElement>(`[data-try-screen] [data-part="${CSS.escape(id)}"]`)])
        .filter((el) => el.getClientRects().length && !el.closest('[hidden]'));
      const found = parts.some((el) => {
        const r = el.getBoundingClientRect();
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return r.top >= 0 && r.bottom <= keys + 0.5 && !!hit && el.contains(hit);
      });
      return found
        ? ''
        : `${task.target.join(' or ')} at ${parts.map((el) => Math.round(el.getBoundingClientRect().top)).join(', ')} (keys at ${Math.round(keys)})`;
    });
    if (miss) wrong.push(`/${path}: ${miss}`);
  }
  expect(wrong).toEqual([]);
});

/**
 * The come-back card on a laptop (look round 3; the outside review of round 2: 230px tall): tight,
 * and where the step's head runs across the page (no picture) its keys stand right of its words,
 * one band. On a Try it step it stands in the words' column after the practice (Try it round 4):
 * beside the practice, its keys under its words in one row.
 */
test('laptop: the come-back card is tight, across the page one short band with its keys right of its words, 64px tall', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const steps = readdirSync('dist', { recursive: true, encoding: 'utf8' })
    .filter((file) => /^(?:[^/]+\/)?lessons\/[^/]+\/\d+\/index\.html$/.test(file))
    .map((file) => ({ file, html: readFileSync(`dist/${file}`, 'utf8') }))
    .filter(({ html }) => html.includes('data-come-back'));
  const player = (html: string) => /class="player((?: [^"]*)?)"/.exec(html)?.[1] ?? '';
  const step = steps.find(({ html }) => !player(html).includes('has-media')) ?? steps.find(({ html }) => player(html).includes('has-try'));
  test.skip(!step, 'no come-back card across the page or on a Try it step');
  await page.setViewportSize(LAPTOP);
  await page.goto(step!.file.replace(/index\.html$/, ''));
  const card = page.locator('[data-come-back]');
  await expect(card).toBeVisible();
  const words = await box(page, '[data-come-back] .come-back-title');
  const keys = await box(page, '[data-come-back] .come-back-keys');
  const { height } = await box(page, '[data-come-back]');
  if (player(step!.html).includes('has-try')) {
    const practice = await box(page, '.player-try');
    expect(words.x, "in the words' column, beside the practice").toBeGreaterThanOrEqual(practice.x + practice.width - 1);
    const rows = await card
      .locator('.come-back-keys .button')
      .evaluateAll((keys) => new Set(keys.map((k) => Math.round(k.getBoundingClientRect().top))).size);
    expect(rows, 'its keys share one row').toBe(1);
    expect(keys.y, 'its keys under its words').toBeGreaterThanOrEqual(words.y + words.height - 1);
    expect(height, 'tight (it was 196px across the page)').toBeLessThan(200);
  } else {
    expect(keys.x, 'the keys right of the words').toBeGreaterThanOrEqual(words.x + words.width - 1);
    expect(height, 'one short band (it was 196px)').toBeLessThan(130);
  }
  // Its keys as tall as any key (outside review of look round 3: 56px here).
  for (const key of await card.locator('.come-back-keys .button').all())
    expect((await key.boundingBox())!.height, 'a key at least 64px tall').toBeGreaterThanOrEqual(63.5);
});

/** Every published Try it step (each language), the page's path. */
const tryItSteps = () =>
  builtPages()
    .filter((p) => /lessons\/[^/]+\/(?:[^/]+\/)?\d+\/$/.test(p))
    .filter((p) => readFileSync(`dist/${p}index.html`, 'utf8').includes('data-try-data'));

/**
 * Try it on a laptop (look round 4): its phone or browser stands beside the step's words, Back /
 * Next under the words only, so nothing moves the screen down to make room for them (an empty band
 * of 100px stood between lesson 4's task and its phone), and no part of it waits unseen for them
 * (its third row of apps was blank beside them).
 */
test('Try it on a laptop: the practice screen right under its task, no room made and no part hidden for keys that stand beside it', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  // Every Try it step at two sizes (54 pages since lessons 10 and 12 start with a practice).
  const steps = tryItSteps();
  test.setTimeout(60_000 + steps.length * 2 * 3_000);
  const wrong: string[] = [];
  for (const size of [LAPTOP, { width: 1366, height: 768 }]) {
    await page.setViewportSize(size);
    for (const path of steps) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const gap = await page.evaluate(() => {
        const task = document.querySelector('[data-try] .try-task')!.getBoundingClientRect();
        const screen = document.querySelector('[data-try-screen]')!.getBoundingClientRect();
        return Math.round(screen.top - task.bottom);
      });
      // The usual space between them is a line of text at most.
      if (gap > 32) wrong.push(`/${path} at ${size.width} × ${size.height}: ${gap}px between the task and the screen`);
      const hidden = await page.evaluate(() => {
        const keys = document.querySelector('.player-nav')!.getBoundingClientRect();
        return [...document.querySelectorAll('[data-try-screen] [data-part].is-out')]
          .filter((part) => {
            const r = part.getBoundingClientRect();
            return r.right <= keys.left || r.left >= keys.right;
          })
          .map((part) => (part as HTMLElement).dataset.part);
      });
      if (hidden.length) wrong.push(`/${path} at ${size.width} × ${size.height}: ${hidden.join(', ')} hidden beside the keys`);
    }
  }
  expect(wrong).toEqual([]);
});
/**
 * A step's careful line on a laptop (look round 4, the outside review of round 3): it follows the
 * step's words at once, before "Explain it simply" and the Help fold, so it starts on the first
 * screen: its label ("Careful") whole above Back / Next (on 03-passwords/5 at 1366 × 768 the keys
 * ran through it). A long step's warning may go on under them, as its text does.
 */
test("a laptop: a step's warning starts above Back / Next, its label whole", async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const steps = builtPages()
    .filter((p) => /lessons\/[^/]+\/(?:[^/]+\/)?\d+\/$/.test(p))
    .filter((p) => readFileSync(`dist/${p}index.html`, 'utf8').includes('<aside class="note note-warning"'));
  test.skip(!steps.length, 'no step with a warning');
  test.setTimeout(60_000 + steps.length * 2 * 3_000);
  const wrong: string[] = [];
  for (const size of [LAPTOP, { width: 1366, height: 768 }]) {
    await page.setViewportSize(size);
    for (const path of steps) {
      await page.goto(path);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      });
      const where = await page.evaluate(() => {
        // The step's own warning; "Stuck?" holds one of its own on a step with a secret (.help-secret).
        const own = document.querySelector(':is(.player-say, .player-body) > .note-warning .note-label');
        if (!own) return '';
        const label = own.getBoundingClientRect();
        const keys = document.querySelector('.player-nav')!.getBoundingClientRect().top;
        return label.bottom <= keys + 0.5
          ? ''
          : `its label at ${Math.round(label.top)}-${Math.round(label.bottom)} (keys at ${Math.round(keys)})`;
      });
      if (where) wrong.push(`/${path} at ${size.width} × ${size.height}: ${where}`);
    }
  }
  expect(wrong).toEqual([]);
});

/**
 * The tick box of a drawn settings screen looks like a tick box (look round 4: a thin grey icon):
 * a square with its own edge, 24px or more, filled once ticked.
 */
test('Try it: the drawn tick box is a box with its own edge, filled when ticked', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const path = tryItSteps().find((p) => readFileSync(`dist/${p}index.html`, 'utf8').includes('try-tick'));
  test.skip(!path, 'no drawn tick box');
  await page.setViewportSize(PHONE);
  await page.goto(path!);
  // The page of the screen with the tick box, shown as the walk would show it.
  await page.evaluate(() => {
    for (const el of document.querySelectorAll<HTMLElement>('[data-try-screen] [hidden]'))
      if (el.querySelector('.try-tick')) el.hidden = false;
  });
  const boxes = await page.locator('.try-tick').evaluateAll((all) =>
    all.map((el) => {
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return {
        edge: Number.parseFloat(s.borderTopWidth),
        size: Math.round(Math.min(r.width, r.height)),
        on: el.closest('[data-switch]')?.getAttribute('data-switch'),
        fill: s.backgroundColor,
      };
    }),
  );
  expect(boxes.length).toBeGreaterThan(0);
  for (const b of boxes) {
    expect(b.edge, 'its own edge').toBeGreaterThanOrEqual(2);
    expect(b.size, '24px or more').toBeGreaterThanOrEqual(24);
    if (b.on === 'true') expect(b.fill, 'filled when ticked').not.toBe('rgba(0, 0, 0, 0)');
  }
});

/**
 * A key of its own in a drawn settings list ("Turn off", "Delete") is outlined, as the apps draw
 * it under a setting (look round 4: filled, two of them read as the site's own keys).
 */
test('Try it: a key row of a drawn settings list is outlined, not filled', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const path = tryItSteps().find((p) => readFileSync(`dist/${p}index.html`, 'utf8').includes('try-row-key'));
  test.skip(!path, 'no key row in a drawn settings list');
  await page.setViewportSize(PHONE);
  await page.goto(path!);
  const keys = await page.locator('.try-row-key > button').evaluateAll((all) =>
    all.map((el) => {
      const s = getComputedStyle(el);
      return { fill: s.backgroundColor, edge: Number.parseFloat(s.borderTopWidth) };
    }),
  );
  expect(keys.length).toBeGreaterThan(0);
  for (const k of keys) {
    expect(k.fill, 'not filled').toBe('rgba(0, 0, 0, 0)');
    expect(k.edge, 'its own edge').toBeGreaterThanOrEqual(2);
  }
});

/**
 * Try it on phones in every language (look round 4, the outside review of round 3): as the step
 * opens for the first time (the come-back card open: it waits after the practice, Try it round 4;
 * look round 6 found it first, with only the empty top of the practice above Back / Next), what
 * the first task asks to press is whole above Back / Next:
 * the part of the screen (one of them), our field and its Enter key, or the right answer. Beside
 * the five phones of tests/e2e/fold.spec.ts, the sizes reviewers use.
 */
test('Try it on phones from 320 to 412px, every language: what the first task asks to press is above Back / Next', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const paths = tryItSteps();
  test.setTimeout(60_000 + paths.length * 4 * 3_000);
  await page.addInitScript(() => {
    for (const key of Object.keys(localStorage)) if (key.endsWith(':come-back:v1')) localStorage.removeItem(key);
  });
  const wrong: string[] = [];
  for (const size of [
    { width: 320, height: 568 },
    { width: 360, height: 740 },
    { width: 390, height: 844 },
    { width: 412, height: 839 },
  ]) {
    await page.setViewportSize(size);
    for (const path of paths) {
      await page.goto(path);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      });
      const miss = await page.evaluate(() => {
        type Task = { do: string; target: string | string[] };
        const task = (JSON.parse(document.querySelector('[data-try-data]')!.textContent ?? '{}').tasks as Task[])[0]!;
        const keys = Math.min(document.querySelector('.player-nav')!.getBoundingClientRect().top, window.innerHeight);
        const shown = (el: Element) =>
          el.getClientRects().length > 0 && !el.closest('[hidden]') && el.checkVisibility({ opacityProperty: true });
        const of = (sel: string) => [...document.querySelectorAll<HTMLElement>(sel)].filter(shown);
        const parts =
          task.do === 'tap'
            ? [task.target].flat().flatMap((id) => of(`[data-try-screen] [data-part="${CSS.escape(id)}"]`))
            : task.do === 'type'
              ? of('form[data-try-type] :is(input, button)')
              : of('[data-try-options]:not([hidden]) [data-right]');
        const whole = (el: HTMLElement) => {
          const r = el.getBoundingClientRect();
          return r.top >= -0.5 && r.bottom <= keys + 0.5;
        };
        const ok = task.do === 'type' ? parts.length > 0 && parts.every(whole) : parts.some(whole);
        return ok
          ? ''
          : `${task.do} ${[task.target].flat().join(' or ')} at ${parts.map((el) => Math.round(el.getBoundingClientRect().top)).join(', ') || 'nowhere'} (keys at ${Math.round(keys)})`;
      });
      if (miss) wrong.push(`/${path} at ${size.width} × ${size.height}: ${miss}`);
    }
  }
  expect(wrong).toEqual([]);
});

/**
 * The web font come late (a slow line; font-display: swap): the step first placed in the fallback
 * font, then in its own (PR 43's CI, 2026-12-24: at 320 × 568 the bubble lesson 10 asks to press,
 * hidden under Back / Next in the fallback font, stayed unseen above them once the font came).
 * What the first task asks to press, a part of the screen, is shown whole above Back / Next all
 * the same, as with the font at once. English steps on the first iPhone SE.
 */
test('Try it with a late web font at 320 × 568: what the first task asks to press is shown above Back / Next', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const paths = tryItSteps().filter((p) => p.startsWith('en/') && /"do":"tap"/.test(readFileSync(`dist/${p}index.html`, 'utf8')));
  test.setTimeout(60_000 + paths.length * 3_000);
  await page.route('**/*.woff2', async (route) => {
    await new Promise((done) => setTimeout(done, 300));
    await route.continue();
  });
  await page.setViewportSize({ width: 320, height: 568 });
  const wrong: string[] = [];
  for (const path of paths) {
    await page.goto(path);
    await page.evaluate(async () => {
      await new Promise((done) => setTimeout(done, 400));
      await document.fonts.ready;
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    });
    const miss = await page.evaluate(() => {
      const task = JSON.parse(document.querySelector('[data-try-data]')!.textContent ?? '{}').tasks[0] as { do: string; target: string[] };
      if (task.do !== 'tap') return '';
      const keys = Math.min(document.querySelector('.player-nav')!.getBoundingClientRect().top, window.innerHeight);
      const parts = task.target
        .flatMap((id) => [...document.querySelectorAll<HTMLElement>(`[data-try-screen] [data-part="${CSS.escape(id)}"]`)])
        .filter((el) => el.getClientRects().length > 0 && !el.closest('[hidden]'));
      const ok = parts.some((el) => {
        const r = el.getBoundingClientRect();
        return el.checkVisibility({ opacityProperty: true }) && r.top >= -0.5 && r.bottom <= keys + 0.5;
      });
      return ok
        ? ''
        : `${task.target.join(' or ')}: ${parts.map((el) => `${Math.round(el.getBoundingClientRect().top)} ${el.className}`).join(', ') || 'nowhere'} (keys at ${Math.round(keys)})`;
    });
    if (miss) wrong.push(`/${path}: ${miss}`);
  }
  expect(wrong).toEqual([]);
});

/**
 * Text twice as big on a phone (look round 4): a drawn screen gives its words the room (a thin
 * frame, a row without its drawn icon, a switch under its name, src/styles/practice.css). A word
 * breaks inside only when it is long, wider than 60% of the screen: before, "Nauj|as pokal|bis".
 * Every state of every published Try it, at 320, 360 and 412px.
 */
test('Try it with the text twice as big on a phone: no short word of a drawn screen broken in two', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const paths = tryItSteps();
  test.setTimeout(60_000 + paths.length * 3 * 3_000);
  const wrong: string[] = [];
  for (const size of [
    { width: 320, height: 568 },
    { width: 360, height: 740 },
    { width: 412, height: 839 },
  ]) {
    await page.setViewportSize(size);
    for (const path of paths) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
      await page.waitForTimeout(200);
      const found = await page.evaluate(() => {
        const out: string[] = [];
        const screen = document.querySelector<HTMLElement>('[data-try-screen]')!;
        const frame = screen.querySelector<HTMLElement>('.try-phone, .try-window')!;
        const style = getComputedStyle(frame);
        const room = frame.clientWidth - Number.parseFloat(style.paddingLeft) - Number.parseFloat(style.paddingRight);
        const states = [...screen.querySelectorAll<HTMLElement>('[data-try-state]')];
        // Each state as the walk shows it: alone, with all its parts (one item of a list of items).
        for (const state of states) {
          for (const other of states) other.hidden = other !== state;
          for (const el of state.querySelectorAll<HTMLElement>('[hidden]:not([data-try-item], [data-tick])')) el.hidden = false;
          const walk = document.createTreeWalker(state, NodeFilter.SHOW_TEXT);
          for (let node = walk.nextNode(); node; node = walk.nextNode()) {
            if (!node.parentElement?.checkVisibility() || node.parentElement.closest('.visually-hidden')) continue;
            for (const word of (node.textContent ?? '').matchAll(/[\p{L}\p{N}]+/gu)) {
              const range = document.createRange();
              range.setStart(node, word.index ?? 0);
              range.setEnd(node, (word.index ?? 0) + word[0].length);
              const parts = [...range.getClientRects()].filter((r) => r.width > 0);
              const width = parts.reduce((sum, r) => sum + r.width, 0);
              if (new Set(parts.map((r) => Math.round(r.top))).size > 1 && width < room * 0.6)
                out.push(`"${word[0]}" (${Math.round(width)}px of ${Math.round(room)}px) in "${state.dataset.tryState}"`);
            }
          }
        }
        return out;
      });
      wrong.push(...found.map((w) => `/${path} at ${size.width}px: ${w}`));
    }
  }
  expect(wrong).toEqual([]);
});

/**
 * Try it on a phone cuts its drawn screen to bring the part to press above Back / Next
 * (src/scripts/try-it.ts › showPart), with a dashed line where the cut page starts. The line runs
 * between two rows (look round 4: half of "New chat" peeked over it at 360 × 740).
 */
test('Try it on a phone: a cut screen starts between two rows, none cut through by its dashed line', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const paths = tryItSteps();
  test.setTimeout(60_000 + paths.length * 4 * 3_000);
  const wrong: string[] = [];
  for (const size of [
    { width: 320, height: 568 },
    { width: 360, height: 740 },
    { width: 390, height: 844 },
    { width: 412, height: 839 },
  ]) {
    await page.setViewportSize(size);
    for (const path of paths) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      // The come-back card closed: the screen is cut for the room left under it once it is gone.
      const close = page.locator('[data-come-back-close]');
      if (await close.isVisible()) await close.click();
      await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
      const found = await page.evaluate(() => {
        const out: string[] = [];
        for (const box of document.querySelectorAll<HTMLElement>('[data-try-screen] .is-cut')) {
          const line = box.getBoundingClientRect().top + box.clientTop;
          for (const row of box.querySelectorAll<HTMLElement>('li, p, [data-part]')) {
            const r = row.getBoundingClientRect();
            // A row of a page cut inside this frame, scrolled out of that page's sight, is not seen.
            const page = row.parentElement?.closest<HTMLElement>('.is-cut');
            if (page && page !== box && r.bottom <= page.getBoundingClientRect().top + page.clientTop + 1) continue;
            if (r.height && r.top < line - 1 && r.bottom > line + 1)
              out.push(
                `"${(row.textContent ?? '').trim().slice(0, 30)}" cut at ${Math.round(line)} (${Math.round(r.top)}-${Math.round(r.bottom)})`,
              );
          }
        }
        return out;
      });
      wrong.push(...found.map((w) => `/${path} at ${size.width} × ${size.height}: ${w}`));
    }
  }
  expect(wrong).toEqual([]);
});

test('Practise on a laptop: one sheet per level, its lessons in two columns; each lesson a row with its links under its name', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  test.skip(!existsSync('dist/practice/index.html'), 'no Practise page');
  await page.setViewportSize(LAPTOP);
  await page.goto('practice/');
  const levels = page.locator('[data-practice-level]');
  // Look round 5: one long column, the right half of the screen empty; then two sheets side by side
  // left one column ~5,000px longer than the other (walk 2026-12-26).
  for (let i = 0; i < (await levels.count()); i++) await twoEvenColumns(levels.nth(i), '[data-practice-row]', `level ${i + 1}`);
  // A thin line between a level's lessons; a lesson's links right under its name, nearer to it than to the next name.
  const rows = page.locator('[data-practice-row]');
  expect(await rows.nth(1).evaluate((li) => getComputedStyle(li).borderTopStyle)).toBe('solid');
  const name = (await rows.nth(1).locator('h3').boundingBox())!;
  const link = (await rows.nth(1).locator('.nav-list a').first().boundingBox())!;
  const next = (await rows.nth(2).locator('h3').boundingBox())!;
  expect(link.y - (name.y + name.height)).toBeLessThan(next.y - (link.y + link.height));
});

test('text twice as big on a tablet or a small laptop: the menu is one row of three tabs, as on a phone', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  // Look round 5: at 768 to 1024px with the text twice as big the menu broke two and one.
  for (const size of [
    { width: 768, height: 1024 },
    { width: 1024, height: 768 },
  ]) {
    await page.setViewportSize(size);
    await page.goto('lessons/');
    await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
    const tabs = page.locator('.site-header .nav-list li');
    const tops = await tabs.evaluateAll((items) => items.map((li) => Math.round(li.getBoundingClientRect().top)));
    expect(new Set(tops).size, `${size.width} × ${size.height}: the tabs in one row (${tops.join(', ')})`).toBe(1);
    const spill = await tabs.evaluateAll((items) => items.filter((li) => li.scrollWidth > li.clientWidth + 1).length);
    expect(spill, `${size.width} × ${size.height}: no tab's words spill out`).toBe(0);
  }
});

/** Words of these elements on view that stand on two lines (a word broken inside), as "tag: word". */
async function brokenWords(page: Page, selector: string): Promise<string[]> {
  return page.evaluate((sel) => {
    const out: string[] = [];
    for (const el of document.querySelectorAll<HTMLElement>(sel)) {
      if (!el.checkVisibility()) continue;
      const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let node = walk.nextNode(); node; node = walk.nextNode())
        for (const word of (node.textContent ?? '').matchAll(/\S+/g)) {
          const range = document.createRange();
          range.setStart(node, word.index ?? 0);
          range.setEnd(node, (word.index ?? 0) + word[0].length);
          const tops = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)));
          if (tops.size > 1) out.push(`${el.tagName.toLowerCase()}: "${word[0]}"`);
        }
    }
    return [...new Set(out)];
  }, selector);
}

test("text twice as big: a page's title keeps its words whole on a phone; at 768 to 1024px the names of lessons and levels too", async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  // Look round 5: "Kompiuter|is," in home's title at 320px; "Pažengusi|ems", "Nufotografuo|kite"
  // in two columns at 768 and 1024px. A word longer than any line may still break.
  const paths = builtPages().filter((p) => /^(?:[a-z]{2}(?:-[a-z]+)?\/)?(?:lessons\/(?:topics\/)?|levels\/(?:[^/]+\/)?)?$/.test(p));
  const sizes = [
    { width: 320, height: 568, what: 'main h1' },
    { width: 360, height: 740, what: 'main h1' },
    { width: 768, height: 1024, what: 'main :is(h1, h2, h3, .link-list a, .lesson-card a)' },
    { width: 1024, height: 768, what: 'main :is(h1, h2, h3, .link-list a, .lesson-card a)' },
  ];
  const wrong: string[] = [];
  for (const { what, ...size } of sizes) {
    await page.setViewportSize(size);
    for (const path of paths) {
      await page.goto(path);
      await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
      for (const w of await brokenWords(page, what)) wrong.push(`/${path} at ${size.width}px: ${w}`);
    }
  }
  expect(wrong).toEqual([]);
});

/**
 * Text twice as big on a phone of 320 to 412px (look round 6): the header takes two rows, the site's
 * name one line beside the logo and the menu two rows at most (at 320px the name took two lines and
 * the menu three, the whole first screen); on every step, the path of stones keeps one row and no
 * word of the step's title or the come-back card's title breaks inside while it would fit its line
 * ("Nukopijuokit|e", "kompiuter|yje?"). A word longer than any line may still break.
 */
test("text twice as big on a phone: the header in two rows; on a step the stones in one row and the titles' words whole", async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const steps = builtPages().filter((p) => /^(?:[a-z]{2}(?:-[a-z]+)?\/)?lessons\/[^/]+\/\d+\/$/.test(p));
  test.setTimeout(60_000 + steps.length * 1_000);
  const big = () => page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
  const wrong: string[] = [];
  for (const size of [
    { width: 320, height: 568 },
    { width: 360, height: 740 },
    { width: 412, height: 839 },
  ]) {
    await page.setViewportSize(size);
    for (const path of ['', 'lessons/', 'progress/']) {
      await page.goto(path);
      await big();
      const header = await page.evaluate(() => {
        const name = document.querySelector('.site-header .brand span')!;
        const lines =
          name.getClientRects().length > 1 ||
          name.getBoundingClientRect().height > 1.6 * Number.parseFloat(getComputedStyle(name).lineHeight || '0');
        const rows = new Set(
          [...document.querySelectorAll('.site-header .nav-list li')].map((li) => Math.round(li.getBoundingClientRect().top)),
        );
        return { lines, rows: rows.size };
      });
      if (header.lines) wrong.push(`/${path} at ${size.width}px: the site's name on two lines`);
      if (header.rows > 2) wrong.push(`/${path} at ${size.width}px: the menu in ${header.rows} rows`);
    }
  }
  await page.setViewportSize({ width: 320, height: 568 });
  for (const path of steps) {
    await page.goto(path);
    await big();
    const found = await page.evaluate(() => {
      const out: string[] = [];
      const stones = [...document.querySelectorAll('.player-head .stones .stone')].filter((s) => s.checkVisibility());
      const rows = new Set(
        stones.map((s) => {
          const r = s.getBoundingClientRect();
          return Math.round((r.top + r.bottom) / 2);
        }),
      );
      if (rows.size > 1) out.push(`the stones in ${rows.size} rows`);
      const ctx = document.createElement('canvas').getContext('2d')!;
      for (const el of document.querySelectorAll<HTMLElement>('.player-head h1, .come-back-title')) {
        if (!el.checkVisibility()) continue;
        const style = getComputedStyle(el);
        // A word is measured at the size of the step's text (a title above it may come down to it),
        // or the title's own when that is smaller.
        const text = document.querySelector('.step-text');
        const size = Math.min(
          Number.parseFloat(style.fontSize),
          Number.parseFloat(text ? getComputedStyle(text).fontSize : style.fontSize),
        );
        ctx.font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
        const room = el.clientWidth - Number.parseFloat(style.paddingLeft) - Number.parseFloat(style.paddingRight);
        const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        for (let node = walk.nextNode(); node; node = walk.nextNode())
          for (const word of (node.textContent ?? '').matchAll(/\S+/g)) {
            const range = document.createRange();
            range.setStart(node, word.index ?? 0);
            range.setEnd(node, (word.index ?? 0) + word[0].length);
            const tops = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)));
            // Broken while it would fit the line at the text's size (a word longer than that may break).
            if (tops.size > 1 && ctx.measureText(word[0]).width <= room - 2)
              out.push(`"${word[0]}" broken in ${el.className || el.tagName.toLowerCase()}`);
          }
      }
      return out;
    });
    wrong.push(...found.map((w) => `/${path} at 320px: ${w}`));
  }
  expect(wrong).toEqual([]);
});
