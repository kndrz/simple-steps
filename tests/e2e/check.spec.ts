/**
 * "Check yourself" on every lesson, in every language (decision 010): on a 360px phone each page
 * opens its answers by keyboard and by touch, every answer unfolds "Right." or "Not this one." with
 * its reason, nothing is cut off with the text twice as big, and it all works without JavaScript.
 * The questions stand between a lesson's last step and its end page (docs/LESSONS.md, "See, Do,
 * Your own, Test"): the last step's key opens them, their one key, "Finish the lesson", ends it.
 * They are the lesson's last stone, in the player's frame (live review 2026-12-24, F6): its top
 * bar, the stones with the test last, Back to the last step, and "Finish the lesson" plain until
 * every question has an answer opened.
 * tests/e2e/practice.spec.ts covers the first page's look (axe, 48px keys) and that nothing is stored.
 */
import { existsSync, readFileSync } from 'node:fs';
import { expect, type Page, test } from '@playwright/test';
import { builtPages, config, inScope } from './helpers';

/** Every built check page, with the language its words are in (the default one lives at the root). */
const pages = builtPages()
  .filter((p) => /(^|\/)lessons\/[^/]+\/check\/$/.test(p))
  // A lesson's pull request walks its own questions (helpers.ts, inScope).
  .filter(inScope)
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

/** The main key of a built step page ("Continue", "Finish"): where it leads, as written in the page. */
const nextOf = (p: string) =>
  readFileSync(`dist/${p}index.html`, 'utf8')
    .match(/<a class="button[^"]*" href="([^"]*)" rel="next"/)?.[1]
    ?.replace(/&amp;/g, '&');
/** The built pages of the lesson of a check page whose address after lessons/<id>/ matches: its steps (of each device too), its end pages. */
const lessonPages = (check: string, re: RegExp) => {
  const base = check.replace(/check\/$/, '');
  return builtPages().filter((p) => p.startsWith(base) && re.test(p.slice(base.length)));
};

test("every lesson with questions: its last step leads to them, on the learner's device, never straight to its end; the end page has no link to them", () => {
  const misses: string[] = [];
  for (const { path } of pages) {
    const base = path.replace(/check\/$/, '');
    const steps = lessonPages(path, /^(?:[a-z]+\/)?\d+\/$/).filter((p) => nextOf(p) !== undefined);
    const toCheck = steps.filter((p) => nextOf(p)!.includes('/check/'));
    if (!toCheck.length) misses.push(`${base}: no step leads to its questions`);
    for (const p of steps) {
      const next = nextOf(p)!;
      if (/\/done\/$/.test(next)) misses.push(`${p}: its key leads straight to the end page, past the questions`);
      // The device of the address goes with it: the questions' key ends the lesson on that device.
      const device = p.slice(base.length).match(/^([a-z]+)\//)?.[1];
      const want = `${config.basePath}${base}check/#from=lesson${device ? `&device=${device}` : ''}`;
      if (next.includes('/check/') && next !== want) misses.push(`${p}: its key leads to ${next}, not ${want}`);
    }
    for (const done of lessonPages(path, /^(?:[a-z]+\/)?done\/$/)) {
      if (/data-check-link|href="[^"]*\/check\/"/.test(readFileSync(`dist/${done}index.html`, 'utf8')))
        misses.push(`${done}: links to the questions`);
    }
  }
  expect(misses).toEqual([]);
});

test("the questions' one key, \"Finish the lesson\", leads to the end page (the device's own); no next lesson's key, no link back to the end", async ({
  page,
}) => {
  test.setTimeout(60_000 + pages.length * 4_000);
  await page.setViewportSize({ width: 360, height: 740 });
  for (const { path, lang } of pages) {
    await page.goto(`${path}#from=lesson`);
    const finish = page.getByRole('link', { name: tIn(lang, 'check.finish'), exact: true });
    await expect(finish, path).toBeVisible();
    expect(new URL((await finish.getAttribute('href')) ?? '', page.url()).pathname, path).toBe(
      `${config.basePath}${path.replace(/check\/$/, 'done/')}`,
    );
    // No amber key until every question has an answer opened (live review 2026-12-24, F6: an amber
    // "Finish" said "done" before any answer; the next lesson's key is gone, the closed picture
    // viewer's Close waits hidden). The one link to the end page.
    await expect(page.locator('main .button:not(.button-secondary):visible'), path).toHaveCount(0);
    await expect(page.locator('main a[href$="/done/"]'), path).toHaveCount(1);
  }
  // Every question answered in turn, in each language: amber only after the last one, the one amber key.
  for (const lang of new Set(pages.map((p) => p.lang))) {
    const { path } = pages.find((p) => p.lang === lang)!;
    await page.goto(`${path}#from=lesson`);
    const amber = page.locator('main .button:not(.button-secondary):visible');
    const questions = await page.locator('.check-question').all();
    for (const [i, q] of questions.entries()) {
      await expect(amber, `${path}: ${questions.length - i} question(s) left`).toHaveCount(0);
      await q.locator('details.check-answer > summary').first().click();
    }
    await expect(amber, path).toHaveCount(1);
    await expect(page.getByRole('link', { name: tIn(lang, 'check.finish'), exact: true }), path).not.toHaveClass(/button-secondary/);
  }
  // A lesson with steps per device: on to that device's end page.
  const split = pages.find(({ path }) => lessonPages(path, /^[a-z]+\/done\/$/).length > 0);
  if (split) {
    const base = split.path.replace(/check\/$/, '');
    const device = lessonPages(split.path, /^[a-z]+\/done\/$/)[0]!
      .slice(base.length)
      .split('/')[0];
    await page.goto(`${split.path}#from=lesson&device=${device}`);
    await page.getByRole('link', { name: tIn(split.lang, 'check.finish'), exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${base}${device}/done/$`));
  }
  // From the quick look back (the lesson was finished long ago): only the way back, no Finish.
  if (config.features.lookBack) {
    const { path, lang } = pages[0]!;
    await page.goto(`${path}#from=home`);
    await expect(page.getByRole('link', { name: tIn(lang, 'check.finish'), exact: true })).toBeHidden();
    await expect(page.getByRole('link', { name: tIn(lang, 'lookBack.back.home') })).toBeVisible();
  }
});

/**
 * The test is the lesson's last stone, in the player's frame (live review 2026-12-24, F6): it
 * opened as a page of the site, with the site's menu and no way back to the step. The player's top
 * bar (Lessons, "Stuck?", no site menu), the lesson's stones with one more, the test, last and
 * "now", the intro "Press an answer.", and Back to the lesson's last step, on the learner's device
 * for a lesson with steps per device.
 */
test("the test in the player's frame: its top bar, the stones with the test last, Back to the last step on the learner's device", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 640 });
  /** The steps of a check page's lesson (on one device, or the same on every device), by number. */
  const stepsOn = (path: string, device?: string) =>
    lessonPages(path, device ? new RegExp(`^${device}/\\d+/$`) : /^\d+\/$/)
      .map((p) => Number(p.replace(/\/$/, '').split('/').pop()))
      .sort((a, b) => a - b);
  const split = pages.find(({ path }) => lessonPages(path, /^[a-z]+\/done\/$/).length > 0);
  const whole = pages.find(({ path }) => stepsOn(path).length > 0 && lessonPages(path, /^[a-z]+\/done\/$/).length === 0);
  const cases = [
    ...(whole ? [{ ...whole, device: undefined }] : []),
    ...(split
      ? [split].map((c) => {
          const base = c.path.replace(/check\/$/, '');
          const devices = lessonPages(c.path, /^[a-z]+\/done\/$/).map((p) => p.slice(base.length).split('/')[0]!);
          return { ...c, device: devices[devices.length - 1] };
        })
      : []),
  ];
  expect(cases.length, 'a lesson the same on every device, or one with steps per device').toBeGreaterThan(0);
  for (const { path, lang, device } of cases) {
    const base = path.replace(/check\/$/, '');
    const list = stepsOn(path, device);
    await page.goto(`${path}#from=lesson${device ? `&device=${device}` : ''}`);
    await expect(page.locator('.site-header'), `${path}: no site menu`).toHaveCount(0);
    await expect(page.locator('.player-bar [data-help-open]'), path).toBeVisible();
    await expect(page.locator('.player-bar a[href*="/lessons/#lesson-"]'), path).toBeVisible();
    await expect(page.locator('.lead'), path).toHaveText(tIn(lang, 'check.intro'));
    // The stones shown: one per step of the walk, then the test, "now".
    const stones = page.locator('.player-head .stones:visible .stone');
    await expect(stones, path).toHaveCount(list.length + 1);
    await expect(stones.last(), path).toHaveClass(/is-now/);
    // Back: to the last step, on the device of the address.
    const back = page.locator('.player-nav a[rel="prev"]');
    await expect(back, path).toBeVisible();
    expect(new URL((await back.getAttribute('href')) ?? '', page.url()).pathname, path).toBe(
      `${config.basePath}${base}${device ? `${device}/` : ''}${list[list.length - 1]}/`,
    );
    // "Stuck?" opens its sheet here too.
    await page.locator('.player-bar [data-help-open]').click();
    await expect(page.getByRole('dialog'), path).toBeVisible();
    // Its screenshot lesson comes back to the test, named by the test's stone on this device.
    const shot = config.askAi?.lesson;
    // A lesson whose screen holds a secret (a bank, a scam) has no screenshot route in its sheet.
    const shotWay = (await page.locator('[data-help] .help-ai').count()) > 0;
    if (shot && shotWay && !base.endsWith(`/${shot}/`)) {
      const key = page.locator('[data-help] a[data-detour]');
      await expect(key, path).toHaveAttribute('data-detour-step', String(list.length + 1));
      await key.click();
      await expect(page, path).toHaveURL(new RegExp(`/${shot}/`));
      const kept = await page.evaluate(() => Object.entries(sessionStorage).find(([k]) => k.endsWith(':detour'))?.[1] ?? '[]');
      expect(JSON.parse(kept).at(-1)?.to, path).toBe(`${config.basePath}${path}`);
    }
  }
});

/**
 * The first screen of the test, with the page at its top (PR 292 review: at 320 × 568 lessons 12,
 * 26 and 38 moved their first answer under Back / Finish and left the question over an empty band,
 * a page that looked finished; at 1366 × 768 the bar ran through question 2's words): the question
 * and its first answer whole above the keys (a first question with a picture: or "More below"); no
 * answer and no question's words cut in two by the keys' bar; "More below" on while an answer waits
 * under it, gone once the page is scrolled, back at the top (src/scripts/check-fit.ts).
 */
for (const [width, height] of [
  [320, 568],
  [1366, 768],
] as const)
  test(`${width} × ${height}: the first screen shows the question and its first answer, nothing cut, "More below" while answers wait`, async ({
    browser,
  }) => {
    test.setTimeout(60_000 + pages.length * 2_000);
    const phone = width < 600;
    const context = await browser.newContext({
      baseURL: test.info().project.use.baseURL,
      viewport: { width, height },
      ...(phone ? { isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : {}),
    });
    await context.addInitScript((key) => localStorage.setItem(key, 'closed'), `${config.siteId}:come-back:v1`);
    const page = await context.newPage();
    const misses: string[] = [];
    for (const { path } of pages) {
      await page.goto(path);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      });
      const found = await page.evaluate(() => {
        const nav = document.querySelector<HTMLElement>('.player-nav')!;
        const edge = nav.getBoundingClientRect().top;
        const out: string[] = [];
        const name = (el: Element) => `${el.tagName.toLowerCase()} "${(el.textContent ?? '').trim().slice(0, 30)}"`;
        const cut = (r: DOMRect) => r.height > 0 && r.top < edge - 0.5 && r.bottom > edge + 0.5;
        const summaries = [...document.querySelectorAll<HTMLElement>('.check-answer > summary')];
        for (const el of [...summaries, ...document.querySelectorAll<HTMLElement>('.check-question > :is(.check-count, h2)')])
          if (cut(el.getBoundingClientRect())) out.push(`the keys cut ${name(el)} in two`);
        // The bar runs across the questions: narrower, a question beside a picture ran on beside it,
        // its words cut by the bar's end (1366 × 768, PR 292 re-walk).
        const bar = nav.getBoundingClientRect();
        const list = document.querySelector('.check-list')!.getBoundingClientRect();
        if (bar.left > list.left + 0.5 || bar.right < list.right - 0.5)
          out.push(
            `the bar ${Math.round(bar.left)}-${Math.round(bar.right)} is narrower than the questions ${Math.round(list.left)}-${Math.round(list.right)}`,
          );
        const more = nav.hasAttribute('data-more-below');
        const waits = summaries.some((el) => el.getBoundingClientRect().bottom > edge + 0.5);
        if (waits && !more) out.push('answers wait under the keys, no "More below"');
        if (more) {
          const words = getComputedStyle(nav, '::before').content;
          if (!words || words === 'none') out.push('"More below" on, but no words show');
        }
        const first = summaries[0]?.getBoundingClientRect();
        const picture = !!document.querySelector('.check-question:first-child > .step-figure');
        if (first && first.bottom > edge + 0.5 && !(picture && more))
          out.push(`the first answer at ${Math.round(first.top)}-${Math.round(first.bottom)}, the keys at ${Math.round(edge)}`);
        return { out, more };
      });
      misses.push(...found.out.map((w) => `${path}: ${w}`));
      if (!found.more) continue;
      await page.evaluate(() => window.scrollTo(0, 200));
      await expect(page.locator('.player-nav'), `${path}: "More below" scrolled`).not.toHaveAttribute('data-more-below');
      await page.evaluate(() => window.scrollTo(0, 0));
      await expect(page.locator('.player-nav'), `${path}: "More below" back at the top`).toHaveAttribute('data-more-below');
    }
    await context.close();
    expect(misses).toEqual([]);
  });

/**
 * Live review 2026-12-28, finding 19: after a phone's steps, lesson 23's test asked about a
 * computer. A question with `only:` is left out on the other devices, and the rest are counted again.
 */
test('a question for some devices only: left out on the others, the rest counted again; every question without a device', async ({
  page,
}) => {
  const check = builtPages().find(
    (p) => p.endsWith('/check/') && readFileSync(`dist/${p}index.html`, 'utf8').includes('data-only="windows'),
  );
  test.skip(!check, 'no question is for some devices only');
  const all = await page.goto(check!).then(() => page.locator('.check-question').count());
  await page.goto(`${check}#from=lesson&device=android`);
  await page.reload();
  const shown = page.locator('.check-question:visible');
  await expect(shown).not.toHaveCount(all);
  const n = await shown.count();
  await expect(shown.last().locator('.check-count')).toContainText(String(n));
  await page.goto(`${check}#from=lesson&device=windows`);
  await page.reload();
  await expect(page.locator('.check-question[data-only~="android"]:visible')).toHaveCount(0);
});
