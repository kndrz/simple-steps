/**
 * One capture run for one lesson in one language. Lesson scripts (capture/<lesson-id>.ts) get a
 * Capture and call shot() / clip() / placeholder(). Output:
 *   our own site            → public/media/<lang>/<lesson-id>/<name>.webp
 *   other companies' sites  → public/third-party/<lang>/<lesson-id>/<name>.webp + .license
 *   clips                   → <name>.mp4, <name>.webm, <name>.vtt, <name>-poster.webp
 */
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Browser, BrowserContext, Locator, Page } from '@playwright/test';
import { bringIntoView, clearMarks, drawMarks, type Mark } from './annotate.ts';
import { placeholderPng, SCALE, toWebp, VIEWPORT, fontFace } from './encode.ts';
import { plain, readingTime, sentences, sentenceWith, webvtt, type Cue } from './text.ts';
import { readLesson } from '../../scripts/lib/lessons.ts';
import { PLACEHOLDER_MARK } from '../../src/lib/lesson-check.ts';
import { localePath } from '../../src/lib/locale-path.ts';
import { lightColors, type Colors } from './tokens.ts';
import { CLIP_MAX_SECONDS, encodeClip, ffmpegPath, Screencast } from './video.ts';

type Strings = { [key: string]: string | Strings };

export interface Step {
  title: string;
  text: string;
  image?: { src: string; alt: string; credit?: string };
}

export interface ThirdParty {
  /** Who owns the interface, e.g. "Google LLC". */
  owner: string;
  /** What is shown, e.g. "Google Account sign-up page". */
  product: string;
}

const FAMILY = 'Capture Atkinson';
const FONT = `'Atkinson Hyperlegible Next Variable', '${FAMILY}', system-ui, sans-serif`;

export class Capture {
  readonly colors: Colors = lightColors();
  readonly written: string[] = [];
  readonly notes: string[] = [];
  private strings: Strings;
  private fallback: Strings;
  private steps: Step[];
  private contexts: BrowserContext[] = [];

  readonly browser: Browser;
  readonly lang: string;
  readonly lessonId: string;
  /** Address of the built site being served, ending in "/" (base path included). */
  readonly base: string;
  readonly options: { video: boolean; today: string; defaultLocale: string; backend?: string };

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

  /** Our lesson: lessonUrl() = cover, lessonUrl(3) = step 3, lessonUrl('done'). */
  lessonUrl(step?: number | string): string {
    return this.pageUrl('lessons', this.lessonId, ...(step === undefined ? [] : [step]));
  }

  private contextOptions(motion: boolean) {
    return {
      viewport: VIEWPORT,
      deviceScaleFactor: SCALE,
      colorScheme: 'light' as const,
      locale: this.lang,
      reducedMotion: motion ? ('no-preference' as const) : ('reduce' as const),
      // Annotations and the font are injected into the page; another company's CSP would block them.
      bypassCSP: true,
    };
  }

  /** A fresh browser tab: light theme, the lesson's language, empty progress. */
  async page({ motion = false } = {}): Promise<Page> {
    const ctx = await this.browser.newContext(this.contextOptions(motion));
    this.contexts.push(ctx);
    return ctx.newPage();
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

  private license(path: string, tp: ThirdParty): void {
    // REUSE-IgnoreStart
    const text = [
      `SPDX-FileCopyrightText: ${tp.owner} (${tp.product}), captured ${this.options.today}`,
      'SPDX-License-Identifier: LicenseRef-Quotation',
      '',
      'Used under the quotation exception (EU Directive 2001/29/EC Art. 5(3)(d) and national law) to explain',
      'a lesson step. Not covered by the MIT licence or CC BY 4.0. Only arrows, rings and numbers were added;',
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
   * name (and its mark), or a copy in the other folder, goes away.
   */
  private async savePicture(png: Buffer, name: string, thirdParty?: ThirdParty, placeholder = false): Promise<string> {
    const path = join(this.outDir(thirdParty), `${name}.webp`);
    for (const old of this.places(name)) {
      rmSync(`${old}${PLACEHOLDER_MARK}`, { force: true });
      if (old !== path) for (const file of [old, `${old}.license`]) rmSync(file, { force: true });
    }
    const { data, quality } = await toWebp(this.browser, png);
    this.write(path, data, `, quality ${quality}`);
    if (thirdParty) this.license(path, thirdParty);
    else rmSync(`${path}.license`, { force: true });
    if (placeholder)
      writeFileSync(`${path}${PLACEHOLDER_MARK}`, `Not a real picture yet: capture/manual/${this.lessonId}.md says what it must show.\n`);
    return path;
  }

  /** Inject the site font into a page that is not ours (for the numbers on badges). */
  async useSiteFont(page: Page): Promise<void> {
    await page.addStyleTag({ content: fontFace(FAMILY) });
    await page.evaluate(() => document.fonts.ready);
  }

  /** Draw marks, screenshot the screen, save as WebP. */
  async shot(
    page: Page,
    name: string,
    marks: Mark[] = [],
    {
      thirdParty,
      scroll = 'center',
    }: {
      thirdParty?: ThirdParty;
      /** Default: the first mark in the middle. false: leave the page as it is. */
      scroll?: false | 'center' | { to: Locator; block: 'start' | 'center' | 'end' };
    } = {},
  ): Promise<string> {
    if (thirdParty) await this.useSiteFont(page);
    if (scroll === 'center' && marks[0]) await bringIntoView(marks[0].target);
    else if (scroll && scroll !== 'center') await bringIntoView(scroll.to, scroll.block);
    await page.evaluate(() => document.fonts.ready);
    await drawMarks(page, marks, this.colors, FONT);
    const png = await page.screenshot({ animations: 'disabled', caret: 'hide' });
    await clearMarks(page);
    return this.savePicture(png, name, thirdParty);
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

  /** One "picture coming" card per step a script cannot reach (capture/manual/<lesson>.md lists them). */
  async placeholders(names: string[], why: string): Promise<void> {
    for (const name of names) await this.placeholder(name, why);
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
