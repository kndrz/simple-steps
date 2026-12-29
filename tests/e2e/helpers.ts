import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { type BrowserContext, expect, type Page, test } from '@playwright/test';
import { parseConfig } from '../../src/lib/config';
import { walk } from '../../scripts/lib/scan.mjs';
import { formatMessage } from '../../src/lib/strings';

export const config = parseConfig(readFileSync(process.env.SITE_CONFIG || 'site.config.yaml', 'utf8'));
export const lang: string = config.defaultLocale;
const strings = JSON.parse(readFileSync(`locales/${lang}.json`, 'utf8'));

/** UI string of the default locale (tests follow the config, so they also run on a fork). */
export function t(key: string, vars: Record<string, string | number> = {}): string {
  return say(lang, strings, key, vars);
}

function say(code: string, from: unknown, key: string, vars: Record<string, string | number>): string {
  const raw = key.split('.').reduce((o: any, k) => o?.[k], from) as string;
  if (typeof raw !== 'string') throw new Error(`no string ${key}`);
  return formatMessage(code, raw, vars);
}

/** `t` of one language: the page's own (langOf), for tests that walk every language's pages. */
export function tIn(code: string): typeof t {
  if (code === lang) return t;
  const own = JSON.parse(readFileSync(`locales/${code}.json`, 'utf8'));
  return (key, vars = {}) => say(code, own, key, vars);
}

/** The language of a built page, by its path: "en/lessons/…" is English, "lessons/…" the default. */
export function langOf(path: string): string {
  const first = path.split('/')[0] ?? '';
  return config.locales.includes(first) ? first : lang;
}

/**
 * The default language lives at the site root ("" = home, "lessons/" = its lessons list), other
 * languages under their code ("en/lessons/"). Test paths are relative to the base path.
 * `root` starts a RegExp for a full address at the base path: new RegExp(`${root}lessons/$`).
 */
export const root = `^https?://[^/]+${config.basePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`;

/** Old addresses with the default language in them (/lt/...): only redirect pages live there. */
export const legacyPrefix = `${lang}/`;

/** Paths (relative to the base path) of every built page except the redirects from old addresses. */
export function builtPages(): string[] {
  return walk('dist')
    .filter((f: string) => f.endsWith('.html') && !f.replace(/\\/g, '/').startsWith(legacyPrefix))
    .map((f: string) => f.replace(/index\.html$/, '').replace(/\\/g, '/'))
    .filter((path: string) => !forwardsFolded(path))
    .sort();
}

/**
 * A page at the address of a lesson that is gone (folded into another, `replaces:`): it only
 * forwards (src/pages/[legacy]/[...rest].astro), like the old /<defaultLocale>/ addresses.
 */
function forwardsFolded(path: string): boolean {
  const id = path.match(/(?:^|\/)lessons\/(\d[^/]*)\//)?.[1];
  return id !== undefined && !lessonIds.has(id);
}

/** A lesson that replaces another (`replaces:`, docs/LESSONS.md) in the default language, if any. */
export function foldedLesson(): { id: string; old: string } | undefined {
  for (const id of readdirSync(`content/${lang}/lessons`)) {
    const file = `content/${lang}/lessons/${id}/index.md`;
    const old = existsSync(file)
      ? readFileSync(file, 'utf8')
          .match(/^replaces: \[([^\],]+)/m)?.[1]
          ?.trim()
      : undefined;
    if (old) return { id, old };
  }
  return undefined;
}

/**
 * The lessons whose own pages the per-page checks walk (`GATE_LESSONS`, comma-separated ids): set by
 * CI on a pull request that changes nothing but lessons' own files (.github/workflows/ci.yml, the
 * scope job), so a lesson's pull request checks its own pages, not all of them. Pages that are no
 * lesson's (home, the lists, the legal pages) are always walked; unset or empty, every lesson is.
 */
const scope = !process.env.GATE_LESSONS ? undefined : new Set(process.env.GATE_LESSONS.split(',').map((s) => s.trim()));
const lessonIds = new Set(
  readdirSync('content', { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(`content/${d.name}/lessons`))
    .flatMap((d) => readdirSync(`content/${d.name}/lessons`)),
);
export function inScope(path: string): boolean {
  if (!scope) return true;
  const id = path.match(/(?:^|\/)lessons\/([^/]+)\//)?.[1];
  return id === undefined || !lessonIds.has(id) || scope.has(id);
}

/** The lesson every site has: "How to use this website" (it has a picture, a video and a tick). */
export const guide = '00-how-to-use';
export const guideUrl = `lessons/${guide}/`;

/**
 * The guide lesson's first page with the Start key: its own, or, when its steps differ per device
 * and its first page asks for the device, the first device's (`lessons/<id>/<device>/`). Found in dist/.
 */
export function guideCover(): string {
  const html = readFileSync(`dist/${guideUrl}index.html`, 'utf8');
  return html.match(new RegExp(`data-device-pick[\\s\\S]*?href="[^"]*?(${guideUrl}[a-z]+/)"`))?.[1] ?? guideUrl;
}

/**
 * The built lesson steps that show the come-back card (src/lib/come-back.ts), by address: found in
 * dist/, so a fork's own lessons count. The first one, or null when no lesson sends the learner away.
 */
export function comeBackPages(): string[] {
  const pages: string[] = [];
  if (!existsSync('dist/lessons')) return pages;
  for (const id of readdirSync('dist/lessons').sort()) {
    for (let n = 1; existsSync(`dist/lessons/${id}/${n}/index.html`); n++) {
      // A phone task's card (data-phone-task) stays hidden on a computer: phoneTaskComeBackPages.
      const html = readFileSync(`dist/lessons/${id}/${n}/index.html`, 'utf8');
      if (html.includes('data-come-back') && !html.includes('data-come-back data-phone-task')) pages.push(`lessons/${id}/${n}/`);
    }
  }
  return pages;
}
export const comeBackPage = (): string | null => comeBackPages()[0] ?? null;

/** Steps whose come-back card is for a task done on a phone (lesson 4 step 4): a computer shows no card there. */
export function phoneTaskComeBackPages(): string[] {
  if (!existsSync('dist/lessons')) return [];
  return readdirSync('dist/lessons')
    .sort()
    .flatMap((id) => {
      const out: string[] = [];
      for (let n = 1; existsSync(`dist/lessons/${id}/${n}/index.html`); n++)
        if (readFileSync(`dist/lessons/${id}/${n}/index.html`, 'utf8').includes('data-come-back data-phone-task'))
          out.push(`lessons/${id}/${n}/`);
      return out;
    });
}

/**
 * The steps of a device's own path (`lessons/<id>/<device>/<n>/`) with the come-back card, each with
 * the path its card names (ComeBack.astro › path): `android`, `iphone` or `computer`.
 */
export function devicePathComeBackPages(): { page: string; path: string }[] {
  const folders = (dir: string) =>
    readdirSync(dir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();
  if (!existsSync('dist/lessons')) return [];
  return folders('dist/lessons').flatMap((id) =>
    folders(`dist/lessons/${id}`)
      .filter((device) => !/^\d+$/.test(device))
      .flatMap((device) =>
        // A device's steps keep the lesson's numbers, so some are missing (lesson 23 on Windows: 1, 2, 3, 5, …).
        folders(`dist/lessons/${id}/${device}`)
          .filter((n) => /^\d+$/.test(n))
          .sort((a, b) => Number(a) - Number(b))
          .flatMap((n) => {
            const card = readFileSync(`dist/lessons/${id}/${device}/${n}/index.html`, 'utf8').match(/<div class="come-back"[^>]*>/)?.[0];
            const path = card?.match(/data-path="([a-z]+)"/)?.[1];
            return path ? [{ page: `lessons/${id}/${device}/${n}/`, path }] : [];
          }),
      ),
  );
}

/** Number of the first step of the guide lesson that has the wanted part (found in the built pages). */
export function guideStepWith(marker: string): number {
  for (let n = 1; ; n++) {
    let html: string;
    try {
      html = readFileSync(`dist/${guideUrl}${n}/index.html`, 'utf8');
    } catch {
      throw new Error(`no step of ${guide} has ${marker}`);
    }
    if (html.includes(marker)) return n;
  }
}

/**
 * The steps to do (their "Continue" key ticks them, `data-did-it-next`) of the guide lesson, by
 * address, from the built pages. A step that asks for the device (lesson 0's new tab differs by
 * device) counts as its first device's version: the device "My progress" counts while it does not
 * know the learner's.
 */
export function guideStepsToDo(): string[] {
  const list: string[] = [];
  const page = (path: string) => readFileSync(`dist/${path}index.html`, 'utf8');
  for (let n = 1; existsSync(`dist/${guideUrl}${n}/index.html`); n++) {
    let path = `${guideUrl}${n}/`;
    const asks = page(path).match(/data-device-question[\s\S]*?href="[^"]*?(lessons\/[^"]+\/)"/);
    if (asks) path = asks[1]!;
    if (page(path).includes('data-did-it-next') && !list.includes(path)) list.push(path);
  }
  return list;
}

/**
 * The step's practice done, as a learner who did it (a shortcut: tests/e2e/practice*.spec.ts play
 * them): "Continue" ticks a step with a practice, or with a box once it was pressed, only then (src/scripts/did-it.ts).
 */
export async function practise(page: Page) {
  await page.evaluate(() => {
    for (const p of document.querySelectorAll<HTMLElement>('[data-try]')) p.dataset.tryFinished = '';
    for (const box of document.querySelectorAll<HTMLTextAreaElement>('.practice-field textarea')) box.focus();
  });
}

/** Leave a step with its main key ("Continue", "Finish"), as a learner does: on a step to do (its practice done) it saves the tick, then goes on. */
export async function goOnFrom(page: Page) {
  await practise(page);
  const from = page.url();
  await Promise.all([page.waitForURL((u) => u.href !== from), page.locator('.player-nav a[rel="next"]').click()]);
}

/**
 * The guide lesson finished as a learner finishes it: every task left with its "Continue" key, then its end
 * page. Reaching the end alone is "Reached the end" (src/lib/progress/state.ts).
 */
export async function finishGuide(page: Page) {
  for (const path of guideStepsToDo()) {
    await page.goto(path);
    await practise(page);
    // One key ticks a task now, "Continue" (redesign 2026-12-23): it saves the tick, then goes on.
    await Promise.all([page.waitForURL((u) => !u.pathname.endsWith(path)), page.locator('[data-did-it-next]').click()]);
  }
  await page.goto(`${guideUrl}done/`);
}

/**
 * Pages with an "Explain it simply" key (a lesson with `explain:` in its front matter), found in
 * the built pages: a lesson's first page with a drawn scene, a step (scene or diagram), and a page
 * whose explanation is a diagram of the kit. Null when this site has none.
 */
export function explainPages(): { cover: string | null; step: string | null; diagram: string | null } {
  const pages = builtPages()
    .filter((p) => /^lessons\/.+\/$/.test(p) && !p.endsWith('/print/'))
    .map((p) => ({ p, html: readFileSync(`dist/${p}index.html`, 'utf8') }))
    .filter(({ html }) => html.includes('data-explain'));
  return {
    cover: pages.find(({ p, html }) => /^lessons\/[^/]+\/$/.test(p) && html.includes('class="explain-drawing" src='))?.p ?? null,
    step: pages.find(({ p }) => /^lessons\/[^/]+\/\d+\/$/.test(p))?.p ?? null,
    diagram: pages.find(({ html }) => html.includes('class="explain-drawing diagram"'))?.p ?? null,
  };
}

/** A lesson that only has its short version yet (draft), or null when every lesson has its steps. */
export function draftLesson(): string | null {
  const html = readFileSync(`dist/lessons/index.html`, 'utf8');
  return html.match(/data-lesson-id="([^"]+)"[^>]*\sdata-draft/)?.[1] ?? null;
}

/** What the browser has stored for the learner who is active now. */
export async function storedProgress(page: Page) {
  const raw = await page.evaluate((key) => localStorage.getItem(key), `${config.siteId}:progress:v1`);
  const state = JSON.parse(raw ?? 'null');
  return { state, lessons: state?.progress?.[state.activeProfileId]?.lessons ?? {} };
}

/** True when the page is wider than the screen (the learner would have to scroll sideways). */
export const scrollsSideways = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);

/**
 * Lessons whose `needs:` switch is off in this site's config (e.g. logging in while
 * features.emailCodeLogin is false): their page exists, but no list may name them.
 */
export function switchedOffLessons(): string[] {
  const dir = `content/${lang}/lessons`;
  return readdirSync(dir).filter((id) => {
    let text: string;
    try {
      text = readFileSync(`${dir}/${id}/index.md`, 'utf8');
    } catch {
      return false;
    }
    const need = text.match(/^needs:\s*(\w+)\s*$/m)?.[1];
    return need !== undefined && !(config.features as Record<string, boolean>)[need];
  });
}

/** Answer every outside website with a stand-in page: no request leaves the test machine. */
export async function standIn(context: BrowserContext) {
  const own = new URL(test.info().project.use.baseURL!).host;
  await context.route(
    (url) => url.host !== own,
    (route) => route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Stand-in</title><h1>Stand-in</h1>' }),
  );
}

/**
 * The Do block of a step, as src/scripts/fit.ts › DO_BLOCK: the way to a skill, the words to copy,
 * the Open key with lines 3 and 4, the box to paste into, the screenshot to pick. Never moved down
 * under Back / Next, so they may cut it (live review 2026-12-24, F2): the "never cut" checks leave
 * it out, and tests/e2e/fold.spec.ts checks it on its own.
 */
export const DO_BLOCK = '.player-say > :is(.detour, [data-prompt], [data-open-site], [data-proof], .practice-field)';

/** A browser on each device a way back is written for (src/scripts/open-link.ts › familyOf). */
export const agents = {
  android: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36',
  iphone:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1',
  computer: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
};

/** Phone browsers with a way between the tabs of their own (src/lib/open-link.ts › BROWSER_WAYS), by way and name. */
export const browserAgents: Record<string, Record<string, string>> = {
  iphoneOther: {
    Chrome:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0.6778.73 Mobile/15E148 Safari/604.1',
    Firefox:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) FxiOS/133.0 Mobile/15E148 Safari/605.1.15',
    Edge: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 EdgiOS/131.2903.68 Mobile/15E148 Safari/605.1.15',
  },
  androidSamsung: {
    'Samsung Internet':
      'Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/27.0 Chrome/125.0.0.0 Mobile Safari/537.36',
  },
};

/**
 * The words of a way back the learner sees: the devices whose words show, and those words with the
 * key's drawing (src/components/TabsIcon.astro) read as its name.
 */
export async function shownWays(page: Page, selector: string) {
  return page.locator(selector).evaluate((line) =>
    [...line.querySelectorAll<HTMLElement>(':scope > [data-for]')]
      .filter((span) => span.getClientRects().length)
      .map((span) => ({
        device: span.dataset.for,
        words: [...span.childNodes]
          .map((n) => (n instanceof SVGElement ? `[${n.getAttribute('aria-label')}]` : n.textContent))
          .join('')
          .replace(/\s+/g, ' ')
          .trim(),
      })),
  );
}

/**
 * Open "Stuck?" (src/components/HelpPanel.astro) as a learner does, with its key in the top bar:
 * the step's own help waits there first, under "In this step" (`.help-step`): both ways between
 * the tabs in full, "Show me how to switch tabs" and the tip. Without JavaScript it is a plain
 * section at the end of the step, in sight already.
 */
export async function openStuck(page: Page) {
  const help = page.locator('[data-help]');
  if (await help.isVisible()) return;
  await page.locator('[data-help-open]').click();
  await expect(help).toBeVisible();
}
