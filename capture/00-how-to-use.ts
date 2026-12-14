/**
 * Lesson 0, "How to use this website": every step is a screenshot of this site with the thing to
 * press marked, and step 5 is a short clip of the whole routine with captions.
 * Button words come from locales/<lang>.json, captions from content/<lang>/lessons/00-how-to-use/index.md.
 */
import type { Page } from '@playwright/test';
import type { Capture } from './lib/session.ts';

/** Inside a screenshot of a lesson-0 step, the step's own picture is its wordless drawing. */
const drawings: Record<string, string> = { 1: 'screen', 2: 'next-back', 3: 'tick', 4: 'bigger', 6: 'stuck', 7: 'screen' };

async function useDrawings(cap: Capture, page: Page) {
  await cap.standIn(
    page,
    /\/media\/[^/]+\/00-how-to-use\/(\d+)(-poster)?\.webp$/,
    (m) => `public/media/shared/how-to-use/${drawings[m[1] ?? ''] ?? 'screen'}.svg`,
  );
}

export default async function capture(cap: Capture) {
  const page = await cap.page();
  await useDrawings(cap, page);
  const nav = (rel: 'next' | 'prev') => page.locator(`.player-nav a[rel="${rel}"]`);
  const open = async (step: number | string) => {
    await page.goto(cap.lessonUrl(step));
    await page.waitForLoadState('networkidle');
  };

  // 1. One step per screen: 1 which step of how many, 2 this step, 3 the two keys.
  await open(1);
  await cap.shot(
    page,
    '1',
    [
      { target: page.locator('.step-progress'), badge: 1, fit: true, pad: 4 },
      { target: page.locator('.player-head h1'), badge: 2, fit: true, pad: 4 },
      { target: page.locator('.player-nav'), badge: 3 },
    ],
    { scroll: false },
  );

  // 2. Next and Back.
  await open(2);
  await cap.shot(
    page,
    '2',
    [
      { target: nav('next'), arrow: 'top', label: cap.t('capture.pressHere') },
      { target: nav('prev'), pad: 6 },
    ],
    { scroll: false },
  );

  // 3. "I did it", ticked.
  await open(3);
  await page.locator('[data-did-it] input').check({ force: true });
  await cap.shot(page, '3', [{ target: page.locator('[data-did-it]'), arrow: 'top', label: cap.t('capture.pressHere') }]);

  // 4. Press the picture to make it bigger.
  await open(4);
  await cap.shot(page, '4', [{ target: page.locator('.zoom-hint'), arrow: 'top', label: cap.t('capture.pressHere') }]);

  // 6. "Stuck?" at the top.
  await open(6);
  await cap.shot(page, '6', [{ target: page.locator('[data-help-open]'), arrow: 'left', label: cap.t('capture.pressHere') }], {
    scroll: false,
  });

  // 7. Progress is kept: home now offers "Continue".
  await page.goto(cap.pageUrl());
  await page.waitForLoadState('networkidle');
  await page
    .locator('[data-start]')
    .filter({ hasText: cap.t('home.continue') })
    .waitFor();
  await cap.shot(page, '7', [{ target: page.locator('[data-start]'), arrow: 'right' }], {
    scroll: { to: page.locator('[data-start-hint]'), block: 'end' },
  });

  // 5. The clip: Next, the tick, the bigger picture, "Stuck?".
  await cap.clip('5', async (rec) => {
    const p = rec.page;
    await useDrawings(cap, p);
    const go = async (step: number) => {
      await p.goto(cap.lessonUrl(step));
      await p.waitForLoadState('networkidle');
    };
    const next = p.locator('.player-nav a[rel="next"]');
    await go(2);
    rec.start();
    await rec.scene(cap.sentence(2, cap.t('player.next')), () => rec.press(next));
    await rec.scene(cap.sentence(3, cap.t('player.didIt')), async () => {
      await rec.press(p.locator('[data-did-it]'), { click: p.locator('[data-did-it] input') });
      await rec.press(next);
    });
    await rec.scene(cap.firstSentence(4), async () => {
      await rec.press(p.locator('.zoom-hint'), { click: p.locator('[data-zoom]') });
      await rec.press(p.locator('[data-zoom-in]'));
    });
    await rec.scene(cap.sentence(4, cap.t('player.zoomClose')), () => rec.press(p.locator('[data-zoom-close]')));
    await go(6);
    await rec.scene(cap.sentence(6, cap.t('help.open')), () => rec.press(p.locator('[data-help-open]')));
  });
}
