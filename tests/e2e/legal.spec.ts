/**
 * What the legal pages promise matches the build (audit PR-1, PR-2, HD-4). The gate builds a hidden
 * test site (NOINDEX=true): while site.config.yaml has the template operator, the pages say
 * "test site" instead of fake details, every page carries noindex, there is no sitemap, and
 * robots.txt still lets crawlers read the noindex. The public build is checked by the fork test.
 */
import { existsSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { builtPages, config, guideCover, root, t } from './helpers';

const template = /^Your\b|@example\.(org|com|net)$/;
const testSite = template.test(config.operator.name) || template.test(config.operator.email);

test('a test build: noindex on every page, no sitemap, robots.txt lets crawlers see the noindex', () => {
  for (const path of builtPages()) {
    expect(readFileSync(`dist/${path.endsWith('.html') ? path : `${path}index.html`}`, 'utf8'), path).toContain(
      '<meta name="robots" content="noindex"',
    );
  }
  expect(existsSync('dist/sitemap.xml')).toBe(false);
  expect(readFileSync('dist/robots.txt', 'utf8')).toBe('User-agent: *\nAllow: /\n');
});

test('legal pages never show the template operator', async ({ page }) => {
  for (const slug of ['privacy', 'imprint', 'terms', 'accessibility']) {
    await page.goto(`${slug}/`);
    const text = await page.locator('main').innerText();
    if (!testSite) {
      // A real operator: the imprint names them.
      if (slug === 'imprint') expect(text, slug).toContain(config.operator.name);
      continue;
    }
    expect(text, slug).not.toContain(config.operator.name);
    expect(text, slug).not.toContain(config.operator.email);
    if (slug === 'privacy' || slug === 'imprint') {
      await expect(page.locator('main strong').first(), slug).toBeVisible();
    }
  }
});

test('the privacy notice names the host and tells the truth about transfers', async ({ page }) => {
  await page.goto('privacy/');
  // Short hyphenated words carry an invisible word joiner (src/lib/hyphens.ts): "EU-US" stays on one line.
  const text = (await page.locator('main').innerText()).replaceAll('\u2060', '');
  const host = config.legal.hostingProvider;
  expect(text).toContain(host.name);
  if (host.outsideEEA) {
    expect(text).toContain(host.safeguard);
    expect(text).toContain(host.country);
  }
  // Retention: a number only when the host states one.
  if (!host.logRetentionDays) expect(text).not.toMatch(/\b90\b/);
});

test('the footer, the same on every page: one "not affiliated" line whose link opens the trademarks and licences on the imprint page', async ({
  page,
}) => {
  for (const path of ['', guideCover(), `${guideCover()}1/`, 'lessons/']) {
    await page.goto(path);
    const fine = page.locator('.site-footer .footer-fine');
    await expect(fine, path).toContainText(t('footer.notAffiliated'));
    await expect(fine.locator('a'), path).toHaveCount(1);
  }
  await page.locator('[data-footer-trademarks]').click();
  await expect(page).toHaveURL(new RegExp(`${root}imprint/$`));
  // The list of trademarks and the licences stand here now, then the licences of the font, icons and colours.
  await expect(page.locator('main .prose h2')).toHaveCount(2);
  const notices = page.locator('main [data-third-party]');
  await expect(notices).toHaveText(t('footer.thirdParty'));
  expect((await page.request.get((await notices.getAttribute('href'))!)).status()).toBe(200);
});
