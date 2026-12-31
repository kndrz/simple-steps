/**
 * Levels, topics and "Where do I start?": the lists by level and by topic, the ladder and each
 * level's page, the walk of yes/no questions (with and without JavaScript), the walking order of
 * the site, and "Good to know first" on a lesson's cover. Everything is read from the built pages,
 * so the tests also run on a fork with other levels and lessons.
 */
import { readFileSync } from 'node:fs';
import { expect, type Page, test } from '@playwright/test';
import { builtPages, config, finishGuide, guide, guideUrl, root, t } from './helpers';

const pages = builtPages();
/** Ids of the levels that have a page, in the order of the ladder (as /levels/ lists them). */
const levelIds = [...readFileSync('dist/levels/index.html', 'utf8').matchAll(/data-level="([^"]+)"/g)].map((m) => m[1]!);
/** Number of questions of "Where do I start?" (0: this site has none). */
const questions = pages.filter((p) => /^where\/(\d+\/)?$/.test(p)).length;

/**
 * Ids of the cards in the page's list, read once the page has loaded: right after a click the
 * address is already the new page's while a long list (a level of some 400 lessons) is still
 * arriving, and a read then sees only its first cards (main, 2026-12-31). tests/unit/e2e-reads.test.ts
 * keeps such one-shot reads from coming back.
 */
const cardIds = async (page: Page) => {
  await page.waitForLoadState('domcontentloaded');
  return page.locator('[data-lesson-list] [data-lesson-id]').evaluateAll((els) => els.map((e) => e.getAttribute('data-lesson-id')));
};

test('lessons list: level by level, the guide first, each level leads to its own page', async ({ page }) => {
  await page.goto(`lessons/`);
  const sections = page.locator('.lesson-group');
  await expect(sections).toHaveCount(levelIds.length);
  expect((await cardIds(page))[0]).toBe(guide); // the walking order starts with "How this website works"
  for (const [i, id] of levelIds.entries()) {
    const section = sections.nth(i);
    await expect(section).toHaveAttribute('id', `level-${id}`);
    await expect(section.getByRole('heading', { level: 2 }).getByRole('link')).toHaveAttribute('href', new RegExp(`/levels/${id}/$`));
    expect(await section.locator('.lesson-card').count()).toBeGreaterThan(0);
  }
  // The row on top: this list is marked, the others are plain links.
  const views = page.getByRole('navigation', { name: t('lessons.views') });
  await expect(views.getByRole('link', { name: t('lessons.byLevel') })).toHaveAttribute('aria-current', 'page');
  await views.getByRole('link', { name: t('lessons.byTopic') }).click();
  await expect(page).toHaveURL(new RegExp(`${root}lessons/topics/$`));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('lessons.byTopicTitle'));
  await expect(views.getByRole('link', { name: t('lessons.byTopic') })).toHaveAttribute('aria-current', 'page');
  // "Where to start?" is the start flow, the same as home's (one name, one flow).
  await views.getByRole('link', { name: t('start.title') }).click();
  await expect(page).toHaveURL(new RegExp(`${root}start/$`));
});

/**
 * Finding 17 of the 2026-12-20 review and the 2026-12-21 recheck: the README counted lessons the
 * live catalog did not list. The built catalog lists as many lessons as the README says (with the
 * switches this build has); deploy.yml then checks that the live catalog lists the same lessons as
 * the build, each page answering.
 */
test('the catalog lists as many lessons as the README says for this build', async ({ page }) => {
  const readme = readFileSync('README.md', 'utf8');
  // "25 lessons are on the site, 26 where saving progress is switched on": the second count with the
  // email code login (the switch the lesson about saving progress needs), the first without it.
  const plain = readme.match(/\b(\d+) lessons are on the site\b/)?.[1];
  const withLogin = readme.match(/\b(\d+) where saving progress is switched on\b/)?.[1];
  test.skip(plain === undefined, 'this README gives no count');
  const said = Number(config.features.emailCodeLogin ? (withLogin ?? plain) : plain);
  await page.goto('lessons/');
  const listed = new Set(await cardIds(page));
  expect(listed.size, `the README says ${said}, the catalog lists ${listed.size}`).toBe(said);
});

test('lists by level and by topic hold the same lessons; each card names what its list does not', async ({ page }) => {
  await page.goto(`lessons/`);
  const byLevel = await cardIds(page);
  // A card in the list by level names its track (an icon and a word, next to time and steps).
  for (const card of await page.locator('.lesson-card').all()) expect(await card.locator('.meta li').count()).toBeGreaterThanOrEqual(2);
  await page.goto(`lessons/topics/`);
  const byTopic = await cardIds(page);
  expect([...byTopic].sort()).toEqual([...byLevel].sort());
  // In the list by topic, every card says its level.
  const [before] = t('lessons.level', { level: '\u0000' }).split('\u0000');
  await expect(page.locator('.lesson-card .meta li').filter({ hasText: before! })).toHaveCount(byTopic.length);
  // Small keys jump to each topic.
  const groups = page.locator('.lesson-group');
  const count = await groups.count();
  await expect(page.locator('.group-jump a')).toHaveCount(count > 1 ? count : 0);
});

test('"next for you" is the same lesson in every list: the next one on the level path', async ({ page }) => {
  await finishGuide(page);
  await page.goto(`lessons/`);
  await expect(page.locator(`[data-lesson-id="${guide}"].is-done`)).toBeVisible();
  const next = await page.locator('.lesson-card.is-next').getAttribute('data-lesson-id');
  const path = await page.locator('.lesson-card:not([data-draft])').evaluateAll((els) => els.map((e) => e.getAttribute('data-lesson-id')));
  expect(next).toBe(path[path.indexOf(guide) + 1]);
  await page.goto(`lessons/topics/`);
  await expect(page.locator('.lesson-card.is-next')).toHaveAttribute('data-lesson-id', next!);
});

/**
 * The lessons with steps of each level, as the list by level shows them, the walking order, and per
 * level a lesson whose step 1 is one address for every device (opening it counts as progress).
 */
async function playableByLevel(page: Page) {
  await page.goto(`lessons/`);
  const ids = (selector: string) => page.locator(selector).evaluateAll((els) => els.map((e) => e.getAttribute('data-lesson-id')!));
  const path = await ids('.lesson-card:not([data-draft])');
  const byLevel = new Map<string, string[]>();
  const toOpen = new Map<string, string | undefined>();
  for (const id of levelIds) {
    byLevel.set(id, await ids(`#level-${id} .lesson-card:not([data-draft])`));
    toOpen.set(id, (await ids(`#level-${id} .lesson-card:not([data-draft]):not([data-variants])`))[0]);
  }
  return { path, byLevel, toOpen };
}

/** On every level's page: the marker sits on `next` when the level holds it, else on no lesson. */
async function expectMarkerOnLevels(page: Page, byLevel: Map<string, string[]>, next: string) {
  for (const id of levelIds) {
    await page.goto(`levels/${id}/`);
    const marked = page.locator('.lesson-card.is-next');
    if (byLevel.get(id)?.includes(next)) await expect(marked, id).toHaveAttribute('data-lesson-id', next);
    else await expect(marked, id).toHaveCount(0);
  }
}

test('"next for you" on a level page is the lesson the other lists mark, or none at all', async ({ page }) => {
  const { byLevel, toOpen } = await playableByLevel(page);
  const later = levelIds.slice(1).find((id) => toOpen.get(id));
  test.skip(!later, 'this site has lessons with steps on one level only');
  // Finish the guide, then open a lesson of a later level: that lesson is under way and the last
  // one touched, so it is next (the one rule, src/lib/progress/state.ts › nextLessonId) in every list.
  await finishGuide(page);
  const opened = toOpen.get(later!)!;
  await page.goto(`lessons/${opened}/1/`);
  await page.goto(`lessons/`);
  await expect(page.locator('.lesson-card.is-next')).toHaveAttribute('data-lesson-id', opened);
  await expectMarkerOnLevels(page, byLevel, opened);
});

test('"next for you" on a level page counts progress made on other levels', async ({ page }) => {
  const { path, byLevel, toOpen } = await playableByLevel(page);
  const last = [...levelIds].reverse().find((id) => toOpen.get(id) && !byLevel.get(id)?.includes(path[0]!));
  test.skip(!last, 'this site has lessons with steps on one level only');
  // Progress only on a later level: that lesson is next, on its level's page, and on no other level's.
  const opened = toOpen.get(last!)!;
  await page.goto(`lessons/${opened}/1/`);
  await page.goto(`lessons/`);
  await expect(page.locator('.lesson-card.is-next')).toHaveAttribute('data-lesson-id', opened);
  await expectMarkerOnLevels(page, byLevel, opened);
});

test('the end of a lesson offers the next lesson on the level path', async ({ page }) => {
  const { path } = await playableByLevel(page);
  await page.goto(`${guideUrl}done/`);
  const key = page.locator('.button-giant');
  await expect(key).toHaveAttribute('href', new RegExp(`/lessons/${path[path.indexOf(guide) + 1]}/$`));
});

/** Every step of a lesson, from its step 1, with its forward key (ticking each task), up to its questions or its end. */
async function walkSteps(page: Page, id: string) {
  await page.goto(`lessons/${id}/1/`);
  for (let i = 0; i < 40 && !/\/(check|done)\//.test(page.url()); i++) {
    const from = page.url();
    await Promise.all([page.waitForURL((u) => u.href !== from), page.locator('a[rel="next"]').first().click()]);
  }
}

test('one "next lesson": the end page skips a lesson already finished, and home and the lists name the same', async ({ page }) => {
  const { path } = await playableByLevel(page);
  const [neighbour, after] = path.slice(path.indexOf(guide) + 1);
  test.skip(!neighbour || !after || builtPages().includes(`lessons/${neighbour}/android/`), 'no plain lesson after the guide');
  // The guide's neighbour finished first, then the guide: next is the one after the neighbour.
  await walkSteps(page, neighbour!);
  await page.goto(`lessons/${neighbour}/done/`);
  await finishGuide(page);
  const key = page.locator('[data-next-lesson]');
  await expect(key).toHaveAttribute('data-next-lesson', after!);
  await page.goto('');
  await expect(page.locator('.button-giant')).toHaveText(t('home.nextLesson'));
  await expect(page.locator('.button-giant')).toHaveAttribute('href', new RegExp(`/lessons/${after}/$`));
  await page.goto(`lessons/`);
  await expect(page.locator('.lesson-card.is-next')).toHaveAttribute('data-lesson-id', after!);
  // A finished lesson's own page says so, and its key goes through it again.
  await page.goto(`lessons/${neighbour}/`);
  await expect(page.locator('[data-cover-done]')).toBeVisible();
  await expect(page.locator('[data-go]')).toHaveText(t('lessons.again'));
});

test('a lesson half done stays next after another one is finished: home, the lists and My progress agree', async ({ page }) => {
  const { path } = await playableByLevel(page);
  const [neighbour, after] = path.slice(path.indexOf(guide) + 1);
  test.skip(!neighbour || !after || builtPages().includes(`lessons/${neighbour}/android/`), 'no plain lesson after the guide');
  // The lesson after the neighbour opened at step 1, then the neighbour finished: still the first one.
  await page.goto(`lessons/${after}/1/`);
  await walkSteps(page, neighbour!);
  await page.goto(`lessons/${neighbour}/done/`);
  await page.goto('');
  await expect(page.locator('.button-giant')).toHaveText(t('lessons.continue', { n: 1 }));
  await expect(page.locator('.button-giant')).toHaveAttribute('href', new RegExp(`/lessons/${after}/`));
  await page.goto(`lessons/`);
  await expect(page.locator('.lesson-card.is-next')).toHaveAttribute('data-lesson-id', after!);
  await page.goto('progress/');
  await expect(page.locator('[data-continue-link]')).toHaveAttribute('href', new RegExp(`/lessons/${after}/`));
});

test('every step done, the questions left: "Continue" opens the questions everywhere, and the lesson is not finished', async ({ page }) => {
  // A lesson the same on every device whose last step leads to its questions.
  const id = builtPages()
    .map((p) => p.match(/^lessons\/([^/]+)\/check\/$/)?.[1])
    .find((x) => x && !builtPages().includes(`lessons/${x}/android/`) && !builtPages().includes(`lessons/${x}/computer/`));
  test.skip(!id, 'no lesson with questions the same on every device');
  await walkSteps(page, id!);
  await expect(page).toHaveURL(new RegExp(`/lessons/${id}/check/`));
  const toCheck = new RegExp(`/lessons/${id}/check/#from=lesson$`);
  await page.goto('');
  await expect(page.locator('.button-giant')).toHaveText(t('lessons.toCheck'));
  await expect(page.locator('.button-giant')).toHaveAttribute('href', toCheck);
  await expect(page.locator('[data-start-hint]')).toContainText(t('home.continueCheck', { title: '' }).replace(/^\P{L}+/u, ''));
  await page.goto(`lessons/`);
  const card = page.locator(`[data-lesson-id="${id}"]`);
  await expect(card.locator('[data-go]')).toHaveText(t('lessons.toCheck'));
  await expect(card.locator('[data-go]')).toHaveAttribute('href', toCheck);
  await expect(card).not.toHaveClass(/is-done/);
  await page.goto('progress/');
  await expect(page.locator('[data-continue-link]')).toHaveAttribute('href', toCheck);
  await expect(page.locator('[data-continue-link]')).toHaveText(t('lessons.toCheck'));
  await expect(page.locator(`[data-lesson-id="${id}"]`)).toContainText(t('progress.checkLeft'));
  await expect(page.locator('[data-summary]')).toContainText(t('progress.checkCount', { n: 1 }));
  await page.goto(`lessons/${id}/`);
  await expect(page.locator('[data-go]')).toHaveText(t('lessons.toCheck'));
  await page.locator('[data-go]').click();
  await expect(page).toHaveURL(toCheck);
});

test('levels: the ladder leads to each level; a level lists its lessons and the levels around it', async ({ page }) => {
  await page.goto(`levels/`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('levels.title'));
  const cards = page.locator('.level-card');
  await expect(cards).toHaveCount(levelIds.length);
  await page.goto(`lessons/`);
  const listed = await Promise.all(
    levelIds.map((id) =>
      page.locator(`#level-${id} [data-lesson-id]`).evaluateAll((els) => els.map((e) => e.getAttribute('data-lesson-id'))),
    ),
  );
  for (const [i, id] of levelIds.entries()) {
    await page.goto(`levels/`);
    await expect(cards.nth(i)).toContainText(t('levels.lessons', { n: listed[i]!.length }));
    await cards.nth(i).getByRole('link').click(); // the whole card opens the level
    await expect(page).toHaveURL(new RegExp(`${root}levels/${id}/$`));
    // A long level page may still be arriving when its address changes: read its cards once it has loaded.
    await page.waitForLoadState('load');
    // The same lessons as its part of the list by level, in the same (suggested) order.
    await expect(page.locator('[data-lesson-list] [data-lesson-id]')).toHaveCount(listed[i]!.length);
    expect(await cardIds(page)).toEqual(listed[i]);
    await expect(page.locator('[data-level-before]')).toHaveCount(i > 0 ? 1 : 0);
    await expect(page.locator('[data-level-after]')).toHaveCount(i < levelIds.length - 1 ? 1 : 0);
    if (i > 0) await expect(page.locator('[data-level-before]')).toHaveAttribute('href', new RegExp(`/levels/${levelIds[i - 1]}/$`));
    if (i < levelIds.length - 1)
      await expect(page.locator('[data-level-after]')).toHaveAttribute('href', new RegExp(`/levels/${levelIds[i + 1]}/$`));
  }
});

test('levels: "AI has its own ladder" links its lessons, each opens', async ({ page }) => {
  await page.goto(`levels/`);
  const stages = page.locator('.stage-list > li');
  test.skip((await stages.count()) === 0, 'no lesson of this site has an AI stage');
  for (const stage of await stages.all()) expect(await stage.getByRole('link').count()).toBeGreaterThan(0);
  const link = stages.first().getByRole('link').first();
  const href = await link.getAttribute('href');
  await link.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`));
  await expect(page.locator('.short-list li').first()).toBeVisible();
});

/**
 * The whole walk of "Where do I start?", every answer on every page, as plain links: "No, or not
 * sure" opens a level page and names it, "Yes" goes on, the last "Yes" opens the last level.
 */
async function walkEveryAnswer(page: Page) {
  test.skip(!questions, 'this site has no "Where do I start?" questions');
  await page.goto(`where/`);
  await expect(page.locator('main').locator('input, textarea, select, form, button')).toHaveCount(0); // answers are pressed, never typed
  for (let n = 1; n <= questions; n++) {
    await expect(page).toHaveURL(new RegExp(`${root}where/${n === 1 ? '' : `${n}/`}$`));
    await expect(page.locator('.step-count')).toHaveText(t('where.count', { n, total: questions }));
    if (n === 1) await expect(page.getByText(t('where.intro'))).toBeVisible();
    const no = page.locator('[data-answer="no"]');
    const yes = page.locator('[data-answer="yes"]');
    await expect(no).toContainText(t('where.no'));
    await expect(yes).toContainText(t('where.yes'));
    // "No, or not sure": a level page, named in the answer.
    const named = (await no.locator('span span').innerText()).trim();
    await no.click();
    await expect(page).toHaveURL(new RegExp(`${root}levels/[^/]+/$`));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('lessons.level', { level: named }));
    await page.goBack();
    if (n < questions) {
      await expect(yes).toContainText(t('where.yesNext'));
      await yes.click();
    } else {
      await yes.click();
      await expect(page).toHaveURL(new RegExp(`${root}levels/${levelIds.at(-1)}/$`));
    }
  }
  await page.goto(`where/`);
  await page.getByRole('link', { name: t('where.skip') }).click();
  await expect(page).toHaveURL(new RegExp(`${root}levels/$`));
}

test('"Where do I start?": every answer of the walk, with JavaScript', async ({ page }) => {
  await walkEveryAnswer(page);
  // Nothing is stored: the walk leaves no trace on the device.
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0]);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('"Where do I start?": every answer of the walk works as plain links', async ({ page }) => {
    await walkEveryAnswer(page);
  });

  test('the lists, the levels and a level page work and link on', async ({ page }) => {
    await page.goto(`lessons/`);
    await page
      .getByRole('navigation', { name: t('lessons.views') })
      .getByRole('link', { name: t('lessons.byTopic') })
      .click();
    await expect(page).toHaveURL(new RegExp(`${root}lessons/topics/$`));
    await page.locator('.lesson-card [data-lesson-link]').first().click();
    await expect(page.locator('.short-list li').first()).toBeVisible();
    await page.goto(`levels/`);
    await page.locator('.level-card').first().getByRole('link').click();
    await expect(page).toHaveURL(new RegExp(`${root}levels/${levelIds[0]}/$`));
    await page.locator('.lesson-card [data-lesson-link]').first().click();
    await expect(page).toHaveURL(new RegExp(`${root}lessons/${guide}/$`));
  });
});

test('lesson cover: its level, and "Good to know first" links the lessons it builds on', async ({ page }) => {
  // The cover says its level and leads to it.
  await page.goto(guideUrl);
  await page.locator('.cover-level a').click();
  await expect(page).toHaveURL(new RegExp(`${root}levels/${levelIds[0]}/$`));

  // A lesson with its steps written (a draft has no key to start), that builds on another one.
  const cover = pages.find((p) => {
    if (!/^lessons\/[^/]+\/$/.test(p)) return false;
    const html = readFileSync(`dist/${p}index.html`, 'utf8');
    return html.includes('data-learn-first') && html.includes('data-go');
  });
  test.skip(!cover, 'no lesson of this site builds on another one');
  await page.goto(cover!);
  const block = page.locator('[data-learn-first]');
  await expect(block.getByRole('heading', { level: 2 })).toHaveText(t('lessons.learnFirst'));
  const link = block.getByRole('link').first();
  await expect(block.locator('.learn-first-why').first()).not.toBeEmpty(); // the skill it is there for
  const href = await link.getAttribute('href');
  await link.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`));
  // Never a lock: the cover that suggests it still starts at once.
  await page.goto(cover!);
  await expect(page.locator('.button-giant')).toHaveAttribute('href', new RegExp(`/${cover}1/$`));
});

test('a lesson for some devices only says which, on its cover and its card', async ({ page }) => {
  const cover = pages.find((p) => /^lessons\/[^/]+\/$/.test(p) && readFileSync(`dist/${p}index.html`, 'utf8').includes('data-devices'));
  test.skip(!cover, 'no lesson of this site names its devices');
  const [before] = t('lessons.devices', { devices: '\u0000' }).split('\u0000');
  await page.goto(cover!);
  await expect(page.locator('[data-devices]')).toContainText(before!);
  const id = cover!.split('/')[1];
  await page.goto(`lessons/`);
  await expect(page.locator(`[data-lesson-id="${id}"] .meta`)).toContainText(before!);
});

test('find a lesson: the search box shows the cards that match, best first, says how many, and points to the topics when none do', async ({
  page,
}) => {
  await page.goto(`lessons/`);
  const box = page.getByRole('searchbox', { name: t('lessons.search') });
  const cards = page.locator('[data-lesson-list] [data-lesson-id]');
  const total = await cards.count();
  // Each group folded: its first cards in sight.
  const inSight = await cards.locator('visible=true').count();
  // A lesson's own title, typed without accents and in lower case, still finds it, and first.
  const last = cards.last();
  const id = await last.getAttribute('data-lesson-id');
  // textContent, not innerText: a card far down is not drawn yet (content-visibility), and innerText of
  // an undrawn card is empty.
  const title = ((await last.locator('h3').textContent()) ?? '').trim().normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  await box.fill(title);
  await expect(page.locator(`#lesson-${id}`)).toBeVisible();
  await expect(page.locator('[data-search-results] [data-lesson-id]').first()).toHaveAttribute('data-lesson-id', id!);
  const shown = await cards.locator('visible=true').count();
  expect(shown).toBeLessThan(total);
  await expect(page.getByRole('status').filter({ hasText: t('lessons.searchFound', { n: shown }) })).toBeVisible();
  await expect(page.locator('.group-jump')).toBeHidden();
  // Nothing matches: no card, no level heading, and a way to the list by topic.
  await box.fill('qqqqzzzz');
  await expect(cards.locator('visible=true')).toHaveCount(0);
  await expect(page.locator('.lesson-group').locator('visible=true')).toHaveCount(0);
  await expect(page.getByRole('status').filter({ hasText: t('lessons.searchNone') })).toBeVisible();
  await expect(page.getByRole('link', { name: t('lessons.byTopicTitle') }).last()).toBeVisible();
  // Emptied again: the whole list is back, folded as before, and every card in it.
  await box.fill('');
  await expect(cards.locator('visible=true')).toHaveCount(inSight);
  await expect(cards).toHaveCount(total);
  await expect(page.locator('.group-jump')).toBeVisible();
});

test('find a lesson: Enter closes the keyboard and brings the results up; the words stay in the address for Back', async ({ page }) => {
  await page.goto(`lessons/`);
  const box = page.getByRole('searchbox', { name: t('lessons.search') });
  const cards = page.locator('[data-search-results] [data-lesson-id]');
  const title = ((await page.locator('[data-lesson-list] [data-lesson-id] h3').first().textContent()) ?? '').trim();
  await box.fill(title);
  await expect(cards.first()).toBeVisible();
  await box.press('Enter');
  await expect(box).not.toBeFocused();
  await expect.poll(() => page.getByRole('status').evaluate((el) => Math.round(el.getBoundingClientRect().top))).toBeLessThan(80);
  expect(decodeURIComponent(new URL(page.url()).hash)).toBe(`#q=${title}`);
  // Opened again from the address (Back after the browser dropped the page): the same search.
  const found = await cards.count();
  await page.goto('about:blank');
  await page.goto(`lessons/#q=${encodeURIComponent(title)}`);
  await expect(box).toHaveValue(title);
  await expect(cards).toHaveCount(found);
  // Emptied: the words leave the address.
  await box.fill('');
  await expect.poll(() => new URL(page.url()).hash).toBe('');
});

test.describe('the search box without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the lessons list has no search box that would do nothing, and every lesson is there', async ({ page }) => {
    await page.goto(`lessons/`);
    await expect(page.getByRole('searchbox')).toHaveCount(0);
    await expect(page.locator('[data-lesson-list] [data-lesson-id]').first()).toBeVisible();
  });
});

test('lessons list: a card reached with Tab shows its ring, also a card drawn only near the screen (content-visibility)', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium', 'the pixel check reads a Chromium screenshot');
  await page.goto('lessons/');
  const cards = page.locator('[data-lesson-list] .lesson-card');
  // A card far down the list: drawn only once it comes near.
  const card = cards.nth(Math.floor((await cards.count()) * 0.6));
  // Past its group's first six, the card sits in the group's fold: open it.
  await card.evaluate((el) => {
    const fold = el.closest('details');
    if (fold) fold.open = true;
  });
  const link = card.locator('h3 a');
  await link.focus();
  await expect(link).toBeFocused();
  await card.scrollIntoViewIfNeeded();
  // The ring is the card's own outline, outside its border: not clipped by the card's containment.
  const ring = await card.evaluate((el) => {
    const s = getComputedStyle(el);
    return { style: s.outlineStyle, width: Number.parseFloat(s.outlineWidth) };
  });
  expect(ring.style, 'the card draws the ring').toBe('solid');
  expect(ring.width).toBeGreaterThan(0);
  // And it is painted: the band just outside the card differs with the focus moved away.
  const box = (await card.boundingBox())!;
  const band = { x: Math.max(0, box.x - 8), y: Math.max(0, box.y - 8), width: box.width + 16, height: 6 };
  const focused = await page.screenshot({ clip: band });
  await page.locator('h1').first().click();
  const unfocused = await page.screenshot({ clip: band });
  expect(focused.equals(unfocused), 'the ring shows above the card').toBe(false);
});

test('lessons list: each group shows its first six cards, the rest under "Show all (n)", then a way back to the top', async ({ page }) => {
  await page.goto('lessons/');
  const group = page
    .locator('.lesson-group')
    .filter({ has: page.locator('[data-list-more]') })
    .first();
  const cards = group.locator('.lesson-card');
  const total = await cards.count();
  await expect(cards.locator('visible=true')).toHaveCount(6);
  const more = group.locator('[data-list-more] summary');
  await expect(more).toHaveText(t('lessons.showAll', { n: total }));
  await more.click();
  await expect(cards.last()).toBeAttached();
  await cards.last().scrollIntoViewIfNeeded();
  await expect(cards.last()).toBeVisible();
  await group.getByRole('link', { name: t('lessons.toTop') }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
});

test('lessons list: opened at a card far down the list, the card is at the top of the screen', async ({ page }) => {
  await page.goto('lessons/');
  const cards = page.locator('[data-lesson-list] .lesson-card');
  const id = await cards.nth(Math.floor((await cards.count()) * 0.8)).getAttribute('id');
  // Opened afresh at the card, as from a lesson's Lessons key.
  await page.goto('about:blank');
  await page.goto(`lessons/#${id}`);
  await page.waitForTimeout(500);
  // The card sits in its group's fold: the address opens it.
  await expect(page.locator(`#${id}`)).toBeVisible();
  const top = await page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top);
  expect(top, 'the card starts near the top').toBeGreaterThanOrEqual(-1);
  expect(top).toBeLessThan(200);
});
