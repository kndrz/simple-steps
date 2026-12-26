/**
 * Lesson 2, "Save your progress: log in here": this website only. The login screens exist only
 * where saving progress is switched on, so the runner builds a copy of the site with the two
 * switches below on (capture/run.ts). No backend runs: this script answers the site's requests
 * itself, with a made-up person (capture/test-data.yaml) and a made-up code. No email is sent;
 * the picture of the email is the site's own template (content/<lang>/emails/login-code.html).
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import type { Page } from '@playwright/test';
import { buildEmails } from '../scripts/lib/emails.mjs';
import { parseConfig } from '../src/lib/config.ts';
import { testPerson } from './lib/people.ts';
import type { Capture } from './lib/session.ts';

export const features = { progressSync: true, emailCodeLogin: true };

/** Made up; shown in the email and typed on the site. */
const CODE = '482913';
const core = createRequire(import.meta.url)('../server/pb_hooks/lib/core.js') as {
  CODE_TTL_MINUTES: number;
  spacedCode(code: string): string;
};

/** Answer what the site asks its backend (server/pb_hooks/lib/app.js lists the real routes). */
async function fakeBackend(page: Page, cap: Capture) {
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  await page.route(`${cap.backend}/**`, async (route) => {
    const request = route.request();
    const path = new URL(request.url()).pathname;
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    const empty = { version: 1, lessons: {}, updatedAt: new Date(0).toISOString() };
    const body = path.endsWith('/code')
      ? { ok: true, minutes: core.CODE_TTL_MINUTES }
      : path.endsWith('/verify') || path.endsWith('/refresh')
        ? { token: 'capture' }
        : path.endsWith('/progress')
          ? (request.postDataJSON() ?? empty)
          : { ok: true };
    return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify(body) });
  });
}

export default async function capture(cap: Capture) {
  if (!cap.backend) throw new Error('lesson 2 needs the copy of the site with saving progress on (capture/run.ts builds it)');
  const person = testPerson(cap.lang);
  const page = await cap.page();
  await fakeBackend(page, cap);
  const open = async (url: string) => {
    await page.goto(url);
    await page.waitForLoadState('networkidle');
  };

  // Some progress first: lesson 0 finished as a learner finishes it, every task ticked by its "Continue" key (a step
  // that asks for the device: its first answer), then its end page. Reaching the end alone is not Done.
  for (let n = 1; n < 40; n++) {
    const res = await page.goto(cap.pageUrl('lessons', '00-how-to-use', String(n)));
    if (!res || res.status() === 404) break;
    await page.waitForLoadState('networkidle');
    const device = page.locator('[data-device-choices] a:visible').first();
    const href = (await device.count()) ? await device.getAttribute('href') : null;
    if (href) await open(new URL(href, page.url()).href);
    // A step to do is ticked by its "Continue" key (src/scripts/did-it.ts): pressing it saves the tick.
    const next = page.locator('[data-did-it-next]');
    if (await next.count()) {
      await next.click();
      await page.waitForLoadState('networkidle');
    }
  }
  await open(cap.pageUrl('lessons', '00-how-to-use', 'done'));

  // 1. Progress is kept on this device: the lesson you finished says Done.
  await open(cap.pageUrl('lessons'));
  const done = page.locator('.lesson-card [data-done]:visible').first();
  await cap.shot(page, '1', [{ target: done, arrow: 'right', fit: true, pad: 4 }]);

  // 2. "My progress" from the step's own text: a link that opens it in a new tab (tab:progress), the lesson stays.
  await open(cap.pageUrl('lessons', '02-save-progress', '2'));
  // Without the step's own picture: a shot of it would show the previous shot of itself, old words and all.
  await page.locator('.step-figure').evaluateAll((figures) => {
    for (const figure of figures) figure.remove();
  });
  await cap.shot(page, '2', [{ target: page.locator('.step-text a[target="_blank"]').first(), arrow: 'bottom' }]);

  // 3. On "My progress": save with your email.
  await open(cap.pageUrl('progress'));
  await cap.shot(page, '3', [{ target: page.locator('[data-save-link]'), arrow: 'right' }]);

  // 4. Type your email address, then "Send me the code".
  await open(cap.pageUrl('save'));
  await page.locator('#email').fill(person.email);
  const send = page.locator('[data-email-form] button[type="submit"]');
  await cap.shot(page, '4', [
    { target: page.locator('#email'), badge: 1, ring: false, pad: 14 },
    { target: send, arrow: 'right' },
  ]);

  // 6. Type the 6 numbers, then "Check the code".
  await send.click();
  await page.locator('#code').waitFor();
  await page.locator('#code').fill(core.spacedCode(CODE));
  const check = page.locator('[data-code-form] button[type="submit"]');
  await cap.shot(page, '6', [
    { target: page.locator('#code'), badge: 1, ring: false, pad: 14 },
    { target: check, arrow: 'right' },
  ]);

  // The code is right: the site logs in (the real flow; step 7's picture is the email's link, below).
  await check.click();
  await page.locator('[data-step="done"]').waitFor();

  // 5. The email with the code: the site's own template, filled the way the server fills it.
  const config = parseConfig(readFileSync(process.env.SITE_CONFIG || 'site.config.yaml', 'utf8'));
  const emails = buildEmails(config).locales as Record<string, Record<string, { subject: string; html: string } | string>>;
  const email = emails[cap.lang]?.['login-code'];
  if (!email || typeof email === 'string') throw new Error(`no login-code email for "${cap.lang}"`);
  const fill = (text: string) =>
    text
      .replaceAll('{CODE_SPACED}', core.spacedCode(CODE))
      .replaceAll('{CODE}', CODE)
      .replaceAll('{MINUTES}', String(core.CODE_TTL_MINUTES));
  const mail = await cap.page();
  await mail.setContent(fill(email.html));
  // Above the message, what an email program shows first: the subject line.
  await mail.evaluate((subject) => {
    const head = document.createElement('p');
    head.textContent = subject;
    head.style.cssText = 'margin:0 0 24px;padding:0 0 16px;border-bottom:2px solid #cccccc;font-weight:bold;font-size:22px';
    document.body.prepend(head);
  }, fill(email.subject));
  await cap.shot(mail, '5', [{ target: mail.getByText(core.spacedCode(CODE), { exact: true }), fit: true, pad: 14, arrow: 'right' }], {
    scroll: false,
  });

  // 7. On the other device: the same email, its link at the end is what the learner presses there
  // (outside review of round 5: the picture marked the "Finished" state, not the link).
  const link = mail.locator('a[href]').last();
  // A little room above the link, so its ring leaves the line before it readable.
  await link.evaluate((a) => {
    a.style.display = 'inline-block';
    a.style.marginTop = '20px';
  });
  await cap.shot(mail, '7', [{ target: link, fit: true, pad: 6, arrow: 'right' }]);
}
