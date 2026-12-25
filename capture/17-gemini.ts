/**
 * Lesson 17, "Start with Gemini": steps 1 to 4 are the real front page of gemini.google.com as a
 * visitor sees it without signing in, in the lesson's language. The script declines the cookie
 * window (as a visitor would), types the lesson's questions (step 3's copy box, step 4's example in
 * bold) and stops: it never sends a question, never signs in and never opens an account. Picture 1
 * (the front page) is kept for the lessons that may show it; the lesson's step 1 is an example chat.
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

const reachable = ['1', '2', '3', '4'] as const;

export default async function capture(cap: Capture) {
  const page = await cap.page({ browserBar: true });
  const field = page.locator('[role="textbox"]').first();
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
    // 4. Your own question (the step's example, in bold), typed, not sent: the round button with the arrow.
    '4': async () => {
      await open(page);
      await field.click();
      await page.keyboard.type(cap.example(4));
      await send.waitFor({ timeout: TIMEOUT });
      await page.locator(':focus').blur();
      await shot('4', [{ target: send, arrow: 'top' }]);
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
