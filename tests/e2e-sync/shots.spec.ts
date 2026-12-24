/**
 * Screenshots of the pages that need the backend (save flow, card with word code, restore with
 * the word form), phone + desktop. Not a test: runs only with SYNC_SHOTS set.
 *   SYNC_SHOTS=docs/screenshots npm run sync-e2e -- tests/e2e-sync/shots.spec.ts
 */
import { devices, expect, test, type Browser, type Page } from '@playwright/test';
import { codeFor, config, newEmail, t, tickFirstTask } from './helpers';

const out = process.env.SYNC_SHOTS;
test.skip(!out, 'screenshots only on request (SYNC_SHOTS=<dir>)');

const variants = {
  desktop: { viewport: { width: 1280, height: 900 } },
  phone: { ...devices['Pixel 7'], deviceScaleFactor: 2 },
};

async function shoot(page: Page, name: string, device: string) {
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${out}/${name}-${device}-light.png`, fullPage: true });
}

async function run(browser: Browser, device: keyof typeof variants) {
  const ctx = await browser.newContext({ ...variants[device], reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const email = newEmail(`shots-${device}`);
  await page.goto(`lessons/00-how-to-use/1/`);
  await tickFirstTask(page, 'lessons/00-how-to-use/'); // a word code keeps ticks, never steps only opened
  await page.goto(`lessons/00-how-to-use/done/`);

  await page.goto(`save/`);
  await expect(page.getByLabel(t('save.emailLabel'))).toBeVisible();
  await shoot(page, 'save-email', device);
  await page.getByLabel(t('save.emailLabel')).fill(email);
  await page.getByRole('button', { name: t('save.send') }).click();
  await page.getByLabel(t('save.codeLabel')).fill('123');
  await page.getByRole('button', { name: t('save.check') }).click();
  await expect(page.locator('#code-error')).toBeVisible();
  await shoot(page, 'save-code', device);
  const { code } = await codeFor(email);
  await page.getByLabel(t('save.codeLabel')).fill(code);
  await page.getByRole('button', { name: t('save.check') }).click();
  await expect(page.getByRole('heading', { name: t('save.doneTitle') })).toBeVisible();
  await shoot(page, 'save-done', device);
  await page.goto(`save/`);
  await page.getByRole('button', { name: t('save.deleteAccount') }).click();
  await expect(page.getByText(t('save.deleteAsk', { months: config.legal.inactiveAccountMonths }))).toBeVisible();
  await shoot(page, 'save-account', device);

  await page.goto(`card/`);
  await page.getByRole('button', { name: t('card.wordMake') }).click();
  await expect(page.locator('[data-word-code]')).toHaveAttribute('data-code', /-/);
  await shoot(page, 'card-words', device);
  const words = await page.locator('[data-word-code]').innerText();

  const other = await browser.newContext({ ...variants[device], reducedMotion: 'reduce' });
  const b = await other.newPage();
  await b.goto(`restore/`);
  await shoot(b, 'restore-words', device);
  await b.getByLabel(t('restore.wordLabel')).fill(words);
  await b.getByRole('button', { name: t('restore.find') }).click();
  await b.getByRole('button', { name: t('restore.askYes') }).click();
  await expect(b.getByRole('status')).toHaveText(t('restore.found'));
  await shoot(b, 'restore-found', device);
  await other.close();
  await ctx.close();
}

test('screenshots: desktop', async ({ browser }) => run(browser, 'desktop'));
test('screenshots: phone', async ({ browser }) => run(browser, 'phone'));
