/**
 * Lesson 1, "Create an email address": Google's sign-up pages, in the lesson's language, with
 * made-up test data (capture/test-data.yaml). Goes only as far as Google lets a script go and
 * NEVER creates an account: it stops at the "choose your Gmail address" page.
 * Screens a script cannot reach (password, phone check, the new inbox) are in
 * capture/manual/01-email.md for a person; until then they are "picture coming" placeholders.
 *
 * Output: public/third-party/<lang>/01-email/ (+ .license per file). Content must add
 * `credit:` (the trademark line) to every such picture; a unit test checks it.
 */
import { readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { parse } from 'yaml';
import type { Capture, ThirdParty } from './lib/session.ts';

const google: ThirdParty = { owner: 'Google LLC', product: 'Google Account sign-up page' };
const TIMEOUT = 20_000;

interface Person {
  firstName: string;
  lastName: string;
  birthDay: number;
  birthYear: number;
}

/** Shots in order. When one fails (Google blocked the script), it and all later ones become placeholders. */
const shots = ['2', 'signup-birthday', 'signup-no-email', 'signup-address'] as const;

export default async function capture(cap: Capture) {
  const data = parse(readFileSync('capture/test-data.yaml', 'utf8')) as Record<string, Person>;
  const person = data[cap.lang] ?? data.en;
  if (!person) throw new Error(`capture/test-data.yaml has no made-up person for "${cap.lang}" or "en"`);
  const page = await cap.page();
  // Google's own keys: "Next" is the last button with words; the "no email or phone" link the first.
  const next = (p: Page) => p.locator('button').filter({ visible: true }).filter({ hasNotText: /^$/ }).last();
  const noEmailLink = (p: Page) => p.locator('button, a').filter({ visible: true }).filter({ hasNotText: /^$/ }).first();

  const steps: Record<(typeof shots)[number], () => Promise<void>> = {
    // 2. The first sign-up page: first and last name, then Next.
    '2': async () => {
      await page.goto(`https://accounts.google.com/signup?hl=${encodeURIComponent(cap.lang)}`);
      await page.locator('input[name="firstName"]').waitFor({ timeout: TIMEOUT });
      await page.locator('input[name="firstName"]').fill(person.firstName);
      await page.locator('input[name="lastName"]').fill(person.lastName);
      await cap.shot(
        page,
        '2',
        [
          { target: page.locator('input[name="firstName"]'), badge: 1, ring: false, pad: 16 },
          { target: page.locator('input[name="lastName"]'), badge: 2, ring: false, pad: 16 },
          { target: next(page), arrow: 'left', label: cap.t('capture.pressHere') },
        ],
        { thirdParty: google, scroll: false },
      );
    },
    // Birthday and gender (Google's own words on the screen).
    'signup-birthday': async () => {
      await next(page).click();
      const day = page.locator('input[name="day"]');
      await day.waitFor({ timeout: TIMEOUT });
      await day.fill(String(person.birthDay));
      await page.locator('input[name="year"]').fill(String(person.birthYear));
      const pick = async (box: number, option: number) => {
        await page.locator('[role="combobox"]').filter({ visible: true }).nth(box).click();
        await page.locator('[role="option"]').filter({ visible: true }).nth(option).click();
      };
      await pick(0, 4); // month: May
      await pick(1, 2); // gender: "rather not say" (third in every language)
      await cap.shot(page, 'signup-birthday', [{ target: next(page), arrow: 'left', label: cap.t('capture.pressHere') }], {
        thirdParty: google,
        scroll: false,
      });
    },
    // "Use your email or phone": a learner without one presses the link under the field.
    'signup-no-email': async () => {
      await next(page).click();
      await page.locator('input[name="day"]').waitFor({ state: 'detached', timeout: TIMEOUT });
      await page.locator('input[name="emailPhone"]').waitFor({ timeout: TIMEOUT });
      await page.waitForLoadState('networkidle');
      await cap.shot(page, 'signup-no-email', [{ target: noEmailLink(page), arrow: 'bottom', label: cap.t('capture.pressHere') }], {
        thirdParty: google,
        scroll: false,
      });
    },
    // Choose a Gmail address. The script stops here: no account is created.
    'signup-address': async () => {
      await noEmailLink(page).click();
      await page.locator('input[name="emailPhone"]').waitFor({ state: 'detached', timeout: TIMEOUT });
      const choice = page.locator('[role="radiogroup"], input[name="Username"]').filter({ visible: true }).first();
      await choice.waitFor({ timeout: TIMEOUT });
      await page.waitForLoadState('networkidle');
      await cap.shot(page, 'signup-address', [{ target: choice, arrow: 'bottom', pad: 6 }], { thirdParty: google, scroll: false });
    },
  };

  let blocked = '';
  for (const name of shots) {
    if (!blocked) {
      try {
        await steps[name]();
        continue;
      } catch (err) {
        blocked = `Google stopped the script at "${name}" (${String(err).split('\n')[0]}); see capture/manual/01-email.md`;
      }
    }
    await cap.placeholder(name, blocked);
  }
}
