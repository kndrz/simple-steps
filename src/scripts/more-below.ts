/**
 * "More below: scroll down" over Back / Next on a laptop, while the step's words run on under
 * them (walk round 11, P1: lesson 38 step 2 at 1366 × 768 ended at a comma, and the way back,
 * line 4, waited unseen under the keys; nothing said there was more). On a laptop the words
 * stand in a column beside the picture, so a cut line looks like the end of the step. A phone
 * fits its first screen itself (src/scripts/fit.ts) and is scrolled by habit: not there.
 *
 * The line is the keys' bar's own `::before` (`data-more` holds the words, player.css), so it adds
 * no key or row to Back / Next, and screen readers, which read the whole step, skip it.
 */
import { LAYOUT_CHANGED } from './come-back';

/** The words' column beside the picture: the room player.css's container query gives two columns. */
const TWO_COLUMNS_REM = 45.6;
/** A line ending less than this under the keys' top edge is not hidden (rounding, a descender). */
const SLACK = 4;

export function initMoreBelow() {
  const nav = document.querySelector<HTMLElement>('.player-nav[data-more]');
  const player = nav?.closest<HTMLElement>('.player');
  const main = player?.parentElement;
  if (!nav || !player || !main) return;

  const update = () => {
    const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const bar = nav.getBoundingClientRect();
    // The keys stand at the foot of the screen (stuck there): not where they wait after the step.
    const stuck = bar.bottom >= window.innerHeight - 1;
    let under = false;
    if (main.clientWidth >= TWO_COLUMNS_REM * rem && stuck) {
      // Where the keys start without the line, so the line does not keep itself on.
      const line = nav.hasAttribute('data-more-below') ? Number.parseFloat(getComputedStyle(nav, '::before').height) || 0 : 0;
      const keysTop = bar.top + line;
      for (const part of player.querySelectorAll<HTMLElement>(':is(.player-say, .player-body) > *')) {
        if (!part.getClientRects().length || part.closest('dialog')) continue;
        if (part.getBoundingClientRect().bottom > keysTop + SLACK) {
          under = true;
          break;
        }
      }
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
  window.addEventListener('resize', later);
  document.addEventListener(LAYOUT_CHANGED, later);
  // The come-back card closed, a picture loaded, a tip opened: anything that changes the step's height.
  new ResizeObserver(later).observe(player);
}
