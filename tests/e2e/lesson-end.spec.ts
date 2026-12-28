/**
 * The end of a lesson (docs/DESIGN.md, "End of lesson"): a clear win, never a score. "You can now:"
 * lists the names of the skills the lesson teaches (`teaches:`; each named in content/<lang>/skills.yaml
 * or in the `skills:` of the lesson that brings it), the next lesson as the one amber key right under it
 * (on a phone's first screen), then "Print my progress card". No points, no streak, no badge, no percentage, no praise. A lesson whose
 * practice.yaml has `own:` names that task on your own after the next lesson's key: a plain line,
 * nothing to press or tick, nothing stored; its printed lesson ends with it too.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { parse } from 'yaml';
import { builtPages, config, finishGuide, guide, guideStepsToDo, guideUrl, practise, storedProgress, t, tIn } from './helpers';

const html = (p: string) => readFileSync(`dist/${p}index.html`, 'utf8');
/** A page title that starts with `text`. */
const titled = (text: string) => new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`);
const others = (config.locales as string[]).filter((l) => l !== config.defaultLocale);
const langOf = (p: string) => others.find((o) => p.startsWith(`${o}/`)) ?? config.defaultLocale;
/** Every end page: /lessons/<id>/done/ and /lessons/<id>/<device>/done/, in every language. */
const ends = builtPages()
  .map((p) => ({ p, id: p.match(/^(?:[a-z-]+\/)?lessons\/([^/]+)\/(?:[a-z]+\/)?done\/$/)?.[1] }))
  .filter((x): x is { p: string; id: string } => x.id !== undefined);

/** What a lesson teaches, as written in a language (its own file, else the default language's). */
function teaches(lang: string, id: string): string[] {
  for (const l of [lang, config.defaultLocale]) {
    try {
      const front = readFileSync(`content/${l}/lessons/${id}/index.md`, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
      return parse(front)?.teaches ?? [];
    } catch {
      /* not in this language */
    }
  }
  return [];
}
/** A lesson's task on your own (practice.yaml › own:), in a language's own file, else the default language's. */
function ownTask(lang: string, id: string): string | undefined {
  const l = existsSync(`content/${lang}/lessons/${id}/index.md`) ? lang : config.defaultLocale;
  const file = `content/${l}/lessons/${id}/practice.yaml`;
  return existsSync(file) ? parse(readFileSync(file, 'utf8'))?.own : undefined;
}
/** Words of some HTML without its tags, as one line. */
const textOf = (fragment: string) =>
  fragment
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
/** Words of a page's <main>. */
const mainText = (page: string) => textOf(page.split('<main')[1]?.split('</main>')[0] ?? '');

/** Every lesson's `skills:` names in a language (src/lib/curriculum.ts › allSkillNames), read once. */
const lessonNames = new Map<string, Record<string, string>>();
function lessonSkillNames(l: string): Record<string, string> {
  let names = lessonNames.get(l);
  if (!names) {
    names = {};
    const dir = `content/${l}/lessons`;
    for (const d of existsSync(dir) ? readdirSync(dir) : []) {
      const file = `${dir}/${d}/index.md`;
      if (!existsSync(file)) continue;
      const front = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
      Object.assign(names, parse(front)?.skills ?? {});
    }
    lessonNames.set(l, names);
  }
  return names;
}
/** The name of a skill in a language, else in the others, in the site's order (src/lib/content.ts ›
 *  skillNamesFor, fallbackOrder): from content/<lang>/skills.yaml, or from the `skills:` of any lesson. */
function skillName(lang: string, id: string): string | undefined {
  for (const l of new Set([lang, config.defaultLocale, ...(config.locales as string[])])) {
    try {
      const name = parse(readFileSync(`content/${l}/skills.yaml`, 'utf8'))?.names?.[id];
      if (name) return name;
    } catch {
      /* no names in this language */
    }
    const own = lessonSkillNames(l)[id];
    if (own) return own;
  }
  return undefined;
}

test('every end page says "You can now:" with the skills of its lesson, and links to the progress card; no score', () => {
  test.skip(test.info().project.name !== 'phone', 'reads the built pages once');
  expect(ends.length).toBeGreaterThan(0);
  const misses: string[] = [];
  for (const { p, id } of ends) {
    const lang = langOf(p);
    const page = html(p);
    const block = page.match(/<section class="can-now"[^>]*data-can-now[^>]*>([\s\S]*?)<\/section>/)?.[1];
    if (!block) {
      misses.push(`${p}: no "You can now" block`);
      continue;
    }
    const plain = (s: string) =>
      s
        .replace(/<[^>]+>/g, '')
        .replace(/&#39;|&#x27;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, '&')
        .replace(/\s+/g, ' ')
        .trim();
    const shown = [...block.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => plain(m[1]!));
    const want = teaches(lang, id).map((s) => skillName(lang, s) ?? s);
    if (shown.join(' | ') !== want.join(' | '))
      misses.push(`${p}: says ${JSON.stringify(shown)}, the lesson teaches ${JSON.stringify(want)}`);
    const after = page.split('data-can-now')[1] ?? '';
    if (!/<a class="button button-secondary" href="[^"]*\/card\/"[^>]*data-card-link/.test(after))
      misses.push(`${p}: no link to the progress card`);
    // A result, not a score: no percentage, no points.
    if (/\d\s?%/.test(plain(page.split('<main')[1]?.split('</main>')[0] ?? ''))) misses.push(`${p}: a percentage on the end page`);
  }
  expect(misses).toEqual([]);
});

test('on a phone: the win, then the next lesson in sight, then the card', async ({ browser }, info) => {
  const end = ends.find(({ p }) => p === `${guideUrl}done/` && html(p).includes('data-next-lesson'));
  test.skip(!end, 'no end page with a next lesson');
  test.skip(info.project.name !== 'phone', "a phone's first screen");
  // A small phone: the next lesson's key starts on its first screen, under the win.
  const context = await browser.newContext({ ...info.project.use, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await finishGuide(page); // the win is for a lesson finished: every task done
  await expect(page.locator('h1')).toHaveText(t('player.lessonDone'));
  await expect(page.locator('.done-badge')).toBeVisible();
  const win = page.locator('[data-can-now]');
  await expect(win.getByRole('heading', { name: t('player.canNow') })).toBeVisible();
  await expect(win.locator('li').first()).toBeVisible();
  const next = page.locator('[data-next-lesson]');
  const card = page.locator('[data-card-link]');
  const [title, block, key, print] = await Promise.all([page.locator('h1'), win, next, card].map(async (l) => (await l.boundingBox())!.y));
  expect(block).toBeGreaterThan(title!);
  expect(key).toBeGreaterThan(block!);
  expect(print).toBeGreaterThan(key!);
  expect(key, 'the next lesson starts on the first screen').toBeLessThan(844);
  await expect(page.locator('main .button:not(.button-secondary)')).toHaveCount(1);
  await card.click();
  await expect(page).toHaveURL(/\/card\/$/);
  await context.close();
});

test('"Try it on your own" on the end page of a lesson whose practice.yaml has own:, never elsewhere: a plain line, nothing to press', () => {
  test.skip(test.info().project.name !== 'phone', 'reads the built pages once');
  // A fork's copied lessons are drafts at first: no end page of theirs, nothing to show yet.
  test.skip(!ends.some(({ p, id }) => ownTask(langOf(p), id)), 'no lesson of this site has a task on your own');
  const misses: string[] = [];
  let shown = 0;
  for (const { p, id } of ends) {
    const lang = langOf(p);
    const own = ownTask(lang, id);
    const block = html(p).match(/<section class="can-now"[^>]*data-own[^>]*>([\s\S]*?)<\/section>/)?.[1];
    if (!own) {
      if (block !== undefined) misses.push(`${p}: a task on your own, but practice.yaml has no own:`);
      continue;
    }
    if (block === undefined) {
      misses.push(`${p}: practice.yaml has own:, the end page does not show it`);
      continue;
    }
    shown++;
    const text = textOf(block);
    if (!text.startsWith(tIn(lang)('player.ownTitle'))) misses.push(`${p}: the heading is not "${tIn(lang)('player.ownTitle')}": ${text}`);
    if (!text.includes(own.replace(/\*\*/g, ''))) misses.push(`${p}: says "${text}", practice.yaml says "${own}"`);
    // No tick, no key: nothing to do on the page about it.
    if (/<(a|button|input)\b|<svg/.test(block)) misses.push(`${p}: the task on your own has a key, a link, a field or an icon`);
  }
  expect(misses).toEqual([]);
  expect(shown, 'end pages with a task on your own').toBeGreaterThan(0);
});

test('no score, streak, points or praise on any end page', () => {
  test.skip(test.info().project.name !== 'phone', 'reads the built pages once');
  // The words of the two languages here; a fork's own are checked by tests/unit/content.test.ts.
  const counted = /\b(score|streak|points?|xp|well done|good job|great job|bravo|perfect)\b|tašk(ai|ų)|serij|šaunuol|valio|puiku/i;
  const misses = ends.flatMap(({ p }) => {
    const found = mainText(html(p)).match(counted)?.[0];
    return found ? [`${p}: "${found}"`] : [];
  });
  expect(misses).toEqual([]);
});

test('a phone (390 x 844), every lesson with a task on your own: the next lesson whole on the first screen, the task after it, then the card; nothing stored', async ({
  browser,
}, info) => {
  test.skip(info.project.name !== 'phone', "a phone's first screen");
  const withOwn = ends.filter(({ p, id }) => ownTask(langOf(p), id));
  test.skip(!withOwn.length, 'no lesson of this site has a task on your own');
  const context = await browser.newContext({ ...info.project.use, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  for (const { p } of withOwn) {
    await page.goto(p);
    const own = page.locator('[data-own]');
    await expect(own.getByRole('heading', { name: tIn(langOf(p))('player.ownTitle') })).toBeVisible();
    const next = page.locator('[data-next-lesson]');
    const card = page.locator('[data-card-link]');
    const [win, task, print] = await Promise.all([page.locator('h1'), own, card].map(async (l) => (await l.boundingBox())!));
    if (await next.count()) {
      const key = (await next.boundingBox())!;
      expect(key.y + key.height, `${p}: the next lesson's key whole on the first screen`).toBeLessThanOrEqual(844);
      expect(key.y, p).toBeGreaterThan(win!.y);
      expect(task!.y, `${p}: the task on your own after the next lesson's key`).toBeGreaterThan(key.y);
    }
    expect(print!.y, `${p}: the card after the task`).toBeGreaterThan(task!.y);
    await expect(page.locator('main .button:not(.button-secondary)')).toHaveCount((await next.count()) ? 1 : 0);
    // Reaching the end marks the lesson finished; the task on your own adds nothing to it.
    const stored = await storedProgress(page);
    expect(JSON.stringify(stored), p).not.toMatch(/own/i);
  }
  await context.close();
});

test('the printed lesson ends with the task on your own, when it has one', () => {
  test.skip(test.info().project.name !== 'phone', 'reads the built pages once');
  // A lesson with steps per device has a sheet per device (lessons/<id>/<device>/print/); its
  // lessons/<id>/print/ only asks "Which device do you have?".
  const pages = builtPages();
  const prints = pages
    .map((p) => ({ p, m: p.match(/^((?:[a-z-]+\/)?lessons\/([^/]+)\/)(?:[a-z]+\/)?print\/$/) }))
    .filter(({ p, m }) => m && !(p === `${m[1]}print/` && pages.some((q) => q !== p && q.startsWith(m[1] ?? '') && q.endsWith('/print/'))))
    .map(({ p, m }) => ({ p, id: m![2]! }));
  const misses: string[] = [];
  for (const { p, id } of prints) {
    const own = ownTask(langOf(p), id);
    const page = html(p);
    const block = page.match(/<section class="print-own"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    if (Boolean(own) !== (block !== undefined)) misses.push(`${p}: own: ${own ? 'yes' : 'no'}, on the sheet: ${block ? 'yes' : 'no'}`);
    else if (own && block && !textOf(block).includes(own.replace(/\*\*/g, ''))) misses.push(`${p}: "${textOf(block)}"`);
    if (block && page.indexOf('class="print-own"') < page.lastIndexOf('class="print-step"'))
      misses.push(`${p}: the task on your own before the last step`);
  }
  expect(misses).toEqual([]);
});

/**
 * The 2026-12-21 recheck: the end page said "Lesson finished" at 0 of 5. Only a lesson finished by
 * the one rule (src/lib/progress/state.ts) gets the win; otherwise the page says how many tasks are
 * done and leads back to the first one skipped.
 */
test('every task skipped: "You reached the end", 0 of n done, Start from the first task; all ticked: the win', async ({ page }) => {
  const toDo = guideStepsToDo();
  test.skip(toDo.length === 0, 'the guide lesson has no task');
  await page.goto(`${guideUrl}1/`);
  await page.goto(`${guideUrl}done/`);
  await expect(page.locator('main')).toHaveAttribute('data-state', 'end');
  await expect(page.locator('h1')).toHaveText(t('player.lessonEnd'));
  await expect(page).toHaveTitle(titled(t('player.lessonEnd')));
  await expect(page.locator('.done-badge')).toBeHidden();
  await expect(page.locator('[data-can-now]')).toBeHidden();
  // None done: looked through, not "0 of n" (live review 2026-12-28, finding 3).
  await expect(page.locator('[data-done-count]')).toHaveText(t('player.viewedOnly'));
  const go = page.locator('[data-done-continue]');
  await expect(go).toHaveClass(/button-secondary/); // the amber key stays "Next lesson"
  // Nothing ticked: it starts the tasks ("Start from step n"), there is nothing to continue.
  await expect(go).toHaveText(new RegExp(`^${t('lessons.startAt', { n: '@' }).split('@')[0]}\\d`));
  await expect(page.locator('main .button:not(.button-secondary)')).toHaveCount(await page.locator('[data-next-lesson]').count());
  await go.click();
  await expect(page).toHaveURL(new RegExp(`${toDo[0]}$`));

  await finishGuide(page);
  await expect(page.locator('main')).toHaveAttribute('data-state', 'finished');
  await expect(page.locator('h1')).toHaveText(t('player.lessonDone'));
  await expect(page).toHaveTitle(titled(t('player.lessonDone')));
  await expect(page.locator('[data-can-now]')).toBeVisible();
  await expect(page.locator('[data-done-left]')).toBeHidden();
});

/**
 * Live review 2026-12-28, finding 3: every exercise skipped still gave "Tasks done: 1 of 3" and "Now
 * you can". A task with a practice counts only once the practice was done; going on is still free.
 */
test('a task with a practice: "Continue" without doing it goes on and ticks nothing; done, it ticks', async ({ page }) => {
  const path = guideStepsToDo().find((p) => readFileSync(`dist/${p}index.html`, 'utf8').includes('data-try hidden'));
  test.skip(!path, 'no task of the guide lesson has a practice');
  const ticks = async () => (await storedProgress(page)).lessons?.[guide]?.doneSteps ?? [];
  await page.goto(path!);
  await Promise.all([page.waitForURL((u) => !u.pathname.endsWith(path!)), page.locator('[data-did-it-next]').click()]);
  expect(await ticks()).toEqual([]);
  await page.goto(path!);
  await practise(page);
  await Promise.all([page.waitForURL((u) => !u.pathname.endsWith(path!)), page.locator('[data-did-it-next]').click()]);
  await expect.poll(async () => (await ticks()).length).toBe(1);
});

/**
 * The second 2026-12-21 recheck: without JavaScript (nothing saved, no ticks known) the heading, the
 * tick and the browser's title said "Lesson finished"; the last lesson said every lesson was
 * finished. The page is built saying the end is reached; the last lesson says it is the last one.
 */
test('without JavaScript the end page says the end is reached, with no tick; the last lesson says it is the last', async ({
  browser,
}, info) => {
  const context = await browser.newContext({ ...info.project.use, javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(`${guideUrl}done/`);
  await expect(page.locator('h1')).toHaveText(t('player.lessonEnd'));
  await expect(page).toHaveTitle(titled(t('player.lessonEnd')));
  await expect(page.locator('.done-badge')).toBeHidden();
  await context.close();
  const last = ends.filter(({ p }) => !html(p).includes('data-next-lesson'));
  for (const { p } of last) {
    const words = JSON.parse(readFileSync(`locales/${langOf(p)}.json`, 'utf8')).player;
    expect(html(p), p).toContain(words.lastLesson);
    expect(html(p), p).not.toContain(words.allDone);
  }
});

test('"Next lesson" passes over a lesson for none of the learner\'s devices (journey audit, finding 4)', async ({ page }) => {
  const done = 'lessons/23-type-text/windows/done/';
  test.skip(!builtPages().some((p) => p.endsWith(done)), 'lessons 23 to 25 are not in this build');
  // A laptop learner: the computer kept, no phone. Lesson 24 is for phones only, so 25 comes next.
  await page.goto('');
  await page.evaluate(
    ([key, progressKey]) => {
      const state = {
        version: 1,
        activeProfileId: 'me',
        profiles: [{ id: 'me', label: 'smile', createdAt: '2026-12-24T10:00:00Z' }],
        progress: {},
      };
      localStorage.setItem(progressKey, JSON.stringify(state));
      localStorage.setItem(key, JSON.stringify({ me: { computer: 'windows' } }));
    },
    [`${config.siteId}:device:v1`, `${config.siteId}:progress:v1`] as const,
  );
  await page.goto(done);
  await expect(page.locator('[data-next-lesson]')).toHaveAttribute('data-next-lesson', '25-copy-paste');
  // With a phone kept too, lesson 24 is theirs again.
  await page.evaluate(
    (key) => localStorage.setItem(key, JSON.stringify({ me: { computer: 'windows', phone: 'android' } })),
    `${config.siteId}:device:v1`,
  );
  await page.goto(done);
  await expect(page.locator('[data-next-lesson]')).toHaveAttribute('data-next-lesson', '24-take-photo');
});

test.describe('a laptop learner walks 23, 25, 27 and 31 (laptop journey walk)', () => {
  test.use({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36' });

  test('"Next lesson" never offers a phone-only lesson, and Android picked for lesson 27 does not take the laptop\'s place', async ({
    page,
  }) => {
    const lessons = ['23-type-text', '25-copy-paste', '27-bigger-text', '31-take-screenshot'];
    test.skip(!lessons.every((l) => builtPages().some((p) => p.endsWith(`lessons/${l}/`))), 'these lessons are not in this build');
    const phoneOnly = ['24-take-photo', '27-bigger-text'];
    // 23: asked once, Windows picked.
    await page.goto('lessons/23-type-text/');
    await page.getByRole('link', { name: t('platforms.windows.long') }).click();
    await expect(page).toHaveURL(/23-type-text\/windows\/$/);
    await page.goto('lessons/23-type-text/windows/done/');
    expect(phoneOnly).not.toContain(await page.locator('[data-next-lesson]').getAttribute('data-next-lesson'));
    // 25: not asked again; its end does not send the laptop to 27.
    await page.goto('lessons/25-copy-paste/');
    await expect(page).toHaveURL(/25-copy-paste\/windows\/$/);
    await page.goto('lessons/25-copy-paste/windows/done/');
    await expect(page.locator('[data-next-lesson]')).not.toHaveAttribute('data-next-lesson', '');
    expect(phoneOnly).not.toContain(await page.locator('[data-next-lesson]').getAttribute('data-next-lesson'));
    // 27 (phones only), opened by hand: asked, Android picked.
    await page.goto('lessons/27-bigger-text/');
    await page.getByRole('link', { name: t('platforms.android.long') }).click();
    await expect(page).toHaveURL(/27-bigger-text\/android\/$/);
    // 31 (phones and computers), read on the laptop: the laptop's steps, not Android's.
    await page.goto('lessons/31-take-screenshot/');
    await expect(page).toHaveURL(/31-take-screenshot\/windows\/$/);
  });
});

test.describe('an iPad asking for the desktop site (it says Macintosh, with a touch screen)', () => {
  test.use({
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15',
    hasTouch: true,
  });

  test("a lesson for phones and computers opens the iPhone/iPad steps, not the computer's", async ({ page }) => {
    test.skip(!builtPages().some((p) => p.endsWith('lessons/31-take-screenshot/')), 'lesson 31 is not in this build');
    // An iPad's touch screen takes five points at once.
    await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'maxTouchPoints', { get: () => 5 }));
    await page.goto('');
    expect(await page.evaluate(() => navigator.maxTouchPoints)).toBeGreaterThan(1);
    await page.evaluate(
      ([key, progressKey]) => {
        const state = {
          version: 1,
          activeProfileId: 'me',
          profiles: [{ id: 'me', label: 'smile', createdAt: '2026-12-24T10:00:00Z' }],
          progress: {},
        };
        localStorage.setItem(progressKey, JSON.stringify(state));
        localStorage.setItem(key, JSON.stringify({ me: { phone: 'iphone', computer: 'mac' } }));
      },
      [`${config.siteId}:device:v1`, `${config.siteId}:progress:v1`] as const,
    );
    await page.goto('lessons/31-take-screenshot/');
    await expect(page).toHaveURL(/31-take-screenshot\/iphone\/$/);
  });
});

test.describe('only a phone kept, read on a laptop (review of 224)', () => {
  test.use({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36' });

  test("a lesson for phones and computers asks, instead of opening the phone's steps", async ({ page }) => {
    test.skip(!builtPages().some((p) => p.endsWith('lessons/27-bigger-text/')), 'lesson 27 is not in this build');
    await page.goto('lessons/27-bigger-text/');
    await page.getByRole('link', { name: t('platforms.android.long') }).click();
    await expect(page).toHaveURL(/27-bigger-text\/android\/$/);
    await page.goto('lessons/31-take-screenshot/');
    await expect(page.locator('[data-device-choices]')).toBeVisible();
    await expect(page).toHaveURL(/31-take-screenshot\/$/);
  });
});

test("an end page walked on the browser's own device keeps that device; another device's link keeps nothing", async ({ browser }, info) => {
  test.skip(info.project.name === 'phone', 'a Windows browser');
  const end = ends.find(({ p }) => /\/windows\/done\/$/.test(p))?.p;
  const mac = ends.find(({ p }) => /\/mac\/done\/$/.test(p))?.p;
  test.skip(!end, 'no lesson with steps for Windows');
  const windows = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
  const kept = async (page: import('@playwright/test').Page) =>
    page.evaluate(() => Object.entries(localStorage).find(([k]) => k.endsWith(':device:v1'))?.[1] ?? '');
  const context = await browser.newContext({ userAgent: windows });
  const page = await context.newPage();
  if (mac) {
    await page.goto(mac);
    await expect(page.locator('h1')).toBeVisible();
    expect(await kept(page)).not.toContain('mac');
  }
  await page.goto(end!);
  await expect(page.locator('h1')).toBeVisible();
  await expect.poll(() => kept(page)).toContain('"computer":"windows"');
  await context.close();
});
