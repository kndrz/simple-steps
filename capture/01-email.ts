/**
 * Lesson 1, "Create an email address": Google's sign-up pages, in the lesson's language, with
 * made-up test data (capture/test-data.yaml). Goes only as far as Google lets a script go and
 * NEVER creates an account: it stops on the "create a password" page without pressing Next.
 * Steps 7 and 8 (the phone check, the terms) are out of a script's reach: the lesson shows
 * wordless drawings there (public/media/shared/email/), the same in every language. A person may
 * replace them with real screenshots: capture/manual/01-email.md.
 *
 * Any language: the browser and `hl=` follow --lang; things are found by Google's own field
 * names and by their place on the page, never by their words.
 *
 * Lesson step 3 shows the page the lesson's key "Open gmail.com" opens in a new tab, under a plain
 * browser bar with the address that tab shows (Google sends gmail.com on to its sign-in page).
 *
 * Output: public/third-party/<lang>/01-email/<file>.webp (+ .license per file), named after the
 * lesson step that shows it (FILE below); the names of `reachable` are the script's own stages.
 * Since the rewrite of 2026-12 the lesson shows 3 (the sign-in page), 4, and 5 in Check yourself;
 * the birthday page is filled in but no longer shot. The lesson must
 * add `credit:` (the trademark line) to every such picture; a unit test checks it.
 */
import type { Locator, Page } from '@playwright/test';
import { addressName, testPerson } from './lib/people.ts';
import type { Capture, ThirdParty } from './lib/session.ts';

const google: ThirdParty = { owner: 'Google LLC', product: 'Google Account sign-up page' };
const TIMEOUT = 20_000;

/** Steps a script can reach, in order. When Google stops it, that step and the later ones keep what they have. */
const reachable = ['1', '2', '3', '4', '5', '6'] as const;
/** The picture a stage writes, when it is not the stage's own name ('' = none). */
const FILE: Partial<Record<(typeof reachable)[number], string>> = { '1': '3', '3': '' };

/**
 * The whole box around a field or a tick box (its outline, the words inside and next to it): the
 * nearest thing around it that is clearly wider. Found by size, so it works in every language.
 */
async function boxOf(input: Locator, wider: number): Promise<Locator> {
  const mark = `box-${Math.random().toString(36).slice(2)}`;
  await input.evaluate(
    (el, { wider, mark }) => {
      const own = el.getBoundingClientRect().width;
      let box: Element = el;
      for (let up = el.parentElement; up; up = up.parentElement) {
        if (up.getBoundingClientRect().width >= own + wider) {
          box = up;
          break;
        }
      }
      box.setAttribute('data-capture-box', mark);
    },
    { wider, mark },
  );
  return input.page().locator(`[data-capture-box="${mark}"]`);
}

export default async function capture(cap: Capture) {
  const person = testPerson(cap.lang);
  const page = await cap.page();
  const hl = encodeURIComponent(cap.lang);
  const shot = (name: string, marks: Parameters<Capture['shot']>[2]) => cap.shot(page, name, marks, { thirdParty: google, scroll: false });
  // Google's pages: "Next" is the last button with words on it.
  const next = (p: Page) => p.locator('button').filter({ visible: true }).filter({ hasNotText: /^$/ }).last();
  const field = (name: string) => page.locator(`input[name="${name}"]`);
  const settle = async (ready: Locator) => {
    await ready.waitFor({ timeout: TIMEOUT });
    await page.waitForLoadState('networkidle');
  };

  const steps: Record<(typeof reachable)[number], () => Promise<void>> = {
    // 1. What the key "Open gmail.com" opens for someone who is not logged in: the sign-in page with
    //    "Create account", under the address the new tab shows (Google's own, not ours).
    '1': async () => {
      await page.goto(`https://accounts.google.com/ServiceLogin?service=mail&hl=${hl}`);
      await settle(field('identifier'));
      // The only link or button on the page that leads to the sign-up pages.
      const create = page.locator('a[href*="signup" i], a[href*="lifecycle" i], button[jsname][type="button"]:not([aria-haspopup])');
      const visible = create.filter({ visible: true }).filter({ hasNotText: /^$/ });
      await cap.shot(page, '3', [{ target: (await visible.count()) ? visible.last() : next(page), arrow: 'left', badge: 1 }], {
        thirdParty: google,
        scroll: false,
        browser: { address: new URL(page.url()).hostname },
      });
    },
    // 2. First and last name, then Next.
    '2': async () => {
      await page.goto(`https://accounts.google.com/signup?hl=${hl}`);
      await settle(field('firstName'));
      await field('firstName').fill(person.firstName);
      await field('lastName').fill(person.lastName);
      await shot('2', [
        { target: field('firstName'), badge: 1, ring: false, pad: 16 },
        { target: field('lastName'), badge: 2, ring: false, pad: 16 },
        { target: next(page), arrow: 'left' },
      ]);
    },
    // 3. Birthday and gender, filled in, not shot (Google's own lists; the third gender choice is "rather not say" in every language).
    '3': async () => {
      await next(page).click();
      await settle(field('day'));
      await field('day').fill(String(person.birthDay));
      await field('year').fill(String(person.birthYear));
      const pick = async (box: number, option: number) => {
        await page.locator('[role="combobox"]').filter({ visible: true }).nth(box).click();
        await page.locator('[role="option"]').filter({ visible: true }).nth(option).click();
      };
      await pick(0, 4); // month: the fifth
      await pick(1, 2); // gender: the third
    },
    // 4. "Use an email address or phone number": a learner without one presses the link under the field.
    '4': async () => {
      await next(page).click();
      await field('day').waitFor({ state: 'detached', timeout: TIMEOUT });
      await settle(page.locator('input[name="emailPhone"], input[name="Username"], input[name="usernameRadio"]').first());
      if (!(await field('emailPhone').count())) {
        await cap.placeholder('4', 'Google went straight to "choose your address" this time; run it again later');
        return;
      }
      // The first button with words on the page is that link.
      const noEmail = page.locator('button, a').filter({ visible: true }).filter({ hasNotText: /^$/ }).first();
      await shot('4', [{ target: noEmail, arrow: 'bottom' }]);
      await noEmail.click();
      await field('emailPhone').waitFor({ state: 'detached', timeout: TIMEOUT });
    },
    // 5. Choose a Gmail address: Google's suggestions (not always there), or your own.
    '5': async () => {
      await settle(page.locator('input[name="Username"], input[name="usernameRadio"]').first());
      const own = field('usernameRadio');
      if (await own.count()) await own.last().check({ force: true });
      await field('Username').waitFor({ timeout: TIMEOUT });
      // The field as the learner finds it, still empty (outside review of clarity round 4: the ring
      // stood on an address already typed). Then filled, for step 6.
      await shot('5', [{ target: await boxOf(field('Username'), 30), arrow: 'left', pad: 6 }]);
      await field('Username').fill(addressName(person) + String(person.birthYear).slice(2));
    },
    // 6. Create a password. The script stops here: Next is never pressed, so no account is made.
    '6': async () => {
      // A free address is needed to see the next page: try a few made-up ones.
      for (const extra of ['', '.x1', '.x2', '.x3']) {
        if (extra) await field('Username').fill(addressName(person) + extra + person.birthYear);
        await next(page).click();
        if (
          await field('Passwd')
            .waitFor({ timeout: 8000 })
            .then(
              () => true,
              () => false,
            )
        )
          break;
      }
      await settle(field('Passwd'));
      await field('Passwd').fill(person.password); // shows as dots; Next is never pressed, so it is never sent
      await field('PasswdAgain').fill(person.password);
      await shot('6', [
        { target: field('Passwd'), badge: 1, ring: false, pad: 16 },
        { target: field('PasswdAgain'), badge: 2, ring: false, pad: 16 },
        { target: await boxOf(page.locator('input[type="checkbox"]').first(), 100), pad: 2 },
      ]);
    },
  };

  let blocked = '';
  for (const name of reachable) {
    if (!blocked) {
      try {
        await steps[name]();
        continue;
      } catch (err) {
        blocked = `Google stopped the script at step ${name} (${String(err).split('\n')[0]}); run it again later (capture/manual/README.md)`;
      }
    }
    const file = FILE[name] ?? name;
    if (file) await cap.placeholder(file, blocked);
  }
}
