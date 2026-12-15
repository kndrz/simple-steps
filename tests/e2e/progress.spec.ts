/**
 * Static mode (no backend): My progress, the printable card and restoring from its QR link.
 * Runs on any fork's build (texts come from the default locale's strings).
 */
import { expect, test } from '@playwright/test';
import { config, root, t } from './helpers';

const lesson = `lessons/00-how-to-use/`;
const key = `${config.siteId}:progress:v1`;

async function deviceProgress(page: import('@playwright/test').Page) {
  const state = JSON.parse((await page.evaluate((k) => localStorage.getItem(k), key)) ?? 'null');
  return state ? (state.progress[state.activeProfileId]?.lessons ?? {}) : {};
}

test('My progress shows finished and started lessons', async ({ page }) => {
  await page.goto(`${lesson}1/`);
  await page.goto(`${lesson}2/`);
  await page.goto(`progress/`);
  await expect(page.locator('[data-lesson-id="00-how-to-use"] [data-state-text]')).toContainText(/2/);
  await page.goto(`${lesson}done/`);
  await page.getByRole('link', { name: t('nav.progress') }).click();
  await expect(page.locator('[data-lesson-id="00-how-to-use"] [data-state-text]')).toHaveText(t('progress.done'));
  await expect(page.locator('[data-lesson-id="00-how-to-use"]')).toHaveAttribute('data-state', 'done');
  await expect(page.locator('[data-summary]')).toContainText('1');
});

test('download my data gives a JSON file with the device progress', async ({ page }) => {
  await page.goto(`${lesson}1/`);
  await page.goto(`progress/`);
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: t('progress.download') }).click()]);
  expect(download.suggestedFilename()).toMatch(new RegExp(`^${config.siteId}-my-data-\\d{4}-\\d{2}-\\d{2}\\.json$`));
  const data = JSON.parse(await (await download.createReadStream()).toArray().then((c) => Buffer.concat(c).toString()));
  expect(data.account).toBeNull();
  expect(Object.values(data.device.progress)[0]).toHaveProperty(['lessons', '00-how-to-use']);
});

test('delete my progress on this device asks once, then deletes', async ({ page }) => {
  await page.goto(`${lesson}1/`);
  await page.goto(`progress/`);
  await page.getByRole('button', { name: t('progress.deleteDevice') }).click();
  await page.getByRole('button', { name: t('progress.cancel') }).click();
  expect(await deviceProgress(page)).toHaveProperty('00-how-to-use');
  await page.getByRole('button', { name: t('progress.deleteDevice') }).click();
  await page.getByRole('button', { name: t('progress.deleteDeviceYes') }).click();
  await expect(page.getByRole('status')).toHaveText(t('progress.deletedDevice'));
  expect(await deviceProgress(page)).toEqual({});
});

test('progress card: lessons, QR code, and the QR link restores progress on another device', async ({ page, browser }) => {
  await page.goto(`${lesson}1/`);
  await page.goto(`${lesson}2/`);
  await page.goto(`${lesson}done/`);
  await page.goto(`progress/`);
  const lessons = await page.locator('[data-lesson-id]').count();
  await page.getByRole('link', { name: t('progress.print') }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('card.title'));
  await expect(page.locator('[data-qr] svg[role="img"]')).toHaveAttribute('aria-label', t('card.qrLabel'));
  // Only the lessons started or finished, and one line for the rest (one sheet with any number of lessons).
  await expect(page.locator('[data-card-lessons] li')).toHaveCount(1);
  await expect(page.locator('[data-card-lessons] li[data-done="true"]')).toHaveCount(1);
  await expect(page.locator('[data-not-started]')).toHaveText(t('card.notStarted', { n: lessons - 1 }));
  await expect(page.locator('[data-empty]')).toBeHidden();
  const link = await page.locator('[data-card]').getAttribute('data-restore');
  expect(link).toMatch(new RegExp(`^${config.url}${config.basePath}restore/#p=v2~0=1-2!$`));
  // Static site: no word code section.
  await expect(page.locator('[data-words]')).toHaveCount(config.features.progressSync ? 1 : 0);

  // "Another device": a fresh browser context opens the QR link (on this test server).
  const other = await browser.newContext();
  const phone = await other.newPage();
  await phone.goto(`restore/#p=${link!.split('#p=')[1]}`);
  // Asked first: a link alone never changes the progress.
  await expect(phone.getByRole('heading', { name: t('restore.askQr') })).toBeFocused();
  expect(await deviceProgress(phone)).toEqual({});
  await phone.getByRole('button', { name: t('restore.askYes') }).click();
  await expect(phone.getByRole('status')).toHaveText(t('restore.fromQr'));
  await expect(phone).toHaveURL(new RegExp(`${root}restore/$`)); // fragment cleared
  const restored = await deviceProgress(phone);
  expect(restored['00-how-to-use'].seenSteps).toEqual([1, 2]);
  expect(restored['00-how-to-use'].finishedAt).toBeTruthy();
  await other.close();
});

test('a broken QR link says so and changes nothing', async ({ page }) => {
  await page.goto(`restore/#p=v1~BROKEN`);
  await expect(page.getByRole('status')).toHaveText(t('restore.badQr'));
  expect(await deviceProgress(page)).toEqual({});
  await page.goto('');
  await page.goto(`restore/#p=v1%25`); // a broken escape: no script error, same message
  await expect(page.getByRole('status')).toHaveText(t('restore.badQr'));
});

test('a QR link is asked about; "No" changes nothing; unknown lessons and steps are dropped', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`restore/#p=v1~00-how-to-use=1-2`);
  await page.getByRole('button', { name: t('restore.askNo') }).click();
  await expect(page.getByRole('status')).toHaveText(t('restore.askDeclined'));
  expect(await deviceProgress(page)).toEqual({});

  // A crafted link: a lesson this site does not have and steps beyond the real ones.
  await page.goto(''); // (a fresh load: a hash change alone does not run the page again)
  await page.goto(`restore/#p=v1~00-how-to-use=1-2,400-500~99-not-here=1-500`);
  await page.getByRole('button', { name: t('restore.askYes') }).click();
  const stored = await deviceProgress(page);
  expect(Object.keys(stored)).toEqual(['00-how-to-use']);
  expect(stored['00-how-to-use'].seenSteps).toEqual([1, 2]);

  // Far longer than any QR code: refused at once.
  await page.goto('');
  await page.goto(`restore/#p=v1~${'00-how-to-use=1,'.repeat(400)}1`);
  await expect(page.getByRole('status')).toHaveText(t('restore.badQr'));
  expect(errors).toEqual([]);
});

test('the card prints on A4 without header, footer or buttons', async ({ page }) => {
  await page.goto(`${lesson}1/`);
  await page.goto(`card/`);
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.site-header')).toBeHidden();
  await expect(page.locator('.site-footer')).toBeHidden();
  await expect(page.locator('[data-print]')).toBeHidden();
  await expect(page.locator('[data-card]')).toBeVisible();
  const pdf = await page.pdf({ format: 'A4', preferCSSPageSize: true });
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
  expect(pages).toBe(1);
  // The code comes first on paper, so a long list of lessons never pushes it off the first sheet.
  const top = async (selector: string) => (await page.locator(selector).boundingBox())!.y;
  expect(await top('[data-qr]')).toBeLessThan(await top('[data-card-lessons]'));
});
