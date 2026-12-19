/**
 * Rows of keys that keep one row at any screen size and in any language (docs/DESIGN.md, "Lesson
 * player"): the top bar (Lessons, Stuck?) and Back / Next. When the keys of a row do not fit side by
 * side, or a key's words need more lines than its height holds, the row gives up words one level at
 * a time: keys marked `data-squeeze-label="1"` keep only their icon at level 1, those marked "2" at
 * level 2 too, and `data-squeeze-arrow="2"` drops its arrow at level 2. The words stay for screen
 * readers (player.css). Measured, not guessed per language: a fork with longer words gets the same
 * one row (tests/e2e/fold.spec.ts runs a made-up language with words 40% longer).
 * When even the last level does not fit (very big text), the keys get their words back and take two
 * rows, whole: that is what the CSS does without JavaScript too.
 */
const LEVELS = 2;
/** Rows marked `data-squeeze-row="short"` give up words only on a short phone (as player.css's short-phone rules). */
const SHORT_PHONE = '(max-width: 61.99em) and (max-height: 43.75em)';

/** True when the row's keys stand side by side, none wider than its room, none taller than its own minimum height. */
function fits(row: HTMLElement): boolean {
  // Not a key: the stones a laptop shows in the top bar (`data-squeeze-skip`); they only must not overflow the row.
  const keys = [...row.children].filter(
    (el): el is HTMLElement => el instanceof HTMLElement && el.getClientRects().length > 0 && !el.hasAttribute('data-squeeze-skip'),
  );
  if (keys.length === 0) return true;
  const boxes = keys.map((k) => k.getBoundingClientRect());
  // One row: every key starts above the bottom of every other key.
  const oneRow = Math.max(...boxes.map((b) => b.top)) < Math.min(...boxes.map((b) => b.bottom)) - 1;
  const whole = keys.every((k, i) => {
    const min = Number.parseFloat(getComputedStyle(k).minHeight) || 0;
    return k.scrollWidth <= k.clientWidth + 1 && (boxes[i]?.height ?? 0) <= min + 1;
  });
  return oneRow && whole && row.scrollWidth <= row.clientWidth + 1;
}

/** Fit every row of keys on the page (call again after a resize or once the fonts are in). */
export function squeezeRows(rows: Iterable<HTMLElement> = document.querySelectorAll<HTMLElement>('[data-squeeze-row]')) {
  for (const row of rows) {
    row.removeAttribute('data-squeeze');
    if (row.dataset.squeezeRow === 'short' && !window.matchMedia(SHORT_PHONE).matches) continue;
    let level = 0;
    while (!fits(row) && level < LEVELS) {
      level++;
      row.dataset.squeeze = String(level);
    }
    if (!fits(row)) row.removeAttribute('data-squeeze');
  }
}
