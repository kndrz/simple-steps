/**
 * One action on top (docs/DESIGN.md, "Lesson player"): a step shows its title, picture, text, Open
 * key, warning and "I did it, next", and on a step that involves another app "If you opened another
 * app: …" after its words (look round 5: folded, the learner in the mail app had no way back in
 * sight). What else it says waits in one fold after its text, "Help: tabs and tip"
 * (src/components/StepExtra.astro): both ways between the tabs in full, "Show me how to switch
 * tabs" and the tip. The fold is closed on every visit, its
 * key names what is inside, it opens by keyboard and without JavaScript, and nothing is lost: every
 * tip and every way back is still in the page.
 */
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { parse } from 'yaml';
import type { Lesson } from '../../src/lib/schema';
import { builtPages, config, t } from './helpers';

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

/** "tabs and tip": the parts as the key names them (StepExtra.astro). */
const named = (lang: string, parts: string[]) =>
  t('player.extra.summary', { parts: new Intl.ListFormat(lang, { type: 'conjunction' }).format(parts.map((x) => t(`player.extra.${x}`))) });

test('every step: the tip and the ways back wait in one closed fold after the text, its key names them, nothing is lost', () => {
  test.skip(test.info().project.name !== 'phone', 'reads the built pages once');
  const misses: string[] = [];
  let folds = 0;
  for (const { p, id, n } of steps) {
    const lang = langOf(p);
    const step = lessonOf(lang, id)?.steps?.[n - 1];
    const page = html(p);
    // A step address without a device in a lesson with steps per device: the device question, no step.
    if (!page.includes('class="player-body"')) continue;
    const body = page.split('class="player-body"')[1] ?? '';
    const parts = page.match(/<details class="step-extra" data-step-extra="([^"]*)">/g) ?? [];
    if (parts.length > 1) misses.push(`${p}: ${parts.length} folds, not one`);
    const [before, fold = ''] = body.split(/<details class="step-extra"/);
    const inFold = fold.split(/<div class="tick"|<nav class="player-nav"/)[0] ?? '';
    // Out of sight, never out of the page: the tip, the ways back in full, "Show me how".
    const kinds = {
      tip: /class="note note-tip"/,
      site: /<p class="way-back" [^>]*data-way-back="site"/,
      how: /data-way-back-how/,
    };
    for (const [kind, pattern] of Object.entries(kinds)) {
      if (pattern.test(before ?? '')) misses.push(`${p}: ${kind} stands outside the fold`);
    }
    // Another app: its way back in sight, right after the step's words (and its warning), never folded.
    const app = /data-way-back="app"/;
    if (app.test(inFold)) misses.push(`${p}: "If you opened another app" waits in the fold`);
    const at = (before ?? '').search(app);
    if (app.test(page) && at >= 0) {
      // After the words and the warning, before anything else (the picture, Explain it simply, an Open key).
      const text = (before ?? '').indexOf('class="step-text"');
      const warning = (before ?? '').indexOf('class="note note-warning"');
      const later = ['class="player-figure"', 'data-explain', 'data-open-site']
        .map((m) => (before ?? '').indexOf(m))
        .filter((i) => i > text);
      if (at < text || at < warning || later.some((i) => i < at))
        misses.push(`${p}: "If you opened another app" is not right after the step's words`);
    } else if (app.test(page)) misses.push(`${p}: "If you opened another app" is not in sight`);
    // A step in another app (`away: true` or `notice`, src/lib/come-back.ts) has the line: a line lost
    // from every page fails here too (look round 5, the outside review). The lesson that teaches the
    // way back (a come-back step, lesson 0) has no line.
    else if ((step?.away === true || step?.away === 'notice') && !lessonOf(lang, id)?.steps?.some((s) => s.comeBack))
      misses.push(`${p}: a step in another app without "If you opened another app"`);
    if (step?.tip && !kinds.tip.test(inFold)) misses.push(`${p}: the step's tip is not in the page`);
    if (!parts.length) {
      if (step?.tip) misses.push(`${p}: a tip and no fold`);
      continue;
    }
    folds++;
    if (/<details class="step-extra"[^>]*\sopen/.test(page)) misses.push(`${p}: the fold is open in the page`);
    const said = page.match(/data-step-extra="([^"]*)"/)![1]!.split(' ');
    const has = [...(kinds.site.test(inFold) || kinds.how.test(inFold) ? ['tabs'] : []), ...(kinds.tip.test(inFold) ? ['tip'] : [])];
    if (said.join(' ') !== has.join(' ')) misses.push(`${p}: the key says ${said.join(', ')}, the fold holds ${has.join(', ')}`);
    const summary = inFold
      .match(/<summary[^>]*>([\s\S]*?)<\/summary>/)?.[1]
      ?.replace(/<[^>]+>/g, '')
      .trim();
    if (lang === config.defaultLocale && summary !== named(lang, has))
      misses.push(`${p}: the key says "${summary}", not "${named(lang, has)}"`);
  }
  expect(misses).toEqual([]);
  expect(folds, 'steps with a tip or a way back').toBeGreaterThan(10);
});

/** A step whose fold holds the tabs and a tip: the fullest fold there is (else any fold). */
const fullest = () =>
  steps.find(({ p }) => /data-step-extra="tabs[^"]*tip"/.test(html(p)) && langOf(p) === config.defaultLocale) ??
  steps.find(({ p }) => html(p).includes('data-step-extra'));

for (const js of [true, false]) {
  test(`the fold is closed on arrival and opens and closes by keyboard${js ? '' : ', without JavaScript'}`, async ({ browser }, info) => {
    test.skip(info.project.name !== 'phone' && !js, 'one run without JavaScript');
    const step = fullest();
    test.skip(!step, 'no step has a fold');
    const context = await browser.newContext({
      javaScriptEnabled: js,
      ...(info.project.use.viewport ? { viewport: info.project.use.viewport } : {}),
    });
    const page = await context.newPage();
    await page.goto(step!.p);
    const fold = page.locator('details[data-step-extra]');
    const key = fold.locator('> summary');
    const inside = fold.locator('> .step-extra-body');
    await expect(key).toBeVisible();
    await expect(inside).toBeHidden();
    // Keyboard: the key takes the focus by Tab like any key, Enter opens it, Enter again closes it.
    await key.focus();
    await expect(key).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(fold).toHaveAttribute('open', '');
    await expect(inside).toBeVisible();
    if (/tip/.test((await fold.getAttribute('data-step-extra')) ?? '')) await expect(inside.locator('.note-tip')).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(inside).toBeHidden();
    // Space opens it too; a new visit finds it closed again (nothing is remembered).
    await page.keyboard.press(' ');
    await expect(inside).toBeVisible();
    await page.reload();
    await expect(fold.locator('> .step-extra-body')).toBeHidden();
    await context.close();
  });
}
