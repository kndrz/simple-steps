/**
 * The new lesson blocks by keyboard only, with screen-reader names checked in the browser (no real
 * screen reader runs here: names, roles, expanded states and live lines are what a test can read).
 *
 * 1. Lessons 12, 25, 05 and 26 (the ones built here, in every language) walked with Tab, Enter and
 *    Space alone: every control of a step is reached in order and shows its focus ring, the words to
 *    copy unfold with a real button, Copy says "Copied" in a live line and keeps the focus, then
 *    Continue, the test's answers (each opens its why) and the end page. "Stuck?" holds the focus
 *    while open and gives it back to its key.
 * 2. Copy without a working clipboard: the words are selected and unfolded, a line says how to copy
 *    them by hand (a finger on a phone, Ctrl and C on a computer), and Ctrl and C then copies them.
 * 3. Names: short, starting with the visible words, never said twice.
 * 4. Lesson 12 without JavaScript: every word readable, the test's answers open.
 *
 * Runs on the desktop and the phone project (tests/config/playwright.config.ts).
 */
import { existsSync, readFileSync } from 'node:fs';
import { expect, type Locator, type Page, test } from '@playwright/test';
import { builtPages, config, langOf, standIn, tIn } from './helpers';

const pages = builtPages();
/** The lessons the 2026-12-24 brief names, where this site builds them. */
const WALKED = ['12-scam-check', '25-copy-paste', '05-first-ai-question', '26-buy-cinema-ticket'];
/** More lessons to walk, for a review of new ones: KEYBOARD_LESSONS=44-scan-qr,45-set-alarm. A lesson
 *  with no words to copy walks too; only the brief's lessons must have a Do block. */
const EXTRA = (process.env.KEYBOARD_LESSONS ?? '').split(',').filter(Boolean);
const prefixOf = (code: string) => (code === config.defaultLocale ? '' : `${code}/`);
const walks = config.locales.flatMap((code) =>
  [...WALKED, ...EXTRA.filter((id) => !WALKED.includes(id))]
    .filter((id) => existsSync(`dist/${prefixOf(code)}lessons/${id}/1/index.html`))
    .map((id) => ({
      code,
      id,
      needsDo: WALKED.includes(id),
      start: `${prefixOf(code)}lessons/${id}/`,
    })),
);
/** The first step with words to copy before an Open key (the Do block), in the default language. */
const doStep = pages.find((p) => {
  if (langOf(p) !== config.defaultLocale || !/^lessons\/[^/]+\/\d+\/$/.test(p)) return false;
  const html = readFileSync(`dist/${p}index.html`, 'utf8');
  // Not a phone task: its Copy key stays hidden on a computer (src/components/PromptCopy.astro › phonesOnly).
  return (
    /class="player-say"[\s\S]*data-prompt-copy[\s\S]*data-open[\s\S]*class="player-body"/.test(html) &&
    !/data-prompt-copy[^>]*data-phones-only/.test(html) &&
    // Short words, as the "no Show key" test needs (lesson 145's pasted notes run past three lines).
    (/class="player-say"[\s\S]*?data-prompt-text[^>]*>([^<]*)/.exec(html)?.[1]?.length ?? 999) <= 120
  );
});
const exampleStep = pages.find(
  (p) => /^lessons\/[^/]+\/\d+\/$/.test(p) && readFileSync(`dist/${p}index.html`, 'utf8').includes('class="example"'),
);
const proofStep = pages.find(
  (p) => /^lessons\/[^/]+\/(\w+\/)?\d+\/$/.test(p) && readFileSync(`dist/${p}index.html`, 'utf8').includes('data-proof-input'),
);
// Lesson 12 has a version per device: without JavaScript the walk takes one device's steps (Android's),
// since the device question in the middle of the shared steps has no "Stuck?" of its own.
const noJsLesson =
  ['lessons/12-scam-check/android/', 'lessons/12-scam-check/'].find((p) => existsSync(`dist/${p}1/index.html`)) ?? walks[0]?.start;

/** What has the focus, in words a failing test can show. */
const focused = (page: Page) =>
  page.evaluate(() => {
    const e = document.activeElement;
    return e
      ? `${e.tagName.toLowerCase()} "${(e.getAttribute('aria-label') ?? e.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 60)}"`
      : 'nothing';
  });

/** Tab until `target` has the focus (Shift+Tab with `back`); fails after `max` presses. */
async function tabTo(page: Page, target: Locator, max = 80, back = false) {
  for (let i = 0; i < max; i++) {
    if (await target.evaluate((el) => el === document.activeElement).catch(() => false)) return;
    await page.keyboard.press(back ? 'Shift+Tab' : 'Tab');
  }
  throw new Error(`Tab never reached ${target}; focus is on ${await focused(page)}`);
}

/** The focus ring the site draws (base.css :focus-visible): an outline or a ring of box-shadow. */
const ringOf = (page: Page) =>
  page.evaluate(() => {
    const e = document.activeElement as HTMLElement | null;
    if (!e) return false;
    const s = getComputedStyle(e);
    const outline = s.outlineStyle !== 'none' && Number.parseFloat(s.outlineWidth) >= 2;
    return outline || s.boxShadow !== 'none';
  });

/**
 * On a step: Tab from the top through the step to Continue, seeing each control get the focus with
 * its ring, and every control of the step that a pointer can press among them.
 */
async function walkStep(page: Page) {
  const next = page.locator('.player-nav [rel="next"]');
  await page.locator('body').focus();
  const reached = new Set<string>();
  for (let i = 0; i < 120; i++) {
    await page.keyboard.press('Tab');
    const at = await page.evaluate(() => {
      const e = document.activeElement as HTMLElement | null;
      if (!e || e === document.body) return null;
      e.dataset.kbSeen = '';
      return e.closest('.player') ? e.outerHTML.slice(0, 80) : '';
    });
    if (at) expect(await ringOf(page), `focus ring on ${at}`).toBe(true);
    if (at) reached.add(at);
    if (await next.evaluate((el) => el === document.activeElement)) break;
  }
  await expect(next).toBeFocused();
  // Every control in sight in the step (not inside a closed fold) was on the way.
  const missed = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('.player :is(a[href], button, input, textarea, select, summary, [tabindex="0"])')]
      .filter((e) => e.checkVisibility?.() !== false && e.getClientRects().length > 0 && !e.closest('[hidden], [inert]'))
      .filter((e) => !(e instanceof HTMLButtonElement || e instanceof HTMLInputElement) || !e.disabled)
      .filter((e) => !('kbSeen' in e.dataset))
      .map((e) => e.outerHTML.slice(0, 100)),
  );
  expect(missed, 'controls Tab never reached').toEqual([]);
}

test.describe('keyboard only', () => {
  test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

  for (const w of walks) {
    test(`${w.code}: ${w.id} from its first page to the end page`, async ({ page, context }) => {
      test.setTimeout(180_000);
      const t = tIn(w.code);
      await standIn(context);
      await page.goto(w.start);
      // A lesson with steps per device asks which device on its first page, then "Start the lesson".
      for (let k = 0; k < 3 && !/\/\d+\/$/.test(page.url()); k++) {
        const before = page.url();
        await tabTo(page, page.locator('main :is(a.button-giant, a.device-choice)').first());
        await page.keyboard.press('Enter');
        await page.waitForURL((u) => u.href !== before);
      }

      let doBlockSeen = false;
      for (let n = 0; n < 15 && /\/\d+\/$/.test(page.url()); n++) {
        if (!(await page.locator('.player-nav').count())) {
          // Steps per device: the question "Which device do you have?" stands on the step's address. Pick the first.
          const before = page.url();
          await tabTo(page, page.locator('main li a').first());
          await page.keyboard.press('Enter');
          await page.waitForURL((u) => u.href !== before);
          continue;
        }
        await walkStep(page);
        if (await page.locator('.player-say :is([data-prompt], [data-open], .practice-field)').count()) doBlockSeen = true;
        // A box to paste into (`field:`): typed into from the keyboard, and Tab leaves it again.
        const field = page.locator('.player-say .practice-field textarea');
        if (await field.count()) {
          await tabTo(page, field, 40, true);
          await page.keyboard.type('abc');
          await expect(field).toHaveValue('abc');
          await page.keyboard.press('Tab');
          await expect(field).not.toBeFocused();
        }
        const box = page.locator('.player-say [data-prompt]');
        if (await box.count()) {
          const words = box.locator('[data-prompt-text]');
          const more = box.locator('[data-prompt-more]');
          if (await more.isVisible()) {
            // The words fold to three lines: a real button unfolds them, Enter and Space alike.
            await expect(more).toHaveAttribute('aria-expanded', 'false');
            await tabTo(page, more, 40, true);
            await page.keyboard.press('Enter');
            await expect(more).toHaveAttribute('aria-expanded', 'true');
            await expect(more).toHaveText(t('prompt.less'));
            expect(await words.evaluate((p) => p.scrollHeight <= p.clientHeight + 1)).toBe(true);
            await page.keyboard.press('Space');
            await expect(more).toHaveAttribute('aria-expanded', 'false');
          }
          const copy = box.locator('[data-prompt-copy]');
          await tabTo(page, copy, 40, true);
          await page.keyboard.press('Enter');
          await expect(box).toHaveAttribute('data-state', 'copied');
          // Said once, politely, and the key keeps the focus: the next Tab is the next thing to press.
          await expect(box.locator('[data-prompt-status]')).toHaveAttribute('role', 'status');
          await expect(box.locator('[data-prompt-status]')).toHaveText(t('prompt.say'));
          await expect(copy).toBeFocused();
          await expect(copy).toHaveAccessibleName(new RegExp(`^(\\d\\. )?${t('prompt.copied')}$`));
          // The Copy key leaves out the word joiner that keeps "Wi-Fi" whole (src/lib/hyphens.ts).
          expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
            (await words.textContent())?.replaceAll('\u2060', '').trim(),
          );
          const open = page.locator('.player-say [data-open]');
          await page.keyboard.press('Tab');
          if (await open.count()) await expect(open).toBeFocused();
        }
        const before = page.url();
        await tabTo(page, page.locator('.player-nav [rel="next"]'));
        await page.keyboard.press('Enter');
        await page.waitForURL((u) => u.href !== before);
      }
      if (w.needsDo) expect(doBlockSeen, 'the lesson has a Do block').toBe(true);

      // The test: each answer opens its why with Enter, then the one key ends the lesson.
      if (/\/check\/$/.test(new URL(page.url()).pathname)) {
        const answers = page.locator('.check-answer > summary');
        const count = await answers.count();
        expect(count).toBeGreaterThan(1);
        for (let i = 0; i < count; i++) {
          await tabTo(page, answers.nth(i));
          expect(await ringOf(page)).toBe(true);
          await page.keyboard.press('Enter');
          await expect(page.locator('.check-answer').nth(i)).toHaveAttribute('open', '');
          await expect(page.locator('.check-answer').nth(i).locator('.try-says')).toBeVisible();
          await expect(answers.nth(i)).toBeFocused();
        }
        await tabTo(page, page.getByRole('link', { name: t('check.finish') }));
        await page.keyboard.press('Enter');
      }
      await page.waitForURL(/\/done\/$/);
      await expect(page.locator('h1')).toBeVisible();
      await tabTo(page, page.locator('main a:visible').first());
      expect(await ringOf(page)).toBe(true);
    });
  }

  test('"Stuck?" holds the focus while open and gives it back', async ({ page }) => {
    test.skip(!doStep, 'no step has a Do block');
    const t = tIn(config.defaultLocale);
    await page.goto(doStep!);
    const opener = page.locator('[data-help-open]');
    await tabTo(page, opener);
    await page.keyboard.press('Enter');
    const sheet = page.getByRole('dialog', { name: t('help.title') });
    await expect(sheet).toBeVisible();
    await expect(page.locator('#help-title')).toBeFocused();
    // Named once: the dialog, not a region of the same name inside it.
    await expect(sheet.getByRole('region', { name: t('help.title') })).toHaveCount(0);
    for (let i = 0; i < 25; i++) {
      await page.keyboard.press('Tab');
      // A modal dialog: the focus stays in it (or leaves to the browser's own bar, never to the step).
      const inside = await page.evaluate(() => {
        const e = document.activeElement;
        return !e || e === document.body || Boolean(e.closest('dialog[open]'));
      });
      expect(inside, `focus on ${await focused(page)}`).toBe(true);
    }
    await page.keyboard.press('Escape');
    await expect(sheet).toBeHidden();
    await expect(opener).toBeFocused();
    // Space opens it too (the link acts as a button once it opens a sheet).
    await page.keyboard.press('Space');
    await expect(sheet).toBeVisible();
    await page.locator('[data-help-close]').focus();
    await page.keyboard.press('Enter');
    await expect(opener).toBeFocused();
  });
});

test.describe('copy without a working clipboard', () => {
  test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

  test('the words are selected and unfolded, and a calm line says how to copy them', async ({ page, isMobile }) => {
    test.skip(!doStep, 'no step has a Do block');
    const t = tIn(config.defaultLocale);
    await page.goto(doStep!);
    // The clipboard refuses, and so does the old way: nothing can copy for the learner.
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: () => Promise.reject(new DOMException('no', 'NotAllowedError')) },
      });
      document.execCommand = () => false;
    });
    const box = page.locator('.player-say [data-prompt]');
    const words = box.locator('[data-prompt-text]');
    const copy = box.locator('[data-prompt-copy]');
    await copy.focus();
    await page.keyboard.press('Enter');
    await expect(box).toHaveAttribute('data-state', 'failed');
    const line = box.locator('[data-prompt-status]');
    await expect(line).toBeVisible();
    await expect(line).toHaveText(isMobile ? t('prompt.failedTouch') : t('prompt.failed'));
    // Copy stays amber and says Copy: nothing was copied.
    await expect(copy).toHaveAccessibleName(new RegExp(`^(\\d\\. )?${t('prompt.copy')} ${t('prompt.copyWhat')}$`));
    await expect(copy).toBeFocused();
    expect(await words.evaluate((p) => p.scrollHeight <= p.clientHeight + 1), 'every line in sight').toBe(true);
    const text = (await words.textContent())?.trim() ?? '';
    expect((await page.evaluate(() => String(window.getSelection()))).trim()).toBe(text);

    // Ctrl and C, as the line says, puts the selected words on the clipboard.
    if (!isMobile) {
      await page.evaluate(() => {
        Reflect.deleteProperty(navigator, 'clipboard');
      });
      await page.keyboard.press('ControlOrMeta+c');
      expect((await page.evaluate(() => navigator.clipboard.readText())).trim()).toBe(text);
    }
  });

  test('a browser without the clipboard API copies the old way', async ({ page }) => {
    test.skip(!doStep, 'no step has a Do block');
    await page.goto(doStep!);
    await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined }));
    const box = page.locator('.player-say [data-prompt]');
    await box.locator('[data-prompt-copy]').focus();
    await page.keyboard.press('Enter');
    await expect(box).toHaveAttribute('data-state', 'copied');
  });
});

test.describe('names and roles', () => {
  test('the Do block: Copy and Open say what they do, once', async ({ page }) => {
    test.skip(!doStep, 'no step has a Do block');
    const t = tIn(config.defaultLocale);
    await page.goto(doStep!);
    const say = page.locator('.player-say');
    await expect(say.locator('[data-prompt-copy]')).toHaveAccessibleName(`1. ${t('prompt.copy')} ${t('prompt.copyWhat')}`);
    const open = say.locator('[data-open]');
    await expect(open).toHaveAccessibleName(new RegExp(`${t('open.newTab').replace(/[()]/g, '\\$&')}$`));
    await expect(open.locator('svg')).toHaveAttribute('aria-hidden', 'true');
    // One live line per box, empty until something happens.
    await expect(say.locator('[data-prompt] [role="status"]')).toHaveCount(1);
    await expect(say.locator('[data-prompt] [role="status"]')).toHaveText('');
  });

  test('"Show all the text" adds no height: the Do block keeps the Open key where it was (360 x 640)', async ({ page }) => {
    test.skip(!doStep, 'no step has a Do block');
    await page.setViewportSize({ width: 360, height: 640 });
    const promptSteps = pages.filter(
      (p) =>
        /^lessons\/[^/]+\/\d+\/$/.test(p) &&
        /class="player-say"[\s\S]*data-prompt-copy[\s\S]*class="player-body"/.test(readFileSync(`dist/${p}index.html`, 'utf8')),
    );
    const grew: string[] = [];
    for (const p of promptSteps) {
      await page.goto(p);
      const box = page.locator('.player-say [data-prompt]');
      const more = box.locator('[data-prompt-more]');
      if (!(await more.isVisible())) continue;
      const shown = (await box.boundingBox())!.height;
      // Folded, the key takes the third line of the box: without it (and unfolded) three lines of words stand there.
      await more.evaluate((b: HTMLElement) => {
        b.hidden = true;
        const folded = b.closest<HTMLElement>('[data-folded]');
        if (folded) delete folded.dataset.folded;
      });
      const without = (await box.boundingBox())!.height;
      if (Math.abs(shown - without) > 1) grew.push(`${p}: ${Math.round(shown - without)}px`);
    }
    expect(grew).toEqual([]);
  });

  test('words that fit (a computer, short words) get no "Show" key, whatever is pressed', async ({ page }) => {
    test.skip(!doStep, 'no step has a Do block');
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto(doStep!);
    const box = page.locator('.player-say [data-prompt]');
    await box.locator('[data-prompt-text]').click();
    await expect(box.locator('[data-prompt-more]')).toBeHidden();
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
      document.execCommand = () => false;
    });
    await box.locator('[data-prompt-copy]').click();
    await expect(box).toHaveAttribute('data-state', 'failed');
    await expect(box.locator('[data-prompt-more]')).toBeHidden();
  });

  test('the example chat is one figure named once', async ({ page }) => {
    test.skip(!exampleStep, 'no step has an example');
    const t = tIn(langOf(exampleStep!));
    await page.goto(exampleStep!);
    const figure = page.getByRole('figure', { name: t('example.title') });
    await expect(figure).toHaveCount(1);
    // The name is not read again as the first words inside it.
    expect((await figure.textContent())?.trim().startsWith(t('example.title'))).toBe(false);
    await expect(figure.locator('figcaption')).toHaveCount(0);
  });

  test('the screenshot box: one control, named by its key, and "It worked" said aloud', async ({ page }) => {
    test.skip(!proofStep, 'no step has a screenshot box');
    const t = tIn(langOf(proofStep!));
    await page.goto(proofStep!);
    const pick = page.getByRole('button', { name: t('player.proof.pick') });
    await expect(pick).toHaveCount(1);
    await tabTo(page, page.locator('[data-proof-input]'));
    // The input itself is out of sight: its ring is drawn on the key over it.
    await expect(page.locator('[data-proof-pick]')).toHaveCSS('outline-style', 'solid');
    const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNgYGD4DwABBAEAwS2OUAAAAABJRU5ErkJggg==', 'base64');
    await page.locator('[data-proof-input]').setInputFiles({ name: 'shot.png', mimeType: 'image/png', buffer: png });
    await expect(page.locator('[data-proof-status]')).toHaveText(t('player.proof.done'));
    await expect(page.getByRole('button', { name: t('player.proof.again') })).toHaveCount(1);
  });

  test('the test: each answer is a disclosure that says whether it is open', async ({ page }) => {
    const check = walks.map((w) => `${w.start}check/`).find((p) => existsSync(`dist/${p}index.html`));
    test.skip(!check, 'no walked lesson has a test');
    await page.goto(check!);
    const first = page.locator('.check-answer > summary').first();
    // A summary is a native disclosure: its open state is read from <details>, no ARIA needed.
    await expect(first).toBeVisible();
    await first.focus();
    await page.keyboard.press('Space');
    await expect(page.locator('.check-answer').first()).toHaveAttribute('open', '');
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('lesson 12: every word readable, the test answers open', async ({ page }) => {
    test.skip(!noJsLesson, 'no walked lesson is built');
    const t = tIn(langOf(noJsLesson!));
    await page.goto(`${noJsLesson}1/`);
    for (let n = 0; n < 15 && /\/\d+\/$/.test(page.url()); n++) {
      const box = page.locator('.player-say [data-prompt]');
      if (await box.count()) {
        const words = box.locator('[data-prompt-text]');
        await expect(words).toBeVisible();
        expect(await words.evaluate((p) => p.scrollHeight <= p.clientHeight + 1), 'no folded lines without JavaScript').toBe(true);
        await expect(box.locator('[data-prompt-copy]')).toBeHidden();
        await expect(box.locator('[data-prompt-more]')).toBeHidden();
        await expect(box.locator('[data-prompt-nojs]')).toContainText(t('prompt.noScript'));
      }
      // "Stuck?" is a plain section at the end of the step, in sight.
      await expect(page.locator('[data-help]')).toBeVisible();
      const before = page.url();
      await page.locator('.player-nav [rel="next"]').click();
      await page.waitForURL((u) => u.href !== before);
    }
    if (/\/check\/$/.test(page.url())) {
      const answers = page.locator('.check-answer');
      const count = await answers.count();
      for (let i = 0; i < count; i++) {
        await answers.nth(i).locator('summary').focus();
        await page.keyboard.press('Enter');
        await expect(answers.nth(i).locator('.try-says')).toBeVisible();
      }
      await expect(page.getByRole('link', { name: t('check.finish') })).toBeVisible();
    }
  });
});
