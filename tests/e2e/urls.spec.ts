/**
 * Addresses: the default language is the site root, other languages live under
 * their ISO code (/en/), and the old /<defaultLocale>/... addresses, like those of a lesson folded
 * into another, still lead to the right page.
 */
import { existsSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { config, foldedLesson, guide, guideUrl, lang, legacyPrefix, root, storedProgress, t } from './helpers';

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

test('a lesson folded into another: its old addresses lead to the lesson that took its place', async ({ page }) => {
  const folded = foldedLesson();
  test.skip(!folded, 'no lesson replaces another');
  const { id, old } = folded!;
  for (const rest of ['', 'done/']) {
    await page.goto(`lessons/${old}/${rest}`);
    await expect(page).toHaveURL(new RegExp(`${root}lessons/${id}/$`));
  }
  // Each language whose copy of the lesson replaces it too.
  for (const other of others.filter((l) => existsSync(`content/${l}/lessons/${id}/index.md`))) {
    if (!readFileSync(`content/${other}/lessons/${id}/index.md`, 'utf8').includes(old)) continue;
    await page.goto(`${other}/lessons/${old}/`);
    await expect(page).toHaveURL(new RegExp(`${root}${other}/lessons/${id}/$`));
    await expect(page.locator('html')).toHaveAttribute('lang', other);
  }
});

test('a wrong address says "not found" in the language of the address', async ({ page }) => {
  // Hosts serve the one /404.html for every wrong address; it follows the address's language.
  for (const l of config.locales as string[]) {
    const words = JSON.parse(readFileSync(`locales/${l}.json`, 'utf8'));
    const prefix = l === lang ? '' : `${l}/`;
    const response = await page.goto(`${prefix}no-such-page-x404/`);
    expect(response?.status(), l).toBe(404);
    await expect(page.locator('html'), l).toHaveAttribute('lang', l);
    await expect(page.getByRole('heading', { level: 1 }), l).toHaveText(words.notFound.title);
    await expect(page.locator('h1'), l).toHaveCount(1);
    const home = page.getByRole('link', { name: words.notFound.home });
    await expect(home, l).toHaveAttribute('href', `${config.basePath}${prefix}`);
    // The menu and the footer are in that language too.
    await expect(page.locator('.site-header nav'), l).toHaveAttribute('aria-label', words.nav.main);
    if (config.locales.length > 1) await expect(page.locator('.lang-switch'), l).toHaveAttribute('aria-label', words.nav.language);
    await expect(page, l).toHaveTitle(new RegExp(`^${words.notFound.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
    // The contact address in the footer swapped in has its "Copy" key, as on every page.
    const copy = page.locator('.site-footer [data-copy-email]');
    if ((await copy.count()) > 0) await expect(copy.first(), l).toBeVisible();
  }
});

test('a shared link shows the page and the site picture; the 404 page names no address of its own', async ({ page }) => {
  const html = await (await page.request.get('lessons/')).text();
  expect(html).toContain(`<meta property="og:url" content="${config.url}${config.basePath}lessons/">`);
  expect(html).toContain(`<meta property="og:locale" content="${t('meta.ogLocale')}">`);
  const image = html.match(/<meta property="og:image" content="([^"]+)">/)?.[1];
  expect(image, 'og:image').toBeTruthy();
  const picture = await page.request.get(image!.replace(config.url + config.basePath, ''));
  expect(picture.status()).toBe(200);
  expect(picture.headers()['content-type']).toContain('image/');
  const notFound = await (await page.request.get('no-such-page-x404/')).text();
  expect(notFound).not.toContain('rel="canonical"');
  expect(notFound).not.toContain('rel="alternate"');
  expect(notFound).not.toContain('og:url');
});
