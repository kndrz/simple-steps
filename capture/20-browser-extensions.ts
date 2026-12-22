/**
 * Lesson 20, "Browser extensions: add one safely": steps 3 to 5 are real pages of the Chrome Web
 * Store as a visitor sees them without signing in, in the lesson's language: the front page, and
 * the page of one extension (who made it, its stars and number of users). The script declines the
 * cookie page (as a visitor would) and only looks: it never presses "Add to Chrome" and installs
 * nothing.
 *
 * The pictures are taken in Google Chrome itself (cap.chromePage(): Google Chrome installed, or
 * CHROME=/path/to/chrome), as the learner sees the store: in Chromium it shows a "Switch to Chrome"
 * banner and a greyed "Add to Chrome". Without Chrome the steps get "picture coming" cards, which
 * never replace a real picture.
 *
 * The other steps show drawings shared by every language (public/media/shared/browser/): ideas,
 * and the browser's own windows and menus (the list of extensions, the window that says what an
 * extension may see), which are no web pages and out of a script's reach.
 *
 * Any language: the browser and `hl=` follow --lang; things are found by the store's own
 * structure (the heading, the link to the reviews), never by their words. The one exception is the
 * key that declines cookies: its words come from the lesson's own locales (meta.cookieWindows).
 *
 * Output: public/third-party/<lang>/20-browser-extensions/<step>.webp (+ .license per file).
 */
import type { Page } from '@playwright/test';
import type { Capture, ThirdParty } from './lib/session.ts';

const store: ThirdParty = { owner: 'Google LLC', product: 'Chrome Web Store' };
const ADDRESS = 'chromewebstore.google.com';
/** The example: a translator offered by the store's owner itself, so no other company is singled out. */
const EXTENSION = 'aapbdbdomjkkjkaonfhkkikfgjllcleb';
const TIMEOUT = 20_000;

const reachable = ['3', '4', '5'] as const;

export default async function capture(cap: Capture) {
  let blocked = '';
  const page = await cap.chromePage({ browserBar: true }).catch((err: unknown) => {
    blocked = String(err instanceof Error ? err.message : err);
    return undefined;
  });
  if (!page) {
    for (const name of reachable) await cap.placeholder(name, blocked);
    return;
  }
  const hl = encodeURIComponent(cap.lang);
  // "chromewebstore.google.com = Reject all": the words on Google's cookie page in this language.
  const decline = cap
    .t('meta.cookieWindows')
    .split(',')
    .map((pair) => pair.split('=').map((part) => part.trim()))
    .find(([host]) => host === ADDRESS)?.[1];

  /** Open a page of the store; the first visit goes through Google's cookie page: decline. */
  const open = async (p: Page, path: string, ready: string) => {
    await p.goto(`https://${ADDRESS}/${path}?hl=${hl}`);
    if (new URL(p.url()).hostname.startsWith('consent.')) {
      if (!decline) throw new Error(`no words for ${ADDRESS} in meta.cookieWindows (locales/${cap.lang}.json)`);
      // The page holds each key twice (a wide and a narrow layout): press the one in sight.
      await p.getByRole('button', { name: decline, exact: true }).filter({ visible: true }).first().click();
      await p.waitForURL((url) => url.hostname === ADDRESS, { timeout: TIMEOUT });
    }
    await p.locator(ready).first().waitFor({ timeout: TIMEOUT });
    await p.waitForLoadState('load');
    await p.waitForTimeout(1500); // pictures of the page arrive
  };
  // The part of an extension's page with its name; the store marks nothing with stable names, so by structure.
  const head = page.locator('section:has(h1)').last();
  const reviews = head.locator('a[href$="/reviews"]').first();

  const steps: Record<(typeof reachable)[number], () => Promise<void>> = {
    // 3. The address typed, the store's front page open.
    '3': async () => {
      await open(page, '', '[role="tab"]');
      await cap.shot(page, '3', [], { thirdParty: store, scroll: false, browser: { address: ADDRESS, mark: true } });
    },
    // 4. One extension's page: under its name, who offers it (the first link with words there) and the store's badge next to it.
    '4': async () => {
      await open(page, `detail/${EXTENSION}`, 'h1');
      const maker = head.locator('a:visible').filter({ hasNotText: /^$/ }).first().locator('xpath=..');
      await cap.shot(page, '4', [{ target: maker, arrow: 'bottom', pad: 4 }], {
        thirdParty: store,
        scroll: false,
        browser: { address: ADDRESS },
      });
    },
    // 5. The same page: stars and number of users (ring), and the line under the stars that opens the reviews (arrow).
    '5': async () => {
      const numbers = reviews.locator('xpath=../..');
      await cap.shot(
        page,
        '5',
        [
          { target: numbers, pad: 4 },
          { target: reviews, ring: false, arrow: 'bottom', pad: 0 },
        ],
        { thirdParty: store, scroll: false, browser: { address: ADDRESS } },
      );
    },
  };

  for (const name of reachable) {
    if (!blocked) {
      try {
        await steps[name]();
        continue;
      } catch (err) {
        blocked = `the store did not open for the script at step ${name} (${String(err).split('\n')[0]}); run it again later, never work around a check (capture/manual/README.md)`;
      }
    }
    await cap.placeholder(name, blocked);
  }
}
