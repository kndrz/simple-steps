/**
 * The step's picture on a phone's first screen (beginner walk, round 7a; src/scripts/fit.ts ›
 * placePicture). The picture the step's numbers point at stood after all of the step's lines: lesson
 * 0 step 1 showed a 30px strip of it above Back / Next, lesson 24 step 2 its top half with the marked
 * button under the keys, lesson 6 step 2 only after Copy, Open and lines 3 and 4. Now it stands right
 * after the step's words (before the Do block) or under the title, whole above Back / Next, with its
 * zoom key, the first line of the step's words and the Do block's amber key whole above them too.
 * As a learner first sees the step (the come-back card open) and once the card is closed.
 */
import { existsSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { builtPages, config } from './helpers';

/** In every language of the site: a longer title or line moves the picture (English lesson 6 step 2 did). */
const STEPS = [config.defaultLocale, ...config.locales.filter((l) => l !== config.defaultLocale)]
  .flatMap((l) =>
    ['lessons/00-how-to-use/1/', 'lessons/24-take-photo/2/', 'lessons/06-letter-photo/android/2/'].map(
      (p) => `${l === config.defaultLocale ? '' : `${l}/`}${p}`,
    ),
  )
  .filter((p) => existsSync(`dist/${p}index.html`));
const PHONES = [
  { width: 360, height: 740 },
  { width: 390, height: 844 },
];
/** px: the smallest a whole picture gets on the first screen (fit.ts › minPicture, short). */
const SMALLEST = 120;
/** localStorage: the come-back card was closed with "Got it" (src/scripts/come-back.ts). */
const cardKey = `${config.siteId}:come-back:v1`;

for (const size of PHONES) {
  test(`phone ${size.width}x${size.height}: the step's picture whole on the first screen, the words' first line and the Do key too`, async ({
    page,
  }, info) => {
    test.skip(info.project.name !== 'phone', 'phone sizes');
    expect(
      STEPS.filter((p) => p.startsWith('lessons/')),
      'the steps of the default language',
    ).toHaveLength(3);
    await page.setViewportSize(size);
    const misses: string[] = [];
    for (const card of ['open', 'closed']) {
      for (const path of STEPS) {
        await page.goto(path);
        await page.evaluate(({ key, closed }) => (closed ? localStorage.setItem(key, 'closed') : localStorage.removeItem(key)), {
          key: cardKey,
          closed: card === 'closed',
        });
        await page.reload();
        await page.evaluate(async () => {
          await document.fonts.ready;
          await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        });
        const found = await page.evaluate((smallest) => {
          const out: string[] = [];
          const keys = document.querySelector('.player-nav')!.getBoundingClientRect().top;
          const at = (r: DOMRect) => `${Math.round(r.top)}-${Math.round(r.bottom)} (keys at ${Math.round(keys)})`;
          const whole = (name: string, r: DOMRect | undefined) => {
            if (!r?.height) out.push(`${name} is not shown`);
            else if (r.top < -0.5 || r.bottom > keys + 0.5) out.push(`${name} at ${at(r)}`);
          };
          const picture = [...document.querySelectorAll('[data-fit-media] :is(img, video, svg.crop)')].find(
            (el) => el.getClientRects().length && !el.closest('[hidden]'),
          );
          const box = picture?.getBoundingClientRect();
          whole('the picture', box);
          if (box?.height && box.height < smallest - 0.5) out.push(`the picture is ${Math.round(box.height)}px tall`);
          whole('its zoom key', document.querySelector('[data-fit-media] .zoom-hint')?.getBoundingClientRect());
          const text = document.querySelector('.step-text');
          const walker = document.createTreeWalker(text!, NodeFilter.SHOW_TEXT);
          let line: DOMRect | undefined;
          for (let n = walker.nextNode(); n && !line; n = walker.nextNode()) {
            if (!n.textContent?.trim()) continue;
            const range = document.createRange();
            range.selectNodeContents(n);
            line = range.getClientRects()[0];
          }
          whole("the first line of the step's words", line);
          const amber = document.querySelector(
            '.player-say :is([data-prompt-copy], [data-open], [data-proof-pick]):not(.button-secondary, [hidden])',
          );
          if (amber) whole('the amber key of the Do block', amber.getBoundingClientRect());
          return out;
        }, SMALLEST);
        misses.push(...found.map((miss) => `${path} [card ${card}]: ${miss}`));
      }
    }
    expect(misses).toEqual([]);
  });
}

/** Where the picture stands: 'up' (before the step's words), 'mid' (right after them) or 'late' (where the page puts it). */
const placeOf = (page: import('@playwright/test').Page) =>
  page.evaluate(() => {
    const media = document.querySelector('[data-fit-media]')!;
    if (media.nextElementSibling?.matches('.player-say')) return 'up';
    if (media.parentElement?.matches('.player-say')) return 'mid';
    return 'late';
  });

test('the smallest phone, 320x568: the first line of the words and the Do key whole on the first screen, a moved picture with its zoom key', async ({
  page,
}, info) => {
  // DESIGN's floor (docs/DESIGN.md): the picture may stay where the page puts it, never the words or the Do key under the keys for it.
  test.skip(info.project.name !== 'phone', 'phone sizes');
  await page.setViewportSize({ width: 320, height: 568 });
  const misses: string[] = [];
  for (const path of STEPS) {
    await page.goto(path);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    });
    const place = await placeOf(page);
    const found = await page.evaluate((moved) => {
      const out: string[] = [];
      const keys = document.querySelector('.player-nav')!.getBoundingClientRect().top;
      const whole = (name: string, r: DOMRect | undefined) => {
        if (r?.height && (r.top < -0.5 || r.bottom > keys + 0.5))
          out.push(`${name} at ${Math.round(r.top)}-${Math.round(r.bottom)} (keys at ${Math.round(keys)})`);
      };
      const text = document.querySelector('.step-text')!;
      const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
      let line: DOMRect | undefined;
      for (let n = walker.nextNode(); n && !line; n = walker.nextNode()) {
        if (!n.textContent?.trim()) continue;
        const range = document.createRange();
        range.selectNodeContents(n);
        line = range.getClientRects()[0];
      }
      whole("the first line of the step's words", line);
      if (moved) whole('the zoom key of the moved picture', document.querySelector('[data-fit-media] .zoom-hint')?.getBoundingClientRect());
      return out;
    }, place !== 'late');
    misses.push(...found.map((miss) => `${path} [${place}]: ${miss}`));
  }
  expect(misses).toEqual([]);
});

test('phone, laptop, phone again: the picture goes back where the page puts it on the laptop and to its place on the phone, the focus stays on its key', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'one window made narrow and wide');
  const settle = () =>
    page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise((done) => setTimeout(done, 300));
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(STEPS[0]!);
  await settle();
  const onPhone = await placeOf(page);
  expect(onPhone, 'lesson 0 step 1 on a phone: the picture moved up to the words').not.toBe('late');
  // The zoom key has the focus (a keyboard, a screen reader's cursor), then the window changes.
  await page.locator('[data-fit-media] .zoom-link').first().focus();
  await page.setViewportSize({ width: 1280, height: 800 });
  await settle();
  expect(await placeOf(page), 'on a laptop the picture stands where the page puts it').toBe('late');
  expect(await page.evaluate(() => document.querySelector('.player')!.classList.contains('is-picture-up'))).toBe(false);
  expect(await page.evaluate(() => !!document.activeElement?.closest('[data-fit-media]')), 'the focus stays on the picture').toBe(true);
  await page.setViewportSize({ width: 390, height: 844 });
  await settle();
  expect(await placeOf(page), 'back on a phone: the same place as before').toBe(onPhone);
  expect(await page.evaluate(() => !!document.activeElement?.closest('[data-fit-media]')), 'the focus stays on the picture').toBe(true);
  // The text made bigger: the step fits again, the focus stays.
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '130%';
  });
  await settle();
  expect(
    await page.evaluate(() => !!document.activeElement?.closest('[data-fit-media]')),
    'the focus stays after the text size changed',
  ).toBe(true);
});

/**
 * The picture under a step's example chat (`.player-figure-example`, lesson 25; lesson 92 at 412 ×
 * 915 in the PR 292 round: Back / Next cut its "Make the picture bigger" key in half): on a phone,
 * as the step opens and with the come-back card closed, its zoom key stands whole above the keys or
 * waits whole under them, never cut (src/scripts/fit.ts › blocks).
 */
test('phones: the zoom key of the picture under an example chat is never cut by Back / Next', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'phone sizes');
  const steps = builtPages().filter(
    (p) => /lessons\/[^/]+\/(?:[a-z]+\/)?\d+\/$/.test(p) && /player-figure-example/.test(readFileSync(`dist/${p}index.html`, 'utf8')),
  );
  test.skip(!steps.length, 'no step has a picture under its example');
  test.setTimeout(60_000 + steps.length * 4 * 5_000);
  const misses: string[] = [];
  for (const size of [
    { width: 360, height: 740 },
    { width: 390, height: 844 },
    { width: 412, height: 915 },
    { width: 320, height: 568 },
  ]) {
    await page.setViewportSize(size);
    for (const closed of [false, true]) {
      await page.goto(steps[0]!);
      await page.evaluate(({ key, closed }) => (closed ? localStorage.setItem(key, 'closed') : localStorage.removeItem(key)), {
        key: cardKey,
        closed,
      });
      for (const path of steps) {
        await page.goto(path);
        await page.evaluate(async () => {
          await document.fonts.ready;
          await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        });
        const cut = await page.evaluate(() => {
          const edge = document.querySelector('.player-nav')!.getBoundingClientRect().top;
          const key = document.querySelector('.player-figure-example .zoom-hint')?.getBoundingClientRect();
          return key && key.height > 0 && key.top < edge - 0.5 && key.bottom > edge + 0.5
            ? `zoom key at ${Math.round(key.top)}-${Math.round(key.bottom)}, keys at ${Math.round(edge)}`
            : '';
        });
        if (cut) misses.push(`${size.width}x${size.height}${closed ? ' [card closed]' : ''} ${path}: ${cut}`);
      }
    }
  }
  expect(misses).toEqual([]);
});
