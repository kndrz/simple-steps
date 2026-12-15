/**
 * Lesson 17, "Start with Gemini": steps 1 to 5 are the real front page of gemini.google.com as a
 * visitor sees it without signing in, in the lesson's language. The script declines the cookie
 * window (as a visitor would), types the lesson's example question and stops: it never sends the
 * question, never signs in and never opens an account.
 *
 * Steps 6 to 8 (the history setting, the temporary chat, deleting a chat) need an account. They
 * show drawings of Gemini's layout, shared by every language (public/media/shared/gemini/). A
 * person may replace them with real screenshots: capture/manual/ai-providers.md.
 *
 * Any language: the browser and `hl=` follow --lang; things are found by Google's own element
 * names and by their place on the page, never by their words. If Google shows a check for robots
 * or blocks the script, it stops and leaves a "picture coming" card: never work around a check.
 *
 * Output: public/third-party/<lang>/17-gemini/<step>.webp (+ .license per file).
 */
import type { Locator, Page } from '@playwright/test';
import type { Capture, ThirdParty } from './lib/session.ts';

const gemini: ThirdParty = { owner: 'Google LLC', product: 'Gemini web page' };
const ADDRESS = 'gemini.google.com';
const TIMEOUT = 20_000;

const reachable = ['1', '2', '3', '4', '5'] as const;

export default async function capture(cap: Capture) {
  const page = await cap.page({ browserBar: true });
  const field = page.locator('[role="textbox"]').first();
  const plus = page.locator('.simplified-input-menu-container button').first();
  const microphone = page.locator('speech-dictation-mic-button button').first();
  const send = page.locator('[data-test-id="send-button-container"] button').first();
  const signIn = page.locator('.signed-out-buttons button').first();
  const shot = (name: string, marks: { target: Locator; arrow?: 'left' | 'right' | 'top' | 'bottom' }[], markAddress = false) =>
    cap.shot(page, name, marks, { thirdParty: gemini, scroll: false, browser: { address: ADDRESS, mark: markAddress } });

  /** The front page, ready: cookie window declined, the question field in view. */
  const open = async (p: Page) => {
    await p.goto(`https://${ADDRESS}/?hl=${encodeURIComponent(cap.lang)}`);
    await field.waitFor({ timeout: TIMEOUT });
    // Google asks every visitor about cookies first. Decline, as the privacy lessons advise.
    const decline = p.locator('[data-test-id="reject-button"]');
    if (
      await decline
        .waitFor({ timeout: 6000 })
        .then(() => true)
        .catch(() => false)
    ) {
      await decline.click();
      await p.locator('[role="dialog"]').first().waitFor({ state: 'detached', timeout: TIMEOUT });
    }
    // The top line (menu, name) and the greeting fade in after that.
    await p.locator('[data-test-id="side-nav-menu-button"]').waitFor({ timeout: TIMEOUT });
    await p.waitForTimeout(2500);
  };

  const steps: Record<(typeof reachable)[number], () => Promise<void>> = {
    // 1. The address typed, the front page open.
    '1': async () => {
      await open(page);
      await shot('1', [], true);
    },
    // 2. The button for signing in, at the top right.
    '2': async () => {
      await signIn.waitFor({ timeout: TIMEOUT });
      await shot('2', [{ target: signIn, arrow: 'left' }]);
    },
    // 3. The lesson's example question typed, not sent: the round button with the arrow.
    '3': async () => {
      await field.click();
      await page.keyboard.type(cap.example(3));
      await send.waitFor({ timeout: TIMEOUT });
      await page.locator(':focus').blur();
      await shot('3', [{ target: send, arrow: 'top' }]);
    },
    // 4. The empty field again: the microphone.
    '4': async () => {
      await open(page);
      await microphone.waitFor({ timeout: TIMEOUT });
      await shot('4', [{ target: microphone, arrow: 'top' }]);
    },
    // 5. The plus sign at the left end of the field.
    '5': async () => {
      await plus.waitFor({ timeout: TIMEOUT });
      await shot('5', [{ target: plus, arrow: 'top' }]);
    },
  };

  let blocked = '';
  for (const name of reachable) {
    if (!blocked) {
      try {
        await steps[name]();
        continue;
      } catch (err) {
        blocked = `Gemini's page did not open for the script at step ${name} (${String(err).split('\n')[0]}); run it again later, never work around a check (capture/manual/README.md)`;
      }
    }
    await cap.placeholder(name, blocked);
  }
}
