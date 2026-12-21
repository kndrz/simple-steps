/**
 * How the pages look, where a machine can keep it (docs/DESIGN.md, "Look-and-feel round 1"):
 * the footer's parts side by side on a wide screen and its page links in even columns on a phone;
 * home's lessons in one sheet per level, each row a link from edge to edge; a lesson's first page
 * with its list of steps beside the short version on a laptop; lists of lessons two by two on a
 * laptop; and one amber key per page, the marker (docs/DESIGN.md, "Three ideas"). Runs on any
 * fork's build: it reads the layout, not words.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { expect, type Page, test } from '@playwright/test';
import { guideStepWith, guideUrl } from './helpers';

const LAPTOP = { width: 1280, height: 800 };
const PHONE = { width: 360, height: 740 };

async function box(page: Page, selector: string) {
  const b = await page.locator(selector).first().boundingBox();
  if (!b) throw new Error(`${selector} is not shown on ${page.url()}`);
  return b;
}

test('footer: a band of its own; on a wide screen the links left, the contact right, the small print in two columns; on a phone the page links two by two', async ({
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
  const fine = page.locator('.footer-fine > *');
  await expect(fine).toHaveCount(2);
  const [left, right] = [(await fine.nth(0).boundingBox())!, (await fine.nth(1).boundingBox())!];
  expect(Math.abs(left.y - right.y), 'the two parts of the small print start on one line').toBeLessThan(2);
  expect(right.x).toBeGreaterThanOrEqual(left.x + left.width);
  expect(Math.abs(contact.x - right.x), 'the contact starts where the second half of the small print starts').toBeLessThan(2);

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

test("home: one sheet per level, two side by side on a wide screen; every lesson's row is its link from edge to edge", async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  await page.setViewportSize(LAPTOP);
  await page.goto('');
  const sheets = page.locator('.topic');
  if ((await sheets.count()) > 1) {
    const [a, b] = [(await sheets.nth(0).boundingBox())!, (await sheets.nth(1).boundingBox())!];
    expect(Math.abs(a.y - b.y), 'the first two levels stand side by side').toBeLessThan(2);
    expect(b.x).toBeGreaterThan(a.x + a.width);
  }
  for (const size of [LAPTOP, PHONE]) {
    await page.setViewportSize(size);
    const rows = await page.locator('.topic .link-list li').evaluateAll((items) =>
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
  await page.goto(guideUrl);
  expect(await linesOf(page, '.cover .button-giant'), guideUrl).toBeLessThanOrEqual(2);
});

test("a lesson's first page on a laptop: the list of steps beside the short version, on the first screen", async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  await page.setViewportSize(LAPTOP);
  await page.goto(guideUrl);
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
  await page.goto('progress/');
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

/** The first built step with a "Try it" practice (found in dist/, so a fork's lessons count), or undefined. */
function tryItStep(): string | undefined {
  const lessons = existsSync('dist/lessons')
    ? readdirSync('dist/lessons', { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => d.name)
    : [];
  return lessons
    .flatMap((id) =>
      readdirSync(`dist/lessons/${id}`)
        .filter((n) => /^\d+$/.test(n))
        .map((n) => `lessons/${id}/${n}/`),
    )
    .find((p) => /class="player has-media has-try/.test(readFileSync(`dist/${p}index.html`, 'utf8')));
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
  expect(Math.abs(name.y + name.height - (count.y + count.height)), 'on one row').toBeLessThan(8);
  expect(count.x + count.width, 'the count ends where the practice ends').toBeLessThanOrEqual(screen.x + screen.width + 2);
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
  await page.goto('card/');
  const key = page.locator('[data-print-row] .button');
  await expect(key).toBeVisible();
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
  const media = await box(page, '.player-media');
  const text = await box(page, '.player-body');
  expect(text.y, 'the words under the picture').toBeGreaterThanOrEqual(media.y + media.height - 1);
});

/**
 * Try it's drawn browser on a phone (look round 3; the outside review of round 2:
 * "accounts.google.com" took two lines at 390px): the longest address without a path stands on
 * one line, whole, as a browser shows it. Under 400px the address bar has a row of its own.
 */
test('phone: the drawn address bar shows a whole address on one line (360 to 412px)', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  let longest = { path: '', address: '' };
  for (const file of readdirSync('dist', { recursive: true, encoding: 'utf8' })) {
    if (!/^(?:[^/]+\/)?lessons\/[^/]+\/\d+\/index\.html$/.test(file)) continue;
    for (const match of readFileSync(`dist/${file}`, 'utf8').matchAll(/data-address-bar[^>]*>([^<]+)</g)) {
      const address = match[1] ?? '';
      if (!address.includes('/') && address.length > longest.address.length) longest = { path: file.replace(/index\.html$/, ''), address };
    }
  }
  test.skip(!longest.path, 'no drawn browser');
  for (const size of [
    { width: 360, height: 740 },
    { width: 390, height: 844 },
    { width: 412, height: 839 },
  ]) {
    await page.setViewportSize(size);
    await page.goto(longest.path);
    const bar = page.locator('[data-address-bar]').filter({ hasText: longest.address }).first();
    await expect(bar).toBeVisible();
    const { lines, whole } = await bar.evaluate((el) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      return {
        lines: new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top))).size,
        whole: el.scrollWidth <= el.clientWidth + 1,
      };
    });
    expect({ lines, whole }, `${longest.address} at ${size.width}px`).toEqual({ lines: 1, whole: true });
  }
});

/**
 * The come-back card on a laptop (look round 3; the outside review of round 2: 230px tall): tight,
 * and where the step's head runs across the page its keys stand right of its words, one band.
 */
test('laptop: the come-back card across the page is one short band, its keys right of its words', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'the sizes are set by the test');
  const step = readdirSync('dist', { recursive: true, encoding: 'utf8' })
    .filter((file) => /^(?:[^/]+\/)?lessons\/[^/]+\/\d+\/index\.html$/.test(file))
    .find((file) => {
      const html = readFileSync(`dist/${file}`, 'utf8');
      const player = /class="player((?: [^"]*)?)"/.exec(html)?.[1] ?? '';
      return html.includes('data-come-back') && (!player.includes('has-media') || player.includes('has-try'));
    });
  test.skip(!step, 'no come-back card across the page');
  await page.setViewportSize(LAPTOP);
  await page.goto(step!.replace(/index\.html$/, ''));
  const card = page.locator('[data-come-back]');
  await expect(card).toBeVisible();
  const words = await box(page, '[data-come-back] .come-back-title');
  const keys = await box(page, '[data-come-back] .come-back-keys');
  const { height } = await box(page, '[data-come-back]');
  expect(keys.x, 'the keys right of the words').toBeGreaterThanOrEqual(words.x + words.width - 1);
  expect(height, 'one short band (it was 196px)').toBeLessThan(130);
});
