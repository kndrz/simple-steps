/** Home, the start question, the lessons list, a lesson's short version and "Who is learning?". Levels and topics: levels.spec.ts. */
import { expect, test } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import {
  builtPages,
  config,
  draftLesson,
  guide,
  guideCover,
  guideStepWith,
  guideUrl,
  lang,
  root,
  storedProgress,
  switchedOffLessons,
  t,
} from './helpers';

/** The words of "Start here" for a newcomer. */
const startWords = () => t('home.start');

test('home: one big "Start here" key, seen without scrolling', async ({ page }) => {
  await page.goto(``);
  await expect(page.locator('html')).toHaveAttribute('lang', lang);
  const start = page.getByRole('link', { name: startWords(), exact: true });
  await expect(start).toBeInViewport({ ratio: 1 });
  await expect(page.locator('.button-giant')).toHaveCount(1);
  expect((await start.boundingBox())!.height).toBeGreaterThanOrEqual(80);
});

test('home: says what stays private, and every lesson is one press away', async ({ page }) => {
  await page.goto(``);
  const promises = page.locator('.promises li');
  await expect(promises).toHaveText([
    t('home.noAccount'),
    t(config.features.progressSync ? 'home.privateSync' : 'home.private'),
    t('home.noAds'),
  ]);

  // Every lesson is named on home, group by group, and opens with one press.
  const links = page.locator('[data-home-lesson]');
  const cards = await page.request.get(`lessons/`).then((r) => r.text());
  expect(await links.count()).toBe(cards.match(/data-lesson-id=/g)!.length);
  // The first lessons of each level in sight, the rest folded (live review 2026-12-28, finding 7).
  for (const more of await page.locator('.home-more-lessons summary').all()) await more.click();
  const last = links.last();
  const target = await last.getAttribute('href');
  await last.click();
  await expect(page).toHaveURL(new RegExp(`${target}$`));
  await expect(page.locator('.short-list li').first()).toBeVisible();

  await page.goto(``);
  await page.getByRole('link', { name: t('home.allLessons'), exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${root}lessons/$`));
});

test.describe('"Start here" without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('opens the start flow: three questions as plain links, then the suggested lessons, the first one key away (decision 014)', async ({
    page,
  }) => {
    await page.goto(``);
    await expect(page.locator('[data-start-hint]')).toHaveText(t('home.startHint'));
    await page.getByRole('link', { name: t('home.start'), exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${root}start/$`));
    // Three questions, one a page: "Question n of 3", the question as the page's one heading.
    for (const [n, key] of [
      [1, 'start.deviceQ'],
      [2, 'start.levelQ'],
      [3, 'start.topicQ'],
    ] as const) {
      await expect(page.locator('.step-count')).toHaveText(t('start.count', { n, total: 3 }));
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(t(key));
      await expect(page.locator('input, textarea, select, form')).toHaveCount(0); // pressed, never typed
      await page.locator('main .choice').first().click();
    }
    // The first device, the first level, the first topic: a beginner starts with the walking order's first lesson.
    const first = config.start?.choices?.[0]?.lesson ?? 'any';
    await expect(page).toHaveURL(new RegExp(`${root}start/phone/[^/]+/${first}/$`));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('start.resultTitle'));
    const lessons = page.locator('[data-path-lesson]');
    await expect(lessons).toHaveCount(3);
    const walk = await page.request.get(`lessons/`).then((r) => r.text());
    const firstOfWalk = walk.match(/data-lesson-id="([^"]+)"/)?.[1];
    await expect(lessons.first()).toHaveAttribute('data-path-lesson', firstOfWalk!);
    await page.locator('[data-start-go]').click();
    await expect(page).toHaveURL(new RegExp(`${root}lessons/${firstOfWalk}/1/$`));
  });
});

test('home: the start flow is also a plain link among the ways into the lessons (for a learner whose key says "Continue")', async ({
  page,
}) => {
  await page.goto(``);
  const ways = page.locator('.home-ways');
  await ways.getByRole('link', { name: t('start.title'), exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${root}start/$`));
});

test('start: every answer leads on, Back goes one question back, only the kind of device is kept', async ({ page }) => {
  await page.goto(`start/`);
  await expect(page.locator('main .choice')).toHaveCount(2); // a phone or a computer
  await page.locator('[data-answer="computer"]').click();
  await expect(page).toHaveURL(new RegExp(`${root}start/computer/$`));
  const levels = await page.locator('main .choice').count();
  expect(levels).toBeGreaterThanOrEqual(2);
  await page.locator('main .choice').last().click();
  // The tasks of start.choices in their words, then "Not sure yet".
  const choices = config.start?.choices ?? [];
  const keys = page.locator('main .choice');
  await expect(keys).toHaveCount(choices.length + 1);
  for (const [i, choice] of choices.entries())
    await expect(keys.nth(i).locator('.choice-title')).toHaveText(t(`start.choices.${choice.words}`));
  await expect(keys.last()).toHaveText(t('start.any'));
  await page.locator('[data-back]').click();
  await expect(page).toHaveURL(new RegExp(`${root}start/computer/$`));
  await page.locator('main .choice').last().click();
  await keys.last().click();
  await expect(page.locator('[data-path-lesson]')).toHaveCount(3);
  await expect(page.locator('.button-giant')).toHaveCount(1);
  // Question 1's answer is kept for the lessons' device question (src/scripts/start.ts); the level
  // and the topic only in the address, no cookie.
  const kept = await page.evaluate(
    (key) => [Object.values(JSON.parse(localStorage.getItem(key) ?? '{}')), document.cookie],
    `${config.siteId}:device:v1`,
  );
  expect(kept).toEqual([[{ kind: 'computer' }], '']);
  await page.getByRole('link', { name: t('start.again'), exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${root}start/$`));
});

test('start: "a phone" at question 1, and the first lesson\'s device question shows the phones, the computers one press away', async ({
  page,
}) => {
  let n: number;
  try {
    n = guideStepWith('data-device-question');
  } catch {
    return test.skip(true, 'the first lesson asks no device question');
  }
  await page.goto(`start/`);
  await page.locator('[data-answer="phone"]').click();
  await expect(page).toHaveURL(new RegExp(`${root}start/phone/$`));
  await page.goto(`${guideUrl}${n}/`);
  const devices = page.locator('[data-device-choices] li');
  const kinds = await devices.evaluateAll((all) => all.map((li) => (li as HTMLElement).dataset.device ?? ''));
  const phones = kinds.filter((d) => d === 'android' || d === 'iphone');
  test.skip(phones.length === 0 || phones.length === kinds.length, 'the question is not for phones and computers both');
  await expect(page.locator('[data-device-choices] li:visible')).toHaveCount(phones.length);
  for (const d of phones) await expect(page.locator(`[data-device-choices] li[data-device="${d}"]`)).toBeVisible();
  const more = page.getByRole('button', { name: t('devices.showComputers'), exact: true });
  await more.click();
  await expect(page.locator('[data-device-choices] li:visible')).toHaveCount(kinds.length);
  await expect(more).toBeHidden();
});

test('lesson: "Show me step by step" comes first, then the short version', async ({ page }) => {
  await page.goto(guideCover());
  await expect(page.getByRole('heading', { level: 2, name: t('lessons.short') })).toBeVisible();
  const lines = await page.locator('.short-list li').count();
  expect(lines).toBeGreaterThanOrEqual(3);
  expect(lines).toBeLessThanOrEqual(5);
  // The key to the steps first (tests/e2e/lesson-start.spec.ts: on a phone's first screen), the short version under it.
  const key = page.locator('.button-giant');
  await expect(key).toHaveText(t('lessons.stepByStep'));
  expect((await key.boundingBox())!.y).toBeLessThan((await page.locator('.short').boundingBox())!.y);
  await key.click();
  await expect(page).toHaveURL(new RegExp(`${guideCover()}1/$`));
});

test('a lesson whose switch is off here is in no list, path or menu: only at its own address', async ({ page }) => {
  const off = switchedOffLessons();
  test.skip(!off.length, 'every lesson this site has is switched on');
  for (const id of off) {
    // Home, the lists, levels, "Where do I start?", next-lesson keys, my progress, the card: nowhere.
    const elsewhere = builtPages().filter((p) => !p.includes(`lessons/${id}/`));
    const html = (p: string) => readFileSync(`dist/${p.endsWith('.html') ? p : `${p}index.html`}`, 'utf8');
    const naming = elsewhere.filter((p) => html(p).includes(id));
    expect(naming, `pages that name ${id}`).toEqual([]);
    // Its own address still answers: the short version and why there are no steps.
    await page.goto(`lessons/${id}/`);
    await expect(page.locator('[data-off-note]')).toHaveText(t('lessons.offNote'));
    await expect(page.locator('[data-draft-note]')).toHaveCount(0);
    await expect(page.locator('.button-giant')).toHaveCount(0);
    expect((await page.request.get(`lessons/${id}/1/`)).status()).toBe(404);
  }
});

test('lesson without steps yet: the short version, an honest note, no dead end', async ({ page }) => {
  const draft = draftLesson();
  test.skip(!draft, 'every lesson has its steps');
  await page.goto(`lessons/`);
  const card = page.locator(`[data-lesson-id="${draft}"]`);
  await expect(card).toContainText(t('lessons.draft'));
  await card.locator('[data-lesson-link]').click();
  await expect(page).toHaveURL(new RegExp(`/lessons/${draft}/$`));
  expect(await page.locator('.short-list li').count()).toBeGreaterThanOrEqual(3);
  await expect(page.locator('[data-draft-note]')).toHaveText(t('lessons.draftNote'));
  await expect(page.locator('.button-giant')).toHaveCount(0);
  expect((await page.request.get(`lessons/${draft}/1/`)).status()).toBe(404);

  // Where am I, and where next: its topic in the list by topic, the next lesson, the whole list.
  await page.locator('.cover-group a').click();
  await expect(page).toHaveURL(new RegExp(`${root}lessons/topics/#group-`));
  await page.goBack();
  const next = page.locator('[data-next-lesson]');
  if (await next.count()) {
    const target = await next.getAttribute('href');
    await next.click();
    await expect(page).toHaveURL(new RegExp(`${target}$`));
    await page.goBack();
  }
  await page.getByRole('link', { name: t('player.backToLessons') }).click();
  await expect(page).toHaveURL(new RegExp(`${root}lessons/$`));
});

test('home: after a started lesson the big key says "Continue" and opens the step where the learner stopped', async ({ page }) => {
  await page.goto(`${guideUrl}1/`);
  await page.goto(`${guideUrl}2/`);
  await page.goto(``);
  const key = page.locator('.button-giant');
  await expect(key).toHaveText(t('lessons.continue', { n: 2 }));
  await key.click();
  await expect(page).toHaveURL(new RegExp(`${guideUrl}2/$`));
});

test('home: "Jump straight in" (featured:) is for a first visit; once a lesson is begun only the big key leads on', async ({ page }) => {
  test.skip(!config.featured, 'this site features no lesson');
  await page.goto(``);
  await expect(page.locator('[data-home-featured] a')).toBeVisible();
  await page.goto(`${guideUrl}1/`);
  await page.goto(``);
  await expect(page.locator('.button-giant')).toHaveText(t('lessons.continue', { n: 1 }));
  await expect(page.locator('[data-home-featured]')).toBeHidden();
});

test('lessons list: levels from the content, every lesson open, time on every card', async ({ page }) => {
  await page.goto(`lessons/`);
  const groups = page.locator('.lesson-group');
  const count = await groups.count();
  expect(count).toBeGreaterThan(0);
  for (const group of await groups.all()) {
    await expect(group.getByRole('heading', { level: 2 })).toBeVisible();
    expect(await group.locator('.lesson-card').count()).toBeGreaterThan(0);
  }
  const total = await page.locator('.lesson-card').count();
  await expect(page.locator('.lesson-card [data-lesson-link]')).toHaveCount(total); // nothing is locked
  await expect(page.locator('.lesson-card .meta li:first-child')).toHaveCount(total); // how long it takes

  // With several levels, small keys under the intro jump to each of them.
  const jump = page.locator('.group-jump a');
  await expect(jump).toHaveCount(count > 1 ? count : 0);
  if (count > 1) {
    await jump.last().click();
    await expect(groups.last().getByRole('heading', { level: 2 })).toBeInViewport();
  }
});

test('lessons list: nothing is pushed on a first visit; then "continue" and one lesson marked as next', async ({ page }) => {
  await page.goto(`lessons/`);
  await expect(page.locator('.lesson-card').first()).toBeVisible();
  await expect(page.locator('.lesson-card.is-next')).toHaveCount(0); // pick what you came for
  await expect(page.locator('.lesson-card .button:visible')).toHaveCount(0);

  await page.goto(`${guideUrl}1/`);
  await page.goto(`${guideUrl}2/`);
  await page.goto(`lessons/`);
  await expect(page.locator('.lesson-card.is-next')).toHaveCount(1);
  await expect(page.locator('.lesson-card.is-next')).toHaveAttribute('data-lesson-id', guide);
  // Where the learner stopped: the furthest step they opened.
  const go = page.getByRole('link', { name: t('lessons.continue', { n: 2 }) });
  await expect(go).toBeVisible();
  await go.click();
  await expect(page).toHaveURL(new RegExp(`${guideUrl}2/$`));
});

test('lesson cover: the big key continues where the learner stopped', async ({ page }) => {
  const cover = guideCover();
  await page.goto(`${cover}1/`);
  await page.goto(`${cover}2/`);
  await page.goto(`${cover}3/`);
  await page.goto(cover);
  await page.getByRole('link', { name: t('lessons.continue', { n: 3 }) }).click();
  await expect(page).toHaveURL(new RegExp(`${cover}3/$`));
});

test('home: "Continue from step n" leads to the step the learner was on, also one opened straight away, and says which', async ({
  page,
}) => {
  // Opened a later step straight away (a link from someone), practised there without ticking anything.
  const total = await page
    .goto(`${guideUrl}1/`)
    .then(() => page.locator('.step-count').innerText())
    .then((s) => Number(s.match(/(\d+)\D*$/)![1]));
  // A new learner on a fresh device: no progress, and no tab that worked for someone before
  // (a tab whose progress went away under it waits for the learner to act, src/lib/progress/local.ts).
  await page.evaluate((key) => {
    localStorage.removeItem(key);
    sessionStorage.clear();
  }, `${config.siteId}:progress:v1`);
  const n = total - 1;
  await page.goto(`${guideUrl}${n}/`);
  await page.goto('');
  const start = page.locator('[data-start]');
  await expect(start).toHaveText(t('lessons.continue', { n }));
  await expect(start).toHaveAttribute('href', new RegExp(`${guideUrl}${n}/$`));
  const name = (await page.locator(`[data-home-lesson][href="${config.basePath}${guideUrl}"]`).textContent())?.trim() ?? '';
  await expect(page.locator('[data-start-hint]')).toHaveText(name);
  await start.click();
  await expect(page).toHaveURL(new RegExp(`${guideUrl}${n}/$`));
});

test('who is learning: add a learner by picture and name, switch, each has own progress, remove', async ({ page }) => {
  // The first learner starts a lesson.
  await page.goto(`${guideUrl}1/`);
  await page.goto(`who/`);
  await expect(page.locator('.who-tile')).toHaveCount(1);

  // A second learner: a picture by tap, a name typed (the name is optional).
  await page.getByRole('button', { name: t('who.add') }).click();
  await page.locator('.picture-option').nth(3).click();
  await page.getByLabel(t('who.nameLabel')).fill('Ona');
  await page.getByRole('button', { name: t('who.save'), exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${root}$`));
  await expect(page.locator('[data-greeting]')).toContainText('Ona');
  await expect(page.locator('.button-giant')).toHaveText(startWords()); // Ona has not started anything

  const { state, lessons } = await storedProgress(page);
  expect(state.profiles).toHaveLength(2);
  expect(lessons).toEqual({});

  // Back to the first learner: their lesson is still there.
  await page.goto(`who/`);
  await expect(page.locator('.who-tile')).toHaveCount(2);
  await page.locator('.who-tile').first().click();
  await expect(page).toHaveURL(new RegExp(`${root}$`));
  await expect(page.locator('.button-giant')).toHaveText(t('lessons.continue', { n: 1 }));

  // Removing asks first; "no" keeps the learner.
  await page.goto(`who/`);
  await page.locator('[data-who-manage] summary').click();
  const ona = page.locator('[data-who-manage-list] li').filter({ hasText: 'Ona' });
  await ona.locator('[data-remove]').click();
  await expect(ona.locator('[data-confirm] button').first()).toHaveText(t('who.removeNo')); // the safe answer comes first
  await ona.locator('[data-no]').click();
  await expect(page.locator('.who-tile')).toHaveCount(2);
  await ona.locator('[data-remove]').click();
  await ona.locator('[data-yes]').click();
  await expect(page.locator('.who-tile')).toHaveCount(1);
  expect((await storedProgress(page)).state.profiles).toHaveLength(1);
});

test('shared device: home asks "Who is learning?" once per visit', async ({ page }) => {
  await page.goto(`who/`);
  await page.getByRole('button', { name: t('who.add') }).click();
  await page.getByRole('button', { name: t('who.save'), exact: true }).click(); // no name: the picture is enough
  await expect(page).toHaveURL(new RegExp(`${root}$`));

  // A new visit (new tab session): the question comes first, the big key after the answer.
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('who.title'));
  // The question takes the hero's place (the hero and its h1 are hidden): one main heading.
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.locator('.button-giant')).toBeHidden();
  await page.locator('.who-tile').first().click();
  await expect(page.locator('.button-giant')).toBeVisible();
  await expect(page.locator('h1')).toHaveCount(1); // the question is gone from the page
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('home.title'));
  await page.reload();
  await expect(page.locator('.button-giant')).toBeVisible(); // not asked again in this visit
});

test('who is learning: no more than four learners on one device', async ({ page }) => {
  await page.goto(`who/`);
  for (let i = 0; i < 3; i++) {
    await page.getByRole('button', { name: t('who.add') }).click();
    await page.getByRole('button', { name: t('who.save'), exact: true }).click();
    await page.goto(`who/`);
  }
  await expect(page.locator('.who-tile')).toHaveCount(4);
  await expect(page.getByRole('button', { name: t('who.add') })).toBeHidden();
  await expect(page.locator('[data-who-full]')).toBeVisible();
});

test('learner pictures are drawings, never emoji (old phones have no emoji font)', async ({ page }) => {
  // Two learners as an older version saved them: the picture stored as an emoji.
  await page.goto(`who/`);
  await page.evaluate((key) => {
    const at = new Date().toISOString();
    const profiles = [
      { id: 'a', label: '\u{1F642}', createdAt: at },
      { id: 'b', label: 'Ona', emoji: '\u{1F337}', createdAt: at },
    ];
    localStorage.setItem(key, JSON.stringify({ version: 1, activeProfileId: 'b', profiles, progress: {} }));
  }, `${config.siteId}:progress:v1`);
  const emoji = /\p{Emoji_Presentation}|\u{FE0F}/u;
  const noEmoji = async (where: string) => expect(emoji.test(await page.locator('body').innerText()), where).toBe(false);

  await page.reload();
  const tiles = page.locator('.who-tile');
  await expect(tiles).toHaveCount(2);
  await expect(tiles.nth(0).locator('svg[data-picture="smile"]')).toHaveCount(1);
  await expect(tiles.nth(1).locator('svg[data-picture="flower"]')).toHaveCount(1);
  await page.locator('[data-who-manage] summary').click();
  await expect(page.locator('[data-who-manage-list] svg[data-picture]')).toHaveCount(2);
  await page.getByRole('button', { name: t('who.add') }).click();
  await expect(page.locator('.picture-option svg')).toHaveCount(await page.locator('.picture-option').count());
  // Each picture key has a name a screen reader can say.
  await expect(page.getByRole('radio', { name: t('who.pictures.flower') })).toHaveCount(1);
  await noEmoji('who');

  // Home asks who is learning (two learners), then greets the one picked.
  await page.goto(``);
  await expect(page.locator('.who-tile svg[data-picture]')).toHaveCount(2);
  await noEmoji('home, the question');
  await page.locator('.who-tile').nth(1).click();
  await expect(page.locator('[data-greeting] svg[data-picture="flower"]')).toHaveCount(1);
  await noEmoji('home');
});

test('the menu: every page that leads to a lesson marks "Lessons", one rule for both start questions', async ({ page }) => {
  // Walk 2026-12-26: "What do you want to do?" marked Home, "Where do I start?" marked Lessons.
  const menu = page.locator('.site-header nav');
  for (const path of ['start/', 'where/', 'levels/', 'practice/']) {
    if (!existsSync(`dist/${path}index.html`)) continue;
    await page.goto(path);
    await expect(menu.getByRole('link', { name: t('nav.lessons') }), path).toHaveAttribute('aria-current', /^(page|true)$/);
    await expect(menu.locator('[aria-current]'), path).toHaveCount(1);
  }
});
