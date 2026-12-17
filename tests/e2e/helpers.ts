import { existsSync, readdirSync, readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { parseConfig } from '../../src/lib/config';
import { walk } from '../../scripts/lib/scan.mjs';

export const config = parseConfig(readFileSync(process.env.SITE_CONFIG || 'site.config.yaml', 'utf8'));
export const lang: string = config.defaultLocale;
const strings = JSON.parse(readFileSync(`locales/${lang}.json`, 'utf8'));

/** UI string of the default locale (tests follow the config, so they also run on a fork). */
export function t(key: string, vars: Record<string, string | number> = {}): string {
  const raw = key.split('.').reduce((o: any, k) => o?.[k], strings) as string;
  if (typeof raw !== 'string') throw new Error(`no string ${key}`);
  return raw.replace(/\{(\w+)\}/g, (w, n) => (n in vars ? String(vars[n]) : w));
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
    .sort();
}

/** The lesson every site has: "How to use this website" (it has a picture, a video and a tick). */
export const guide = '00-how-to-use';
export const guideUrl = `lessons/${guide}/`;

/**
 * The built lesson steps that show the come-back card (src/lib/come-back.ts), by address: found in
 * dist/, so a fork's own lessons count. The first one, or null when no lesson sends the learner away.
 */
export function comeBackPages(): string[] {
  const pages: string[] = [];
  if (!existsSync('dist/lessons')) return pages;
  for (const id of readdirSync('dist/lessons').sort()) {
    for (let n = 1; existsSync(`dist/lessons/${id}/${n}/index.html`); n++) {
      if (readFileSync(`dist/lessons/${id}/${n}/index.html`, 'utf8').includes('data-come-back')) pages.push(`lessons/${id}/${n}/`);
    }
  }
  return pages;
}
export const comeBackPage = (): string | null => comeBackPages()[0] ?? null;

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
