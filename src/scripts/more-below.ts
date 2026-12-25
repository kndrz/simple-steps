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
  const main = player?.parentElement;
  if (!nav || !player || !main) return;

  // How far the bar's top edge stands above its keys while the line is off. The keys never move
  // when the line shows (the bar is stuck to the foot and grows upwards), so the plain edge is
  // always the keys' top less this, whatever height the line takes.
  let inset = 0;
  const update = () => {
    const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const bar = nav.getBoundingClientRect();
    const keys = nav.querySelector<HTMLElement>('.button')?.getBoundingClientRect();
    if (!nav.hasAttribute('data-more-below') && keys) inset = keys.top - bar.top;
    // The keys stand at the foot of the screen (stuck there): not where they wait after the step.
    const stuck = bar.bottom >= window.innerHeight - 1;
    let under = false;
    if (main.clientWidth >= TWO_COLUMNS_REM * rem && stuck) {
      // Where the keys' bar starts without the line, so the line does not keep itself on.
      const keysTop = (keys?.top ?? bar.top) - inset;
      for (const part of player.querySelectorAll<HTMLElement>(':is(.player-say, .player-body) > *')) {
        if (!part.getClientRects().length || part.closest('dialog')) continue;
        if (bottomOf(part) > keysTop + SLACK) {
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
  // A new window size or text size: at once, before the step fits itself again (player.ts starts
  // this before fit.ts, so this listener runs first). The keys' bar then has its final height when
  // fit.ts places a key just under the keys' top edge (text twice as big at 1024px: the line went
  // off a frame later, the bar shrank, and a key placed for the taller bar stood cut in two).
  window.addEventListener('resize', update);
  document.addEventListener(LAYOUT_CHANGED, update);
  // The come-back card closed, a picture loaded, a tip opened: anything that changes the step's height.
  new ResizeObserver(later).observe(player);
}
