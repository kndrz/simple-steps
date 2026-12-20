/** Save my progress: 6-digit email code, merge, export, delete, per-email limits. */
import { expect, test } from '@playwright/test';
import { backend, codeFor, config, deviceLessons, lang, logIn, message, newEmail, t, token } from './helpers';

const lesson0 = `lessons/00-how-to-use/`;

test('code login: device progress goes into the account; the email is plain and in the right language', async ({ page }) => {
  const email = newEmail('login');
  await page.goto(`${lesson0}1/`);
  await page.goto(`${lesson0}2/`);
  await page.goto(`progress/`);
  // Email saving on: the offer says so (off, it says nothing of email: tests/e2e/progress.spec.ts).
  await expect(page.locator('[data-other-device-text]')).toHaveText(`${t('progress.otherDeviceText')} ${t('progress.otherDeviceEmail')}`);
  await page.getByRole('link', { name: t('progress.save') }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('save.title'));

  // A typo first: the error sits next to the field.
  await page.getByLabel(t('save.emailLabel')).fill('name.example.com');
  await page.getByRole('button', { name: t('save.send') }).click();
  await expect(page.locator('#email-error')).toHaveText(t('save.err.email'));
  await expect(page.getByLabel(t('save.emailLabel'))).toHaveAttribute('aria-invalid', 'true');

  await page.getByLabel(t('save.emailLabel')).fill(` ${email.toUpperCase()} `);
  await page.getByRole('button', { name: t('save.send') }).click();
  await expect(page.locator('[data-sent]')).toContainText(email.toUpperCase());
  const { code, id } = await codeFor(email);

  const mail = await message(id);
  expect(mail.Subject).toContain(code);
  expect(mail.From.Name).toBe(config.siteName[lang]);
  expect(mail.Text).toContain(`${code.slice(0, 3)} ${code.slice(3)}`);
  expect(mail.HTML).toContain(`lang="${lang}"`);
  expect(mail.Text + mail.HTML).not.toMatch(/https?:\/\/[^\s"]*\?[^\s"]*token|\/verify\?/); // no magic links

  await page.getByLabel(t('save.codeLabel')).fill(code);
  await page.getByRole('button', { name: t('save.check') }).click();
  await expect(page.getByRole('heading', { name: t('save.doneTitle') })).toBeVisible();

  const res = await fetch(`${backend}/api/ss/export`, { headers: { Authorization: (await token(page))! } });
  const data = await res.json();
  expect(data.account.email).toBe(email);
  // Asked without a language, the export speaks the site's default one (never a fixed language).
  expect(data.about).toBe(t('progress.exportAbout'));
  expect(data.account.verified).toBe(true);
  expect(data.progress.filter((r: any) => r.lesson === '00-how-to-use').map((r: any) => r.step)).toEqual([1, 2]);
  expect(Object.keys(data.account).sort()).toEqual(['created', 'email', 'inactivityWarningSent', 'lastActive', 'updated', 'verified']);
  // Login codes are in the export (Art. 15), the code itself never (only a hash is stored, left out).
  expect(data.loginCodes).toHaveLength(1);
  expect(Object.keys(data.loginCodes[0]).sort()).toEqual(['created', 'expires', 'tries', 'used']);

  // The code works only once.
  const again = await fetch(`${backend}/api/ss/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, code }),
  });
  expect((await again.json()).reason).toBe('expired');
});

test('merge: two devices end up with the union of their progress', async ({ browser }) => {
  // Only lesson 0 has written steps today (the others are drafts), so both devices use it.
  const email = newEmail('merge');
  const a = await (await browser.newContext()).newPage();
  const b = await (await browser.newContext()).newPage();
  await a.goto(`${lesson0}1/`);
  await a.goto(`${lesson0}2/`);
  await logIn(a, email, 1);

  await b.goto(`${lesson0}4/`);
  await logIn(b, email, 2);
  expect((await deviceLessons(b))['00-how-to-use']?.seenSteps).toEqual([1, 2, 4]);

  // Device A picks up B's step on its next visit to the lessons list, and redraws its keys.
  await a.goto(`lessons/`);
  await expect.poll(async () => (await deviceLessons(a))['00-how-to-use']?.seenSteps).toEqual([1, 2, 4]);
  await expect(a.getByRole('link', { name: t('lessons.continue', { n: 4 }) })).toBeVisible();

  // A new step on B reaches the account right away.
  await b.goto(`${lesson0}5/`);
  await expect
    .poll(async () => {
      const r = await fetch(`${backend}/api/ss/progress`, { headers: { Authorization: (await token(b))! } });
      return (await r.json()).lessons['00-how-to-use']?.seenSteps;
    })
    .toEqual([1, 2, 4, 5]);
});

test('download my data includes the account; log out keeps the device progress', async ({ page }) => {
  const email = newEmail('export');
  await page.goto(`${lesson0}1/`);
  await logIn(page, email);
  await page.goto(`save/`);
  await expect(page.getByText(t('save.signedIn'))).toBeVisible();
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: t('progress.download') }).click()]);
  const file = JSON.parse(Buffer.concat(await (await download.createReadStream()).toArray()).toString());
  expect(file.account.account.email).toBe(email);
  expect(file.account.progress.length).toBeGreaterThan(0);
  expect(Object.values(file.device.progress)[0]).toHaveProperty(['lessons', '00-how-to-use']);

  const old = (await token(page))!;
  await page.getByRole('button', { name: t('save.signOut') }).click();
  await expect(page.getByRole('status')).toHaveText(t('save.signedOut'));
  expect(await token(page)).toBeNull();
  // Logging out ends the login key on the server too (audit BE-8).
  expect((await fetch(`${backend}/api/ss/export`, { headers: { Authorization: old } })).status).toBe(401);
  expect((await deviceLessons(page))['00-how-to-use']?.seenSteps).toEqual([1]);
});

test('delete my account: asks once, then the server forgets the email at once', async ({ page }) => {
  const email = newEmail('delete');
  await page.goto(`${lesson0}1/`);
  await logIn(page, email);
  const old = (await token(page))!;
  await page.goto(`save/`);
  await page.getByRole('button', { name: t('save.deleteAccount') }).click();
  await expect(page.getByText(t('save.deleteAsk', { months: config.legal.inactiveAccountMonths }))).toBeVisible();
  await page.getByRole('button', { name: t('save.deleteYes') }).click();
  await expect(page.getByRole('status')).toHaveText(t('save.accountDeleted'));
  expect(await token(page)).toBeNull();
  expect((await fetch(`${backend}/api/ss/export`, { headers: { Authorization: old } })).status).toBe(401);
  // Device progress stays.
  expect((await deviceLessons(page))['00-how-to-use']?.seenSteps).toEqual([1]);
});

test('wrong codes: tries left, then a new code is needed; resend waits a minute', async ({ page }) => {
  const email = newEmail('tries');
  await page.goto(`save/`);
  await page.getByLabel(t('save.emailLabel')).fill(email);
  await page.getByRole('button', { name: t('save.send') }).click();
  const { code } = await codeFor(email);
  const wrong = code === '000000' ? '111111' : '000000';

  await page.getByLabel(t('save.codeLabel')).fill('123');
  await page.getByRole('button', { name: t('save.check') }).click();
  await expect(page.locator('#code-error')).toHaveText(t('save.err.format'));

  for (let left = 4; left >= 1; left--) {
    await page.getByLabel(t('save.codeLabel')).fill(wrong);
    await page.getByRole('button', { name: t('save.check') }).click();
    await expect(page.locator('#code-error')).toHaveText(t('save.err.wrong', { left }));
  }
  await page.getByLabel(t('save.codeLabel')).fill(wrong);
  await page.getByRole('button', { name: t('save.check') }).click();
  await expect(page.locator('#code-error')).toHaveText(t('save.err.tries'));

  // Even the right code is dead now.
  await page.getByLabel(t('save.codeLabel')).fill(code);
  await page.getByRole('button', { name: t('save.check') }).click();
  await expect(page.locator('#code-error')).toHaveText(t('save.err.expired'));

  // Per-email limit: a new code only after 60 seconds.
  await page.getByRole('button', { name: t('save.resend') }).click();
  await expect(page.getByRole('status')).toHaveText(/\d+/);
  const text = await page.getByRole('status').innerText();
  const seconds = Number(text.match(/\d+/)![0]);
  expect(seconds).toBeGreaterThan(30);
  expect(text).toBe(t('save.err.wait', { seconds }));
});
