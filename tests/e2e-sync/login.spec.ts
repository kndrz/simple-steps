/** Save my progress: 6-digit email code, merge, export, delete, per-email limits. */
import { expect, test } from '@playwright/test';
import {
  accountLessons,
  backend,
  codeFor,
  config,
  deviceLessons,
  lang,
  logIn,
  message,
  newEmail,
  t,
  tasksOf,
  tick,
  token,
} from './helpers';

const lesson0 = `lessons/00-how-to-use/`;

test('code login: device ticks go into the account, steps only seen do not; the email is plain and in the right language', async ({
  page,
}) => {
  const email = newEmail('login');
  const [task] = await tasksOf(page, lesson0, 1);
  await page.goto(`${lesson0}1/`);
  await page.goto(`${lesson0}2/`);
  await tick(page, `${lesson0}${task}/`);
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
  // Only the tick (finding 14 of the 2026-12-20 review): the steps only seen stay on the device.
  expect(data.progress.filter((r: any) => r.lesson === '00-how-to-use').map((r: any) => [r.step, r.undone])).toEqual([[task, false]]);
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

/**
 * Finding 14 of the 2026-12-20 review: sync kept the steps seen and dropped the ticks. Now a
 * second device gets the ticks and finished lessons (the same state everywhere, finding 7), and the
 * steps seen stay on each device. Since the one Continue key (2026-12-23) a learner takes no tick
 * away; the later change of each tick still wins (council 2026-12-20).
 */
test('a second device: ticks and finished lessons travel, steps only seen stay', async ({ browser }) => {
  const email = newEmail('merge');
  const a = await (await browser.newContext()).newPage();
  const b = await (await browser.newContext()).newPage();
  const [first, second] = await tasksOf(a, lesson0, 2);
  await a.goto(`${lesson0}1/`);
  await tick(a, `${lesson0}${first}/`);
  await logIn(a, email, 1);

  await b.goto(`${lesson0}${second}/`);
  await logIn(b, email, 2);
  const onB = (await deviceLessons(b))['00-how-to-use']!;
  expect(onB.doneSteps).toEqual([first]);
  expect(onB.seenSteps).toEqual([second]); // A's steps seen stayed on A
  const server = (await accountLessons(b))['00-how-to-use']!;
  expect(server.seenSteps).toEqual([]);
  expect(server.doneSteps).toEqual([first]);

  // No untick since the one Continue key (redesign 2026-12-23), which went on to the next step: seen too.
  await a.goto('progress/');
  await expect.poll(async () => (await deviceLessons(a))['00-how-to-use']?.doneSteps).toEqual([first]);
  expect((await deviceLessons(a))['00-how-to-use']?.seenSteps).toEqual([1, first, first! + 1]);
});

/**
 * Decision 012: a lesson finished before we rewrote it has no tick for its new tasks, on this device
 * or in the account. The learner's second device shows it finished all the same (merge.ts › fromAccount).
 */
test('a lesson finished before we rewrote it is finished on a second device too', async ({ browser }) => {
  const email = newEmail('updated');
  const a = await (await browser.newContext()).newPage();
  const b = await (await browser.newContext()).newPage();
  await a.goto(`${lesson0}1/`);
  const lessons: { id: string; ticks: number[] }[] = JSON.parse(
    await a.evaluate(() => JSON.parse(document.getElementById('site-settings')!.textContent!).lessons),
  );
  const { id, ticks } = lessons.find((l) => l.ticks.length > 0)!;
  // As the step moves leave it on the first device (moves.ts › moveLesson): its end reached, its old
  // ticks gone with the old steps, every task of today came in since.
  await a.evaluate(
    ({ key, id, added }) => {
      const state = JSON.parse(localStorage.getItem(key)!);
      const day = '2026-12-01T10:00:00.000Z';
      state.progress[state.activeProfileId].lessons[id] = { seenSteps: [], finishedAt: day, updatedAt: day, added };
      localStorage.setItem(key, JSON.stringify(state));
    },
    { key: `${config.siteId}:progress:v1`, id, added: ticks },
  );
  await logIn(a, email, 1);
  await expect.poll(async () => (await accountLessons(a))[id]?.finishedAt).toBeTruthy();
  expect((await accountLessons(a))[id]?.doneSteps ?? []).toEqual([]);
  await logIn(b, email, 2);
  for (const page of [a, b]) {
    await page.goto('progress/');
    const row = page.locator(`[data-progress-page] [data-lesson-id="${id}"]`);
    await expect(row).toHaveAttribute('data-state', 'done');
    await expect(row.locator('[data-updated]')).toBeVisible();
  }
});

/**
 * The 2026-12-21 recheck: lesson 5 with all five tasks skipped reached the server as finished (a
 * step 0 row) while My progress said 0 of 5. Site and server use the one rule of done
 * (src/lib/progress/state.ts): an end with a task skipped stays on the device.
 */
test('an end with every task skipped stays on the device; with every task ticked the lesson is finished in the account', async ({
  page,
}) => {
  const email = newEmail('ending');
  await page.goto('lessons/');
  // The site's lessons with their steps and tasks, as the page hands them to sync.
  const lessons: { id: string; steps: unknown; ticks: number[] }[] = JSON.parse(
    await page.evaluate(() => JSON.parse(document.getElementById('site-settings')!.textContent!).lessons),
  );
  const [skipped, other] = lessons.filter((l) => typeof l.steps === 'number' && l.ticks.length > 0 && l.id !== '00-how-to-use');
  test.skip(!skipped || !other, 'fewer than two lessons with tasks and one list of steps');
  // Every task of one lesson skipped, its end reached (0 of n); one task of another ticked.
  await page.goto(`lessons/${skipped!.id}/1/`);
  await page.goto(`lessons/${skipped!.id}/done/`);
  await expect(page.locator('h1')).toHaveText(t('player.lessonEnd'));
  await tick(page, `lessons/${other!.id}/${other!.ticks[0]}/`);
  // A quick look back kept on the device (src/lib/progress/look-back.ts): it never goes to the account.
  await page.evaluate(
    ({ key, id }) => {
      const state = JSON.parse(localStorage.getItem(key)!);
      state.progress[state.activeProfileId].lessons[id].lookBack = { count: 1, at: new Date().toISOString() };
      localStorage.setItem(key, JSON.stringify(state));
    },
    { key: `${config.siteId}:progress:v1`, id: skipped!.id },
  );
  const sent: string[] = [];
  page.on('request', (r) => {
    if (r.method() === 'PUT' && r.url().endsWith('/api/ss/progress')) sent.push(r.postData() ?? '');
  });
  await logIn(page, email);
  await expect.poll(async () => (await accountLessons(page))[other!.id]?.doneSteps).toEqual([other!.ticks[0]]);
  expect((await accountLessons(page))[skipped!.id]).toBeUndefined();
  expect((await deviceLessons(page))[skipped!.id]?.finishedAt).toBeTruthy(); // the device keeps its end

  // Every task ticked, then the end: finished, so the account has it too.
  for (const n of skipped!.ticks) await tick(page, `lessons/${skipped!.id}/${n}/`);
  await page.goto(`lessons/${skipped!.id}/done/`);
  await expect(page.locator('h1')).toHaveText(t('player.lessonDone'));
  await expect.poll(async () => (await accountLessons(page))[skipped!.id]?.finishedAt).toBeTruthy();
  expect((await accountLessons(page))[skipped!.id]?.doneSteps).toEqual(skipped!.ticks);

  // The look back stayed on the device: in no request, not in the account.
  expect(sent.length).toBeGreaterThan(0);
  expect(sent.filter((body) => body.includes('lookBack'))).toEqual([]);
  expect(JSON.stringify(await accountLessons(page))).not.toContain('lookBack');
  expect(((await deviceLessons(page))[skipped!.id] as { lookBack?: { count: number } }).lookBack?.count).toBe(1);
});

test('download my data includes the account; log out keeps the device progress', async ({ page }) => {
  const email = newEmail('export');
  const [task] = await tasksOf(page, lesson0, 1);
  await page.goto(`${lesson0}1/`);
  await tick(page, `${lesson0}${task}/`);
  await logIn(page, email);
  await page.goto(`save/`);
  await expect(page.getByText(t('save.signedIn'))).toBeVisible();
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: t('progress.download') }).click()]);
  const file = JSON.parse(Buffer.concat(await (await download.createReadStream()).toArray()).toString());
  expect(file.account.account.email).toBe(email);
  expect(file.account.progress.map((r: { step: number }) => r.step)).toEqual([task]);
  expect(file.device.progress.lessons).toHaveProperty('00-how-to-use');

  const old = (await token(page))!;
  await page.getByRole('button', { name: t('save.signOut') }).click();
  await expect(page.getByRole('status')).toHaveText(t('save.signedOut'));
  expect(await token(page)).toBeNull();
  // Logging out ends the login key on the server too (audit BE-8).
  expect((await fetch(`${backend}/api/ss/export`, { headers: { Authorization: old } })).status).toBe(401);
  // The steps seen: the first, the one ticked and the next one its Continue key went on to.
  expect((await deviceLessons(page))['00-how-to-use']?.seenSteps).toEqual([1, task, task! + 1]);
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
