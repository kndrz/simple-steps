/**
 * Lesson 0's pictures and clip show this site's own lesson player and home. When the player changes
 * (its words, its keys, its stones) or lesson 0's text does, those pictures are old: the learner is
 * told about keys that look different (review round 3). So a capture run of lesson 0 keeps a
 * fingerprint of the pages it photographed, per language, in capture/ui-fingerprint.json, and
 * tests/e2e/capture-fresh.spec.ts compares it with the build: "run npm run capture …" when they differ.
 *
 * A fingerprint is a hash of what the page says and how it is built (the player's top bar and
 * <main>; on home, the site's header, the featured lesson and the part with the start key), read
 * from the built HTML: scripts, styles, the step's own picture, the site's name and logo (no
 * picture shows them, capture/lib/session.ts › withoutBrand), Astro's scoping marks, the hashed
 * file names of _astro/ and the base path are left out, so a rebuild alone changes nothing, nor
 * does a fork's own name or address.
 *
 * A page that shows a lesson not translated yet shows the pictures of the language it falls back
 * to (picturesShownIn): those are checked against that language's own pages.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { localePath } from '../../src/lib/locale-path.ts';

export const FINGERPRINT_FILE = 'capture/ui-fingerprint.json';
/** The lesson whose pictures show this site itself. */
export const SHOWN_LESSON = '00-how-to-use';
/** The pages its pictures and clip show (capture/00-how-to-use.ts): steps by number, and home. */
export const SHOWN_PAGES = ['1', '2', '3', '4', '6', 'home'] as const;

export interface FingerprintFile {
  about: string;
  lesson: string;
  /** Language → page → fingerprint. */
  languages: Record<string, Record<string, string>>;
}

const ABOUT =
  'What the pages in the pictures of lesson 0 looked like when they were captured (capture/lib/fingerprint.ts). Written by npm run capture; tests/e2e/capture-fresh.spec.ts compares it with the build.';

/** The element that starts where `start` matches, up to its own closing tag (nested ones counted). */
function element(html: string, start: RegExp, tag: string): string | undefined {
  const at = html.search(start);
  if (at < 0) return undefined;
  const tags = new RegExp(`<${tag}\\b|</${tag}>`, 'g');
  tags.lastIndex = at;
  let depth = 0;
  for (let m = tags.exec(html); m; m = tags.exec(html)) {
    depth += m[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return html.slice(at, m.index + m[0].length);
  }
  return undefined;
}

/**
 * The page as the fingerprint reads it. The step's own picture is left out: in lesson 0's pictures
 * it is a stand-in drawing, and its crop window follows the marks found in the new pictures
 * (capture/picture-marks.json), so it would never settle.
 */
export function normalize(part: string): string {
  return part
    .replace(/<script\b[\s\S]*?<\/script>/g, '')
    .replace(/<style\b[\s\S]*?<\/style>/g, '')
    .replace(/<link\b[^>]*>/g, '') // a page fetched ahead (Player.astro): nothing a picture shows
    .replace(/<figure class="step-figure"[\s\S]*?<\/figure>/g, '<figure></figure>')
    .replace(/\sdata-astro-cid-[a-z0-9]+(="[^"]*")?/g, '')
    .replace(/\/_astro\/[^"'\s)]+/g, '/_astro/*')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The site's header as pictures show it: without its name and logo ([data-brand]). */
function headerWithoutBrand(html: string): string | undefined {
  const header = element(html, /<header\b[^>]*\bclass="site-header"/, 'header');
  const brand = header && element(header, /<a\b[^>]*\sdata-brand\b/, 'a');
  return header && brand ? header.replace(brand, '') : undefined;
}

/**
 * The fingerprint of one built page (its HTML), or undefined when the page lacks the parts.
 * `basePath`: the site's (site.config.yaml), left out of its addresses.
 */
export function pageFingerprint(html: string, page: string, basePath = '/'): string | undefined {
  const parts =
    page === 'home'
      ? [
          headerWithoutBrand(html),
          element(html, /<p\b[^>]*\bdata-home-featured\b/, 'p') ?? '',
          element(html, /<div\b[^>]*\bdata-home-hero\b/, 'div'),
        ]
      : [element(html, /<header\b[^>]*\bclass="player-bar"/, 'header'), element(html, /<main\b/, 'main')];
  if (parts.some((p) => p === undefined)) return undefined;
  const atRoot = (part: string) => (basePath === '/' ? part : part.split(`"${basePath}`).join('"/'));
  return createHash('sha256')
    .update(parts.map((p) => normalize(atRoot(p ?? ''))).join('\n'))
    .digest('hex')
    .slice(0, 16);
}

/** The built file of a page of lesson 0 (or home) in one language, under `dist`. */
export function builtFile(dist: string, lang: string, defaultLocale: string, page: string): string {
  const path =
    page === 'home'
      ? localePath({ basePath: '', defaultLocale }, lang)
      : localePath({ basePath: '', defaultLocale }, lang, 'lessons', SHOWN_LESSON, page);
  return join(dist, path, 'index.html');
}

/** Every shown page of one language, from the build; undefined when the lesson has no step pages (a draft). */
export function fingerprintsOf(dist: string, lang: string, defaultLocale: string, basePath = '/'): Record<string, string> | undefined {
  const out: Record<string, string> = {};
  for (const page of SHOWN_PAGES) {
    const file = builtFile(dist, lang, defaultLocale, page);
    if (!existsSync(file)) return undefined;
    const print = pageFingerprint(readFileSync(file, 'utf8'), page, basePath);
    if (print === undefined) return undefined;
    out[page] = print;
  }
  return out;
}

/**
 * The language whose lesson-0 pictures a built language shows (media/<that>/00-how-to-use/): its
 * own, or, while its lesson 0 is not translated yet, the language the lesson falls back to.
 * Undefined when its lesson 0 shows no steps (only its short version).
 */
export function picturesShownIn(dist: string, lang: string, defaultLocale: string): string | undefined {
  const shown = new Set<string>();
  for (const page of SHOWN_PAGES.filter((p) => p !== 'home')) {
    const file = builtFile(dist, lang, defaultLocale, page);
    if (!existsSync(file)) return undefined;
    for (const m of readFileSync(file, 'utf8').matchAll(new RegExp(`/media/([^/"\\s]+)/${SHOWN_LESSON}/\\d+(?:-poster)?\\.webp`, 'g'))) {
      if (m[1]) shown.add(m[1]);
    }
  }
  if (shown.size > 1) throw new Error(`lesson 0 in ${lang} shows the pictures of ${[...shown].join(' and ')} at once`);
  return [...shown][0];
}

export function readFingerprints(root = '.'): FingerprintFile {
  const file = join(root, FINGERPRINT_FILE);
  const data = existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as Partial<FingerprintFile>) : {};
  return { about: ABOUT, lesson: SHOWN_LESSON, languages: data.languages ?? {} };
}

/** After a capture of lesson 0: keep what its pages looked like. */
export function keepFingerprints(dist: string, lang: string, defaultLocale: string, basePath = '/'): void {
  const prints = fingerprintsOf(dist, lang, defaultLocale, basePath);
  if (!prints) return;
  const file = readFingerprints();
  const languages = Object.fromEntries(Object.entries({ ...file.languages, [lang]: prints }).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(FINGERPRINT_FILE, `${JSON.stringify({ ...file, languages }, null, 2)}\n`);
}
