/**
 * The default promise, proved on every build (docs/SECURITY-MODEL.md § "What the browser stores"):
 * every page and the learner flows make the browser talk to this site only, set no cookie, and
 * store nothing but the keys on the documented allow-list. Plus: no CSP or Trusted Types
 * violation anywhere, and the page hides itself inside another site's frame.
 */
import { readFileSync } from 'node:fs';
import { expect, test, type BrowserContext, type Page, type Request } from '@playwright/test';
import { builtPages, comeBackPage, config, goOnFrom, guide, guideStepWith, guideUrl, t } from './helpers';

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

/**
 * Waits until a tab is quiet: nothing open and nothing new for half a second, so late scripts had
 * their chance to call somewhere. Counted here from the tab's own requests: on a busy machine
 * Playwright's 'networkidle' now and then never fires for a page that has long finished loading.
 */
function traffic(tab: Page) {
  const open = new Set<Request>();
  let last = Date.now();
  const ended = (r: Request) => {
    open.delete(r);
    last = Date.now();
  };
  tab.on('request', (r) => {
    open.add(r);
    last = Date.now();
  });
  tab.on('requestfinished', ended);
  tab.on('requestfailed', ended);
  return async (path: string) => {
    const giveUp = Date.now() + 60_000;
    while (open.size > 0 || Date.now() - last < 500) {
      const waiting = [...open].map((r) => r.url()).join(', ');
      expect(Date.now(), `${path || 'home'}: still loading after a minute: ${waiting}`).toBeLessThan(giveUp);
      await new Promise((done) => setTimeout(done, 50));
    }
  };
}

/**
 * The pages are opened in SHARES tests, each its own share (every SHARES-th page, so each holds every kind of
 * page). In one test the crawl took 27 minutes at 216 lessons, longer than a part of the browser tests should take:
 * the parts are made of whole tests (scripts/browser-part.ts).
 */
const SHARES = 8;

/** No cookie, and nothing stored but the allow-listed keys: what the browser kept in `context`, read on `page`. */
async function keptOnlyAllowed(context: BrowserContext, page: Page) {
  expect(await context.cookies(), 'cookies').toEqual([]);
  expect(await page.evaluate(() => document.cookie)).toBe('');

  const allowed = allowList(config.features?.progressSync === true);
  expect(allowed.local.length, 'the allow-list in docs/SECURITY-MODEL.md was found').toBeGreaterThan(0);
  const stored = await page.evaluate(() => ({ local: Object.keys(localStorage), session: Object.keys(sessionStorage) }));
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
  return stored;
}

for (let share = 1; share <= SHARES; share++) {
  test(`default build: every page talks only to this site, no cookies, only allow-listed storage (pages, share ${share} of ${SHARES})`, async ({
    browser,
    baseURL,
  }, info) => {
    test.skip(info.project.name !== 'desktop', 'once is enough: same pages on every screen size');
    // Every built page (lessons, steps, legal pages, progress, card, restore, 404 …), this test's share of them.
    // Each one is given time to go quiet, so the limit grows with the site: a new lesson must not turn this test red.
    const all = builtPages();
    expect(all.length).toBeGreaterThan(20);
    const pages = all.filter((_, i) => i % SHARES === share - 1);
    test.setTimeout(120_000 + pages.length * 1_500);
    const origin = new URL(baseURL!).origin;
    const context = await browser.newContext({ baseURL });
    const seen = watch(context, origin);
    const page = await context.newPage();
    listen(page, seen.violations);

    // Four tabs of the same context share the pages: half a second of quiet on each adds up.
    const queue = [...pages];
    let opened = 0;
    const crawl = async (tab: Page) => {
      const quiet = traffic(tab);
      for (let path = queue.shift(); path !== undefined; path = queue.shift()) {
        await tab.goto(path, { timeout: 60_000 });
        await quiet(path);
        opened++;
      }
    };
    const more = [await context.newPage(), await context.newPage(), await context.newPage()];
    await Promise.all([crawl(page), ...more.map(crawl)]);
    expect(opened, "every page of this test's share was opened").toBe(pages.length);
    for (const tab of more) await tab.close();

    expect(seen.outside, 'requests to another origin').toEqual([]);
    expect(seen.violations, 'CSP / Trusted Types violations or script errors').toEqual([]);
    await keptOnlyAllowed(context, page);
    await context.close();
  });
}

test('default build: the learner flows that write storage talk only to this site, set no cookies, keep only allow-listed keys', async ({
  browser,
  baseURL,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'once is enough: same pages on every screen size');
  const origin = new URL(baseURL!).origin;
  const context = await browser.newContext({ baseURL });
  const seen = watch(context, origin);
  const page = await context.newPage();
  listen(page, seen.violations);
  const quiet = traffic(page);

  // The learner flows that write storage: pick the learner, tick a step, finish, close the come-back card, the card, restore.
  await page.goto('who/');
  await page.goto(`${guideUrl}${guideStepWith('data-did-it-next')}/`);
  await goOnFrom(page); // its "Continue" ticks it
  await page.goto(`${guideUrl}done/`);
  const comeBack = comeBackPage();
  if (comeBack) {
    await page.goto(comeBack);
    await page.getByRole('button', { name: t('comeBack.close') }).click();
  }
  await page.goto('card/');
  await expect(page.locator('[data-qr] svg[role="img"]')).toBeVisible();
  await page.goto('');
  await page.goto(`restore/#p=v1~${guide}=1-2`);
  await page.getByRole('button', { name: t('restore.askYes') }).click();
  await page.goto('progress/');
  await quiet('progress/');

  expect(seen.outside, 'requests to another origin').toEqual([]);
  expect(seen.violations, 'CSP / Trusted Types violations or script errors').toEqual([]);
  const stored = await keptOnlyAllowed(context, page);
  expect(stored.local.length, 'the site stored the progress').toBeGreaterThan(0);
  await context.close();
});
