/**
 * Addresses: the default language is the site root, other languages live under
 * their ISO code (/en/), and the old /<defaultLocale>/... addresses still lead to the right page.
 */
import { expect, test } from '@playwright/test';
import { config, guide, guideUrl, lang, legacyPrefix, root, storedProgress, t } from './helpers';

const others: string[] = config.locales.filter((l: string) => l !== lang);

test('the root is the home page of the default language', async ({ page }) => {
  await page.goto('');
  await expect(page).toHaveURL(new RegExp(`${root}$`));
  await expect(page.locator('html')).toHaveAttribute('lang', lang);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${config.url}${config.basePath}`);
  // No /<defaultLocale>/ in any link of the page.
  const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
  expect(hrefs.filter((h) => h.startsWith(`${config.basePath}${legacyPrefix}`))).toEqual([]);
});

test('every other language lives under its code', async ({ page }) => {
  test.skip(!others.length, 'one language only');
  for (const other of others) {
    await page.goto(`${other}/`);
    await expect(page.locator('html')).toHaveAttribute('lang', other);
    await expect(page.locator(`a.brand`)).toHaveAttribute('href', `${config.basePath}${other}/`);
  }
});

test('hreflang links name the same page in every language', async ({ page }) => {
  test.skip(!others.length, 'one language only');
  await page.goto(`${guideUrl}2/`);
  const abs = `${config.url}${config.basePath}`;
  await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveAttribute('href', `${abs}${guideUrl}2/`);
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', `${abs}${guideUrl}2/`);
  for (const other of others) {
    await expect(page.locator(`link[rel="alternate"][hreflang="${other}"]`)).toHaveAttribute('href', `${abs}${other}/${guideUrl}2/`);
  }
});

test('language switch there and back keeps the same page', async ({ page }) => {
  test.skip(!others.length, 'one language only');
  await page.goto(`${others[0]}/lessons/`);
  await page.locator(`.lang-switch a[hreflang="${lang}"]`).click();
  await expect(page).toHaveURL(new RegExp(`${root}lessons/$`));
  await expect(page.locator('html')).toHaveAttribute('lang', lang);
});

test('old addresses with the default language forward to the new ones', async ({ page }) => {
  await page.goto(legacyPrefix);
  await expect(page).toHaveURL(new RegExp(`${root}$`));
  await page.goto(`${legacyPrefix}lessons/${guide}/2/`);
  await expect(page).toHaveURL(new RegExp(`${root}${guideUrl}2/$`));
  await expect(page.locator('html')).toHaveAttribute('lang', lang);
});

test('an old printed progress card still restores (the #hash survives the forward)', async ({ page }) => {
  await page.goto(`${legacyPrefix}restore/#p=v1~${guide}=1-2!`);
  await page.getByRole('button', { name: t('restore.askYes') }).click();
  await expect(page.getByRole('status')).toHaveText(t('restore.fromQr'));
  await expect(page).toHaveURL(new RegExp(`${root}restore/$`)); // forwarded, fragment read and cleared
  expect((await storedProgress(page)).lessons[guide].seenSteps).toEqual([1, 2]);
});

test('without JavaScript an old address still forwards (meta refresh)', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  const html = await (await page.request.get(`${legacyPrefix}lessons/`)).text();
  expect(html).toContain(`<link rel="canonical" href="${config.url}${config.basePath}lessons/">`);
  expect(html).toContain('<meta name="robots" content="noindex">');
  await page.goto(`${legacyPrefix}lessons/`);
  await expect(page).toHaveURL(new RegExp(`${root}lessons/$`));
  await context.close();
});
