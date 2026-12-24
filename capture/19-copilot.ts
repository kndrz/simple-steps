/**
 * Lesson 19, "Start with Copilot": step 2 is Microsoft's real sign-in page, as anybody sees it
 * before signing in, in the lesson's language, reached the learner's way: copilot.com, then its
 * "Sign in" key (since 2026-12 that opens login.microsoftonline.com, not login.live.com; review
 * clear-r2). The script only looks: it types nothing, never signs in and never opens an account.
 *
 * The other steps show drawings of Copilot's layout, shared by every language
 * (public/media/shared/copilot/). copilot.microsoft.com sends a script to a page for companies
 * instead of the app a visitor at home gets, and the settings and the list of chats need an
 * account. A person may replace the drawings with real screenshots: capture/manual/ai-providers.md.
 *
 * Any language: the browser follows --lang; things are found by Microsoft's own element
 * names, never by their words. If the page shows a check for robots, the script stops and leaves a
 * "picture coming" card: never work around a check.
 *
 * Output: public/third-party/<lang>/19-copilot/2.webp (+ .license).
 */
import type { Capture, ThirdParty } from './lib/session.ts';

const microsoft: ThirdParty = { owner: 'Microsoft Corporation', product: 'Microsoft account sign-in page' };
const TIMEOUT = 20_000;

export default async function capture(cap: Capture) {
  // The page's words are small: shown enlarged, as with the browser's own zoom, so they can be read.
  const page = await cap.page({ zoom: 1.25 });
  try {
    await page.goto(`https://copilot.com/?setlang=${encodeURIComponent(cap.lang)}`);
    await page.waitForLoadState('load');
    // Its "Sign in" key: the account button at the top (#meControl), a link to /login.
    await page.locator('#meControl, a[href*="copilot.com/login"]').filter({ visible: true }).first().click({ timeout: TIMEOUT });
    await page.waitForURL(/login\.(microsoftonline|live)\.com/, { timeout: TIMEOUT });
    const email = page.locator('input[type="email"]').first();
    await email.waitFor({ timeout: TIMEOUT });
    await page.waitForLoadState('load');
    await page.waitForTimeout(1000);
    // Only the key the step names, Continue with Google, is marked (walk of PR 120: three marks
    // beside a text that named one left the learner unsure which to follow; the email field and
    // the link for a new account are for the tip). Scrolled so the page's heading is at the top
    // and the key sits whole above the bottom edge.
    const google = page
      .getByRole('button', { name: /Google/ })
      .filter({ visible: true })
      .first();
    await google.waitFor({ timeout: TIMEOUT });
    const heading = page.getByRole('heading').filter({ visible: true }).first();
    await cap.shot(page, '2', [{ target: google, arrow: 'left', pad: 6 }], {
      thirdParty: microsoft,
      scroll: (await heading.count()) ? { to: heading, block: 'start' } : 'center',
    });
  } catch (err) {
    await cap.placeholder(
      '2',
      `Microsoft's sign-in page did not open for the script (${String(err).split('\n')[0]}); run it again later, never work around a check (capture/manual/README.md)`,
    );
  }
}
