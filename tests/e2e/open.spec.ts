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
  /** Line 3, what to do there (`there:`): one for every device, or each device's own. */
  there?: string | Record<string, string>;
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
    const url: string = typeof step.open === 'string' ? step.open : step.open.url;
    const address: string = (typeof step.open === 'string' ? undefined : step.open.label) ?? new URL(url).hostname.replace(/^www\./, '');
    const name: string | undefined = typeof step.open === 'string' ? undefined : step.open.name;
    const practising = html.includes('data-try-data'); // a Try it step: its key is not numbered
    found.push({ path, lang, url, address, name, order: step.prompt && !practising ? 2 : undefined, there: step.there });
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
      words: [...a.querySelectorAll(':scope > span:not(.open-n)')]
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
      return block ? block.style.marginTop || 'no' : null;
    }, DO_BLOCK);
    if (moved && moved !== 'no') misses.push(`${s.path}: the key moved down under Back / Next (margin-top: ${moved})`);
    if (moved === null && box.y < keys - 0.5 && box.y + box.height > keys + 0.5)
      misses.push(
        `${s.path}: the key at ${Math.round(box.y)}-${Math.round(box.y + box.height)}, cut by Back / Next at ${Math.round(keys)}`,
      );
  }
  expect(misses).toEqual([]);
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
  const shared = steps.find((s) => !/\/(android|iphone|windows|mac|chromebook)\/\d+\/$/.test(s.path));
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

/**
 * Line 3 per device (`there:` with `android`, `iphone` and `computer`; live review 2026-12-24, F3): a
 * laptop read "hold your finger in the box", a phone both phones' menus in one four-line sentence.
 * Each device reads its own words only; without JavaScript Android's. On a 360px phone the line
 * takes three lines at most (src/lib/schema.ts › THERE_MAX).
 */
test('line 3 per device: each device reads its own words, three lines at most on a 360px phone', async ({ browser }, info) => {
  test.skip(info.project.name !== 'phone', 'the contexts below set their own browser and size: one run is enough');
  const steps = openSteps().filter((s): s is OpenStep & { there: Record<string, string> } => typeof s.there === 'object');
  test.skip(!steps.length, 'no step writes line 3 per device');
  test.setTimeout(60_000 + (steps.length * Object.keys(agents).length + 1) * 4_000);
  const words = (line: string) => line.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
  for (const [family, userAgent] of Object.entries(agents)) {
    const context = await browser.newContext({ userAgent, viewport: { width: 360, height: 640 } });
    const page = await context.newPage();
    for (const step of steps) {
      await page.goto(step.path);
      const where = `${step.path} on ${family}`;
      await expect
        .poll(() => shownWays(page, '.open-then'), { message: where })
        .toEqual([{ device: family, words: words(step.there[family]!) }]);
      const lines = await page
        .locator('.open-then')
        .evaluate((p) => p.getBoundingClientRect().height / Number.parseFloat(getComputedStyle(p).lineHeight));
      expect(Math.round(lines), `${where}: lines of line 3`).toBeLessThanOrEqual(3);
    }
    await context.close();
  }
  const plain = await browser.newContext({ javaScriptEnabled: false });
  const page = await plain.newPage();
  await page.goto(steps[0]!.path);
  await expect.poll(() => shownWays(page, '.open-then')).toEqual([{ device: 'android', words: words(steps[0]!.there.android!) }]);
  await plain.close();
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
    const open = parse(source.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '')?.open;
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
