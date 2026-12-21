/**
 * "Check yourself" on every lesson, in every language (decision 010): on a 360px phone each page
 * opens its answers by keyboard and by touch, every answer unfolds "Right." or "Not this one." with
 * its reason, nothing is cut off with the text twice as big, and it all works without JavaScript.
 * Every lesson with questions offers them on its end page. tests/e2e/practice.spec.ts covers the
 * first page's look (axe, 48px keys) and that nothing is stored.
 */
import { existsSync, readFileSync } from 'node:fs';
import { expect, type Page, test } from '@playwright/test';
import { builtPages, config } from './helpers';

/** Every built check page, with the language its words are in (the default one lives at the root). */
const pages = builtPages()
  .filter((p) => /(^|\/)lessons\/[^/]+\/check\/$/.test(p))
  .map((path) => {
    const prefix = path.split('/')[0] ?? '';
    return { path, lang: config.locales.includes(prefix) ? prefix : (config.defaultLocale as string) };
  });

const strings = new Map<string, Record<string, Record<string, string>>>();
/** A UI string of a language (locales/<lang>.json). */
function tIn(lang: string, key: string): string {
  if (!strings.has(lang)) strings.set(lang, JSON.parse(readFileSync(`locales/${lang}.json`, 'utf8')));
  const raw = key.split('.').reduce((o: any, k) => o?.[k], strings.get(lang));
  if (typeof raw !== 'string') throw new Error(`no string ${key} in ${lang}`);
  return raw;
}

test.beforeEach(() => {
  test.skip(!pages.length, 'no lesson of this site has questions');
  // Touch and a phone's width: the phone project (Pixel 7) has a touch screen.
  test.skip(test.info().project.name !== 'phone', 'a phone with a touch screen');
});

/** The answers of the page, each with whether it is the right one. */
async function answers(page: Page) {
  const all = page.locator('details.check-answer');
  return Promise.all((await all.all()).map(async (el) => ({ el, right: (await el.locator('.try-says.is-right').count()) > 0 })));
}

/** The verdict under an open answer says right or not, then a reason. */
async function saysWhy(answer: { el: ReturnType<Page['locator']>; right: boolean }, lang: string, where: string) {
  const says = answer.el.locator('.try-says');
  await expect(says, where).toBeVisible();
  const verdict = tIn(lang, answer.right ? 'check.right' : 'check.wrong');
  const text = ((await says.textContent()) ?? '').replace(/\s+/g, ' ').trim();
  expect(text.startsWith(verdict), `${where}: "${text}"`).toBe(true);
  expect(text.slice(verdict.length).trim().length, `${where}: a reason after "${verdict}"`).toBeGreaterThan(5);
}

/** What sticks out of the page or out of its own box (the a11y spec's test, on the questions). */
function cutOff(page: Page) {
  return page.evaluate(() => {
    const out: string[] = [];
    const edge = document.documentElement.clientWidth + 1;
    if (document.documentElement.scrollWidth > edge) out.push(`the page is ${document.documentElement.scrollWidth}px wide`);
    const name = (el: Element) => `${el.tagName.toLowerCase()} "${(el.textContent ?? '').trim().slice(0, 24)}"`;
    for (const el of document.querySelectorAll<HTMLElement>('main :is(h1, h2, p, li, summary, figure, img, a)')) {
      if (!el.getClientRects().length) continue;
      if (el.getBoundingClientRect().right > edge) out.push(`${name(el)} runs past the page`);
      if (el.tagName !== 'A' && (el.clientWidth > 1 || el.clientHeight > 1) && el.scrollWidth > el.clientWidth + 1)
        out.push(`${name(el)}: its words stick out of it`);
    }
    return [...new Set(out)];
  });
}

for (const { path, lang } of pages) {
  test(`/${path}: by keyboard and by touch every answer says right or not and why; text twice as big fits`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(path);
    // A button's name in a question or an answer shows bold, never its asterisks.
    expect(await page.locator('main').textContent(), 'asterisks of **bold** in sight').not.toContain('**');
    const all = await answers(page);
    expect(all.length, 'answers').toBeGreaterThanOrEqual(4);
    for (const [i, answer] of all.entries()) {
      const summary = answer.el.locator('> summary');
      const where = `answer ${i + 1}`;
      // Keyboard: the key takes the focus and Enter opens it, Enter again closes it.
      await summary.focus();
      await expect(summary).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(answer.el, `${where} by keyboard`).toHaveAttribute('open', '');
      await saysWhy(answer, lang, `${where} by keyboard`);
      await page.keyboard.press('Enter');
      await expect(answer.el, `${where} closed again`).not.toHaveAttribute('open', '');
      // Touch: a tap opens it.
      await summary.tap();
      await expect(answer.el, `${where} by touch`).toHaveAttribute('open', '');
      await saysWhy(answer, lang, `${where} by touch`);
    }
    // Every question has a right answer and one that is not.
    for (const q of await page.locator('.check-question').all()) {
      await expect(q.locator('.try-says.is-right')).not.toHaveCount(0);
      await expect(q.locator('.try-says.is-again')).not.toHaveCount(0);
    }
    // Every answer open, the text twice as big: nothing cut off, nothing past the page.
    await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    expect(await cutOff(page)).toEqual([]);
  });
}

test('every built lesson whose practice.yaml has questions has its check page', () => {
  const built = new Set(builtPages());
  const missing = builtPages()
    .filter((p) => /(^|\/)lessons\/[^/]+\/done\/$/.test(p))
    .filter((done) => {
      const prefix = done.split('/')[0] ?? '';
      const lang = config.locales.includes(prefix) ? prefix : (config.defaultLocale as string);
      const id = /lessons\/([^/]+)\/done\/$/.exec(done)?.[1] ?? '';
      const file = `content/${lang}/lessons/${id}/practice.yaml`;
      return existsSync(file) && /^check:/m.test(readFileSync(file, 'utf8'));
    })
    .filter((done) => !built.has(done.replace(/done\/$/, 'check/')));
  expect(missing).toEqual([]);
});

test("every language shows a lesson's answers in the same order (right and not, place by place)", () => {
  const order = (path: string) =>
    [...readFileSync(`dist/${path}index.html`, 'utf8').matchAll(/class="try-says (is-right|is-again)"/g)].map((m) => m[1]).join(' ');
  const byLesson = new Map<string, string[]>();
  for (const { path } of pages) {
    const id = /lessons\/([^/]+)\/check\/$/.exec(path)?.[1] ?? '';
    byLesson.set(id, [...(byLesson.get(id) ?? []), order(path)]);
  }
  for (const [id, orders] of byLesson) expect(new Set(orders).size, id).toBe(1);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('every check page opens its answers, each with right or not and why', async ({ page }) => {
    test.setTimeout(60_000 + pages.length * 8_000);
    await page.setViewportSize({ width: 360, height: 740 });
    for (const { path, lang } of pages) {
      await page.goto(path);
      for (const [i, answer] of (await answers(page)).entries()) {
        await answer.el.locator('> summary').click();
        await saysWhy(answer, lang, `/${path} answer ${i + 1}`);
      }
    }
  });
});

test('the end page of every lesson with questions offers them', async ({ page }) => {
  test.setTimeout(60_000 + pages.length * 4_000);
  await page.setViewportSize({ width: 360, height: 740 });
  for (const { path, lang } of pages) {
    await page.goto(path.replace(/check\/$/, 'done/'));
    const link = page.locator('[data-check-link]');
    await expect(link, path).toBeVisible();
    await expect(link, path).toContainText(tIn(lang, 'check.open'));
    expect(new URL((await link.getAttribute('href')) ?? '', page.url()).pathname.endsWith(`/${path}`), path).toBe(true);
  }
});
