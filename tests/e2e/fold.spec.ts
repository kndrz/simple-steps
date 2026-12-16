/**
 * The first screen of every step (docs/DESIGN.md, "Lesson player"): on a phone the learner sees,
 * without scrolling, the step's title, the top of its picture or practice screen and the first line
 * of its text (on a "Try it" step: the task) above Back / Next. On any screen the keys never cut
 * the "I did it" tick or the zoom key in two, and the stones of the longest lesson keep one row.
 * Every step of every lesson in every language, so a new lesson or a longer title can't break it.
 */
import { readFileSync } from 'node:fs';
import { expect, type Page, test } from '@playwright/test';
import { builtPages, config } from './helpers';

const locales = config.locales as string[];
const others = locales.filter((l) => l !== config.defaultLocale);
const inLocale = (l: string) => (p: string) =>
  l === config.defaultLocale ? !others.some((o) => p.startsWith(`${o}/`)) : p.startsWith(`${l}/`);
const pages = builtPages();
/** Every step page (lessons/<id>/<n>/, lessons/<id>/<device>/<n>/) of one language. */
const stepsOf = (l: string) => pages.filter((p) => /lessons\/[^/]+\/(?:[^/]+\/)?\d+\/$/.test(p)).filter(inLocale(l));
const html = (p: string) => `dist/${p}index.html`;
/** A UI string in the language of a page. */
const say = (l: string, key: string) => key.split('.').reduce((o: any, k) => o?.[k], JSON.parse(readFileSync(`locales/${l}.json`, 'utf8')));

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
      return { top: Math.round(r.top), bottom: Math.round(r.bottom), height: Math.round(r.height) };
    };
    const firstLine = (el: Element | null) => {
      if (!el) return null;
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (!n.textContent?.trim()) continue;
        const range = document.createRange();
        range.selectNodeContents(n);
        const line = range.getClientRects()[0];
        if (line) return { top: Math.round(line.top), bottom: Math.round(line.bottom), height: Math.round(line.height) };
      }
      return null;
    };
    const tryBlock = document.querySelector('.player-media [data-try]:not([hidden])');
    return {
      scrollY: window.scrollY,
      nav: box(document.querySelector('.player-nav'))!,
      h1: box(document.querySelector('.player-head h1'))!,
      picture: box([...document.querySelectorAll('.player-media :is(img, video, .crop)')].find((el) => el.getClientRects().length) ?? null),
      zoom: box(document.querySelector('.player-media .zoom-hint')),
      text: firstLine(document.querySelector('.player-body .step-text')),
      task: tryBlock ? firstLine(tryBlock.querySelector('[data-try-ask]')) : null,
      screen: tryBlock ? box(tryBlock.querySelector('[data-try-screen]')) : null,
      tick: box(document.querySelector('[data-did-it]')),
    };
  });
}

type Box = { top: number; bottom: number; height: number } | null;
/** True when the keys' top edge runs through the box (part of it shows, part is under the keys). */
const cut = (b: Box, keysTop: number) => b !== null && b.top < keysTop && b.bottom > keysTop + 1;

for (const size of [
  { width: 393, height: 727 },
  { width: 412, height: 915 },
]) {
  for (const l of locales) {
    test(`phone ${size.width}x${size.height}, ${l}: title, picture or practice and the first line above Back / Next`, async ({
      page,
    }, info) => {
      test.skip(info.project.name !== 'phone', 'phone sizes');
      test.setTimeout(240_000);
      await page.setViewportSize(size);
      const misses: string[] = [];
      for (const path of stepsOf(l)) {
        const m = await measure(page, path);
        const keys = m.nav.top;
        const wrong = (what: string) => misses.push(`${path}: ${what} (keys at ${keys})`);
        expect(m.scrollY, path).toBe(0);
        if (m.h1.top < 0 || m.h1.bottom > keys) wrong(`title at ${m.h1.top}-${m.h1.bottom}`);
        if (m.screen || m.task) {
          // "Try it": the task, then the top of the practice screen, right under the title.
          if (!m.task || m.task.bottom > keys) wrong(`task line ends at ${m.task?.bottom}`);
          if (!m.screen || m.screen.top + 48 > keys) wrong(`practice screen starts at ${m.screen?.top}`);
        } else {
          if (m.picture && m.picture.bottom > keys) wrong(`picture ends at ${m.picture.bottom}`);
          if (m.text && m.text.bottom > keys) wrong(`first line of the text ends at ${m.text.bottom}`);
          if (m.zoom && m.zoom.bottom > keys) wrong(`zoom key ends at ${m.zoom.bottom}`);
        }
        if (cut(m.tick, keys)) wrong(`tick cut in two at ${m.tick!.top}-${m.tick!.bottom}`);
      }
      expect(misses).toEqual([]);
    });
  }
}

test('wide screen 1280x800: the keys never cut the tick; at the end of the step it is in full view', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'one wide screen size');
  test.setTimeout(240_000);
  await page.setViewportSize({ width: 1280, height: 800 });
  const misses: string[] = [];
  for (const l of locales) {
    for (const path of stepsOf(l)) {
      const m = await measure(page, path);
      if (m.h1.top < 0 || m.h1.bottom > m.nav.top) misses.push(`${path}: title at ${m.h1.top}-${m.h1.bottom}`);
      if (!m.tick) continue;
      if (cut(m.tick, m.nav.top)) misses.push(`${path}: tick cut in two at ${m.tick.top}-${m.tick.bottom}, keys at ${m.nav.top}`);
      // Scrolled to the end, the tick stands whole above the keys.
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      const end = await page.evaluate(() => ({
        tick: document.querySelector('[data-did-it]')!.getBoundingClientRect().bottom,
        keys: document.querySelector('.player-nav')!.getBoundingClientRect().top,
      }));
      if (end.tick > end.keys + 1) misses.push(`${path}: at the end the tick ends at ${end.tick}, keys at ${end.keys}`);
    }
  }
  expect(misses).toEqual([]);
});

test('"Step 3 of 8" stands above the stones, and the stones of every lesson keep one row (360px)', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'phone size');
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 360, height: 740 });
  const firstSteps = locales.flatMap((l) => stepsOf(l).filter((p) => /\/1\/$/.test(p)));
  const misses: string[] = [];
  for (const path of firstSteps) {
    await page.goto(path);
    const { rows, above } = await page.evaluate(() => {
      // The stone of "now" is bigger: a row is told by the middles.
      const tops = [...document.querySelectorAll('.stones .stone')].map((s) => {
        const r = s.getBoundingClientRect();
        return Math.round((r.top + r.bottom) / 2);
      });
      const count = document.querySelector('.step-count')!.getBoundingClientRect();
      const stones = document.querySelector('.stones')!.getBoundingClientRect();
      return { rows: new Set(tops).size, above: count.bottom <= stones.top + 1 };
    });
    if (rows !== 1) misses.push(`${path}: ${rows} rows of stones`);
    if (!above) misses.push(`${path}: "Step x of y" is not above the stones`);
  }
  expect(misses).toEqual([]);
});

test('pictures on a phone (393px): a screenshot shows at 0.6 of its size or more, or a bigger window around its marks', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'phone', 'phone size');
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 393, height: 727 });
  const withPicture = locales
    .flatMap(stepsOf)
    .filter((p) => /<img src="[^"]+\.(?:webp|png|jpe?g|avif)"/.test(readFileSync(html(p), 'utf8')));
  expect(withPicture.length).toBeGreaterThan(0);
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
