/**
 * The Practise page (/practice/, src/pages/[...lang]/practice.astro): every lesson with a Try it or
 * questions, level by level, each link opening its page; linked from the lists of lessons and My
 * progress; static (works without JavaScript); its first screen on the smallest phone, also in a
 * made-up language whose words are 40% longer. Axe runs on it with every other page (a11y.spec.ts).
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { expect, type Page, test } from '@playwright/test';
import { config, finishGuide, guideUrl, scrollsSideways, tIn } from './helpers';
import { stretched, stretcher } from './long-words';

const locales = config.locales as string[];
const at = (code: string, path: string) => (code === config.defaultLocale ? path : `${code}/${path}`);
const built = (path: string) => readFileSync(`dist/${path}index.html`, 'utf8');

test.skip(!existsSync('dist/practice/index.html'), 'this site has no lesson with a practice');

/** The listed lessons of a language that have a Try it or questions, from the built pages. */
function practised(code: string): string[] {
  const list = built(at(code, 'lessons/'));
  const ids = [...list.matchAll(/data-lesson-id="([^"]+)"/g)].map((m) => m[1]!);
  return ids.filter((id) => {
    const dir = `dist/${at(code, `lessons/${id}/`)}`;
    if (existsSync(`${dir}check/index.html`)) return true;
    return readdirSync(dir).some((n) => /^\d+$/.test(n) && readFileSync(`${dir}${n}/index.html`, 'utf8').includes('data-try-data'));
  });
}

for (const code of locales) {
  test(`${code}: every lesson with a practice has its row, each link opens its practice`, async ({ page }, info) => {
    test.skip(info.project.name === 'phone', 'the links are the same on a phone');
    const t = tIn(code);
    await page.goto(at(code, 'practice/'));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('practicePage.title'));
    const rows = page.locator('[data-practice-row]');
    expect(await rows.evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.practiceRow))).toEqual(practised(code));
    // Nothing locked, numbered or marked: a name and its links, no state.
    await expect(page.locator('main ol, main .progress-state, main [data-state]')).toHaveCount(0);
    for (const row of await rows.all()) {
      const id = await row.getAttribute('data-practice-row');
      const tryLink = row.locator('[data-practice-try]');
      const checkLink = row.locator('[data-practice-check]');
      expect((await tryLink.count()) + (await checkLink.count()), `${id}: no link`).toBeGreaterThan(0);
      if (await tryLink.count()) {
        await expect(tryLink).toHaveText(t('practicePage.tryIt'));
        const res = await page.request.get((await tryLink.getAttribute('href'))!);
        expect(res.ok(), `${id}: Try it`).toBe(true);
        // The step with the practice, or the device question in front of it (steps per device).
        expect(await res.text(), `${id}: Try it`).toMatch(/data-try-data|data-device-question/);
      }
      if (await checkLink.count()) {
        await expect(checkLink).toHaveText(t('practicePage.check'));
        const res = await page.request.get((await checkLink.getAttribute('href'))!);
        expect(res.ok(), `${id}: Check yourself`).toBe(true);
        expect(await res.text(), `${id}: Check yourself`).toContain('class="check-list"');
      }
    }
  });
}

test('linked from the lists of lessons and from My progress once a lesson is finished, as a plain link and a plain key', async ({
  page,
}) => {
  // Nothing finished: nothing to practise, so no link on the lists or on My progress (a lesson only
  // begun has nothing to practise again yet; walk 2026-12-26, design council 2026-12-30).
  // (one browser for every language: the lesson finished in the first one counts in the others)
  await page.goto(at(locales[0]!, 'lessons/'));
  await expect(page.locator('.lesson-views [data-practice-link]')).toBeHidden();
  await page.goto(at(locales[0]!, 'progress/'));
  await expect(page.locator('[data-practice-link]')).toBeHidden();
  await page.goto(at(locales[0]!, `${guideUrl}1/`));
  await page.goto(at(locales[0]!, 'lessons/'));
  await expect(page.locator('[data-lesson-id]').first()).toBeAttached();
  await expect(page.locator('.lesson-views [data-practice-link]')).toBeHidden();
  await page.goto(at(locales[0]!, 'progress/'));
  await expect(page.locator('[data-practice-link]')).toBeHidden();
  await finishGuide(page);
  for (const code of locales) {
    const t = tIn(code);
    for (const path of ['lessons/', 'lessons/topics/']) {
      await page.goto(at(code, path));
      const link = page.locator('.lesson-views [data-practice-link]');
      await expect(link).toHaveText(t('practicePage.link'));
      await link.click();
      await expect(page).toHaveURL(new RegExp(`${at(code, 'practice/')}$`));
    }
    await page.goto(at(code, 'progress/'));
    const key = page.locator('[data-practice-link]');
    await expect(key).toHaveText(t('practicePage.fromProgress'));
    await expect(key).toHaveClass(/button-secondary/);
    await key.click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('practicePage.title'));
  }
  // Not a tab of the menu.
  await expect(page.locator('.site-header [href$="practice/"]')).toHaveCount(0);
});

test('"Check yourself" from Practise: the questions, then back to Practise; nothing finished or stored', async ({ page }) => {
  await page.goto('practice/');
  const check = page.locator('[data-practice-check]').first();
  await check.click();
  await expect(page).toHaveURL(/\/check\/#from=practice$/);
  // Practise is a door to each practice, not a list to finish: no "Finish the lesson".
  await expect(page.locator('[data-check-finish]')).toBeHidden();
  const back = page.locator('[data-check-way="practice"]');
  await expect(back).toBeVisible();
  await back.locator('a').click();
  await expect(page).toHaveURL(/\/practice\/$/);
  const stored = await page.evaluate(() => JSON.stringify(Object.values(localStorage)));
  expect(stored).not.toContain('finishedAt');
});

test('without JavaScript: the same rows and links', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('practice/');
  await expect(page.locator('[data-practice-row]').first()).toBeVisible();
  await expect(page.locator('[data-practice-try], [data-practice-check]').first()).toBeVisible();
  await context.close();
});

/** The title and the first lesson's name with its first link, whole above the bottom of the screen; nothing sideways. */
async function firstScreen(page: Page, size: { width: number; height: number }) {
  const out: string[] = [];
  for (const [name, locator] of [
    ['title', page.locator('h1')],
    ['first lesson', page.locator('[data-practice-row] h3').first()],
    ['its first link', page.locator('[data-practice-row] .nav-list a').first()],
  ] as const) {
    const box = await locator.boundingBox();
    if (!box || box.y < 0 || box.y + box.height > size.height)
      out.push(`${name} not in the first screen (${box && Math.round(box.y + box.height)}px)`);
  }
  if (await scrollsSideways(page)) out.push('scrolls sideways');
  return out;
}

test('the first screen of the smallest phone (320x568): the title, the first lesson and its first link', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'phone size');
  const size = { width: 320, height: 568 };
  await page.setViewportSize(size);
  for (const code of locales) {
    await page.goto(at(code, 'practice/'));
    expect(await firstScreen(page, size), code).toEqual([]);
  }
});

test('a language with 40% longer words (320x568): the same first screen, nothing sideways', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'phone size');
  test.skip(!locales.includes('en'), 'the made-up language is made from English');
  const stretch = stretcher('locales/en.json');
  await page.route('**/*', async (route) => {
    if (route.request().resourceType() !== 'document') return route.continue();
    const response = await route.fetch();
    await route.fulfill({ response, body: stretch(await response.text()) });
  });
  const size = { width: 320, height: 568 };
  await page.setViewportSize(size);
  await page.goto(at('en', 'practice/'));
  await expect(page.locator('h1')).toHaveText(stretched(tIn('en')('practicePage.title')));
  expect(await firstScreen(page, size)).toEqual([]);
});
