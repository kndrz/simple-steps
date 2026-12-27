/**
 * Lesson 0, "How to use this website": every step is a screenshot of this site with the thing to
 * press marked, and step 5 is a short clip of the whole routine with captions.
 * Button words come from locales/<lang>.json, captions from content/<lang>/lessons/00-how-to-use/index.md.
 */
import type { Page } from '@playwright/test';
import type { Capture } from './lib/session.ts';
import { VIEWPORT } from './lib/encode.ts';

/** Inside a screenshot of a lesson-0 step, the step's own picture is its wordless drawing. */
const drawings: Record<string, string> = { 1: 'screen', 2: 'next-back', 4: 'bigger', 6: 'stuck', 7: 'screen' };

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

  // 1. One step per screen: 1 which step of how many, 2 this step, 3 the two keys. The title stands
  // close under the stones (the one-row head, 2026-12-23): a ring round either crossed the title's
  // letters, so those two have their numbers only.
  await open(1);
  await cap.shot(
    page,
    '1',
    [
      { target: page.locator('.player-head .stones'), badge: 1, fit: true, ring: false },
      { target: page.locator('.player-head h1'), badge: 2, fit: true, ring: false },
      { target: page.locator('.player-nav'), badge: 3 },
    ],
    { scroll: false },
  );

  // 2. Continue and Back.
  await open(2);
  await cap.shot(
    page,
    '2',
    [
      { target: nav('next'), arrow: 'top' },
      { target: nav('prev'), pad: 6 },
    ],
    { scroll: false },
  );

  // 3. The circles: no picture of its own (they stand over the step's words), seen on the way.
  await open(3);

  // 4. Press the picture to make it bigger. Then on with "Continue", which ticks this step to do
  // (redesign 2026-12-23), so home offers "Continue" (7).
  await open(4);
  // Back / Next at the bottom edge, so the picture stands above its strip: centred on the strip,
  // the shot showed the footer instead (320 px walk, 2026-12-26).
  await cap.shot(page, '4', [{ target: page.locator('.zoom-hint'), arrow: 'top' }], {
    scroll: { to: page.locator('.player-nav'), block: 'end' },
  });
  await nav('next').click();
  await page.waitForLoadState('networkidle');
  // 5, the clip's step, is a step to do too: on with "Continue", so no stone in the pictures is grey.
  await nav('next').click();
  await page.waitForLoadState('networkidle');

  // 6. "Stuck?" at the top: only the screen's top right, the key and its arrow, with the step's
  // words hidden. The whole screen, cut around the marks on a phone, started mid-sentence (round 17
  // and 18 walks). The arrow and the ring span nearly the whole width, so a phone shows the picture
  // whole (no window), and the page moves down only a little: the ring is whole and stays in the
  // top half, above Back / Next at 320 x 568 (review of #229).
  await open(6);
  // The stones are hidden too: their line's end stood under the arrow (320 px walk, 2026-12-26).
  const hide = await page.addStyleTag({
    content:
      'body { padding-top: 1rem !important; } .step-text, .player-media, .player-figure, .player-head .stones, .player-bar-stones { visibility: hidden; }',
  });
  // The cut starts a fixed way left of the key, so a longer word on it (lt "Įstrigote?") keeps the arrow whole.
  const key = await page.locator('[data-help-open]').boundingBox();
  const left = Math.max(0, Math.round((key?.x ?? 625) - 170));
  await cap.shot(page, '6', [{ target: page.locator('[data-help-open]'), arrow: 'left' }], {
    scroll: false,
    area: { x: left, y: 0, width: VIEWPORT.width - left, height: 165 },
  });
  await hide.evaluate((tag) => (tag as Element).remove());

  // 7. Progress is kept: home now offers "Continue from step n".
  await page.goto(cap.pageUrl());
  await page.waitForLoadState('networkidle');
  await page
    .locator('[data-start]')
    .filter({ hasText: cap.t('lessons.continue', { n: '{n}' }).split('{n}')[0]!.trim() })
    .waitFor();
  // The ring needs room the page does not keep under its key: for the picture only, the line under
  // the key moves down, so ring and line stay apart (owner and the lesson 0 walk, 2026-12-24: the
  // ring touched it), and the picture ends with room under that line.
  await page.addStyleTag({ content: '[data-start-hint] { margin-top: 1.75rem !important; padding-bottom: 2rem; }' });
  await cap.shot(page, '7', [{ target: page.locator('[data-start]'), arrow: 'right', pad: 2 }], {
    scroll: { to: page.locator('[data-start-hint]'), block: 'end' },
  });

  // 5. The clip: Continue, the circles (Continue marks a step done), the bigger picture, "Stuck?".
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
    await rec.scene(cap.sentence(3, cap.t('player.next')), () => rec.press(next));
    await rec.scene(cap.firstSentence(4), async () => {
      await rec.press(p.locator('.zoom-hint'), { click: p.locator('[data-zoom]') });
      await rec.press(p.locator('[data-zoom-in]'));
    });
    await rec.scene(cap.sentence(4, cap.t('player.zoomClose')), () => rec.press(p.locator('[data-zoom-close]')));
    await go(6);
    await rec.scene(cap.sentence(6, cap.t('help.open')), () => rec.press(p.locator('[data-help-open]')));
  });
}
