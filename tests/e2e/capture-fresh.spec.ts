/**
 * Lesson 0's pictures show this site's own player and home. A capture run keeps a fingerprint of
 * the pages it photographed (capture/lib/fingerprint.ts); when the build's pages differ, the
 * pictures show old keys or old words (review round 3: step 3 still had the keys from before
 * "I did it, next").
 *
 * The pictures checked are the ones the built pages show, in the language they show them in
 * (finding 13 of the 2026-12-20 review): a page whose lesson 0 is not translated yet shows the
 * English lesson with the English pictures, so those are compared with the English pages, never
 * with the copies `npm run new-locale` left in the new language's folder. A language whose lesson 0
 * shows no steps (its short version only) shows no pictures.
 *
 * And a picture that shows a site's own name or address (capture/site-words.json: the login email,
 * a sentence naming the site) shows this site's: every one the build publishes, shown by a page or
 * not, and every copy of it under another language's folder (found by its bytes).
 */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { fingerprintsOf, picturesShownIn, readFingerprints, SHOWN_LESSON } from '../../capture/lib/fingerprint';
import { foreignSiteWords, readSiteWords, siteWordsOf } from '../../capture/lib/site-words';
import { config } from './helpers';

test('lesson 0 pictures: taken from the pages as they are built now', async () => {
  test.skip(test.info().project.name !== 'desktop', 'reads the build only: once is enough');
  const kept = readFingerprints().languages;
  const shownBy = new Map<string, string[]>();
  for (const lang of config.locales) {
    const pictures = picturesShownIn('dist', lang, config.defaultLocale);
    if (pictures) shownBy.set(pictures, [...(shownBy.get(pictures) ?? []), lang]);
  }
  const stale: string[] = [];
  for (const [lang, on] of shownBy) {
    const where = on.length === 1 && on[0] === lang ? '' : ` (shown on the ${on.join(', ')} pages)`;
    const retake = `run npm run capture -- --lesson ${SHOWN_LESSON} --lang ${lang}`;
    const now = fingerprintsOf('dist', lang, config.defaultLocale, config.basePath);
    if (!now) {
      stale.push(`${lang}${where}: its lesson 0 pages are not built, so nothing tells whether its pictures are still right`);
      continue;
    }
    const pages = Object.keys(now).filter((page) => kept[lang]?.[page] !== now[page]);
    if (pages.length) stale.push(`${lang}${where}: pages ${pages.join(', ')} changed: ${retake}`);
  }
  expect(stale, 'lesson 0 shows this site: retake its pictures after a change to the player, home or its text').toEqual([]);
});

test("pictures that show a site's name show this site's", async () => {
  test.skip(test.info().project.name !== 'desktop', 'reads the build only: once is enough');
  // Every picture the build publishes, linked or not (the build leaves out what no page names,
  // check-dist holds it), found by its bytes: the copies `npm run new-locale` made in a new
  // language's folder show what the original shows.
  const sha = (file: string) => createHash('sha256').update(readFileSync(file)).digest('hex');
  const known = new Map<string, { picture: string; shown: string[] }>();
  for (const [picture, shown] of Object.entries(readSiteWords().pictures)) {
    if (existsSync(join('public', picture))) known.set(sha(join('public', picture)), { picture, shown });
  }
  /** The languages of the built pages that show each published file. */
  const shownOn = new Map<string, Set<string>>();
  const files = readdirSync('dist', { recursive: true }) as string[];
  for (const page of files.filter((f) => f.endsWith('.html'))) {
    const html = readFileSync(join('dist', page), 'utf8');
    const lang = html.match(/<html[^>]*\slang="([^"]+)"/)?.[1] ?? config.defaultLocale;
    for (const [path] of html.matchAll(/(?:media|third-party)\/[^"'\s()<>?#,]+/g)) {
      shownOn.set(path, (shownOn.get(path) ?? new Set()).add(lang));
    }
  }
  const wrong: string[] = [];
  for (const file of files.filter((f) => /^(media|third-party)\//.test(f) && /\.(webp|png|jpe?g|avif|gif)$/.test(f))) {
    const hit = known.get(sha(join('dist', file)));
    if (!hit) continue;
    const [, pictureLang = '', lesson = ''] = file.split('/');
    // Its folder's language, and the language of every page that shows it (an untranslated lesson
    // shows the source language's pictures on the new language's pages).
    const langs = [pictureLang, ...(shownOn.get(file) ?? [])];
    const foreign = foreignSiteWords(
      hit.shown,
      langs.flatMap((lang) => siteWordsOf(config, lang)),
    );
    if (foreign.length) {
      wrong.push(
        `dist/${file} (${hit.picture === file ? 'as captured' : `a copy of ${hit.picture}`}) shows "${foreign.join('", "')}": run npm run capture -- --lesson ${lesson} --lang ${pictureLang}, or switch off the lesson that shows it`,
      );
    }
  }
  expect(wrong, "a picture of this website shows another site's name or address").toEqual([]);
});
