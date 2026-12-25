/**
 * One capture run for one lesson in one language. Lesson scripts (capture/<lesson-id>.ts) get a
 * Capture and call shot() / clip() / placeholder(). Output:
 *   our own site            → public/media/<lang>/<lesson-id>/<name>.webp
 *   other companies' sites  → public/third-party/<lang>/<lesson-id>/<name>.webp + .license
 *   clips                   → <name>.mp4, <name>.webm, <name>.vtt, <name>-poster.webp
 *   numbers on the marks     → capture/picture-numbers.json (the lesson checks compare them with the text's "(1)")
 */
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { type Browser, type BrowserContext, chromium, type Locator, type Page } from '@playwright/test';
import { bringIntoView, clearMarks, drawMarks, type Mark } from './annotate.ts';
import { BROWSER_BAR, browserBarHtml, placeholderPng, SCALE, toWebp, VIEWPORT, fontFace } from './encode.ts';
import { exampleLine, plain, readingTime, sentences, sentenceWith, webvtt, type Cue } from './text.ts';
import { readLesson } from '../../scripts/lib/lessons.ts';
import { PLACEHOLDER_MARK } from '../../src/lib/lesson-check.ts';
import { localePath } from '../../src/lib/locale-path.ts';
import { NUMBERS_FILE, readNumbers } from '../../src/lib/picture-numbers.ts';
import { keepSiteWords } from './site-words.ts';
import { lightColors, type Colors } from './tokens.ts';
import { CLIP_MAX_SECONDS, encodeClip, ffmpegPath, Screencast } from './video.ts';

type Strings = { [key: string]: string | Strings };

export interface Step {
  title: string;
  text: string;
  /** The words the learner copies and pastes (a step with a copy box). */
  prompt?: string;
  image?: { src: string; alt: string; credit?: string };
}

export interface ThirdParty {
  /** Who owns the interface, e.g. "Google LLC". */
  owner: string;
  /** What is shown, e.g. "Google Account sign-up page". */
  product: string;
}

/**
 * A plain browser bar above the screenshot, with the address the learner types (a step that says
 * "type gmail.com" must show gmail.com). The bar is our own drawing, outside the page: the
 * screenshot under it stays unaltered. An address is the same in every language, so it is no
 * "word of ours" (docs/CAPTURE.md, "What a step picture shows").
 */
export interface BrowserBar {
  /** The address as the lesson writes it, e.g. "gmail.com". */
  address: string;
  /** Mark the address: true = a ring, or the arrow / badge / pad of a mark. */
  mark?: boolean | Omit<Mark, 'target'>;
}

const FAMILY = 'Capture Atkinson';
/** The site's name and logo in its header (src/components/SiteHeader.astro): never in a picture. */
export const BRAND = '[data-brand]';
/** The footer's contact: the operator's own email, which a fork's pictures must not show (withoutBrand). */
export const OPERATOR = '.footer-contact';
/** The room a page has under the browser bar: with the bar, a picture is as big as one without. */
const UNDER_BAR = { width: VIEWPORT.width, height: VIEWPORT.height - BROWSER_BAR };
const FONT = `'Atkinson Hyperlegible Next Variable', '${FAMILY}', system-ui, sans-serif`;

export class Capture {
  readonly colors: Colors = lightColors();
  readonly written: string[] = [];
  readonly notes: string[] = [];
  private strings: Strings;
  private fallback: Strings;
  private steps: Step[];
  private contexts: BrowserContext[] = [];
  /** Profile folders of chromePage() tabs, deleted at close(). */
  private profiles: string[] = [];
  /** How much each tab is zoomed (page({ zoom })), so marks are drawn at their usual size. */
  private zooms = new WeakMap<Page, number>();

  readonly browser: Browser;
  readonly lang: string;
  readonly lessonId: string;
  /** Address of the built site being served, ending in "/" (base path included). */
  readonly base: string;
  readonly options: {
    video: boolean;
    today: string;
    defaultLocale: string;
    backend?: string;
    /** The site's name and address (site-words.ts › siteWordsOf): kept per picture that shows them. */
    siteWords?: string[];
  };

  // (No constructor parameter properties: Node runs this file by stripping the types.)
  constructor(browser: Browser, lang: string, lessonId: string, base: string, options: Capture['options']) {
    this.browser = browser;
    this.lang = lang;
    this.lessonId = lessonId;
    this.base = base;
    this.options = options;
    const load = (l: string) => JSON.parse(readFileSync(`locales/${l}.json`, 'utf8')) as Strings;
    this.strings = load(lang);
    this.fallback = load(options.defaultLocale);
    this.steps = (readLesson(lang, lessonId).data as { steps?: Step[] }).steps ?? [];
  }

  // ---- words -------------------------------------------------------------------------------

  /** A UI string from locales/<lang>.json (same lookup as the site, with {vars}). */
  t(key: string, vars: Record<string, string | number> = {}): string {
    const get = (s: Strings | undefined) =>
      key.split('.').reduce<string | Strings | undefined>((cur, k) => (cur && typeof cur === 'object' ? cur[k] : undefined), s);
    const raw = get(this.strings) ?? get(this.fallback);
    if (typeof raw !== 'string') throw new Error(`capture: UI string "${key}" missing in locales/${this.lang}.json`);
    return raw.replace(/\{(\w+)\}/g, (whole, name: string) => (name in vars ? String(vars[name]) : whole));
  }

  /** Step n (1-based) of this lesson, as written in content/<lang>/. */
  step(n: number): Step {
    const s = this.steps[n - 1];
    if (!s) throw new Error(`capture: ${this.lessonId} has no step ${n}`);
    return s;
  }

  /** The first sentence of step n, as plain text. */
  firstSentence(n: number): string {
    return plain(sentences(this.step(n).text)[0] ?? this.step(n).title);
  }

  /**
   * The example the learner types on step n: the step's copy box (`prompt:`), else the paragraph of
   * the step text that is bold from start to end, else its last words in bold that make a sentence
   * ("For example: **How do I clean an oven?**"). So a picture shows the same words as the lesson,
   * in the lesson's language.
   */
  example(n: number): string {
    const step = this.step(n);
    const inline = [...step.text.matchAll(/\*\*([^*]+)\*\*/g)].map((m) => m[1]!.trim()).filter((b) => b.split(/\s+/).length >= 3);
    const line = step.prompt?.replace(/\s+/g, ' ').trim() || exampleLine(step.text) || inline.at(-1);
    if (!line) throw new Error(`capture: step ${n} of ${this.lessonId} has no example line (prompt:, or a paragraph in **bold**)`);
    return line;
  }

  /** Caption text: the sentence of step n that names the button in bold, else the step title. */
  sentence(n: number, buttonWord: string): string {
    const hit = sentenceWith(this.step(n).text, buttonWord);
    if (!hit) this.notes.push(`step ${n} has no sentence with **${buttonWord}**; the caption uses its title`);
    return hit ?? plain(this.step(n).title);
  }

  // ---- pages -------------------------------------------------------------------------------

  url(path = ''): string {
    return this.base + path;
  }

  /** A page in this capture's language: pageUrl() = home, pageUrl('lessons'). The default language has no /<code>/. */
  pageUrl(...parts: (string | number)[]): string {
    return this.url(localePath({ basePath: '', defaultLocale: this.options.defaultLocale }, this.lang, ...parts));
  }

  /**
   * Address of the backend this copy of the site talks to ('' when saving progress is off). Nobody
   * listens there: a script answers the requests itself with page.route(`${cap.backend}/**`, …).
   */
  get backend(): string {
    return this.options.backend ?? '';
  }

  /**
   * Our lesson: lessonUrl() = cover, lessonUrl(3) = step 3, lessonUrl('done'). A lesson with steps
   * per device has its player on the device's address: lessonUrl(4, 'iphone') = step 4 on an iPhone
   * (4 is still the step's number in the lesson, so its picture is 4.webp); without a device, its
   * step addresses only ask "Which device do you have?".
   */
  lessonUrl(step?: number | string, device?: string): string {
    return this.pageUrl('lessons', this.lessonId, ...(device ? [device] : []), ...(step === undefined ? [] : [step]));
  }

  private contextOptions(motion: boolean, browserBar = false, zoom = 1) {
    const base = browserBar ? UNDER_BAR : VIEWPORT;
    return {
      // Zoomed like the browser's own zoom: a smaller page drawn with more dots, same picture size.
      viewport: { width: Math.round(base.width / zoom), height: Math.round(base.height / zoom) },
      deviceScaleFactor: SCALE * zoom,
      colorScheme: 'light' as const,
      locale: this.lang,
      reducedMotion: motion ? ('no-preference' as const) : ('reduce' as const),
      // Annotations and the font are injected into the page; another company's CSP would block them.
      bypassCSP: true,
    };
  }

  /**
   * A fresh browser tab: light theme, the lesson's language, empty progress. `browserBar: true`
   * when every picture of this tab is shown under a browser bar (shot(…, { browser })): the page
   * then has the lower height from the start and is never resized under a running app. `zoom`
   * (for example 1.25) shows the page enlarged, as the browser's own zoom does, for a page whose
   * words would be too small to read in a picture; marks keep their size.
   */
  async page({ motion = false, browserBar = false, zoom = 1 } = {}): Promise<Page> {
    const ctx = await this.browser.newContext(this.contextOptions(motion, browserBar, zoom));
    await this.withoutBrand(ctx);
    this.contexts.push(ctx);
    const page = await ctx.newPage();
    this.zooms.set(page, zoom);
    return page;
  }

  /**
   * Pictures of this website never show its name or logo (the header's [data-brand]): the template
   * language's pictures go to every fork, which has a name and logo of its own (finding 13 of the
   * 2026-12-20 review: the Spanish fork's tour said "Simple Steps"). On our own pages they are
   * hidden, their place kept, so the rest of the header (Home, Lessons, My progress) stays where
   * the learner sees it. The footer's contact (the operator's email) goes the same way: a step
   * scrolled to its end showed it (outside review of clarity round 4, lesson 0 step 3). Other
   * companies' pages are left as they are.
   */
  private async withoutBrand(ctx: BrowserContext): Promise<void> {
    await ctx.addInitScript(
      ({ own, rule }) => {
        if (location.origin !== own) return;
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(rule);
        document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
      },
      { own: new URL(this.base).origin, rule: `${BRAND}, ${OPERATOR} { visibility: hidden !important; }` },
    );
  }

  /**
   * A tab of Google Chrome itself (not the Chromium every other capture uses), in a fresh profile
   * of its own rather than a private window. For a page that looks different elsewhere: the Chrome
   * Web Store shows "Switch to Chrome" and a greyed "Add to Chrome" in Chromium, and "not in a
   * private window" in one, while a learner in Chrome sees the blue key. Needs Google Chrome
   * installed (Playwright's channel "chrome": `npx playwright install chrome`) or
   * CHROME=/path/to/chrome. Same options as page(); the profile is deleted at close().
   */
  async chromePage({ browserBar = false, zoom = 1 } = {}): Promise<Page> {
    const dir = mkdtempSync(join(tmpdir(), 'capture-chrome-'));
    this.profiles.push(dir);
    const exe = process.env.CHROME;
    const ctx = await chromium
      .launchPersistentContext(dir, {
        ...(exe ? { executablePath: exe } : { channel: 'chrome' }),
        ...this.contextOptions(false, browserBar, zoom),
      })
      .catch((err: unknown) => {
        throw new Error(
          `capture: Google Chrome did not start (${String(err).split('\n')[0]}). Install it (npx playwright install chrome) or set CHROME=/path/to/chrome`,
        );
      });
    await this.withoutBrand(ctx);
    this.contexts.push(ctx);
    const page = ctx.pages()[0] ?? (await ctx.newPage());
    this.zooms.set(page, zoom);
    return page;
  }

  /**
   * Answer requests for some files with a stand-in file. Used so a screenshot of a lesson step
   * does not show an older screenshot of itself (shots of lesson 0 show its wordless drawings).
   */
  async standIn(page: Page, pattern: RegExp, file: (match: RegExpMatchArray) => string): Promise<void> {
    await page.route(pattern, (route) => {
      const m = new URL(route.request().url()).pathname.match(pattern);
      if (!m) return route.continue();
      const path = file(m);
      return route.fulfill({ path, contentType: path.endsWith('.svg') ? 'image/svg+xml' : undefined });
    });
  }

  // ---- output ------------------------------------------------------------------------------

  private outDir(thirdParty?: ThirdParty): string {
    const dir = thirdParty ? `public/third-party/${this.lang}/${this.lessonId}` : `public/media/${this.lang}/${this.lessonId}`;
    mkdirSync(dir, { recursive: true });
    return dir;
  }

  private write(path: string, data: Buffer | string, note = ''): void {
    writeFileSync(path, data);
    const size = typeof data === 'string' ? Buffer.byteLength(data) : data.length;
    this.written.push(`${path} (${Math.round(size / 1024)} KB${note})`);
  }

  private license(path: string, tp: ThirdParty, framed = false, zoom = 1): void {
    // REUSE-IgnoreStart
    const text = [
      `SPDX-FileCopyrightText: ${tp.owner} (${tp.product}), captured ${this.options.today}`,
      'SPDX-License-Identifier: LicenseRef-Quotation',
      '',
      'Used under the quotation exception (EU Directive 2001/29/EC Art. 5(3)(d) and national law) to explain',
      'a lesson step. Not covered by the MIT licence or CC BY 4.0. Only arrows, rings and numbers were added;',
      ...(framed ? ['the plain browser bar with the address above the page is a drawing of ours, not part of the page;'] : []),
      ...(zoom !== 1 ? [`the page is shown enlarged (browser zoom ${Math.round(zoom * 100)} %);`] : []),
      'test data only. See public/third-party/NOTICE.txt.',
      '',
    ].join('\n');
    // REUSE-IgnoreEnd
    writeFileSync(`${path}.license`, text);
  }

  /** Where a picture of this lesson would be: ours first, then another company's. */
  private places(name: string): string[] {
    return [`public/media/${this.lang}/${this.lessonId}/${name}.webp`, `public/third-party/${this.lang}/${this.lessonId}/${name}.webp`];
  }

  /**
   * A step has one picture: when a real one is saved, an older "picture coming" card of the same
   * name (and its mark), or a copy in the other folder, goes away. `numbers`: the numbers on its
   * badges, kept in capture/picture-numbers.json.
   */
  private async savePicture(
    png: Buffer,
    name: string,
    thirdParty?: ThirdParty,
    placeholder = false,
    framed = false,
    zoom = 1,
    numbers: number[] = [],
  ): Promise<string> {
    const path = join(this.outDir(thirdParty), `${name}.webp`);
    for (const old of this.places(name)) {
      keepSiteWords(old.replace(/^public\//, ''), []);
      rmSync(`${old}${PLACEHOLDER_MARK}`, { force: true });
      if (old !== path) for (const file of [old, `${old}.license`]) rmSync(file, { force: true });
    }
    this.keepNumbers(path, numbers, this.places(name));
    const { data, quality } = await toWebp(this.browser, png);
    this.write(path, data, `, quality ${quality}`);
    if (thirdParty) this.license(path, thirdParty, framed, zoom);
    else rmSync(`${path}.license`, { force: true });
    if (placeholder)
      writeFileSync(`${path}${PLACEHOLDER_MARK}`, `Not a real picture yet: run the capture again or make it by hand (capture/manual/).\n`);
    return path;
  }

  /** Write the numbers on a picture's badges to capture/picture-numbers.json (none: its line goes). */
  private keepNumbers(path: string, numbers: number[], places: string[]): void {
    const file = readNumbers();
    const key = (p: string) => p.replace(/^public\//, '');
    for (const p of places) delete file.pictures[key(p)];
    if (numbers.length) file.pictures[key(path)] = [...new Set(numbers)].sort((a, b) => a - b);
    const pictures = Object.fromEntries(Object.entries(file.pictures).sort(([a], [b]) => a.localeCompare(b)));
    writeFileSync(NUMBERS_FILE, `${JSON.stringify({ about: file.about, pictures }, null, 2)}\n`);
  }

  /** Inject the site font into a page that is not ours (for the numbers on badges). */
  async useSiteFont(page: Page): Promise<void> {
    await page.addStyleTag({ content: fontFace(FAMILY) });
    await page.evaluate(() => document.fonts.ready);
  }

  /**
   * Draw marks, screenshot the screen, save as WebP. A step picture shows where to look, so a
   * picture without any mark is refused (`unmarked: true` for the rare one that only shows a result).
   */
  async shot(
    page: Page,
    name: string,
    marks: Mark[] = [],
    {
      thirdParty,
      scroll = 'center',
      browser,
      unmarked = false,
      area,
    }: {
      thirdParty?: ThirdParty;
      /** Default: the first mark in the middle. false: leave the page as it is. */
      scroll?: false | 'center' | { to: Locator; block: 'start' | 'center' | 'end' };
      /** Show the page under a plain browser bar with this address. */
      browser?: BrowserBar;
      unmarked?: boolean;
      /** Only this part of the screen, in CSS pixels: a phone shows a narrow picture whole, bigger. */
      area?: { x: number; y: number; width: number; height: number };
    } = {},
  ): Promise<string> {
    if (!marks.length && !browser?.mark && !unmarked)
      throw new Error(`capture: picture ${name} has no mark; a step picture shows where to look or press (docs/CAPTURE.md)`);
    if (thirdParty) await this.useSiteFont(page);
    // The bar takes its height from the page, so a picture is the same size with or without it.
    const zoom = this.zooms.get(page) ?? 1;
    const under = { width: Math.round(UNDER_BAR.width / zoom), height: Math.round(UNDER_BAR.height / zoom) };
    const before = page.viewportSize();
    const resize = browser && before?.height !== under.height;
    if (resize) {
      await page.setViewportSize(under);
      await page.waitForTimeout(400); // the page lays itself out again
    }
    if (scroll === 'center' && marks[0]) await bringIntoView(marks[0].target);
    else if (scroll && scroll !== 'center') await bringIntoView(scroll.to, scroll.block);
    await page.evaluate(() => document.fonts.ready);
    const siteWords = thirdParty ? [] : await this.siteWordsOnScreen(page);
    await drawMarks(page, marks, this.colors, FONT, zoom);
    let png = await page.screenshot({ animations: 'disabled', caret: 'hide', clip: area });
    await clearMarks(page);
    if (resize && before) await page.setViewportSize(before);
    if (browser) png = await this.underBrowserBar(png, browser);
    const barMark = typeof browser?.mark === 'object' ? browser.mark.badge : undefined;
    const numbers = [...marks.map((m) => m.badge), barMark].filter((n): n is number => n !== undefined);
    const path = await this.savePicture(png, name, thirdParty, false, Boolean(browser), zoom, numbers);
    keepSiteWords(path.replace(/^public\//, ''), siteWords);
    return path;
  }

  /**
   * The site's own name and address in the text on screen (not in the header: withoutBrand hides
   * it). A picture that shows them is kept in capture/site-words.json: a site with another name
   * must take it again (tests/e2e/capture-fresh.spec.ts).
   */
  private async siteWordsOnScreen(page: Page): Promise<string[]> {
    const words = this.options.siteWords ?? [];
    if (!words.length) return [];
    return page.evaluate((words) => {
      const seen = new Set<string>();
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent ?? '';
        const hits = words.filter((w) => text.includes(w) && !seen.has(w));
        const box = node.parentElement;
        if (!hits.length || !box?.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        const onScreen = [...range.getClientRects()].some(
          (r) => r.width > 0 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth,
        );
        if (onScreen) for (const w of hits) seen.add(w);
      }
      return [...seen];
    }, words);
  }

  /** The screenshot under a plain browser bar that shows the address (and, if asked, a mark on it). */
  private async underBrowserBar(png: Buffer, bar: BrowserBar): Promise<Buffer> {
    const ctx = await this.browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: SCALE });
    try {
      const frame = await ctx.newPage();
      await frame.setContent(browserBarHtml(png, { address: bar.address, lang: this.lang, colors: this.colors, family: FAMILY }));
      await frame.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((img) => img.decode())]));
      if (bar.mark) {
        // The ring hugs the address field: the bar is only a little taller than the field.
        const mark = bar.mark === true ? {} : bar.mark;
        await drawMarks(frame, [{ pad: 2, ...mark, target: frame.locator('[data-address]') }], this.colors, FONT);
      }
      return await frame.screenshot();
    } finally {
      await ctx.close();
    }
  }

  /**
   * "Picture coming soon" in this language, same size as a capture, under public/media/, with a
   * mark file next to it (<name>.webp.placeholder) so the lesson checks know it is not a real
   * picture. A real picture of that name (made by a person, or by an earlier run) is kept.
   */
  async placeholder(name: string, why: string): Promise<string> {
    const real = this.places(name).find((p) => existsSync(p) && !existsSync(`${p}${PLACEHOLDER_MARK}`));
    if (real) {
      this.notes.push(`${name}: kept ${real} (${why})`);
      return real;
    }
    const png = await placeholderPng(this.browser, {
      title: this.t('capture.pictureComing'),
      hint: this.t('capture.pictureComingHint'),
      lang: this.lang,
      colors: this.colors,
      family: FAMILY,
    });
    const path = await this.savePicture(png, name, undefined, true);
    const src = this.steps[Number(name) - 1]?.image?.src;
    const wanted = path.replace(/^public\//, '');
    this.notes.push(
      `${name}: placeholder (${why})${src && src !== wanted ? `; the lesson points at ${src}: change it to ${wanted} and drop its credit: line` : ''}`,
    );
    return path;
  }

  /**
   * Record a short clip (≤ 30 s). The script calls rec.start() when the first screen is ready,
   * then rec.scene(caption, actions) for each part. Writes <name>.mp4/.webm/.vtt/-poster.webp.
   */
  async clip(name: string, script: (rec: Recorder) => Promise<void>): Promise<void> {
    if (!this.options.video) {
      this.notes.push(`${name}: clip skipped (--no-video)`);
      return;
    }
    ffmpegPath(); // fail early, before recording
    const tmp = mkdtempSync(join(tmpdir(), 'capture-'));
    try {
      const size = { width: VIEWPORT.width * SCALE, height: VIEWPORT.height * SCALE };
      const ctx = await this.browser.newContext(this.contextOptions(true));
      await this.withoutBrand(ctx);
      const page = await ctx.newPage();
      const cast = new Screencast(tmp);
      await cast.start(page, size);
      const rec = new Recorder(this, page);
      await script(rec);
      await page.waitForTimeout(700);
      const end = Date.now() / 1000;
      await cast.stop();
      await ctx.close();
      const from = rec.startedAt ?? cast.frames[0]?.t ?? end;
      const seconds = end - from;
      if (seconds > CLIP_MAX_SECONDS) throw new Error(`capture: clip ${name} is ${seconds.toFixed(1)} s, at most ${CLIP_MAX_SECONDS} s`);

      const list = join(tmp, 'frames.txt');
      writeFileSync(list, cast.concat(from, end));
      const dir = this.outDir();
      const mp4 = join(dir, `${name}.mp4`);
      const webm = join(dir, `${name}.webm`);
      const sizes = encodeClip(list, { mp4, webm, width: size.width });
      this.written.push(
        `${mp4} (${Math.round(sizes.mp4 / 1024)} KB, ${seconds.toFixed(1)} s)`,
        `${webm} (${Math.round(sizes.webm / 1024)} KB)`,
      );
      const cues = rec.cues.map((c) => ({ ...c, start: c.start - from, end: Math.min(c.end, end) - from }));
      this.write(join(dir, `${name}.vtt`), webvtt(cues));
      if (rec.posterPng) await this.savePicture(rec.posterPng, `${name}-poster`);
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  }

  async close(): Promise<void> {
    for (const ctx of this.contexts) await ctx.close().catch(() => {});
    for (const dir of this.profiles) rmSync(dir, { recursive: true, force: true });
  }
}

/** Drives one clip: scenes with captions, presses with a ring + arrow shown first. */
export class Recorder {
  readonly cues: Cue[] = [];
  startedAt?: number;
  posterPng?: Buffer;

  readonly cap: Capture;
  readonly page: Page;

  constructor(cap: Capture, page: Page) {
    this.cap = cap;
    this.page = page;
  }

  /** Seconds since 1970 (the screencast's clock). */
  now(): number {
    return Date.now() / 1000;
  }

  /** The clip starts here (everything before, like the first page load, is cut off). */
  start(): void {
    this.startedAt = this.now();
  }

  /** One part of the clip with one caption. Lasts at least as long as the caption takes to read. */
  async scene(caption: string, actions: () => Promise<void>): Promise<void> {
    if (this.startedAt === undefined) this.start();
    const start = this.now();
    await actions();
    const left = readingTime(caption) - (this.now() - start);
    if (left > 0) await this.page.waitForTimeout(left * 1000);
    this.cues.push({ start, end: this.now(), text: caption });
  }

  /** Point at something (ring + arrow), wait so it can be seen, then press it. */
  async press(target: Locator, { hold = 1600, click }: { hold?: number; click?: Locator } = {}): Promise<void> {
    await bringIntoView(target);
    await this.page.waitForTimeout(300);
    await drawMarks(this.page, [{ target, arrow: true }], this.cap.colors, FONT);
    if (!this.posterPng) this.posterPng = await this.page.screenshot();
    await this.page.waitForTimeout(hold);
    await clearMarks(this.page);
    await (click ?? target).click();
    await this.page.waitForLoadState('load');
    await this.page.waitForTimeout(900);
  }

  async pause(ms: number): Promise<void> {
    await this.page.waitForTimeout(ms);
  }
}
