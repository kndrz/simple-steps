/**
 * "Stuck?" on every step (src/components/HelpPanel.astro, docs/LESSONS.md "See, Do, Your own,
 * Test"). A step shows its title, picture, words, Open key, warning and its one key, "Continue",
 * and on a step that involves another app "If you opened another app: …" after its words, in sight
 * (look round 5: folded, the learner in the mail app had no way back in sight). What else it says
 * waits in "Stuck?", first, under "In this step": both ways between the tabs in full, "Show me how
 * to switch tabs" and the tip. Then "ask AI" (a screenshot, the way on this device; a ready
 * question that names the lesson and the step, with its Copy key; the AI app's key), then "ask a
 * person" (send the step, print the lesson). Nothing is lost: every tip and every way back is still
 * in the page, and without JavaScript "Stuck?" is a plain section at the end of the step.
 */
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { parse } from 'yaml';
import type { Lesson } from '../../src/lib/schema';
import { agents, builtPages, config, guideStepWith, guideUrl, openStuck, t } from './helpers';

const html = (p: string) => readFileSync(`dist/${p}index.html`, 'utf8');
const others = (config.locales as string[]).filter((l) => l !== config.defaultLocale);
/** The language of a built page, by its address. */
const langOf = (p: string) => others.find((o) => p.startsWith(`${o}/`)) ?? config.defaultLocale;
/** Every step page: /lessons/<id>/<n>/ and /lessons/<id>/<device>/<n>/, in every language. */
const steps = builtPages()
  .map((p) => ({ p, m: p.match(/^(?:[a-z-]+\/)?lessons\/([^/]+)\/(?:[a-z]+\/)?(\d+)\/$/) }))
  .filter((x) => x.m)
  .map(({ p, m }) => ({ p, id: m![1]!, n: Number(m![2]) }));

/** A lesson as written in the page's language (or undefined: shown from another language). */
const sources = new Map<string, Lesson | undefined>();
function lessonOf(lang: string, id: string): Lesson | undefined {
  const key = `${lang}/${id}`;
  if (!sources.has(key)) {
    try {
      const source = readFileSync(`content/${lang}/lessons/${id}/index.md`, 'utf8');
      sources.set(key, parse(source.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? ''));
    } catch {
      sources.set(key, undefined);
    }
  }
  return sources.get(key);
}

/** A built step page in two: the step itself, and "Stuck?"'s "In this step" (undefined: the step has no help of its own). */
const partsOf = (page: string) => {
  const [step = '', help = ''] = page.split('<section id="help"');
  return { step, inStep: help.split('<section class="help-step"')[1]?.split('<h3 class="help-or">')[0] };
};

test('every step: the tip and the ways back wait first in "Stuck?" (In this step), nothing is lost; "If you opened another app" in sight after the words, or in "Stuck?" on a later step', () => {
  test.skip(test.info().project.name !== 'phone', 'reads the built pages once');
  const misses: string[] = [];
  let helped = 0;
  for (const { p, id, n } of steps) {
    const lang = langOf(p);
    const step = lessonOf(lang, id)?.steps?.[n - 1];
    const page = html(p);
    // A step address without a device in a lesson with steps per device: the device question, no step.
    if (!page.includes('class="player-body"')) continue;
    const { step: shown, inStep } = partsOf(page);
    // Out of the step, never out of the page: the tip, the ways back in full, "Show me how".
    const kinds = {
      tip: /class="note note-tip"/,
      site: /<p class="way-back" [^>]*data-way-back="site"/,
      how: /data-way-back-how/,
    };
    for (const [kind, pattern] of Object.entries(kinds)) {
      if (pattern.test(shown)) misses.push(`${p}: ${kind} stands in the step, not in "Stuck?"`);
    }
    // Another app: its way back in the step, after the step's words and its warning, on the lesson's first
    // step in another app; on the later ones in "Stuck?" (Player.astro › appInSight). Once, never both.
    // ("Do this on your phone", before the words of a step done on a phone, is not this line: src/components/WayBack.astro, phoneFirst.)
    const app = /class="way-back way-back-app"[^>]*data-way-back="app"/;
    // In "Stuck?" the key "How to come back to this lesson" stands for it alone (round 23, A7: shown twice).
    const folded = /data-way-back="app"|data-way-back-how/.test(inStep ?? '');
    const at = shown.search(app);
    if (/data-way-back="app"/.test(inStep ?? '') && /data-way-back-how/.test(inStep ?? ''))
      misses.push(`${p}: "If you opened another app" and "How to come back to this lesson" both in "Stuck?"`);
    if (/data-way-back="app"/.test(inStep ?? '') && at >= 0)
      misses.push(`${p}: "If you opened another app" both in the step and in "Stuck?"`);
    if (folded) {
      // in "Stuck?": nothing more to check of the line
    } else if (at >= 0) {
      if (at < shown.indexOf('class="step-text"') || at < shown.indexOf('class="note note-warning"'))
        misses.push(`${p}: "If you opened another app" stands before the step's words`);
    }
    // A step in another app (`away: true` or `notice`, src/lib/come-back.ts) has the line: a line lost
    // from every page fails here too (look round 5, the outside review). The lesson that teaches the
    // way back (a come-back step, lesson 0) has no line.
    else if ((step?.away === true || step?.away === 'notice') && !lessonOf(lang, id)?.steps?.some((s) => s.comeBack))
      misses.push(`${p}: a step in another app without "If you opened another app"`);
    if (!inStep) {
      if (step?.tip) misses.push(`${p}: a tip and no "In this step" in "Stuck?"`);
      continue;
    }
    helped++;
    if (step?.tip && !kinds.tip.test(inStep)) misses.push(`${p}: the step's tip is not in "Stuck?"`);
    // Named, and first: before "ask AI" and "ask a person".
    const named = inStep.match(/^[^>]*>\s*<h3>([\s\S]*?)<\/h3>/)?.[1]?.trim();
    if (lang === config.defaultLocale && named !== t('help.inStep'))
      misses.push(`${p}: "Stuck?" starts with "${named}", not "${t('help.inStep')}"`);
  }
  expect(misses).toEqual([]);
  expect(helped, 'steps with a tip or a way back').toBeGreaterThan(10);
});

/** A step of the default language with a tip of its own (one version: no browser's in the page), whose screen holds no secret. */
const withTip = steps.find(
  ({ p }) =>
    langOf(p) === config.defaultLocale &&
    /class="note note-tip"/.test(partsOf(html(p)).inStep ?? '') &&
    !html(p).includes('data-step-way') &&
    !html(p).includes('data-help-secret') &&
    // A task done on a phone: read on a computer, "Stuck?" asks the AI in words (its own test below).
    !html(p).includes('data-help-way') &&
    // A lesson before the screenshot lesson asks in words too (its own test below).
    !html(p).includes('data-help-words'),
);

test('"Stuck?": the step\'s own help first (its tip), then ask AI (a screenshot on this device, the ready question to copy, the AI app), then a person', async ({
  page,
  context,
}, info) => {
  test.skip(!withTip, 'no step has a tip');
  const desktop = info.project.name === 'desktop';
  if (desktop) await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(withTip!.p);
  const title = (await page.locator('.player-head h1').innerText()).trim();
  const lesson = (await page.locator('.player-head .lesson-name').innerText()).trim();
  const opener = page.getByRole('button', { name: t('help.open') });
  await openStuck(page);
  const sheet = page.getByRole('dialog', { name: t('help.title') });
  await expect(sheet).toBeVisible();
  // In this order: the step's own help, ask AI (when the site names an AI app), a person.
  // The title names the way, so after the step's own help a plain "Still not clear?" (walkthrough round 23).
  await expect(sheet.locator('h3')).toHaveText([t('help.inStep'), ...(config.askAi ? [t('help.notClear')] : []), t('help.person')]);
  await expect(sheet.locator('.help-step .note-tip')).toBeVisible();
  if (config.askAi) {
    // The screenshot: this device's way only (Pixel 7: Android; Desktop Chrome: a computer).
    const family = desktop ? 'computer' : 'android';
    await expect(sheet.locator('.help-shot-how [data-for]:visible')).toHaveCount(1);
    await expect(sheet.locator(`.help-shot-how [data-for="${family}"]`)).toHaveText(t(`help.shotOn.${family}`));
    // Then how to add it to the AI app on this device. A computer copies the question after that (its
    // screenshot is on the clipboard: copying first would replace it); a phone copies it before the AI
    // app opens, so the learner need not come back from the app for it (walkthrough round 21).
    await expect(sheet.locator('.help-add-how [data-for]:visible')).toHaveCount(1);
    await expect(sheet.locator(`.help-add-how [data-for="${family}"]`)).toHaveText(t(`help.addOn.${family}`));
    const order = await sheet
      .locator('.help-ai > li:visible')
      .evaluateAll((items) =>
        items.map((li) => (li.querySelector('a[target="_blank"]') ? 'open' : li.querySelector('[data-prompt-copy]') ? 'copy' : 'other')),
      );
    expect(
      order.filter((step) => step === 'copy'),
      'the question is copied once',
    ).toHaveLength(1);
    if (desktop)
      expect(order.indexOf('open'), 'a computer adds the screenshot before copying the question').toBeLessThan(order.indexOf('copy'));
    else expect(order.indexOf('copy'), 'a phone copies the question before the AI app opens').toBeLessThan(order.indexOf('open'));
    await expect(sheet.locator('[data-help-order]:visible > p')).toHaveText([t(desktop ? 'help.ask' : 'help.askFirst')]);
    // The ready question names the lesson and the step (what to press on a step to do, what it
    // means on one to read); its Copy key puts it on the clipboard.
    const kind = lessonOf(config.defaultLocale, withTip!.id)?.steps?.[withTip!.n - 1]?.kind;
    const ask = t(kind === 'do' ? 'help.askText' : 'help.askTextRead', { lesson, step: title });
    await expect(sheet.locator('.help-ai [data-prompt-text]:visible')).toHaveText(ask);
    if (desktop) {
      const next = page.locator('.player-nav a[rel="next"]');
      const before = await next.getAttribute('class');
      await sheet.locator('.help-ai [data-prompt-copy]:visible').click();
      await expect(sheet.locator('.help-ai [data-prompt-copy]:visible')).toHaveText(t('prompt.copied'));
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(ask);
      // The step's own keys stay as they were: the amber walk is the step's, not the sheet's.
      await expect(next).toHaveAttribute('class', before ?? '');
    }
    // The AI app, in a new tab.
    const ai = sheet.getByRole('link', { name: t('help.openKey', { name: config.askAi.name }) });
    await expect(ai).toHaveAttribute('href', config.askAi.url);
    await expect(ai).toHaveAttribute('target', '_blank');
  }
  // Back to the step by keyboard: Escape, and the focus is on "Stuck?" again.
  await page.keyboard.press('Escape');
  await expect(sheet).toBeHidden();
  await expect(opener).toBeFocused();
});

test('without JavaScript "Stuck?" is a plain section at the end of the step, its tip in sight', async ({ browser }, info) => {
  test.skip(info.project.name !== 'phone', 'one run without JavaScript');
  test.skip(!withTip, 'no step has a tip');
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: info.project.use.viewport });
  const page = await context.newPage();
  await page.goto(withTip!.p);
  await page.getByRole('link', { name: t('help.open') }).click();
  await expect(page).toHaveURL(/#help$/);
  await expect(page.locator('.help-step .note-tip')).toBeVisible();
  // The screenshot route in a computer's order, which works on either: the phone's copy step waits hidden.
  if (config.askAi) await expect(page.locator('[data-help-order]:visible > p')).toHaveText([t('help.ask')]);
  // After the step: below its Back / Next.
  const nav = (await page.locator('.player-nav').boundingBox())!;
  const help = (await page.locator('[data-help]').boundingBox())!;
  expect(help.y).toBeGreaterThanOrEqual(nav.y);
  await context.close();
});

/**
 * The way back to the step stands at the top of "Stuck?" and stays there while the sheet scrolls
 * (live review 2026-12-24, F4): its key was at the end, three screens down at 360 × 640, and
 * learners in the sheet did not find the way out. "✕ Back to the step" closes the sheet.
 */
test('"Stuck?": "✕ Back to the step" pinned at the top of the sheet, scrolled to its end too, and it closes the sheet', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'phone', 'phone size');
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto(`${guideUrl}${guideStepWith('data-zoom')}/`);
  await openStuck(page);
  const sheet = page.getByRole('dialog', { name: t('help.title') });
  const close = sheet.getByRole('button', { name: t('help.close') });
  // The first thing in the sheet, whole, its ✕ before the words.
  const atTop = async () => {
    const s = (await sheet.boundingBox())!;
    const c = (await close.boundingBox())!;
    return c.y >= s.y - 0.5 && c.y <= s.y + 72 ? 'at the top' : `at ${Math.round(c.y - s.y)}px in the sheet`;
  };
  await expect.poll(atTop).toBe('at the top');
  await expect(close.locator('svg')).toHaveCount(1);
  await sheet.evaluate((d) => d.scrollTo(0, d.scrollHeight));
  expect(await sheet.evaluate((d) => d.scrollTop), 'the sheet scrolls (else this checks nothing)').toBeGreaterThan(200);
  await expect.poll(atTop).toBe('at the top');
  await close.click();
  await expect(sheet).toBeHidden();
});

/**
 * A screen that holds a secret (`sensitive:`, src/lib/stuck.ts: a password, a PIN, a bank's
 * confirmation) is never photographed for an AI app (walkthrough round 1, lessons 03 and 29):
 * "Stuck?" says why and offers a person. Every such step in every language, from the built pages.
 */
test('a step whose screen holds a secret: "Stuck?" has no screenshot and no AI app, only a person', () => {
  test.skip(test.info().project.name !== 'phone', 'reads the built pages once');
  const misses: string[] = [];
  let secret = 0;
  for (const { p, id, n } of steps) {
    const lang = langOf(p);
    const lesson = lessonOf(lang, id);
    const step = lesson?.steps?.[n - 1];
    const page = html(p);
    if (!page.includes('class="player-body"') || !step) continue;
    const help = page.split('<section id="help"')[1] ?? '';
    const sensitive = step.sensitive ?? lesson?.sensitive ?? false;
    if (!sensitive) {
      if (help.includes('data-help-secret')) misses.push(`${p}: the secret's line on a step without a secret`);
      continue;
    }
    secret++;
    if (!help.includes('data-help-secret')) misses.push(`${p}: no line on the secret`);
    for (const [what, pattern] of Object.entries({
      screenshot: /class="help-ai"/,
      'AI app': /data-prompt-copy/,
      'screenshot lesson': /data-detour/,
    }))
      if (pattern.test(help)) misses.push(`${p}: "Stuck?" offers the ${what}`);
  }
  expect(misses).toEqual([]);
  expect(secret, 'steps whose screen holds a secret').toBeGreaterThan(5);
});

/** A lesson that is `sensitive:` as a whole (a scam that copies a command, lesson 167) keeps "Stuck?" safe on its Check page and its "Which device?" page too. */
test('a sensitive lesson: its Check and "Which device?" pages\' "Stuck?" has no screenshot and no AI app either', () => {
  test.skip(test.info().project.name !== 'phone', 'reads the built pages once');
  const misses: string[] = [];
  let checked = 0;
  for (const p of builtPages()) {
    // The Check page, and a step's address that asks "Which device?" first (src/components/DeviceQuestion.astro).
    const m = p.match(/^(?:[a-z-]+\/)?lessons\/([^/]+)\/(check|\d+)\/$/);
    if (!m || !lessonOf(langOf(p), m[1]!)?.sensitive) continue;
    const page = html(p);
    if (m[2] !== 'check' && !page.includes('data-device-question')) continue;
    checked++;
    const help = page.split('<section id="help"')[1] ?? '';
    if (/data-prompt-copy|class="help-ai"|data-detour/.test(help)) misses.push(`${p}: "Stuck?" offers the AI app or a screenshot`);
  }
  expect(misses).toEqual([]);
  expect(checked, 'Check and "Which device?" pages of sensitive lessons').toBeGreaterThan(0);
});

test('lesson 29 (a bank\'s confirmation): "Stuck?" is titled "ask a person", says why, and keeps sending the step and printing', async ({
  page,
}) => {
  const step = steps.find(
    ({ p, id }) => langOf(p) === config.defaultLocale && id === '29-confirm-on-phone' && html(p).includes('class="player-body"'),
  );
  test.skip(!step, 'no lesson 29');
  await page.goto(step!.p);
  await openStuck(page);
  const sheet = page.getByRole('dialog', { name: t('help.titleSafe') });
  await expect(sheet).toBeVisible();
  await expect(sheet.getByText(t('help.secret'))).toBeVisible();
  await expect(sheet.getByText(t('help.secretPerson'))).toBeVisible();
  await expect(sheet.locator('.help-ai')).toHaveCount(0);
  await expect(sheet.getByRole('link', { name: t('help.print') })).toBeVisible();
});

/**
 * A step done in another app (the camera, the phone's settings: `away: true`, no site's tab open)
 * speaks of apps, not tabs (walkthrough round 1, lessons 24, 27 and 29): "Stuck?"'s key is "How to
 * come back to this lesson", and its panel has the way from another app, no drawing of tabs.
 */
test('a step in another app: "Stuck?" shows how to come back from an app, not how to switch tabs', async ({ page }, info) => {
  const lang = config.defaultLocale;
  const desktop = info.project.name === 'desktop';
  const app = steps.find(({ p, id, n }) => {
    if (langOf(p) !== lang) return false;
    const s = lessonOf(lang, id)?.steps?.[n - 1];
    if (s?.away !== true || s.open !== undefined || !html(p).includes('data-way-back-how') || html(p).includes('data-way-back="site"'))
      return false;
    // A phone's task read on a computer has no way back to show at all (walkthrough round 10, lesson 4 step 4).
    return !(desktop && html(p).includes('data-way-back-how data-phone-task'));
  });
  test.skip(!app, 'no step in another app');
  await page.goto(app!.p);
  await openStuck(page);
  const sheet = page.getByRole('dialog').filter({ has: page.locator('[data-help]') });
  await expect(sheet.getByText(t('wayBack.how.open'))).toHaveCount(0);
  const key = sheet.locator('.way-back-how summary, [data-way-back-how-open]').first();
  await expect(key).toHaveText(t('wayBack.how.openApp'));
  await key.click();
  const panel = page.getByRole('dialog', { name: t('wayBack.how.titleApp') });
  await expect(panel).toBeVisible();
  await expect(panel.locator('img')).toHaveCount(0);
  const family = desktop ? 'computer' : 'android';
  await expect(panel.getByText(t(`wayBack.how.away.${family}.1`))).toBeVisible();
});

test('a task done on a phone, read on a computer: "Stuck?" asks the AI in words, never with a computer\'s screenshot; a phone keeps the screenshot', async ({
  page,
}, info) => {
  const ai = config.askAi;
  test.skip(!ai, 'the site names no AI app');
  const desktop = info.project.name === 'desktop';
  const tipOf = (p: string) => /class="note note-tip"/.test(partsOf(html(p)).inStep ?? '');
  // A lesson for phones only (lesson 24, the camera): its steps done on the phone have the words.
  const forPhones = (id: string) => {
    const platforms = lessonOf(config.defaultLocale, id)?.platforms ?? [];
    return platforms.length > 0 && platforms.every((x) => x === 'android' || x === 'iphone');
  };
  test.skip(!steps.some(({ id }) => forPhones(id)), 'no lesson for phones only');
  // Not before the screenshot lesson: there a phone asks in words too (its own test below).
  const phone = steps.filter(
    ({ p }) => langOf(p) === config.defaultLocale && html(p).includes('data-help-way="words"') && !html(p).includes('data-help-words'),
  );
  expect(phone.length, 'a lesson for phones only has steps whose "Stuck?" asks in words on a computer').toBeGreaterThan(0);
  // One with a tip (its "In this step" keeps it) and one without (on a computer it has nothing left to show).
  const tipped = phone.find(({ p }) => tipOf(p));
  const bare = phone.find(({ p }) => !tipOf(p));
  for (const one of [tipped, bare]) {
    if (!one) continue;
    await page.goto(one.p);
    const title = (await page.locator('.player-head h1').innerText()).trim();
    const lesson = (await page.locator('.player-head .lesson-name').innerText()).trim();
    await openStuck(page);
    const sheet = page.locator('[data-help]');
    const words = sheet.locator('[data-help-way="words"]');
    const shot = sheet.locator('[data-help-way="here"]');
    if (desktop) {
      await expect(words, one.p).toBeVisible();
      await expect(shot, one.p).toBeHidden();
      // The question says it is done on a phone; the AI app opens in a new tab.
      await expect(words.locator('[data-prompt-text]')).toHaveText(t('help.askTextOnPhone', { lesson, step: title }));
      await expect(words.getByRole('link', { name: t('help.openKey', { name: ai!.name }) })).toHaveAttribute('href', ai!.url);
      // No computer's screenshot keys for a problem on the phone (walkthrough round 17, lesson 24).
      await expect(sheet.getByText(t('help.shotOn.computer'))).toBeHidden();
      // "In this step" only with something in it: the tip, else no heading over nothing (review of PR 210).
      await expect(sheet.locator('h3:visible')).toHaveText(
        one === tipped ? [t('help.inStep'), t('help.notClear'), t('help.person')] : [t('help.person')],
      );
    } else {
      await expect(shot, one.p).toBeVisible();
      await expect(words, one.p).toBeHidden();
      await expect(sheet.locator('.help-shot-how [data-for="android"]')).toHaveText(t('help.shotOn.android'));
      if (partsOf(html(one.p)).inStep !== undefined) await expect(sheet.locator('h3:visible').first()).toHaveText(t('help.inStep'));
    }
  }
});

/** The walking order of the lessons with steps, as the lesson list hands it to its script (src/lib/content.ts › walkFor). */
function walkOrder(): string[] {
  const attr = html('lessons/').match(/data-walk="([^"]*)"/)?.[1] ?? '[]';
  return (JSON.parse(attr.replaceAll('&quot;', '"').replaceAll('&#34;', '"').replaceAll('&amp;', '&')) as { id: string }[]).map(
    (l) => l.id,
  );
}

test('a lesson before the screenshot lesson: "Stuck?" asks the AI in words, with no screenshot to take yet; the lessons after it keep the screenshot', async ({
  page,
}, info) => {
  const ai = config.askAi;
  test.skip(!ai, 'the site names no AI app');
  const desktop = info.project.name === 'desktop';
  const walk = walkOrder();
  const at = ai?.lesson ? walk.indexOf(ai.lesson) : -1;
  test.skip(at < 1, 'no screenshot lesson, or no lesson comes before it');
  // In words exactly in the lessons the walking order puts before it (walkthrough round 23: lesson 23,
  // at the first level, began with a screenshot), wherever "Stuck?" has an AI route.
  const withAi = steps.filter(({ p }) => langOf(p) === config.defaultLocale && html(p).includes('class="help-ai"'));
  const inWords = new Set(withAi.filter(({ p }) => html(p).includes('data-help-words')).map(({ id }) => id));
  const before = new Set(walk.slice(0, at).filter((id) => withAi.some((s) => s.id === id)));
  expect([...inWords].sort(), 'the lessons whose "Stuck?" asks the AI in words').toEqual([...before].sort());
  // On a step of one: the ready question in words, then the AI app, which asks what it needs to know.
  const one = withAi.find(
    ({ p }) => html(p).includes('data-help-words') && !html(p).includes('data-help-way') && html(p).includes('class="player-body"'),
  );
  test.skip(!one, 'no such step any device does itself');
  await page.goto(one!.p);
  const title = (await page.locator('.player-head h1').innerText()).trim();
  const lesson = (await page.locator('.player-head .lesson-name').innerText()).trim();
  await openStuck(page);
  const sheet = page.locator('[data-help]');
  const route = sheet.locator('[data-help-words]');
  await expect(route).toBeVisible();
  // No screenshot to take, and no detour to the lesson that teaches it.
  await expect(sheet.locator('.help-shot-how')).toHaveCount(0);
  await expect(sheet.getByText(t('help.shotHow'))).toHaveCount(0);
  const kind = lessonOf(config.defaultLocale, one!.id)?.steps?.[one!.n - 1]?.kind;
  await expect(route.locator('[data-prompt-text]')).toHaveText(
    t(kind === 'do' ? 'help.askTextWords' : 'help.askTextWordsRead', { lesson, step: title }),
  );
  const order = await route
    .locator('li')
    .evaluateAll((items) =>
      items.map((li) => (li.querySelector('a[target="_blank"]') ? 'open' : li.querySelector('[data-prompt-copy]') ? 'copy' : 'other')),
    );
  expect(order, 'the question first, then the AI app').toEqual(['copy', 'open']);
  // How to paste it, on this device: these lessons come before the one that teaches it.
  const family = desktop ? 'computer' : 'android';
  await expect(route.locator('.help-paste-how [data-for]:visible')).toHaveText([t(`help.pasteOn.${family}`)]);
  await expect(route.getByRole('link', { name: t('help.openKey', { name: ai!.name }) })).toHaveAttribute('href', ai!.url);
  // A phone's task among them (lesson 24, the camera): a computer asks in words about the phone, a phone in its own words.
  const phoneTask = withAi.find(({ p }) => html(p).includes('data-help-words') && html(p).includes('data-help-way="words"'));
  if (phoneTask) {
    await page.goto(phoneTask.p);
    await openStuck(page);
    await expect(sheet.locator('[data-help-way="words"]'), phoneTask.p).toBeVisible({ visible: desktop });
    await expect(sheet.locator('[data-help-words]'), phoneTask.p).toBeVisible({ visible: !desktop });
  }
});

/** A Mac's name for itself. An iPad says the same: its touch screen tells it apart (src/scripts/open-link.ts › pathOf). */
const mac = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Safari/605.1.15';

test("an iPad does a phone's task itself: \"Stuck?\" keeps the screenshot there, as on an iPhone, and a Mac asks in words; on any step an iPad gets an iPhone's buttons, not a computer's keys", async ({
  browser,
}, info) => {
  test.skip(info.project.name !== 'phone', 'one run: each device has its own browser here');
  test.skip(!config.askAi, 'the site names no AI app');
  const inLang = steps.filter(({ p }) => langOf(p) === config.defaultLocale);
  // A phone's task (its "Stuck?" asks in words on a computer), and a step any device does itself.
  const phoneTask = inLang.find(({ p }) => html(p).includes('data-help-way="words"'));
  const own = inLang.find(({ p }) => html(p).includes('class="help-shot-how"') && !html(p).includes('data-help-way'));
  test.skip(!phoneTask || !own, 'no step done on a phone, or none any device does itself');
  for (const { name, userAgent, touchPoints, words, buttons } of [
    { name: 'Mac', userAgent: mac, touchPoints: 0, words: true, buttons: 'computer' },
    { name: 'iPad', userAgent: mac, touchPoints: 5, words: false, buttons: 'iphone' },
    { name: 'iPhone', userAgent: agents.iphone, touchPoints: 0, words: false, buttons: 'iphone' },
  ]) {
    const context = await browser.newContext({ userAgent });
    if (touchPoints)
      await context.addInitScript((n) => Object.defineProperty(Navigator.prototype, 'maxTouchPoints', { get: () => n }), touchPoints);
    const page = await context.newPage();
    await page.goto(phoneTask!.p);
    await openStuck(page);
    let sheet = page.locator('[data-help]');
    let on = `${phoneTask!.p} read on ${name}`;
    await expect(sheet.locator('[data-help-way="words"]'), on).toBeVisible({ visible: words });
    await expect(sheet.locator('[data-help-way="here"]'), on).toBeVisible({ visible: !words });
    // The buttons to take the screenshot and the way to add it are the device in hand's: an iPad's
    // are an iPhone's, not the keyboard keys of the computer its tabs look like.
    await page.goto(own!.p);
    await openStuck(page);
    sheet = page.locator('[data-help]');
    on = `${own!.p} read on ${name}`;
    await expect(sheet.locator('.help-shot-how [data-for]:visible'), on).toHaveText([t(`help.shotOn.${buttons}`)]);
    await expect(sheet.locator('.help-add-how [data-for]:visible'), on).toHaveText([t(`help.addOn.${buttons}`)]);
    // The ready question: a phone, an iPad too, copies it before the AI app opens; a computer after adding
    // the screenshot from its clipboard (walkthrough round 21).
    await expect(sheet.locator('[data-help-order]:visible > p'), on).toHaveText([t(buttons === 'computer' ? 'help.ask' : 'help.askFirst')]);
    await context.close();
  }
});
