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
 * a sentence naming the site) shows this site's, wherever a built page shows it.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { fingerprintsOf, picturesShownIn, readFingerprints, SHOWN_LESSON } from '../../capture/lib/fingerprint';
import { foreignSiteWords, readSiteWords, siteWordsOf } from '../../capture/lib/site-words';
import { localePath } from '../../src/lib/locale-path';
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
  /** Every built page of one lesson, in every language of the site (its steps, devices, end). */
  const pagesOf = (lesson: string) =>
    config.locales.flatMap((lang) => {
      const dir = join('dist', localePath({ basePath: '', defaultLocale: config.defaultLocale }, lang, 'lessons', lesson));
      if (!existsSync(dir)) return [];
      return (readdirSync(dir, { recursive: true }) as string[])
        .filter((f) => f.endsWith('index.html'))
        .map((f) => ({ lang, html: readFileSync(join(dir, f), 'utf8') }));
    });
  const wrong: string[] = [];
  for (const [picture, shown] of Object.entries(readSiteWords().pictures)) {
    const [, pictureLang = '', lesson = ''] = picture.split('/');
    for (const { lang } of pagesOf(lesson).filter((p) => p.html.includes(`${config.basePath}${picture}`))) {
      // The page's language, or the picture's on a lesson not translated yet (it shows that lesson).
      const foreign = foreignSiteWords(shown, [...siteWordsOf(config, lang), ...siteWordsOf(config, pictureLang)]);
      if (foreign.length) {
        wrong.push(
          `${picture} shows "${foreign.join('", "')}" on the ${lang} pages: run npm run capture -- --lesson ${lesson} --lang ${pictureLang}`,
        );
        break;
      }
    }
  }
  expect(wrong, "a picture of this website shows another site's name or address").toEqual([]);
});
