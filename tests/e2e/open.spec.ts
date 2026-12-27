/**
 * "Open gmail.com" (src/components/OpenKey.astro, docs/LESSONS.md "Doing it on the same device"): a
 * learner never leaves the lesson's tab. Every step with `open:` has a key that opens the real
 * website in a new tab (target=_blank, rel=noopener, the step's own url), with its words from the
 * page language's UI string and the address; after a box of words to copy it is numbered, "2. Open
 * „ChatGPT“" (1 Copy, 2 Open, docs/LESSONS.md "See, Do, Your own, Test"). It follows the step's
 * words, never moved down under Back / Next (it may stand cut by them: live review 2026-12-24, F2;
 * fold.spec.ts measures every step on phones; here the review's phone, 360x740). Pressing it opens a new page and the lesson's page stays as it was.
 * Nothing leaves the test machine: the outside website is answered by a stand-in page.
 */
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { parse } from 'yaml';
import { agents, builtPages, config, DO_BLOCK, openStuck, shownWays, standIn } from './helpers';

const say = (l: string, key: string): string =>
  key.split('.').reduce((o: any, k) => o?.[k], JSON.parse(readFileSync(`locales/${l}.json`, 'utf8')));
const others = (config.locales as string[]).filter((l) => l !== config.defaultLocale);
/** The language of a built page's path: the default one at the root, the others under their code. */
const langOf = (p: string) => others.find((o) => p.startsWith(`${o}/`)) ?? config.defaultLocale;

interface OpenStep {
  path: string;
  lang: string;
  url: string;
  address: string;
  /** The site's name (`open: {name:}`): the numbered key says it, "2. Open „ChatGPT“". */
  name?: string;
  /** 2 on a step with words to copy first (`prompt:`, not a Try it step): 1 Copy, 2 Open. */
  order?: number;
}

/**
 * An `open:` as the build shows it: one with `site:` opens the country's own website where
 * site.config.yaml › countrySites has it (src/lib/lesson-versions.ts › withCountrySites).
 */
function asBuilt(open: any): any {
  const own = typeof open === 'object' && open?.site ? config.countrySites?.[open.site as 'doctorBooking'] : undefined;
  return own ? { url: own.url, label: own.label, name: own.name } : open;
}

/** Every built step page whose step has `open:`, with what the lesson says it opens. */
function openSteps(): OpenStep[] {
  const found: OpenStep[] = [];
  for (const path of builtPages()) {
    const m = path.match(/(?:^|\/)lessons\/([^/]+)\/(?:[^/]+\/)?(\d+)\/$/);
    if (!m) continue;
    const html = readFileSync(`dist/${path}index.html`, 'utf8');
    if (html.includes('data-device-question')) continue; // "Which device?": its device versions are the steps
    const lang = langOf(path);
    let source: string;
    try {
      source = readFileSync(`content/${lang}/lessons/${m[1]}/index.md`, 'utf8');
    } catch {
      continue; // a lesson shown from another language (not translated yet)
    }
    const step = parse(source.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '')?.steps?.[Number(m[2]) - 1];
    if (!step?.open) continue;
    step.open = asBuilt(step.open);
    const url: string = typeof step.open === 'string' ? step.open : step.open.url;
    const address: string = (typeof step.open === 'string' ? undefined : step.open.label) ?? new URL(url).hostname.replace(/^www\./, '');
    const name: string | undefined = typeof step.open === 'string' ? undefined : step.open.name;
    const practising = html.includes('data-try-data'); // a Try it step: its key is not numbered
    found.push({ path, lang, url, address, name, order: step.prompt && !practising ? 2 : undefined });
  }
  return found;
}

test("every step with open: has its key: the step's url in a new tab, its words from the page language, after the step's words", async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'phone', 'phone size');
  const steps = openSteps();
  expect(steps.length, 'lessons 1, 5, 7, 16 to 22 and lesson 0 open real websites').toBeGreaterThan(0);
  test.setTimeout(60_000 + steps.length * 3_000);
  await page.setViewportSize({ width: 360, height: 740 });
  const misses: string[] = [];
  for (const s of steps) {
    await page.goto(s.path);
    const key = page.locator('[data-open]');
    if ((await key.count()) !== 1) {
      misses.push(`${s.path}: ${await key.count()} Open keys`);
      continue;
    }
    const attrs = await key.evaluate((a) => ({
      href: a.getAttribute('href'),
      target: a.getAttribute('target'),
      rel: a.getAttribute('rel'),
    }));
    if (attrs.href !== s.url) misses.push(`${s.path}: opens ${attrs.href}, the step says ${s.url}`);
    if (attrs.target !== '_blank') misses.push(`${s.path}: target=${attrs.target}`);
    if (!attrs.rel?.split(' ').includes('noopener')) misses.push(`${s.path}: rel=${attrs.rel}`);
    // Its words, and its number after a box of words to copy ("2." before "Open „ChatGPT“").
    const shown = await key.evaluate((a) => ({
      n: a.querySelector(':scope > .open-n')?.textContent?.trim() ?? '',
      words: [...a.querySelectorAll(':scope > span:not(.open-n, .visually-hidden)')]
        .map((w) => w.textContent)
        .join('')
        .replace(/\s+/g, ' ')
        .trim(),
    }));
    const want =
      s.order && s.name ? say(s.lang, 'open.named').replace('{name}', s.name) : say(s.lang, 'open.button').replace('{address}', s.address);
    if (shown.words !== want) misses.push(`${s.path}: the key says "${shown.words}", not "${want}"`);
    if (shown.n !== (s.order ? `${s.order}.` : ''))
      misses.push(`${s.path}: the key is numbered "${shown.n}", the step wants "${s.order ?? ''}"`);
    // After the step's words (read, copy, open; on a short step it stands on the first screen:
    // docs/LESSONS.md asks for one short line of text). In the Do block it is never moved down under
    // Back / Next, and may stand cut by them (live review 2026-12-24, F2); elsewhere (after a Try it)
    // it is never cut in two.
    const box = (await key.boundingBox())!;
    const words = (await page.locator('.step-text').boundingBox())!;
    const keys = (await page.locator('.player-nav').boundingBox())!.y;
    if (box.y < words.y) misses.push(`${s.path}: the key at ${Math.round(box.y)}, before the step's words at ${Math.round(words.y)}`);
    const moved = await key.evaluate((a, doBlock) => {
      const block = a.closest<HTMLElement>(doBlock);
      if (!block) return null;
      // The block or any part of it (review of the player round); the read lines under the
      // key may wait whole under the keys (src/scripts/fit.ts › DO_LINES).
      return (
        [block, ...block.querySelectorAll<HTMLElement>('*')].find(
          (b) => b.style.marginTop && !b.matches('.open-site > :is(.open-cookies, .open-then, .open-back)'),
        )?.style.marginTop || 'no'
      );
    }, DO_BLOCK);
    if (moved && moved !== 'no') misses.push(`${s.path}: the key moved down under Back / Next (margin-top: ${moved})`);
    if (moved === null && box.y < keys - 0.5 && box.y + box.height > keys + 0.5)
      misses.push(
        `${s.path}: the key at ${Math.round(box.y)}-${Math.round(box.y + box.height)}, cut by Back / Next at ${Math.round(keys)}`,
      );
  }
  expect(misses).toEqual([]);
});

/**
 * The cookie window's key is said once on a page (beginner walkthrough round 3: a lesson's first
 * page said it in its short version and again under the Open key, lessons 16 and 22). The line
 * under the key stays out when the words before it name the key in bold (OpenKey.astro › said).
 */
test("the cookie window's line under an Open key never repeats a key the page names before it", () => {
  const twice: string[] = [];
  for (const p of builtPages()) {
    const html = readFileSync(`dist/${p.endsWith('.html') ? p : `${p}index.html`}`, 'utf8');
    const line = /<p class="open-cookies"[^>]*>[\s\S]*?<strong>([^<]+)<\/strong>/.exec(html);
    if (line && html.slice(0, line.index).includes(`<strong>${line[1]}</strong>`)) twice.push(`${p}: ${line[1]}`);
  }
  expect(twice).toEqual([]);
});

test('pressing the key opens the website in a new tab; the lesson stays in its own tab, as it was', async ({ page, context }) => {
  const [first] = openSteps().filter((s) => s.lang === config.defaultLocale);
  test.skip(!first, 'no step opens a website');
  await standIn(context);
  await page.goto(first!.path);
  const lesson = page.url();
  const title = await page.locator('.player-head h1').innerText();
  const [site] = await Promise.all([context.waitForEvent('page'), page.locator('[data-open]').click()]);
  await site.waitForLoadState();
  expect(new URL(site.url()).href).toBe(new URL(first!.url).href);
  await expect(site.locator('h1')).toHaveText('Stand-in');
  // The new tab has no way back into this page's script (rel=noopener).
  expect(await site.evaluate(() => window.opener)).toBeNull();
  // The lesson's tab did not move.
  expect(page.url()).toBe(lesson);
  await expect(page.locator('.player-head h1')).toHaveText(title);
  // Back in the lesson after the site's tab is closed (what Back does on a phone, see docs/LESSONS.md).
  await site.close();
  await page.bringToFront();
  await expect(page.locator('[data-open]')).toBeVisible();
});

/** A way back's words as the locale writes them, with the key's name for {icon}. */
const written = (l: string, key: string, device: string) =>
  say(l, key)
    .replace('{icon}', `[${say(l, `wayBack.icon.${device}`)}]`)
    .replace(/\s+/g, ' ')
    .trim();

test("the way back under the key follows the device: the address's device, else the browser's", async ({ browser }) => {
  const steps = openSteps().filter((s) => s.lang === config.defaultLocale);
  const shared = steps.find(
    (s) =>
      !/\/(android|iphone|windows|mac|chromebook)\/\d+\/$/.test(s.path) &&
      !readFileSync(`dist/${s.path}index.html`, 'utf8').includes('data-phones-only'),
  );
  test.skip(!shared, 'no step opens a website');
  const l = config.defaultLocale;
  for (const [family, userAgent] of Object.entries(agents)) {
    const context = await browser.newContext({ userAgent });
    const page = await context.newPage();
    await page.goto(shared!.path);
    await expect(page.locator('.open-back strong'), family).toHaveText(say(l, 'wayBack.tab.label'));
    await expect
      .poll(() => shownWays(page, '.open-back'), { message: family })
      .toEqual([{ device: family, words: written(l, `wayBack.tab.${family}`, family) }]);
    await context.close();
  }
  // Without JavaScript: the words for any device.
  const plain = await browser.newContext({ javaScriptEnabled: false });
  const page = await plain.newPage();
  await page.goto(shared!.path);
  await expect.poll(() => shownWays(page, '.open-back')).toEqual([{ device: 'any', words: written(l, 'wayBack.tab.any', 'any') }]);
  await plain.close();
  // A step written for one device (lesson 0) says that device's way, whatever the browser.
  const own = steps.find((s) => /\/android\/\d+\/$/.test(s.path));
  if (own) {
    const context = await browser.newContext({ userAgent: agents.computer });
    const p = await context.newPage();
    await p.goto(own.path);
    await expect
      .poll(() => shownWays(p, '.open-back'))
      .toEqual([{ device: 'android', words: written(l, 'wayBack.tab.android', 'android') }]);
    await context.close();
  }
});

test("a Try it step practises first: its key follows the practice screen and the step's text", async ({ page }) => {
  const practising = openSteps().find((s) => readFileSync(`dist/${s.path}index.html`, 'utf8').includes('data-try'));
  test.skip(!practising, 'no Try it step opens a website');
  await page.goto(practising!.path);
  await expect(page.locator('.player-head [data-open]')).toHaveCount(0);
  const key = (await page.locator('.player-say [data-open]').boundingBox())!;
  const text = (await page.locator('.player-say .step-text').boundingBox())!;
  expect(key.y).toBeGreaterThanOrEqual(text.y + text.height - 1);
});

/** Every built first page of a lesson whose short version has its own key (a lesson's `open:`). */
function openCovers(): OpenStep[] {
  const found: OpenStep[] = [];
  for (const path of builtPages()) {
    const m = path.match(/(?:^|\/)lessons\/([^/]+)\/(?:(?:android|iphone|windows|mac|chromebook)\/)?$/);
    if (!m) continue;
    const lang = langOf(path);
    let source: string;
    try {
      source = readFileSync(`content/${lang}/lessons/${m[1]}/index.md`, 'utf8');
    } catch {
      continue;
    }
    const open = asBuilt(parse(source.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '')?.open);
    if (!open) continue;
    const url: string = typeof open === 'string' ? open : open.url;
    const address: string = (typeof open === 'string' ? undefined : open.label) ?? new URL(url).hostname.replace(/^www\./, '');
    found.push({ path, lang, url, address });
  }
  return found;
}

test('a lesson with open: has the key under its short version: its url in a new tab, its words, the way back', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'phone size');
  const covers = openCovers();
  expect(covers.length, 'lessons 16 to 19 and 22 open their site from the short version').toBeGreaterThan(0);
  test.setTimeout(60_000 + covers.length * 3_000);
  const misses: string[] = [];
  for (const c of covers) {
    await page.goto(c.path);
    const key = page.locator('.short [data-open]');
    if ((await key.count()) !== 1 || (await page.locator('[data-open]').count()) !== 1) {
      misses.push(`${c.path}: ${await key.count()} keys under the short version, ${await page.locator('[data-open]').count()} on the page`);
      continue;
    }
    const attrs = await key.evaluate((a) => ({
      href: a.getAttribute('href'),
      target: a.getAttribute('target'),
      rel: a.getAttribute('rel'),
    }));
    if (attrs.href !== c.url) misses.push(`${c.path}: opens ${attrs.href}, the lesson says ${c.url}`);
    if (attrs.target !== '_blank' || !attrs.rel?.split(' ').includes('noopener'))
      misses.push(`${c.path}: target=${attrs.target} rel=${attrs.rel}`);
    const want = say(c.lang, 'open.button').replace('{address}', c.address);
    if ((await key.innerText()).trim() !== want) misses.push(`${c.path}: the key says "${(await key.innerText()).trim()}", not "${want}"`);
    // The short version names the key as the learner sees it.
    if (!(await page.locator('.short-list strong', { hasText: want }).count()))
      misses.push(`${c.path}: the short version does not name **${want}**`);
    const back = (await page.locator('.short .open-back').innerText()).trim();
    if (!back.startsWith(`${say(c.lang, 'open.opens')} ${say(c.lang, 'wayBack.tab.label')}`))
      misses.push(`${c.path}: under the key "${back}", not "${say(c.lang, 'open.opens')} ${say(c.lang, 'wayBack.tab.label')} …"`);
  }
  expect(misses).toEqual([]);
});

test("an outside link in a lesson's text opens in a new tab, says so, and the lesson stays", async ({ page, context }) => {
  // Any step page of the default language with a link to another website in its text, tip or warning.
  const own = new URL(test.info().project.use.baseURL!).host;
  const linked = builtPages().find(
    (p) =>
      langOf(p) === config.defaultLocale &&
      /lessons\/[^/]+\/(?:[^/]+\/)?\d+\/$/.test(p) &&
      /<main[\s\S]*<a href="https:\/\/(?!www\.w3\.org)[^"]*" target="_blank" rel="noopener">/.test(
        readFileSync(`dist/${p}index.html`, 'utf8'),
      ),
  );
  test.skip(!linked, 'no step links to another website');
  await standIn(context);
  await page.goto(linked!);
  // In the step's words, or in its tip, which waits in "Stuck?" (not the keys: Open, the AI app's).
  const link = page.locator(':is(main, [data-help]) a[href^="https://"]:not([data-open], .button)').first();
  // A link in the tip: open "Stuck?" first, as a learner does.
  if (await link.evaluate((a) => Boolean(a.closest('[data-help]')))) await openStuck(page);
  await expect(link).toHaveAttribute('target', '_blank');
  await expect(link).toHaveAttribute('rel', 'noopener');
  await expect(link.locator('.visually-hidden')).toHaveText(say(config.defaultLocale, 'open.newTab'));
  await expect(link.locator('svg')).toHaveAttribute('aria-hidden', 'true');
  await expect(link).toHaveAccessibleName(new RegExp(`${say(config.defaultLocale, 'open.newTab').replace(/[()]/g, '\\$&')}$`));
  const lesson = page.url();
  const [site] = await Promise.all([context.waitForEvent('page'), link.click()]);
  await site.waitForLoadState();
  expect(new URL(site.url()).host).not.toBe(own);
  expect(await site.evaluate(() => window.opener)).toBeNull();
  expect(page.url()).toBe(lesson);
});

test('on a laptop the words to copy fold to three lines; Back / Next never cut lines 3 and 4 or the cookie line, nor split one between its rows, on a laptop or a phone', async ({
  page,
}, info) => {
  // A laptop has its own words in the way back (line 4); a phone moves these lines too (round 9).
  const laptop = info.project.name === 'desktop';
  const steps = openSteps().filter((s) => /class="open-(then|cookies|back)"/.test(readFileSync(`dist/${s.path}index.html`, 'utf8')));
  test.skip(!steps.length, 'no step has a line under its Open key');
  const sizes = laptop
    ? ([
        [1366, 768],
        [1280, 800],
      ] as const)
    : ([
        [320, 568],
        [360, 740],
        [412, 915],
      ] as const);
  test.setTimeout(60_000 + steps.length * sizes.length * 3_000);
  const cut: string[] = [];
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    for (const s of steps) {
      await page.goto(s.path);
      await page.evaluate(() => document.fonts.ready);
      // Fitted: no layout change for a moment (src/scripts/fit.ts runs again once the fonts are in).
      await page.waitForTimeout(150);
      const found = await page.evaluate(() => {
        const edge = document.querySelector('.player-nav')?.getBoundingClientRect().top ?? innerHeight;
        const words = document.querySelector<HTMLElement>('.player-say [data-prompt-text], .player-body [data-prompt-text]');
        const lineHeight = words ? Number.parseFloat(getComputedStyle(words).lineHeight) : 0;
        const folded = !words || words.clientHeight <= lineHeight * 3 + 1;
        const lines: string[] = [];
        for (const block of document.querySelectorAll('.open-site > :is(.open-then, .open-cookies, .open-back)')) {
          const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
          const rows: DOMRect[] = [];
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            if (!node.textContent?.trim()) continue;
            const range = document.createRange();
            range.selectNodeContents(node);
            for (const r of range.getClientRects()) {
              if (r.height > 0) rows.push(r);
              if (r.height > 0 && r.top < edge - 0.5 && r.bottom > edge + 0.5) lines.push(node.textContent.trim().slice(0, 30));
            }
          }
          // A sentence is never split between its rows by the keys either (round 9, Lithuanian line 3).
          const top = Math.min(...rows.map((r) => r.top));
          const bottom = Math.max(...rows.map((r) => r.bottom));
          if (rows.length && top < edge - 0.5 && bottom > edge + 0.5)
            lines.push(`${block.textContent?.trim().slice(0, 30)} (split between rows)`);
        }
        return { folded, lines };
      });
      if (laptop && !found.folded) cut.push(`${s.path} ${width}x${height}: the words to copy show more than three lines`);
      for (const line of found.lines) cut.push(`${s.path} ${width}x${height}: "${line}…" cut by Back / Next`);
    }
  }
  expect(cut).toEqual([]);
});

test('on a 1366x768 laptop line 3 under the Open key stands whole above Back / Next, then line 4 or "More below", the cookie line after them when needed', async ({
  page,
}, info) => {
  // Round 13 after PR 70: lesson 8 step 2's "4. Back to the lesson" stood wholly under the keys,
  // lesson 11's computer steps lost the end of line 3 ("then Enter", the Downloads folder) and line 4.
  test.skip(info.project.name !== 'desktop', 'a laptop');
  // A laptop's own steps: not a phone's address (…/android/4/) opened on a laptop, whose way back
  // speaks of the phone's keys at more length.
  const steps = openSteps().filter(
    (s) => !/\/(android|iphone)\//.test(s.path) && readFileSync(`dist/${s.path}index.html`, 'utf8').includes('class="open-then"'),
  );
  test.skip(!steps.length, 'no step has line 3');
  test.setTimeout(60_000 + steps.length * 4_000);
  await page.setViewportSize({ width: 1366, height: 768 });
  const under: string[] = [];
  for (const s of steps) {
    await page.goto(s.path);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    const lines = await page.evaluate(() => {
      const edge = document.querySelector('.player-nav')?.getBoundingClientRect().top ?? innerHeight;
      const out: string[] = [];
      // Line 3 always; line 4 (the way back) may wait under the keys while "More below" says so
      // (src/scripts/more-below.ts): a two-row line 4 on lessons 11 and 12's computer steps misses by 17px.
      const more = document.querySelector('.player-nav')?.hasAttribute('data-more-below');
      for (const block of document.querySelectorAll(`.player-say > .open-site > ${more ? '.open-then' : ':is(.open-then, .open-back)'}`)) {
        const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          if (!node.textContent?.trim()) continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          for (const r of range.getClientRects()) if (r.height > 0 && r.bottom > edge + 0.5) out.push(node.textContent.trim().slice(0, 30));
        }
      }
      return [...new Set(out)];
    });
    for (const line of lines) under.push(`${s.path}: "${line}…" under Back / Next`);
  }
  expect(under).toEqual([]);
});

/**
 * A phone's step with the Open key (walkthrough round 19, P1: at 360 × 740 lesson 40 step 3 ended at
 * Copy; the Open key, the cookie line, line 3, line 4 and the picture (1) (2) waited unseen under Back /
 * Next, and nothing said there was more; so on lessons 8, 11 and 22). As the step opens, either line 3
 * (line 4 on a step without it) stands whole above the keys (`is-open-tight` brings it up where it
 * can), or "More below" stands over them (src/scripts/more-below.ts). The line never moves the keys
 * and never covers a key in sight: a key whole above the keys' edge without it keeps 48px above it,
 * pressable with its words (src/scripts/fit.ts keeps a key shown whole whole), and the Do block's
 * amber key keeps its top in sight, as fold.spec.ts asks; it goes once the step is scrolled to its end, and comes back at the
 * top. Where the line would push a key in sight under the keys it stays off: a step whose text is
 * longer than lessons:check's one short line (DO_TEXT) is noted, not held to it.
 */
const PHONE_SIZES = [
  { width: 360, height: 740 },
  { width: 360, height: 640 },
  { width: 320, height: 568 },
] as const;
/** Characters of a Do step's text that leave its keys on the first screen (fold.spec.ts › DO_TEXT). */
const DO_TEXT = 100;
for (const size of PHONE_SIZES) {
  for (const l of config.locales as string[]) {
    test(`phone ${size.width}x${size.height}, ${l}: on every Open step line 3 stands whole above Back / Next, or "More below" is on`, async ({
      page,
    }, info) => {
      test.skip(info.project.name !== 'phone', 'phone sizes');
      const steps = openSteps().filter((s) => s.lang === l);
      test.skip(!steps.length, 'no step of this language opens a website');
      test.setTimeout(60_000 + steps.length * 4_000);
      await page.addInitScript((key) => localStorage.setItem(key, 'closed'), `${config.siteId}:come-back:v1`);
      await page.setViewportSize(size);
      const misses: string[] = [];
      for (const s of steps) {
        await page.goto(s.path);
        await page.evaluate(async () => {
          await document.fonts.ready;
          await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        });
        const found = await page.evaluate((most) => {
          const site = document.querySelector('.player-say > .open-site');
          // A Try it step: its key moves into the practice's box once it is done (way-back.spec.ts).
          if (!site?.getClientRects().length || document.querySelector('.player-try')) return null;
          const nav = document.querySelector<HTMLElement>('.player-nav')!;
          const edge = nav.getBoundingClientRect().top;
          const rows = (el: Element | null) => {
            const out: DOMRect[] = [];
            const walker = el ? document.createTreeWalker(el, NodeFilter.SHOW_TEXT) : null;
            for (let node = walker?.nextNode(); node; node = walker!.nextNode()) {
              if (!node.textContent?.trim()) continue;
              const range = document.createRange();
              range.selectNodeContents(node);
              out.push(...[...range.getClientRects()].filter((r) => r.height > 0));
            }
            return out;
          };
          const three = site.querySelector(':scope > .open-then') ?? site.querySelector(':scope > .open-back');
          const up = rows(three).length > 0 && rows(three).every((r) => r.top >= -0.5 && r.bottom <= edge + 0.5);
          const more = nav.hasAttribute('data-more-below');
          const out: string[] = [];
          if (more) {
            // Its words show, in one row, the keys where they stand without it, no key in sight cut, a
            // key under it never sliced through its words.
            const words = getComputedStyle(nav, '::before').content;
            if (!words || words === 'none') out.push('"More below" on, but no words show');
            const keys = [...nav.querySelectorAll('.button')].map((k) => k.getBoundingClientRect().top);
            nav.removeAttribute('data-more-below');
            const plain = nav.getBoundingClientRect().top;
            const keysPlain = [...nav.querySelectorAll('.button')].map((k) => k.getBoundingClientRect().top);
            nav.setAttribute('data-more-below', '');
            if (keys.some((top, i) => Math.abs(top - keysPlain[i]!) > 0.5)) out.push('"More below" moved the keys');
            // Over a key it would cut through its words the bar grows by --more-cover (fit.ts › coverCut).
            const cover = Number.parseFloat(nav.style.getPropertyValue('--more-cover')) || 0;
            if (plain - edge - cover > 32) out.push(`"More below" takes ${Math.round(plain - edge - cover)}px (more than one row)`);
            const amber = document.querySelector(
              '.player-say :is([data-prompt-copy], [data-open], [data-proof-pick]):not(.button-secondary, [hidden])',
            );
            for (const key of document.querySelectorAll<HTMLElement>(
              // A picture's zoom key is its "Make the picture bigger" hint, not the link over the whole picture.
              '.player a[href]:not(.zoom-link), .player button, .player input, .player textarea, .player summary, .player .zoom-hint',
            )) {
              if (key.closest('.player-nav, dialog, [hidden]') || !key.getClientRects().length) continue;
              const r = key.getBoundingClientRect();
              const name = `${key.tagName.toLowerCase()} "${(key.textContent ?? '').trim().slice(0, 30)}"`;
              const pressable = 2.4 * Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
              const covered =
                key === amber
                  ? // The amber key: 48px of it over the line, or wholly under it (fit.ts › coverCut).
                    r.height > 0 && r.top < edge - 0.5 && r.bottom > edge + 0.5 && edge - r.top < pressable - 0.5
                  : r.height > 0 && r.top >= 0 && r.bottom <= plain + 0.5 && r.bottom > edge + 0.5 && edge - r.top < pressable - 0.5;
              if (covered) out.push(`"More below" covers ${name}`);
              // A key its edge runs through shows its words whole (PR 292 review: the Open key's label
              // sliced at 320 × 568); the amber one may show its top only (above).
              if (key !== amber && r.height > 0 && r.top < edge - 0.5 && r.bottom > edge + 0.5) {
                const label = document.createRange();
                label.selectNodeContents(key);
                const lines = [...label.getClientRects()].filter((line) => line.height > 0);
                if (lines.some((line) => line.bottom > edge + 0.5)) out.push(`"More below" slices ${name} through its words`);
              }
            }
          }
          const text = [...document.querySelectorAll<HTMLElement>('.step-text')].find((t) => t.checkVisibility())?.innerText.trim() ?? '';
          return {
            up,
            more,
            out,
            long: text.length > most,
            edge: Math.round(edge),
            at: rows(three)[0] ? Math.round(rows(three)[0]!.top) : null,
          };
        }, DO_TEXT);
        if (!found) continue;
        misses.push(...found.out.map((w) => `${s.path}: ${w}`));
        if (!found.up && !found.more) {
          const where = `${s.path}: line 3 at ${found.at} under Back / Next (at ${found.edge}) and no "More below"`;
          if (found.long) info.annotations.push({ type: 'Do step longer than DO_TEXT', description: where });
          else misses.push(where);
        }
        if (!found.more) continue;
        // Scrolled to the step's end the line goes; back at the top it comes back.
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        await expect(page.locator('.player-nav'), `${s.path}: "More below" scrolled to the end`).not.toHaveAttribute('data-more-below');
        await page.evaluate(() => window.scrollTo(0, 0));
        await expect(page.locator('.player-nav'), `${s.path}: "More below" back at the top`).toHaveAttribute('data-more-below');
      }
      expect(misses).toEqual([]);
    });
  }
}
