/**
 * Pictures of this website that show its own name or address (finding 13 of the 2026-12-20 review:
 * a fork's pictures said "Simple Steps"). The header's name and logo are never in a picture
 * (session.ts › withoutBrand), but some pictures must show the name inside what they show: the
 * login email ("482913 is your code for Simple Steps"), a sentence of the page ("the newest
 * message from Simple Steps"). A capture run looks for the site's name and address in the text
 * on screen and keeps, per picture, the ones it saw, in capture/site-words.json.
 *
 * tests/e2e/capture-fresh.spec.ts then fails when a built page shows such a picture on a site
 * with another name or address (a fork, a renamed site): "run npm run capture -- …".
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const SITE_WORDS_FILE = 'capture/site-words.json';

export interface SiteWordsFile {
  about: string;
  /** Picture (as a step names it, "media/en/02-save-progress/5.webp") → the site's words it shows. */
  pictures: Record<string, string[]>;
}

const ABOUT =
  "The site's own name and address that a picture shows (capture/lib/site-words.ts). Written by npm run capture; tests/e2e/capture-fresh.spec.ts fails when a site with another name shows such a picture.";

/**
 * The words of a site a picture may show: its name in that language, its address without
 * https:// and its operator's email. A name of any length: in Chinese or Japanese a site's name is often two characters
 * (學習, 入門), and a rename from one to the other must be seen.
 */
export function siteWordsOf(
  config: { url: string; siteName: Record<string, string>; defaultLocale: string; operator?: { email?: string } },
  lang: string,
): string[] {
  const name = (config.siteName[lang] ?? config.siteName[config.defaultLocale] ?? '').trim();
  // The operator's email too (the footer's contact, hidden in pictures: session.ts › OPERATOR): a
  // picture that still shows it must be taken again on a fork.
  return [name, new URL(config.url).host, config.operator?.email?.trim() ?? ''].filter((w) => w.length > 0);
}

export function readSiteWords(root = '.'): SiteWordsFile {
  const file = join(root, SITE_WORDS_FILE);
  const data = existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as Partial<SiteWordsFile>) : {};
  return { about: ABOUT, pictures: data.pictures ?? {} };
}

/** After a picture is saved: keep the site's words it shows (none: its line goes). */
export function keepSiteWords(picture: string, words: string[]): void {
  const file = readSiteWords();
  delete file.pictures[picture];
  if (words.length) file.pictures[picture] = [...new Set(words)].sort();
  const pictures = Object.fromEntries(Object.entries(file.pictures).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(SITE_WORDS_FILE, `${JSON.stringify({ about: file.about, pictures }, null, 2)}\n`);
}

/**
 * The words a picture shows that are not this site's (a picture taken on another site, or before a
 * rename). Empty when it shows none, or only this site's own.
 */
export function foreignSiteWords(shown: readonly string[], own: readonly string[]): string[] {
  return shown.filter((w) => !own.includes(w));
}
