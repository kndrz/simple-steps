/**
 * "More below: scroll down" over Back / Next, while part of the step waits unseen under them. The
 * line is the keys' bar's own `::before` (`data-more` holds the words, player.css), so it adds no
 * key or row to Back / Next, and screen readers, which read the whole step, skip it. The bar is
 * stuck to the foot and grows upwards: the keys never move when it shows.
 * - Laptop: while the step's words run on under the keys (walk round 11, P1: lesson 38 step 2 at
 *   1366 × 768 ended at a comma, and the way back, line 4, waited unseen under the keys; nothing said
 *   there was more). The words stand in a column beside the picture, so a cut line looks like the
 *   end of the step. Also while the column beside the words (an example chat, a practice box) runs on
 *   past the screen's foot.
 * - Phone: on any step (not a Try it step) while a part of it waits under the keys, wholly or cut,
 *   as the step opens: its words, Copy and Open with lines 3 and 4 and the cookie line, its warning,
 *   its picture (walkthrough round 19, P1: lesson 40 step 3 at 360 × 740 ended at Copy, the Open key
 *   and lines 3 and 4 unseen under the keys; the 320 × 568 walk: about 60 settings steps, lessons 27,
 *   33, 36, 12 step 7, ran on under the keys with nothing to say so). Shown with the page at its top, it goes once
 *   those parts are scrolled into sight, and comes back only at the top again; after Copy, which
 *   scrolls them into sight itself (fit.ts › showAboveKeys), it stays off. src/scripts/fit.ts
 *   decides it and makes room for it (`data-more-first`), so it covers no key in sight; on a phone it
 *   says the shorter words (`data-more-short`). The same on a phone's step whose picture stands
 *   under the title, before the words, while the words run on under the keys (PR 292 review), and
 *   on a step whose example chat runs on under them (PR 292 re-walk, lesson 5 step 1).
 */
import { LAYOUT_CHANGED } from './come-back';

/** A phone, as player.css (a window around the marks instead of the whole picture): tablets and laptops keep the page's order. */
export const PHONE = '(max-width: 39.99em)';
/** A line ending less than this under the keys' top edge is not hidden (rounding, a descender). */
export const SLACK = 4;
/**
 * A phone's step: the parts whose waiting under the keys "More below" says. The step's words and
 * what follows them (Copy, the Open key, the warning, the detour key), line 3, line 4 and the cookie
 * line of the Open key, the step's picture wherever fit.ts placed it, and the way back from an app
 * after the words (the 320 × 568 walk: on a step without the Open key the words ran on under the
 * keys unsaid). Not on a Try it step.
 */
const PHONE_PARTS = ['.player-say > :not(.open-site)', '.player-say > .open-site > *', '[data-fit-media]', '.player-body > .way-back'].join(
  ', ',
);

/**
 * A phone's step with an example chat (and the picture under it): the example, when it runs on
 * under the keys (PR 292 re-walk: lesson 5 step 1 at 320 × 568, its chat ~900px under Back / Next
 * with nothing to say so, and the answer it shows unseen).
 */
const EXAMPLE = '.player-media > :is(.example, .player-figure-example)';
/**
 * A phone's read step with answer cards to compare (`compare:`): a card, when it waits under the
 * keys (follow-up of PR 292: at 360px the cards stood under Back / Next with nothing to say so).
 */
const COMPARE = '.player-media > .compare > .compare-item';

/** Whether a phone's step has one of the parts above (PHONE_PARTS, EXAMPLE, COMPARE) ending under `edge` (px from the window's top). */
export function phonePartsUnder(edge: number): boolean {
  // A Try it step: its Open key moves into the practice's box once the practice is done (way-back.spec.ts).
  if (document.querySelector('.player-try')) return false;
  return [...document.querySelectorAll<HTMLElement>(`${PHONE_PARTS}, ${EXAMPLE}, ${COMPARE}`)].some(
    // A part read by screen readers only (1px, clipped) is not one in sight.
    (part) =>
      part.getClientRects().length > 0 && part.getBoundingClientRect().height > 1 && part.getBoundingClientRect().bottom > edge + SLACK,
  );
}

/**
 * Where a part of the step ends, for the line. The cookie line that a laptop's tight Open block put
 * after lines 3 and 4 (src/scripts/fit.ts, `is-open-tight`) may wait under the keys unsaid: shown
 * for it alone, the line covered line 4, which stood above the keys (1366 × 768, lesson 30 step 2).
 */
function bottomOf(part: HTMLElement): number {
  if (!part.matches('.player.is-open-tight .open-site')) return part.getBoundingClientRect().bottom;
  const rest = [...part.children].filter((child) => !child.matches('.open-cookies') && child.getClientRects().length);
  return Math.max(part.getBoundingClientRect().top, ...rest.map((child) => child.getBoundingClientRect().bottom));
}

export function initMoreBelow() {
  const nav = document.querySelector<HTMLElement>('.player-nav[data-more]');
  const player = nav?.closest<HTMLElement>('.player');
  if (!nav || !player) return;

  // How far the bar's top edge stands above its keys while the line is off. The keys never move
  // when the line shows (the bar is stuck to the foot and grows upwards), so the plain edge is
  // always the keys' top less this, whatever height the line takes.
  let inset = 0;
  const update = () => {
    const bar = nav.getBoundingClientRect();
    const keys = nav.querySelector<HTMLElement>('.button')?.getBoundingClientRect();
    if (!nav.hasAttribute('data-more-below') && keys) inset = keys.top - bar.top;
    // The keys stand at the foot of the screen (stuck there): not where they wait after the step.
    const stuck = bar.bottom >= window.innerHeight - 1;
    let under = false;
    if (window.matchMedia(PHONE).matches) {
      if (!nav.hasAttribute('data-more-first')) return nav.removeAttribute('data-more-below');
      // A phone's Open step (fit.ts made room for the line): on at the page's top, then until the
      // parts it speaks of are in sight.
      const shown = nav.hasAttribute('data-more-below');
      under = stuck && phonePartsUnder((keys?.top ?? bar.top) - inset) && (shown || window.scrollY < 1);
    } else if (stuck) {
      // Where the keys' bar starts without the line, so the line does not keep itself on.
      const keysTop = (keys?.top ?? bar.top) - inset;
      for (const part of player.querySelectorAll<HTMLElement>(':is(.player-say, .player-body) > *')) {
        if (!part.getClientRects().length || part.closest('dialog')) continue;
        if (bottomOf(part) > keysTop + SLACK) {
          under = true;
          break;
        }
      }
      // The column beside the words (an example chat, a practice box) runs on past the screen's foot,
      // beside the keys, not under them (PR 292 review: lesson 6 step 1 at 1366 × 768, its example
      // of the very question the step asks cut mid-list, the words' column short and looking done).
      // In one column the media scrolls under the keys too. Read the grid's resolved tracks.
      const twoColumns = getComputedStyle(player).gridTemplateColumns.split(' ').length > 1;
      const mediaEdge = twoColumns ? window.innerHeight : keysTop;
      for (const part of player.querySelectorAll<HTMLElement>('.player-media > *'))
        if (part.getClientRects().length && part.getBoundingClientRect().bottom > mediaEdge + SLACK) under = true;
    }
    nav.toggleAttribute('data-more-below', under);
  };

  let queued = false;
  const later = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      update();
    });
  };
  update();
  void document.fonts?.ready.then(later);
  window.addEventListener('scroll', later, { passive: true });
  // A new window size or text size: at once, before the step fits itself again (player.ts starts
  // this before fit.ts, so this listener runs first). The keys' bar then has its final height when
  // fit.ts places a key just under the keys' top edge (text twice as big at 1024px: the line went
  // off a frame later, the bar shrank, and a key placed for the taller bar stood cut in two).
  window.addEventListener('resize', update);
  document.addEventListener(LAYOUT_CHANGED, update);
  // The come-back card closed, a picture loaded, a tip opened: anything that changes the step's height.
  new ResizeObserver(later).observe(player);
}
