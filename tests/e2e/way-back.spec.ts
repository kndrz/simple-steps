/**
 * Between the lesson and the site (docs/LESSONS.md "Doing it on the same device", docs/DESIGN.md
 * "Lesson player"). The "Open …" key opens the website in a new tab; on a phone, Back on its first
 * page closes that tab, so Back is never a way back. Every step that goes on in that tab is read
 * here and done there, so its first line, under its title, names that tab: "Work in the Google
 * tab." It ends with "Tab gone? Open Google again": the key's address, in a new tab. Both
 * ways by the tabs in full, with the site's name ("Switch to the Google tab: press ⧉ and choose it.
 * Come back the same way: choose this lesson."), wait in "Stuck?", first, under "In this step"
 * (src/components/WayBack.astro, HelpPanel.astro, src/lib/come-back.ts › wayBackLines). A step that
 * involves another app says first what to do, then, in sight after its words, "If you opened another
 * app: …".
 * "Show me how to switch tabs" (in "Stuck?" too) opens the drawing of the way over the step: the
 * lesson's address stays.
 * On a "Try it" step the Open key comes once the practice is finished, in sight under "Practice
 * finished", and it is the amber key until it is pressed. The tab's name starts with the site's
 * name and the step, so the learner can find the lesson's tab among the others.
 * Nothing leaves the test machine: the outside websites are answered by a stand-in page.
 */
import { existsSync, readFileSync } from 'node:fs';
import { expect, type Page, test } from '@playwright/test';
import { parse } from 'yaml';
import { wayBackLines } from '../../src/lib/come-back';
import { withCountrySites } from '../../src/lib/lesson-versions';
import type { Lesson } from '../../src/lib/schema';
import { doFirst, feedbackText, ready, says, tasksOf } from './practice-helpers';
import { BACK_FAMILIES, type BrowserWay, familyOfWay, waysOf } from '../../src/lib/open-link';
import { agents, browserAgents, builtPages, config, openStuck, shownWays, standIn, t } from './helpers';

const others = (config.locales as string[]).filter((l) => l !== config.defaultLocale);
const ownLanguage = (p: string) => !others.some((o) => p.startsWith(`${o}/`));
const html = (p: string) => readFileSync(`dist/${p}index.html`, 'utf8');
/**
 * A line with the ways in full: the site's in "Stuck?" (not the one under the Open key, which has
 * the class open-back too, nor the short one under the title), the app's after the step's words
 * (its own class too, way-back-app).
 */
const lineOf = (kind: string) => new RegExp(`<p class="way-back(?: way-back-${kind})?" [^>]*data-way-back="${kind}"`);
/** "In this step", the first part of "Stuck?" (src/components/HelpPanel.astro), as built: up to its "ask AI" or "ask a person". */
const inStep = (page: string) => page.split('<section class="help-step"')[1]?.split('<h3 class="help-or">')[0];
/** The step itself, as built: everything before "Stuck?". */
const stepOf = (page: string) => page.split('<section id="help"')[0] ?? '';
const steps = () => builtPages().filter((p) => ownLanguage(p) && /^lessons\/[^/]+\/\d+\/$/.test(p));

/**
 * A step with the Open key on its first screen, in the step's words (not a Try it step: its key
 * leads once the practice is finished), whose next step goes on in the opened tab.
 */
function openThenTab(): { open: string; next: string } | undefined {
  for (const p of steps()) {
    if (html(p).includes('data-try-data') || !/class="player-say"[\s\S]*data-open[\s>]/.test(html(p).split('class="player-body"')[0] ?? ''))
      continue;
    const next = p.replace(/(\d+)\/$/, (_, n) => `${Number(n) + 1}/`);
    try {
      if (lineOf('site').test(html(next))) return { open: p, next };
    } catch {
      /* the last step */
    }
  }
  return undefined;
}

/** The words of a way back as the default locale writes them, with the key's name for {icon} and the site's for {site}. */
const written = (key: string, device: string, site = '') =>
  t(key, { site })
    .replace('{icon}', `[${device === 'any' || device === 'computer' ? '' : t(`wayBack.icon.${device}`)}]`)
    .replace(/\s+/g, ' ')
    .trim();
/** Another app's way back as shown, its label first: a computer's names a program (wayBack.app.labelComputer; lt „programą“, a phone's „programėlę“). */
const appWords = (way: string, device: string) =>
  `${t(device === 'computer' ? 'wayBack.app.labelComputer' : 'wayBack.app.label')} ${written(`wayBack.app.${way}`, device)}`;

/** Text as written in a built page: Astro writes ' " & < > as entities. */
const decode = (text: string) =>
  text.replace(/&(#39|#x27|quot|amp|lt|gt);/g, (_, e: string) => ({ '#39': "'", '#x27': "'", quot: '"', amp: '&', lt: '<', gt: '>' })[e]!);

/** A built step page's lesson (content/<lang>/lessons/<id>/index.md) with its country sites, or undefined (another language's). */
function lessonOf(p: string): Lesson['steps'] | undefined {
  const id = p.match(/^lessons\/([^/]+)\//)?.[1];
  try {
    const source = readFileSync(`content/${config.defaultLocale}/lessons/${id}/index.md`, 'utf8');
    // As built: an Open key with `site:` opens the site.config.yaml › countrySites one (lesson 73's broadcaster).
    const lesson = parse(source.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '') as Lesson | undefined;
    return lesson && withCountrySites(lesson, config.countrySites ?? {}).steps;
  } catch {
    return undefined;
  }
}

test("a step on one device's path that goes on in the site's tab has the short line too, on a computer as on a phone", () => {
  test.skip(test.info().project.name !== 'phone', 'reads the built pages once');
  // The test above reads the steps of a lesson without device paths; these are the steps of a device's
  // own path (/lessons/<id>/windows/5/). On a computer the line has no key to name, but it still stands,
  // with "Tab gone? Open … again" (a computer's path had none: lesson 269, windows/5).
  const paths = builtPages().filter((p) => ownLanguage(p) && /^lessons\/[^/]+\/[a-z]+\/\d+\/$/.test(p));
  const withTab = paths.filter((p) => html(p).includes('data-way-back="site"'));
  expect(
    withTab.some((p) => /\/(windows|mac|chromebook)\//.test(p)),
    'a computer path with such a step',
  ).toBe(true);
  expect(withTab.filter((p) => !/<p class="way-back way-back-short"[^>]*data-short/.test(html(p)))).toEqual([]);
});

test('every step after an Open key that goes on in the site\'s tab names that tab first, and has both ways in "Stuck?"', () => {
  test.skip(test.info().project.name !== 'phone', 'reads the built pages once');
  const checked: string[] = [];
  const misses: string[] = [];
  for (const p of steps()) {
    const all = lessonOf(p);
    // Lesson 0 teaches the way itself (its step per device); a lesson shown from another language is read in its own.
    if (!all || all.some((s) => s.only || s.comeBack)) continue;
    const want = wayBackLines(all)[Number(p.match(/(\d+)\/$/)![1]) - 1];
    const page = html(p);
    const head = page.split('class="player-body"')[0] ?? '';
    // The first line under the step's title, before the picture: the site's tab, by its name.
    const first = head.match(
      /<\/h1>\s*<p class="way-back way-back-short" [^>]*data-way-back="site"[^>]*data-site="([^"]*)"[^>]*>([\s\S]*?)<\/p>/,
    );
    // Both ways in full, first in "Stuck?" (In this step).
    const full = (inStep(page) ?? '').match(
      /<p class="way-back" [^>]*data-way-back="site"[^>]*data-site="([^"]*)"(?:[^>]*data-family="([^"]*)")?[^>]*>([\s\S]*?)<\/p>/,
    );
    if (want?.site === undefined) {
      if (lineOf('site').test(page)) misses.push(`${p}: a site's line on a step that does not go on in its tab`);
      continue;
    }
    checked.push(p);
    if (!first) {
      misses.push(`${p}: no "${t('wayBack.site.short', { site: want.site })}" line right under the title`);
      continue;
    }
    if (!full) {
      misses.push(`${p}: no "${t('wayBack.site.label', { site: want.site })}" line in "Stuck?"`);
      continue;
    }
    const plain = (text: string) =>
      decode(text.replace(/<[^>]+>/g, ''))
        .replace(/\{icon\}/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    if (decode(first[1]!) !== want.site || !plain(first[2]!).startsWith(t('wayBack.site.short', { site: want.site }))) {
      misses.push(`${p}: the line names "${first[1]}", not the site of its Open key, "${want.site}"`);
    }
    const words = plain(full[3]!);
    if (decode(full[1]!) !== want.site || !words.startsWith(t('wayBack.site.label', { site: want.site }))) {
      misses.push(`${p}: the line in "Stuck?" names "${full[1]}", not the site of its Open key, "${want.site}"`);
    }
    // Both ways for every device (the page shows the reader's, a lesson for computers only too):
    // to the site's tab, then back to this lesson, in the locale's words
    // (way-back.test.ts holds them to name the lesson).
    for (const f of full[2] ? [full[2]] : ['any', ...Object.keys(agents)]) {
      if (!words.includes(plain(t(`wayBack.site.${f}`, { site: want.site })))) misses.push(`${p}: no ${f} way in "${words}"`);
    }
    // The tab is gone (Back closed it): the line ends with a link that opens the key's site again, in a new tab.
    const reopen = first[2]!.match(/<a class="reopen" href="([^"]*)" target="([^"]*)"[^>]*>([\s\S]*?)<\/a>\s*$/);
    if (!reopen) misses.push(`${p}: the line does not end with "${t('wayBack.site.reopen', { site: want.site })}"`);
    else {
      if (decode(reopen[1]!) !== want.url) misses.push(`${p}: "open again" goes to ${reopen[1]}, not the Open key's ${want.url}`);
      if (reopen[2] !== '_blank') misses.push(`${p}: "open again" opens in ${reopen[2]}, not a new tab`);
      if (!plain(reopen[3]!).startsWith(t('wayBack.site.reopen', { site: want.opened ?? want.site })))
        misses.push(`${p}: "open again" says "${plain(reopen[3]!)}"`);
    }
  }
  expect(misses).toEqual([]);
  expect(checked.length, 'lessons 1 and 5 go on in the tabs their keys open').toBeGreaterThan(0);
  // Lesson 1 after its Open key (step 3, Gmail): steps 4 and 5 go on in that tab, when the site has that lesson.
  const email = steps().filter((p) => /^lessons\/01-email\/(?:[^/]+\/)?[45]\/$/.test(p));
  for (const p of email) expect(checked, p).toContain(p);
});

test('open, two pages further in the new tab, back to the lesson: its next step says both ways by the tabs, on each device', async ({
  browser,
}, info) => {
  test.skip(info.project.name !== 'phone', 'one run: each device has its own browser here');
  const found = openThenTab();
  test.skip(!found, 'no step goes on in the tab its Open key opened');
  for (const [family, userAgent] of Object.entries(agents)) {
    const context = await browser.newContext({ userAgent, viewport: { width: 375, height: 667 } });
    await standIn(context);
    const page = await context.newPage();
    await page.goto(found!.open);
    const lesson = page.url();
    const [site] = await Promise.all([context.waitForEvent('page'), page.locator('[data-open]').click()]);
    await site.waitForLoadState();
    const opened = site.url();
    // The learner goes on in the new tab: two more pages (signing in, then the inbox).
    await site.goto(new URL('/one', opened).href);
    await site.goto(new URL('/two', opened).href);
    expect(page.url(), family).toBe(lesson);
    // Back in that tab walks back through those pages, then stops: it never reaches the lesson.
    await site.goBack();
    await site.goBack();
    expect(site.url(), family).toBe(opened);
    expect(await site.goBack(), `${family}: Back in the new tab has nowhere further to go`).toBeNull();
    // The way that works: the lesson's own tab. Its next step names the site's tab under the title.
    await page.bringToFront();
    await page.locator('.player-nav a[rel="next"]').click();
    await expect(page).toHaveURL(new RegExp(`${found!.next}$`));
    const line = page.locator('.player-head > h1 + [data-way-back="site"]');
    await expect(line, family).toBeVisible();
    const name = (await line.getAttribute('data-site'))!;
    await expect(line.locator('strong')).toHaveText(t('wayBack.site.short', { site: name }));
    // On a phone it says the key to that tab too (outside review of clarity round 6: only "Help" said
    // it); a computer's tabs stand in a row in sight, so its line names the tab only.
    // Asked until it is so: the page's script puts the device's words in just after the line shows.
    await expect
      .poll(() => shownWays(page, '.player-head > h1 + [data-way-back="site"]'), { message: family })
      .toEqual(family === 'computer' ? [] : [{ device: family, words: written(`wayBack.site.go.${family}`, family, name) }]);
    // Above the picture and the text: read before the learner goes to the other tab.
    const box = (await line.boundingBox())!;
    expect(box.y + box.height, family).toBeLessThanOrEqual((await page.locator('.step-text').boundingBox())!.y + 1);
    // Both ways, in "Stuck?": the page's script shows this device's words (src/scripts/open-link.ts).
    const both = page.locator('.help-step [data-way-back="site"]');
    await expect(both, family).toBeHidden();
    await openStuck(page);
    await expect(both.locator(`[data-for="${family}"]`), family).toBeVisible();
    await expect(both.locator('strong')).toHaveText(t('wayBack.site.label', { site: name }));
    await expect
      .poll(() => shownWays(page, '.help-step [data-way-back="site"]'), { message: family })
      .toEqual([{ device: family, words: written(`wayBack.site.${family}`, family, name) }]);
    // Closed again: back to the step.
    await page.keyboard.press('Escape');
    await expect(both, family).toBeHidden();
    // Back on the site's first page closed its tab (a phone does): "Tab gone? Open … again" opens it once more.
    await site.close();
    const again = line.getByRole('link', { name: t('wayBack.site.reopen', { site: name }) });
    await expect(again, family).toBeVisible();
    const [reopened] = await Promise.all([context.waitForEvent('page'), again.click()]);
    await reopened.waitForLoadState();
    expect(reopened.url(), family).toBe(opened);
    await expect(page, `${family}: the lesson keeps its tab, on its step`).toHaveURL(new RegExp(`${found!.next}$`));
    // The shortest phone (568px): the link follows the step's text instead, so the picture keeps its room; one link, never two.
    await page.setViewportSize({ width: 320, height: 568 });
    await expect(page.locator('.reopen:visible'), family).toHaveCount(1);
    await expect(page.locator('.player-body > .reopen-after .reopen'), family).toBeVisible();
    await context.close();
  }
});

/**
 * The steps that involve another app, from the lessons as written (not from the pages: a line lost
 * from every page would leave nothing to check; look round 5, the outside review).
 */
const appSteps = () =>
  steps().filter((p) => {
    const lesson = lessonOf(p);
    // Lesson 0 teaches the way itself (its step per device), as above.
    return lesson && !lesson.some((s) => s.only || s.comeBack) && wayBackLines(lesson)[Number(p.match(/(\d+)\/$/)![1]) - 1]?.app;
  });

test('a step that involves another app says what to do first, then, in sight after its words, "If you opened another app: …"', async ({
  browser,
}, info) => {
  test.skip(info.project.name !== 'phone', 'one run: each device has its own browser here');
  const want = appSteps();
  const all = steps().filter((p) => lineOf('app').test(html(p)));
  // A later step in another app with "How to come back to this lesson" in "Stuck?" has that alone (round 23, A7).
  const told = steps().filter((p) => lineOf('app').test(html(p)) || /data-way-back-how/.test(inStep(html(p)) ?? ''));
  expect(told, 'the steps with the line are the steps that involve another app').toEqual(expect.arrayContaining(want));
  test.skip(all.length === 0, 'no step involves another app');
  // In sight on the first step of a lesson's way that involves another app; on the later ones in
  // "Stuck?" only (Player.astro › appInSight: word for word on every step it only pushed the picture
  // down, journey audit 2026-12-24). One way: the steps of one address folder, in their order.
  const num = (p: string) => Number(p.match(/(\d+)\/$/)![1]);
  const ways = new Map<string, string[]>();
  for (const p of all) ways.set(p.replace(/\d+\/$/, ''), [...(ways.get(p.replace(/\d+\/$/, '')) ?? []), p]);
  const later = all.filter((p) => {
    const way = ways.get(p.replace(/\d+\/$/, ''))!;
    return num(p) !== Math.min(...way.map(num));
  });
  for (const p of later) {
    expect(stepOf(html(p)), `${p}: a later step in another app, in sight`).not.toMatch(lineOf('app'));
    // In "Stuck?": the line, or "How to come back to this lesson" alone, whose panel has the same way (round 23, A7).
    expect(inStep(html(p)) ?? '', `${p}: in "Stuck?"`).toMatch(new RegExp(`${lineOf('app').source}|data-way-back-how`));
    expect(inStep(html(p)) ?? '', `${p}: in "Stuck?" once`).not.toMatch(new RegExp(`${lineOf('app').source}[\\s\\S]*data-way-back-how`));
  }
  // On the first such step: in sight after the step's text, never in the head, never only in "Stuck?"; its first words are the condition.
  for (const p of all.filter((x) => !later.includes(x))) {
    const step = stepOf(html(p));
    const body = step.split('class="player-body"')[1] ?? '';
    expect(inStep(html(p)) ?? '', p).not.toMatch(lineOf('app'));
    expect(body, p).toMatch(
      // The label stands in each device's words (a phone's and a computer's may differ); the first are the 'any' words, or the page's device.
      new RegExp(
        `<p class="way-back way-back-app" [^>]*data-way-back="app"[^>]*>\\s*<span [^>]*>(?:<strong>${t('wayBack.app.label')}</strong>|<strong>${t('wayBack.app.labelComputer')}</strong>)`,
      ),
    );
    expect(step.search(lineOf('app')), `${p}: after the step's words`).toBeGreaterThan(step.indexOf('class="step-text"'));
    expect(step.split('class="player-body"')[0], p).not.toMatch(lineOf('app'));
  }
  // Lesson 1's text message is read in its notice on the site's page: both lines there.
  const notice = all.find((p) => lineOf('site').test(html(p)));
  for (const [family, userAgent] of Object.entries(agents)) {
    const context = await browser.newContext({ userAgent });
    const page = await context.newPage();
    await page.goto(notice ?? all.find((p) => !html(p).includes('data-phone-task'))!);
    const line = page.locator('.player-body .way-back-app');
    await expect(line.locator('strong:visible'), family).toHaveText(
      t(family === 'computer' ? 'wayBack.app.labelComputer' : 'wayBack.app.label'),
    );
    await expect(line.locator(`[data-for="${family}"]`), family).toBeVisible();
    await expect
      .poll(() => shownWays(page, '.player-body .way-back-app'), { message: family })
      .toEqual([{ device: family, words: appWords(family, family) }]);
    if (notice) await expect(page.locator('.player-head > h1 + [data-way-back="site"]'), family).toBeVisible();
    await context.close();
  }
  // A step done on a phone, read on a computer (walkthrough round 3, lesson 24; round 7a, lesson 04 step 4, onPhone):
  // "Do this on your phone" opens the step's words, and no computer words follow them.
  const onPhone = all.filter((p) => html(p).includes('class="way-back way-back-phone"'));
  expect(onPhone.length, 'a step done on a phone (lesson 24, or onPhone: true)').toBeGreaterThan(0);
  for (const p of onPhone) {
    const step = stepOf(html(p));
    expect(step.indexOf('way-back-phone'), `${p}: before the step's words`).toBeLessThan(step.indexOf('class="step-text"'));
    const after = (step.split('class="player-body"')[1] ?? '').split('</p>')[0] ?? '';
    expect(after, `${p}: no computer words after them`).not.toContain('data-for="computer"');
  }
  for (const [family, userAgent] of Object.entries(agents)) {
    const context = await browser.newContext({ userAgent });
    const page = await context.newPage();
    await page.goto(onPhone[0]!);
    const first = page.locator('.player-say > .way-back-phone');
    if (family === 'computer') {
      await expect(first).toHaveText(t('wayBack.app.phoneOnly'));
      await expect(page.locator('.player-body .way-back-app')).toBeHidden();
    } else {
      await expect(first, family).toBeHidden();
      await expect(page.locator('.player-body .way-back-app strong:visible'), family).toHaveText(t('wayBack.app.label'));
    }
    await context.close();
  }
});

test('a step done on a phone that opens a website: on a computer "Do this on your phone" first and no way back under the Open key; on a phone its way back', async ({
  browser,
}) => {
  // Round 13 after PR 70: lessons 6 and 8 step 2 (ChatGPT on the phone) told a computer to press the lesson's tab at the top of the window.
  const all = steps().filter((p) => {
    const step = stepOf(html(p));
    return step.includes('class="way-back way-back-phone"') && step.includes('data-open-site');
  });
  test.skip(!all.length, 'no step done on a phone opens a website');
  for (const [family, userAgent] of Object.entries(agents)) {
    const context = await browser.newContext({ userAgent });
    const page = await context.newPage();
    await page.goto(all[0]!);
    const first = page.locator('.player-say > .way-back-phone');
    const back = page.locator('.player-say .open-site .open-back');
    if (family === 'computer') {
      await expect(first).toHaveText(t('wayBack.app.phoneOnly'));
      await expect(back).toBeHidden();
    } else {
      await expect(first, family).toBeHidden();
      await expect(back, family).toBeVisible();
    }
    await context.close();
  }
});

test('"Show me how to switch tabs" in "Stuck?" opens over the step, the drawing for this device; the address stays', async ({ page }) => {
  const step = steps().find((p) => lineOf('site').test(html(p)));
  test.skip(!step, 'no step goes on in an opened tab');
  await page.goto(step!);
  const lesson = page.url();
  const key = page.getByRole('button', { name: t('wayBack.how.open') });
  await openStuck(page);
  await key.click();
  const panel = page.getByRole('dialog', { name: t('wayBack.how.title') });
  await expect(panel).toBeVisible();
  expect(page.url()).toBe(lesson);
  await expect(panel.locator('h2')).toBeFocused();
  // This browser's device only (Pixel 7: Android; Desktop Chrome: a computer), its lines numbered like the drawing.
  const family = test.info().project.name === 'phone' ? 'android' : 'computer';
  const way = panel.locator('.way-back-device:visible');
  await expect(way).toHaveCount(1);
  await expect(way).toHaveAttribute('data-for', family);
  await expect(way.locator('img.way-back-drawing')).toBeVisible();
  const lines = await way.locator('.way-back-lines li').allInnerTexts();
  expect(lines.length).toBeGreaterThan(0);
  expect(lines).toEqual(lines.map((_, i) => t(`wayBack.how.${family}.${i + 1}`)));
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  await expect(key).toBeFocused();
  expect(page.url()).toBe(lesson);
});

test('without JavaScript, "Show me how" opens under its key with every device\'s way; the address stays', async ({ browser }, info) => {
  test.skip(info.project.name !== 'phone', 'one run');
  const step = steps().find((p) => lineOf('site').test(html(p)));
  test.skip(!step, 'no step goes on in an opened tab');
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(step!);
  const lesson = page.url();
  // "Stuck?" is a plain section at the end of the step: "Show me how" is in it.
  await openStuck(page);
  await page.locator('details[data-way-back-how] > summary').click();
  const ways = page.locator('details[data-way-back-how] .way-back-device');
  // Every device's, and every browser's with its own (Chrome, Firefox or Edge on an iPhone, Samsung Internet).
  await expect(ways).toHaveCount(BACK_FAMILIES.flatMap(waysOf).length);
  for (const way of await ways.all()) await expect(way).toBeVisible();
  expect(page.url()).toBe(lesson);
  await context.close();
});

/** True when the locale has words of its own at `key` (a browser's way may use its device's). */
const has = (key: string) => {
  try {
    return Boolean(t(key));
  } catch {
    return false;
  }
};

test("Chrome, Firefox and Edge on an iPhone, Samsung Internet: each browser's own way between the tabs, never Safari's", async ({
  browser,
}, info) => {
  // Review 2026-12-20: Chrome on an iPhone was told Safari's ⋯, "All Tabs" and "press Safari".
  test.skip(info.project.name !== 'phone', 'one run: each browser has its own context here');
  const found = openThenTab();
  test.skip(!found, 'no step goes on in the tab its Open key opened');
  const app = steps().find((p) => lineOf('app').test(html(p)));
  // Lost from every page, the line would leave its part below unchecked (look round 6).
  expect(!!app, 'a step with "If you opened another app: …"').toBe(appSteps().length > 0);
  const safari = [t('wayBack.how.iphone.2').replace(/^\P{L}+|\P{L}+$/gu, ''), 'Safari'];
  for (const [way, named] of Object.entries(browserAgents)) {
    const family = familyOfWay(way as BrowserWay);
    /** The way a kind of line shows: the browser's own words, else its device's. */
    const shown = (kind: string) => (has(`wayBack.${kind}.${way}`) ? way : family);
    for (const [name, userAgent] of Object.entries(named)) {
      const who = `${name} (${way})`;
      const context = await browser.newContext({ userAgent, viewport: { width: 375, height: 667 } });
      const page = await context.newPage();
      // Under the Open key: back to this lesson, with this browser's tabs key (a square with a number but in Safari).
      await page.goto(found!.open);
      await expect(page.locator(`.player-say [data-way-back="tab"] [data-for="${shown('tab')}"]`), who).toBeVisible();
      await expect
        .poll(() => shownWays(page, '.player-say [data-way-back="tab"]'), { message: who })
        .toEqual([{ device: shown('tab'), words: written(`wayBack.tab.${shown('tab')}`, 'android') }]);
      // The next step, in the site's tab: both ways in "Stuck?", then "Show me how" with this browser's lines, no drawing.
      await page.goto(found!.next);
      await openStuck(page);
      const site = (await page.locator('.player-head > h1 + [data-way-back="site"]').getAttribute('data-site'))!;
      await expect
        .poll(() => shownWays(page, '.help-step [data-way-back="site"]'), { message: who })
        .toEqual([{ device: shown('site'), words: written(`wayBack.site.${shown('site')}`, 'android', site) }]);
      await page.getByRole('button', { name: t('wayBack.how.open') }).click();
      const panel = page.getByRole('dialog', { name: t('wayBack.how.title') });
      const section = panel.locator('.way-back-device:visible');
      await expect(section, who).toHaveCount(1);
      await expect(section, who).toHaveAttribute('data-for', way);
      await expect(section.locator('img'), `${who}: lesson 0's drawing shows another browser`).toHaveCount(0);
      const lines = await section.locator('.way-back-lines li').allInnerTexts();
      expect(lines, who).toEqual(lines.map((_, i) => t(`wayBack.how.${way}.${i + 1}`)));
      expect(lines.length, who).toBeGreaterThan(1);
      if (family === 'iphone') for (const w of safari) expect(await panel.innerText(), who).not.toContain(w);
      await page.keyboard.press('Escape');
      // A step that involves another app: the way back from it, in this browser's words.
      if (app) {
        await page.goto(app);
        await expect
          .poll(() => shownWays(page, '.player-body .way-back-app'), { message: who })
          .toEqual([{ device: shown('app'), words: appWords(shown('app'), family) }]);
        if (family === 'iphone') expect((await shownWays(page, '.player-body .way-back-app'))[0]?.words, who).not.toContain('Safari');
      }
      await context.close();
    }
  }
});

test("a step written for a browser too (lesson 0's iPhone step): Chrome, Firefox and Edge read their own words, picture and tip, Safari its own", async ({
  browser,
}, info) => {
  // Review 2026-12-20, second round: the hint showed Chrome's square with a number, but the step still
  // taught Safari's ⋯, All Tabs and "press Safari".
  test.skip(info.project.name !== 'phone', 'one run: each browser has its own context here');
  const pages = builtPages().filter((p) => ownLanguage(p) && p.endsWith('/') && html(p).includes('data-step-way='));
  expect(pages.length, 'a step with versions for a browser (lesson 0, iPhone)').toBeGreaterThan(0);
  // "All Tabs" as the language writes it, in quotes: “All Tabs”, „Visi skirtukai“.
  const allTabs = t('wayBack.how.iphone.2').match(/[„“"]([^„“”"]+)[“”"]/)?.[1] ?? '';
  expect(allTabs).not.toBe('');
  for (const path of pages) {
    const family = html(path).match(/data-step-way="\w+" data-family="(\w+)"/)?.[1] as keyof typeof agents;
    const own = (way: string) => html(path).includes(`data-step-way="${way}"`);
    const cases: [string, string, string][] = [
      [`${family}'s usual browser`, agents[family], family],
      ...Object.entries(browserAgents)
        .filter(([way]) => familyOfWay(way as BrowserWay) === family)
        .flatMap(([way, named]) =>
          Object.entries(named).map(([name, ua]): [string, string, string] => [name, ua, own(way) ? way : family]),
        ),
    ];
    for (const [who, userAgent, way] of cases) {
      const context = await browser.newContext({ userAgent, viewport: { width: 375, height: 667 } });
      const page = await context.newPage();
      await page.goto(path);
      await openStuck(page);
      // Every part with versions shows this browser's, and only it.
      const shown = await page
        .locator('[data-step-way]')
        .evaluateAll((els) =>
          els
            .filter((el) => !(el as HTMLElement).hidden && [...el.children].some((c) => c.getClientRects().length))
            .map((el) => (el as HTMLElement).dataset.stepWay),
        );
      expect(shown.length, `${who} on ${path}`).toBeGreaterThan(0);
      expect(new Set(shown), `${who} on ${path}`).toEqual(new Set([way]));
      const words = `${await page.locator('.step-text').innerText()}\n${await page.locator('.help-step').innerText()}`;
      if (way !== family) {
        // Chrome, Firefox or Edge: no ⋯, no All Tabs, no Safari; its own drawing.
        for (const w of ['⋯', allTabs, 'Safari']) expect(words, `${who} on ${path}`).not.toContain(w);
        await expect(page.locator(':is(.player-media, .player-figure) :is(img, svg.crop):visible').first(), who).toBeVisible();
        expect(
          await page.locator(':is(.player-media, .player-figure) [data-step-way]:not([hidden]) a[data-zoom]').getAttribute('href'),
          who,
        ).toContain('new-tab-iphone-other');
        // Its own Try it too (practice.yaml `browser:`): the tabs square at the bottom, no ⋯.
        if (html(path).includes(`data-try-way="${way}"`)) {
          await expect(page.locator('[data-try] [data-part="menu"]'), who).toHaveCount(0);
          await expect(page.locator('[data-try] [data-part="tabs"]').first(), who).toBeAttached();
        }
      } else {
        expect(words, `${who} on ${path}`).toContain(allTabs);
        if (html(path).includes('data-try-way=')) await expect(page.locator('[data-try] [data-part="menu"]').first(), who).toBeAttached();
      }
      await context.close();
    }
  }
  // Without JavaScript (and on the print sheet): the step's own.
  const context = await browser.newContext({ javaScriptEnabled: false, userAgent: browserAgents.iphoneOther!.Chrome });
  const page = await context.newPage();
  await page.goto(pages[0]!);
  const family = html(pages[0]!).match(/data-step-way="\w+" data-family="(\w+)"/)?.[1];
  const shown = await page
    .locator('[data-step-way]')
    .evaluateAll((els) => els.filter((el) => !(el as HTMLElement).hidden).map((el) => (el as HTMLElement).dataset.stepWay));
  expect(new Set(shown)).toEqual(new Set([family]));
  await context.close();
});

/** Finish the step's practice, the way a learner does. */
async function finishPractice(page: Page) {
  await ready(page);
  const tasks = await tasksOf(page);
  await doFirst(page, tasks, tasks.length);
  await expect(page.locator('[data-try-open]')).toBeVisible();
}

for (const size of [
  { width: 320, height: 568 },
  { width: 375, height: 667 },
]) {
  test(`${size.width}x${size.height}: once Try it is finished, its Open key stands in sight above Back / Next, plain before, amber until pressed`, async ({
    page,
    context,
  }, info) => {
    test.skip(info.project.name !== 'phone', 'phone sizes');
    const step = steps().find((p) => html(p).includes('data-try-data') && html(p).includes('data-open'));
    test.skip(!step, 'no Try it step opens a website');
    await standIn(context);
    await page.setViewportSize(size);
    await page.goto(step!);
    const next = page.locator('.player-nav a[rel="next"]');
    // Before the practice it waits as a plain key under the text: the practice comes first (review round 6).
    await expect(page.locator('.player-say [data-open]')).toHaveClass(/button-secondary/);
    await finishPractice(page);
    const key = page.locator('[data-try-open] [data-open]');
    await expect(key).toBeFocused();
    // Whole, on the screen, above the bar with Back / Next.
    const box = (await key.boundingBox())!;
    const bar = (await page.locator('.player-nav').boundingBox())!;
    expect(box.y, 'the Open key starts on the screen').toBeGreaterThanOrEqual(0);
    expect(box.y + box.height, `the Open key ends above Back / Next (${Math.round(bar.y)})`).toBeLessThanOrEqual(bar.y);
    // Its way back stands with it.
    await expect(page.locator('[data-try-open] .open-back')).toBeVisible();
    // The Open key is the amber one, "Continue" waits; once pressed, the main key leads.
    await expect(key).not.toHaveClass(/button-secondary/);
    await expect(next).toHaveClass(/button-secondary/);
    const [site] = await Promise.all([context.waitForEvent('page'), key.click()]);
    await site.close();
    await expect(next).not.toHaveClass(/button-secondary/);
    await expect(key).toHaveClass(/button-secondary/);
  });
}

test('a Try it on a step that goes on in the opened tab: "Work in the … tab" follows the practice, with one "Tab gone?" link', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'phone', 'phone sizes (one column: the text under the practice)');
  // Decision 009: a later step of an app tour (lesson 16's training switch) practises first.
  const step = steps().find(
    (p) =>
      html(p).includes('data-try-data') &&
      /<\/h1>\s*<p class="way-back way-back-short"/.test(html(p).split('class="player-body"')[0] ?? ''),
  );
  test.skip(!step, 'no Try it step goes on in the tab an earlier key opened');
  for (const size of [
    { width: 375, height: 667 },
    { width: 320, height: 568 },
  ]) {
    await page.setViewportSize(size);
    await page.goto(step!);
    await ready(page);
    const at = `${size.width}x${size.height} ${step}`;
    // Not under the title (read there, it sends the learner away before the practice): at the top of the step's words.
    await expect(page.locator('.player-head [data-way-back]'), at).toHaveCount(0);
    const line = page.locator('.player-say > [data-way-back="site"]:first-child');
    await expect(line, at).toBeVisible();
    const screen = (await page.locator('[data-try-screen]').boundingBox())!;
    expect((await line.boundingBox())!.y, `${at}: under the practice screen`).toBeGreaterThan(screen.y + screen.height);
    // One "Tab gone? Open … again", never two (the copy after the text for the shortest phones goes).
    await expect(page.locator('.reopen:visible'), at).toHaveCount(1);
    await expect(line.locator('.reopen'), at).toBeVisible();
  }
  // Without JavaScript the practice is hidden: the line stays under the title.
  const context = await page
    .context()
    .browser()!
    .newContext({ baseURL: info.project.use.baseURL, javaScriptEnabled: false, viewport: { width: 375, height: 667 } });
  const plain = await context.newPage();
  await plain.goto(step!);
  await expect(plain.locator('.player-head > h1 + [data-way-back="site"]')).toBeVisible();
  await context.close();
});

test("a step's tab is named after the site and the step first, then the lesson", async ({ page }) => {
  const step = steps().find((p) => /\/2\/$/.test(p));
  test.skip(!step, 'no lesson has two steps');
  await page.goto(step!);
  const total = Number((await page.locator('.step-count').innerText()).match(/(\d+)\D*$/)![1]);
  const site = config.siteName[config.defaultLocale]!;
  const start = t('player.tabTitle', { site, n: 2, total, lesson: '' }).trim();
  expect((await page.title()).startsWith(start), `"${await page.title()}" starts with "${start}"`).toBe(true);
});

test("the device question on a step's address is named like that step (lesson 0 asks on its way-back step)", async ({ page }) => {
  const question = steps().find((p) => html(p).includes('data-device-question'));
  test.skip(!question, 'no lesson asks for the device on a step');
  await page.goto(question!);
  const site = config.siteName[config.defaultLocale]!;
  const n = Number(question!.match(/(\d+)\/$/)![1]);
  // The device's own version of the step: its place on the first device's link.
  await page.locator('[data-device-question] a').first().click();
  const total = Number((await page.locator('.step-count').innerText()).match(/(\d+)\D*$/)![1]);
  const place = Number((await page.locator('.step-count').innerText()).match(/(\d+)/)![1]);
  await page.goBack();
  const start = t('player.tabTitle', { site, n: place, total, lesson: '' }).trim();
  expect((await page.title()).startsWith(start), `step ${n}: "${await page.title()}" starts with "${start}"`).toBe(true);
});

test("iPhone Chrome's own tab practice: the row of buttons, a word for a tap beside the square, no console error", async ({
  browser,
}, info) => {
  test.skip(info.project.name !== 'phone', 'a phone');
  const path = builtPages().find(
    (p) => ownLanguage(p) && /^lessons\/00-[^/]+\/iphone\/\d+\/$/.test(p) && html(p).includes('data-try-way="iphoneOther"'),
  );
  test.skip(!path, 'no step with a practice of its own for Chrome on an iPhone');
  const context = await browser.newContext({ userAgent: browserAgents.iphoneOther!.Chrome, hasTouch: true });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto(path!);
  await ready(page);
  const square = page.locator('[data-try] .try-toolbar [data-part="tabs"]:visible').first();
  await expect(square).toBeVisible();
  const count = page.locator('[data-try] [data-try-count]');
  const first = t('practice.taskOf', { n: 1, total: 2 });
  await expect(count).toHaveText(first);
  // The page itself is no part: the tap says where to look and is no miss.
  await page.locator('[data-try] .try-tab-page:visible .try-tab-body').tap();
  await expect.poll(() => feedbackText(page)).toContain(await says(page, 'again-0'));
  await expect(count).toHaveText(first);
  await square.tap();
  await expect(count).toHaveText(t('practice.taskOf', { n: 2, total: 2 }));
  expect(errors).toEqual([]);
  await context.close();
});

/**
 * A phone's step that leaves no app (`away: none`, the quick settings of lessons 47, 50 and 93):
 * read on a computer it said nothing about the phone, as Player.astro's line needed another app's
 * way back. Now "Do this on your phone" stands before its words there, as on any step done on a phone.
 */
test('a phone-only step with away: none (lesson 47): on a computer "Do this on your phone" first', async ({ browser }) => {
  const paths = ['lessons/47-flashlight/android/2/', 'lessons/47-flashlight/iphone/3/'].filter((p) => existsSync(`dist/${p}index.html`));
  test.skip(!paths.length, 'lesson 47 is not built');
  const context = await browser.newContext({ userAgent: agents.computer });
  const page = await context.newPage();
  for (const p of paths) {
    await page.goto(p);
    await expect(page.locator('.player-say > .way-back-phone'), p).toHaveText(t('wayBack.app.phoneOnly'));
  }
  await context.close();
});
