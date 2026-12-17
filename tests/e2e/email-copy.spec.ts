/**
 * Every email address has a "Copy" key (src/lib/email-copy.ts, docs/DESIGN.md "Email addresses"):
 * press it and the clipboard holds exactly the address, the key says "Copied" and keeps focus;
 * when the browser will not copy, the address is selected and a line says what to do; without
 * JavaScript the address is still there to select. `check-dist` makes sure no address lacks it.
 */
import { expect, type Page, test } from '@playwright/test';
import { config, t } from './helpers';

const address = config.operator.email;
const footerEmail = (page: Page) => page.locator('footer [data-email-copy]');

test('Copy puts the exact address on the clipboard, says Copied, keeps focus, then goes back', async ({ page, browserName }, info) => {
  test.skip(browserName !== 'chromium' || info.project.name !== 'desktop', 'clipboard permission is a Chromium desktop feature');
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('');
  await expect(page.locator('footer .email-hint')).toHaveText(t('email.hint'));
  const key = page.locator('footer').getByRole('button', { name: t('email.copyName', { address }) });
  await expect(key).toBeVisible();
  await key.click();
  await expect(key).toBeFocused();
  await expect(key.locator('.email-copy-label')).toHaveText(t('email.copied'));
  await expect(footerEmail(page).locator('[data-email-status]')).toHaveText(t('email.copiedSay'));
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(address);
  await expect(key.locator('.email-copy-label')).toHaveText(t('email.copy'), { timeout: 5000 });
  await expect(key).toBeFocused();
});

test('the legal pages show their addresses with the same key and line', async ({ page }) => {
  await page.goto('imprint/');
  const emails = page.locator('main [data-email-copy]');
  // A hidden test build with the template operator shows no address on the legal pages.
  test.skip((await emails.count()) === 0, 'test site: no operator address on the legal pages');
  await expect(emails.first().locator('.email-address')).toHaveText(address);
  await expect(emails.first().getByRole('button', { name: t('email.copyName', { address }) })).toBeVisible();
  await expect(page.locator('main .email-hint').first()).toHaveText(t('email.hint'));
});

test('when the browser will not copy, the address is selected and a line says to copy it by hand', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('no')) } });
    document.execCommand = () => false;
  });
  await page.goto('');
  const key = footerEmail(page).getByRole('button');
  await key.click();
  const status = footerEmail(page).locator('[data-email-status]');
  await expect(status).toHaveText(t('email.failed'));
  await expect(status).toBeVisible();
  await expect(key).toBeFocused();
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe(address);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the address is still shown, the key is hidden, the line says to select and copy', async ({ page }) => {
    await page.goto('');
    await expect(footerEmail(page).locator('.email-address')).toHaveText(address);
    await expect(footerEmail(page).getByRole('button')).toBeHidden();
    await expect(page.locator('footer .email-hint')).toHaveText(t('email.hintNoJs'));
  });
});

test('a long address breaks inside the line at 320px, never sideways', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('');
  const long = `a.very.long.name.of.somebody.who.writes.here@${'subdomain.'.repeat(3)}example.org`;
  await footerEmail(page)
    .locator('.email-address')
    .evaluate((a, text) => {
      a.textContent = text;
    }, long);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const box = await footerEmail(page).getByRole('button').boundingBox();
  expect(box && box.x + box.width).toBeLessThanOrEqual(320);
  expect(box?.height).toBeGreaterThanOrEqual(48);
});
