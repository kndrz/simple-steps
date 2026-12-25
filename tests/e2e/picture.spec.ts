/**
 * The step's picture on a phone's first screen (beginner walk, round 7a; src/scripts/fit.ts ›
 * placePicture). The picture the step's numbers point at stood after all of the step's lines: lesson
 * 0 step 1 showed a 30px strip of it above Back / Next, lesson 24 step 2 its top half with the marked
 * button under the keys, lesson 6 step 2 only after Copy, Open and lines 3 and 4. Now it stands right
 * after the step's words (before the Do block) or under the title, whole above Back / Next, with its
 * zoom key, the first line of the step's words and the Do block's amber key whole above them too.
 * As a learner first sees the step (the come-back card open) and once the card is closed.
 */
import { expect, test } from '@playwright/test';
import { config } from './helpers';

const STEPS = ['lessons/00-how-to-use/1/', 'lessons/24-take-photo/2/', 'lessons/06-letter-photo/2/'];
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
