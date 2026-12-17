/**
 * Lesson 0's pictures show this site's own player and home. A capture run keeps a fingerprint of
 * the pages it photographed (capture/lib/fingerprint.ts); when the build's pages differ, the
 * pictures show old keys or old words (review round 3: step 3 still had the keys from before
 * "I did it, next"). A language whose lesson 0 has no pictures of its own, or no steps yet, is skipped.
 */
import { existsSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { fingerprintsOf, readFingerprints, SHOWN_LESSON } from '../../capture/lib/fingerprint';
import { config } from './helpers';

test('lesson 0 pictures: taken from the pages as they are built now', async () => {
  test.skip(test.info().project.name !== 'desktop', 'reads the build only: once is enough');
  const kept = readFingerprints().languages;
  const stale: string[] = [];
  for (const lang of config.locales) {
    if (!existsSync(`public/media/${lang}/${SHOWN_LESSON}/1.webp`)) continue;
    const now = fingerprintsOf('dist', lang, config.defaultLocale);
    if (!now) continue;
    const pages = Object.keys(now).filter((page) => kept[lang]?.[page] !== now[page]);
    if (pages.length) {
      stale.push(`${lang}: pages ${pages.join(', ')} changed: run npm run capture -- --lesson ${SHOWN_LESSON} --lang ${lang}`);
    }
  }
  expect(stale, 'lesson 0 shows this site: retake its pictures after a change to the player, home or its text').toEqual([]);
});
