/**
 * Lesson 0's pictures show this website (capture/lib/fingerprint.ts, capture/lib/session.ts).
 * Finding 13 of the 2026-12-20 review: a Spanish fork's tour still said "Simple Steps", and its
 * check compared the English copies in its own folder with pages that showed the English lesson.
 */
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { builtFile, pageFingerprint, picturesShownIn, SHOWN_LESSON, SHOWN_PAGES } from '../../capture/lib/fingerprint';
import { BRAND } from '../../capture/lib/session';
import { foreignSiteWords, siteWordsOf } from '../../capture/lib/site-words';

/** A built home page, as SiteHeader.astro and the home page write it. */
const home = ({ name = 'Simple Steps', base = '/', nav = 'Home', featured = 'Jump straight in' } = {}) =>
  `<html><body><header class="site-header">
  <a class="brand" href="${base}" data-brand><img src="${base}favicon.svg" alt="" width="44" height="44"><span>${name}</span></a>
  <nav aria-label="Main"><ul class="nav-list"><li><a href="${base}" aria-current="page">${nav}</a></li><li><a href="${base}lessons/">Lessons</a></li></ul></nav>
</header><main id="main"><p class="home-featured" data-home-featured><a class="featured-link" href="${base}lessons/05-first-ai-question/">${featured}</a></p>
<div data-home-hero><h1>Computers, phones and AI</h1><a class="button" href="${base}lessons/00-how-to-use/" data-start>Start</a></div>
<section>Everything below the first screen</section></main></body></html>`;

describe('the fingerprint of the pages lesson 0 shows', () => {
  const upstream = pageFingerprint(home(), 'home');

  it("leaves out the site's name and logo (no picture shows them) and the base path", () => {
    expect(upstream).toBeDefined();
    expect(pageFingerprint(home({ name: 'Pasos Fáciles' }), 'home')).toBe(upstream);
    expect(pageFingerprint(home({ base: '/simple-steps/' }), 'home', '/simple-steps/')).toBe(upstream);
  });

  it('changes with what picture 7 shows: the header words, the featured lesson, the start key', () => {
    expect(pageFingerprint(home({ nav: 'Start page' }), 'home')).not.toBe(upstream);
    expect(pageFingerprint(home({ featured: 'Try this first' }), 'home')).not.toBe(upstream);
    expect(pageFingerprint(home().replace('>Start<', '>Begin<'), 'home')).not.toBe(upstream);
    expect(pageFingerprint(home().replace('Everything below', 'Something else below'), 'home')).toBe(upstream);
  });

  it('a home without a header brand is no home to compare', () => {
    expect(pageFingerprint(home().replace(' data-brand', ''), 'home')).toBeUndefined();
  });
});

describe('the pictures a built language shows', () => {
  const dist = mkdtempSync(join(tmpdir(), 'fingerprint-'));
  afterAll(() => rmSync(dist, { recursive: true, force: true }));
  const page = (lang: string, defaultLocale: string, n: string, mediaLang: string) => {
    const file = builtFile(dist, lang, defaultLocale, n);
    mkdirSync(join(file, '..'), { recursive: true });
    writeFileSync(file, `<main lang="${mediaLang}"><img src="/media/${mediaLang}/${SHOWN_LESSON}/${n}.webp"></main>`);
  };

  it('a lesson 0 not translated yet shows the language it falls back to; its own copies are not shown', () => {
    for (const n of SHOWN_PAGES.filter((p) => p !== 'home')) {
      page('es', 'es', n, 'en');
      page('en', 'es', n, 'en');
    }
    expect(picturesShownIn(dist, 'es', 'es')).toBe('en');
    expect(picturesShownIn(dist, 'en', 'es')).toBe('en');
  });

  it('a lesson 0 with its short version only (no step pages) shows none', () => {
    expect(picturesShownIn(dist, 'el', 'es')).toBeUndefined();
  });
});

describe('pictures of this website never show its name or logo', () => {
  const session = readFileSync('capture/lib/session.ts', 'utf8');

  it('every browser the capture opens hides the brand on our own pages', () => {
    // New tabs of the usual Chromium, and of Google Chrome itself (chromePage: lesson 20's store).
    const opened = session.match(/await this\.browser\.newContext\(this\.contextOptions\(|\.launchPersistentContext\(/g) ?? [];
    const hidden = session.match(/await this\.withoutBrand\(ctx\);/g) ?? [];
    expect(opened.length).toBeGreaterThan(0);
    expect(hidden.length).toBe(opened.length);
    expect(session).toContain('visibility: hidden !important');
  });

  it("the header's name and logo carry the mark the capture hides", () => {
    const header = readFileSync('src/components/SiteHeader.astro', 'utf8');
    const brand = header.match(/<a\b[^>]*\bdata-brand\b[^>]*>([\s\S]*?)<\/a>/);
    expect(BRAND).toBe('[data-brand]');
    expect(brand?.[1]).toContain('{siteName}');
    expect(brand?.[1]).toContain("asset('favicon.svg')");
  });
});

describe("the site's words a picture shows (capture/site-words.json)", () => {
  const upstream = { url: 'https://irasmoku.lt', defaultLocale: 'lt', siteName: { lt: 'Ir aš moku', en: 'Simple Steps' } };
  const fork = { url: 'https://pasosfaciles.es', defaultLocale: 'es', siteName: { es: 'Pasos Fáciles', en: 'Pasos Fáciles' } };

  it("are the site's name in the language and its address", () => {
    expect(siteWordsOf(upstream, 'en')).toEqual(['Simple Steps', 'irasmoku.lt']);
    expect(siteWordsOf(upstream, 'de')).toEqual(['Ir aš moku', 'irasmoku.lt']);
  });

  it("the operator's email counts too: a fork's pictures must not show upstream's contact (outside review of clarity round 4, lesson 0 step 3)", () => {
    const withOperator = { ...upstream, operator: { email: 'someone@example.org' } };
    expect(siteWordsOf(withOperator, 'en')).toEqual(['Simple Steps', 'irasmoku.lt', 'someone@example.org']);
    expect(foreignSiteWords(['someone@example.org'], siteWordsOf({ ...fork, operator: { email: 'otro@example.org' } }, 'en'))).toEqual([
      'someone@example.org',
    ]);
  });

  it('a name of two characters counts too: a rename from 學習 to 入門 is seen', () => {
    const before = { url: 'https://xuexi.example', defaultLocale: 'zh-Hant', siteName: { 'zh-Hant': '學習' } };
    const after = { ...before, siteName: { 'zh-Hant': '入門' } };
    expect(siteWordsOf(before, 'zh-Hant')).toEqual(['學習', 'xuexi.example']);
    expect(foreignSiteWords(['學習'], siteWordsOf(after, 'zh-Hant'))).toEqual(['學習']);
  });

  it("a picture taken on upstream's site has foreign words on a fork's, none on upstream's", () => {
    const shown = ['Simple Steps', 'irasmoku.lt'];
    expect(foreignSiteWords(shown, siteWordsOf(upstream, 'en'))).toEqual([]);
    expect(foreignSiteWords(shown, siteWordsOf(fork, 'en'))).toEqual(shown);
    expect(foreignSiteWords([], siteWordsOf(fork, 'en'))).toEqual([]);
  });

  it('a capture looks for them on screen before it draws its marks, and keeps them per picture', () => {
    const session = readFileSync('capture/lib/session.ts', 'utf8');
    const run = readFileSync('capture/run.ts', 'utf8');
    expect(session.indexOf('await this.siteWordsOnScreen(page)')).toBeGreaterThan(0);
    expect(session.indexOf('await this.siteWordsOnScreen(page)')).toBeLessThan(session.indexOf('await drawMarks('));
    expect(session).toMatch(/keepSiteWords\(path\.replace\(\/\^public\\\/\/, ''\), siteWords\)/);
    expect(run).toContain('siteWords: siteWordsOf(config, lang)');
  });
});
