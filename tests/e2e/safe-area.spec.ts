/**
 * iPhone safe areas (docs/DESIGN.md › Safe areas). Chromium has no notch, so the test fakes one: it
 * sets the --safe-* values (src/styles/tokens.css) the page uses for env(safe-area-inset-*), as an
 * iPhone with a notch reports them: 47px under the clock (a home-screen web app), 34px of home bar,
 * 47px each side when held sideways. Then, on one page of every kind in every language:
 * - nothing to read or press starts under the clock (the header's first words included);
 * - the parts stuck to the screen (Back / Next) and the end of the page stay above the home bar;
 * - the help sheet and the bigger picture keep their words and keys out of both;
 * - held sideways, no words sit under the notch.
 */
import { expect, type Page, test } from '@playwright/test';
import { builtPages, config, guideStepWith, guideUrl, lang, t } from './helpers';

const TOP = 47;
const BOTTOM = 34;
const SIDE = 47;
const PHONES = [
  { width: 375, height: 667 },
  { width: 390, height: 844 },
];

const locales = config.locales as string[];
const others = locales.filter((l) => l !== config.defaultLocale);
/** The language of a built page, from its address. */
const localeOf = (p: string) => others.find((o) => p.startsWith(`${o}/`)) ?? config.defaultLocale;
/** The kind of page an address is (one src/pages template): its words, lesson ids and step numbers left out. */
function kindOf(path: string): string {
  const parts = path
    .replace(new RegExp(`^(${others.join('|')})/`), '')
    .split('/')
    .filter(Boolean);
  if (parts[0] === 'lessons' && parts.length > 1 && parts[1] !== 'topics') {
    const rest = parts.slice(2).filter((s) => !/^[a-z]+$/.test(s) || ['done', 'check', 'print'].includes(s));
    return ['lessons', '*', ...rest.map((s) => (/^\d+$/.test(s) ? '#' : s))].join('/');
  }
  return parts.map((s) => (/^\d+$/.test(s) ? '#' : s)).join('/') || 'home';
}
/** One page of every kind in every language. */
const pages = [...new Map(builtPages().map((p) => [`${localeOf(p)} ${kindOf(p)}`, p])).entries()].sort();

/** Fakes the insets of an iPhone (CSSOM, so the CSP allows it). */
async function fakeInsets(page: Page, insets: { top?: number; right?: number; bottom?: number; left?: number }) {
  await page.evaluate((inset) => {
    for (const [side, px] of Object.entries(inset)) document.documentElement.style.setProperty(`--safe-${side}`, `${px}px`);
    window.dispatchEvent(new Event('resize'));
  }, insets);
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
}

/**
 * The boxes of the words and keys a learner sees inside `scope` (the whole page by default), in
 * screen pixels: text lines, buttons, form fields. Not hidden things nor screen-reader-only text.
 */
function seen(page: Page, scope = 'body') {
  return page.evaluate((sel) => {
    const root = document.querySelector(sel);
    const boxes: { what: string; top: number; bottom: number; left: number; right: number }[] = [];
    if (!root) return boxes;
    const add = (el: Element, r: DOMRect, what: string) => {
      if (r.width <= 2 || r.height <= 2) return; // screen-reader-only text is clipped to 1px
      if (el.closest('.skip-link')) return; // off the screen until Tab reaches it
      boxes.push({ what: what.trim().slice(0, 40), top: r.top, bottom: r.bottom, left: r.left, right: r.right });
    };
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const el = node.parentElement;
      if (!el || !node.textContent?.trim() || !el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
      // Screen-reader-only text (a picture's description, Figure.astro): its range still has a whole line's box.
      if (el.closest('noscript, script, style, template, .visually-hidden')) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const r of range.getClientRects()) add(el, r, node.textContent);
    }
    for (const el of root.querySelectorAll('button, .button, input, select, textarea')) {
      if (el.checkVisibility({ visibilityProperty: true })) add(el, el.getBoundingClientRect(), el.textContent || el.tagName);
    }
    return boxes;
  }, scope);
}

/** The words and keys of the parts stuck to the screen (position fixed or sticky, while stuck). */
function stuckParts(page: Page) {
  return page.evaluate(() =>
    [...document.querySelectorAll('body *')]
      .filter((el) => ['fixed', 'sticky'].includes(getComputedStyle(el).position) && el.checkVisibility())
      .map((el) => {
        const r = el.getBoundingClientRect();
        return { what: el.className.toString(), top: r.top, bottom: r.bottom };
      })
      .filter((r) => r.what && r.bottom > 0 && r.top < window.innerHeight),
  );
}

for (const [name, path] of pages) {
  test(`safe areas: ${name} (${path || '/'})`, async ({ page }, info) => {
    test.skip(info.project.name !== 'phone', 'phone sizes');
    for (const size of PHONES) {
      await page.setViewportSize(size);
      await page.goto(path);
      await fakeInsets(page, { top: TOP, bottom: BOTTOM });
      const at = `${size.width}x${size.height}`;

      // The top of the page: the header's first words are below the clock.
      const first = (await seen(page)).filter((b) => b.bottom > 0).sort((a, b) => a.top - b.top)[0];
      if (!first) throw new Error(`${at}: nothing to read on ${path}`);
      expect(first.top, `${at}: "${first.what}" under the clock`).toBeGreaterThanOrEqual(TOP);

      // Parts stuck to the bottom (Back / Next) keep their keys above the home bar.
      for (const part of await stuckParts(page)) {
        if (part.bottom < size.height - 1) continue; // not at the bottom edge
        const keys = (await seen(page, `.${part.what.split(' ')[0]}`)).filter((b) => b.top < size.height);
        for (const k of keys)
          expect(k.bottom, `${at}: "${k.what}" in .${part.what} over the home bar`).toBeLessThanOrEqual(size.height - BOTTOM);
      }

      // Scrolled to the end: the last words are above the home bar (and the address pill over it).
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      const last = (await seen(page)).filter((b) => b.top < size.height).sort((a, b) => b.bottom - a.bottom)[0];
      if (!last) throw new Error(`${at}: nothing to read at the end of ${path}`);
      expect(last.bottom, `${at}: "${last.what}" at the end of the page over the home bar`).toBeLessThanOrEqual(size.height - BOTTOM);
    }
  });
}

test('safe areas: the help sheet and the bigger picture keep out of the clock and the home bar', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'phone sizes');
  for (const size of PHONES) {
    const at = `${size.width}x${size.height}`;
    await page.setViewportSize(size);
    await page.goto(`${guideUrl}${guideStepWith('data-zoom')}/`);
    await fakeInsets(page, { top: TOP, bottom: BOTTOM });

    await page.getByRole('button', { name: t('help.open') }).click();
    const sheet = page.getByRole('dialog', { name: t('help.title') });
    await expect(sheet).toBeVisible();
    await page.evaluate(() => new Promise((r) => setTimeout(r, 400))); // the sheet slides in
    const box = await sheet.boundingBox();
    expect(box?.y ?? 0, `${at}: the help sheet's top under the clock`).toBeGreaterThanOrEqual(TOP);
    // Scrolled to its end, its last key stays above the home bar, and the key back to the step,
    // pinned at its top (live review 2026-12-24, F4), under the clock.
    await sheet.evaluate((d) => d.scrollTo(0, d.scrollHeight));
    const last = await sheet.locator('.help-actions li:not([hidden])').last().locator('.button').boundingBox();
    expect((last?.y ?? 0) + (last?.height ?? 0), `${at}: the sheet's last key over the home bar`).toBeLessThanOrEqual(size.height - BOTTOM);
    const close = await sheet.getByRole('button', { name: t('help.close') }).boundingBox();
    expect(close?.y ?? 0, `${at}: help Close under the clock`).toBeGreaterThanOrEqual(TOP);
    await sheet.getByRole('button', { name: t('help.close') }).click();
    await expect(sheet).toBeHidden();

    await page.locator('a[data-zoom]').click();
    const zoom = page.getByRole('dialog', { name: t('player.zoomTitle') });
    await expect(zoom).toBeVisible();
    const picture = await zoom.locator('.zoom-scroll').boundingBox();
    expect(picture?.y ?? 0, `${at}: the bigger picture under the clock`).toBeGreaterThanOrEqual(TOP);
    for (const k of await seen(page, 'dialog.zoom .zoom-bar')) {
      expect(k.bottom, `${at}: "${k.what}" over the home bar`).toBeLessThanOrEqual(size.height - BOTTOM);
    }
    await zoom.getByRole('button', { name: t('player.zoomClose') }).click();
  }
});

test('safe areas: on a tablet the help sheet, in the middle of the screen, keeps out of the clock with its pinned key', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'phone', 'a touch screen');
  // A tall sheet in the middle of an iPad held sideways (a home-screen web app): it kept the
  // clock's room once, so half of it went under the clock, and the key back to the step with it.
  const size = { width: 1180, height: 820 };
  await page.setViewportSize(size);
  await page.goto(`${guideUrl}${guideStepWith('data-zoom')}/`);
  await fakeInsets(page, { top: TOP, bottom: BOTTOM });
  await page.getByRole('button', { name: t('help.open') }).click();
  const sheet = page.getByRole('dialog', { name: t('help.title') });
  await expect(sheet).toBeVisible();
  await page.evaluate(() => new Promise((r) => setTimeout(r, 400))); // the sheet rises in
  const box = await sheet.boundingBox();
  expect(box?.height ?? 0, 'a sheet taller than the room it has, so the room is what is tested').toBeGreaterThan(size.height - 2 * TOP - 1);
  expect(box?.y ?? 0, "the help sheet's top under the clock").toBeGreaterThanOrEqual(TOP);
  await sheet.evaluate((d) => d.scrollTo(0, d.scrollHeight));
  const close = await sheet.getByRole('button', { name: t('help.close') }).boundingBox();
  expect(close?.y ?? 0, 'help Close, pinned at the top, under the clock').toBeGreaterThanOrEqual(TOP);
});

for (const path of ['', `${guideUrl}${guideStepWith('data-zoom')}/`]) {
  test(`safe areas: held sideways, no words under the notch (${lang} ${path || '/'})`, async ({ page }, info) => {
    test.skip(info.project.name !== 'phone', 'phone size');
    const size = { width: 844, height: 390 };
    await page.setViewportSize(size);
    await page.goto(path);
    await fakeInsets(page, { left: SIDE, right: SIDE, bottom: 21 });
    for (const b of await seen(page)) {
      expect(b.left, `"${b.what}" under the notch on the left`).toBeGreaterThanOrEqual(SIDE);
      expect(b.right, `"${b.what}" under the notch on the right`).toBeLessThanOrEqual(size.width - SIDE);
    }
  });
}
