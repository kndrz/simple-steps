/**
 * The default promise, proved on every build (docs/SECURITY-MODEL.md § "What the browser stores"):
 * every page and the learner flows make the browser talk to this site only, set no cookie, and
 * store nothing but the keys on the documented allow-list. Plus: no CSP or Trusted Types
 * violation anywhere, and the page hides itself inside another site's frame.
 */
import { readFileSync } from 'node:fs';
import { expect, test, type BrowserContext, type Page } from '@playwright/test';
import { builtPages, config, guide, guideStepWith, guideUrl, t } from './helpers';

/** Rows of the allow-list table in docs/SECURITY-MODEL.md: | `localStorage` | `<siteId>:progress:v1` | … | always | */
function allowList(sync: boolean): { local: string[]; session: string[] } {
  const doc = readFileSync('docs/SECURITY-MODEL.md', 'utf8');
  const rows = [...doc.matchAll(/^\| `(localStorage|sessionStorage)` \| `<siteId>:([^`]+)` \|.*\| (always|sync) \|$/gm)];
  const keys = (area: string) => rows.filter((r) => r[1] === area && (r[3] === 'always' || sync)).map((r) => `${config.siteId}:${r[2]}`);
  return { local: keys('localStorage'), session: keys('sessionStorage') };
}

/** Everything the browser sends or keeps that this test must see. */
function watch(context: BrowserContext, origin: string) {
  const outside: string[] = [];
  const violations: string[] = [];
  context.on('request', (r) => {
    const url = r.url();
    if (!url.startsWith(`${origin}/`) && !/^(data|blob):/.test(url)) outside.push(url);
  });
  context.on('page', (p) => listen(p, violations));
  return { outside, violations };
}

function listen(page: Page, violations: string[]) {
  page.on('console', (m) => {
    if (/Content Security Policy|Trusted Type|TrustedHTML/i.test(m.text())) violations.push(`${page.url()}: ${m.text()}`);
  });
  page.on('pageerror', (e) => violations.push(`${page.url()}: ${e.message}`));
}

test('default build: every page talks only to this site, no cookies, only allow-listed storage', async ({ browser, baseURL }, info) => {
  test.skip(info.project.name !== 'desktop', 'once is enough: same pages on every screen size');
  // Every built page (lessons, steps, legal pages, progress, card, restore, 404 …). Each one is given
  // time to go quiet, so the limit grows with the site: a new lesson must not turn this test red.
  const pages = builtPages();
  test.setTimeout(240_000 + pages.length * 1_500);
  const origin = new URL(baseURL!).origin;
  const context = await browser.newContext({ baseURL });
  const seen = watch(context, origin);
  const page = await context.newPage();
  listen(page, seen.violations);

  expect(pages.length).toBeGreaterThan(20);
  for (const path of pages) {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
  }

  // The learner flows that write storage: pick the learner, tick a step, finish, the card, restore.
  await page.goto('who/');
  await page.goto(`${guideUrl}${guideStepWith('data-did-it')}/`);
  await page.getByRole('checkbox', { name: t('player.didIt') }).check();
  await page.goto(`${guideUrl}done/`);
  await page.goto('card/');
  await expect(page.locator('[data-qr] svg[role="img"]')).toBeVisible();
  await page.goto('');
  await page.goto(`restore/#p=v1~${guide}=1-2`);
  await page.getByRole('button', { name: t('restore.askYes') }).click();
  await page.goto('progress/');
  await page.waitForLoadState('networkidle');

  expect(seen.outside, 'requests to another origin').toEqual([]);
  expect(seen.violations, 'CSP / Trusted Types violations or script errors').toEqual([]);

  expect(await context.cookies(), 'cookies').toEqual([]);
  expect(await page.evaluate(() => document.cookie)).toBe('');

  const allowed = allowList(config.features?.progressSync === true);
  expect(allowed.local.length, 'the allow-list in docs/SECURITY-MODEL.md was found').toBeGreaterThan(0);
  const stored = await page.evaluate(() => ({ local: Object.keys(localStorage), session: Object.keys(sessionStorage) }));
  expect(stored.local.length, 'the site stored the progress').toBeGreaterThan(0);
  expect(
    stored.local.filter((k) => !allowed.local.includes(k)),
    'localStorage keys not on the allow-list',
  ).toEqual([]);
  expect(
    stored.session.filter((k) => !allowed.session.includes(k)),
    'sessionStorage keys not on the allow-list',
  ).toEqual([]);

  const other = await page.evaluate(async () => ({
    indexedDB: (await indexedDB.databases?.())?.length ?? 0,
    caches: (await caches.keys()).length,
    serviceWorkers: (await navigator.serviceWorker?.getRegistrations())?.length ?? 0,
  }));
  expect(other).toEqual({ indexedDB: 0, caches: 0, serviceWorkers: 0 });
  await context.close();
});

test("inside another site's frame the page hides itself (clickjacking guard)", async ({ page, baseURL }) => {
  // about:blank is another origin than the test server.
  await page.setContent(`<iframe src="${baseURL}progress/" width="800" height="600"></iframe>`);
  const frame = page.frameLocator('iframe');
  await expect(frame.locator('html')).toBeHidden();
  // Opened normally, the same page shows.
  await page.goto('progress/');
  await expect(page.locator('h1')).toBeVisible();
});
