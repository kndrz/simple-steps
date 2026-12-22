/**
 * The come-back card (src/components/Player.astro, src/lib/come-back.ts): "Doing it on this phone
 * or computer? Keep this lesson open", under the step's title. It waits hidden in the page and
 * shows until the learner presses "Got it"; from then on this device never shows it again. Its
 * "How to come back here" opens the drawing of the way back over the step, like "Not back here?
 * Show me how" under the text. Without JavaScript it stays hidden (lesson 0 teaches the same).
 */
import { clientSettings } from '../lib/progress';

/** Sent on the document when a part above the picture comes or goes, or the text size changes: the step is fitted again. */
export const LAYOUT_CHANGED = 'player:layout';

/**
 * What follows the card, in reading order: the first of these on the page takes the focus. On a
 * "Try it" step that is its task (it stands above the screen), not a part of the screen: a part
 * the screen's page has scrolled out of sight would scroll that page and cut off the one to press.
 */
const AFTER_CARD = [
  '.player-try [data-try]:not([hidden]) [data-try-ask]',
  '.player-media a[href]',
  '.player-media button',
  '.player-media input',
  '.player-body a[href]',
  '[data-did-it] input',
  '.player-nav [rel="next"]',
].join(', ');

/** localStorage: "closed" once the learner pressed "Got it" (docs/ROPA.md, the privacy page). */
export const comeBackKey = () => `${clientSettings().siteId}:come-back:v1`;

function closed(): boolean {
  try {
    return localStorage.getItem(comeBackKey()) === 'closed';
  } catch {
    return false; // storage switched off: the card shows each time, which does no harm
  }
}

export function initComeBack(root: ParentNode = document) {
  const card = root.querySelector<HTMLElement>('[data-come-back]');
  if (!card || closed()) return;
  card.hidden = false;
  // "How to come back here": the drawing of the way back on this device, over the step (src/components/WayBackHow.astro).
  const how = card.querySelector<HTMLElement>('[data-come-back-how]');
  how?.addEventListener('click', () => {
    const key = root.querySelector<HTMLElement>('[data-way-back-how-open]');
    const sheet = document.querySelector<HTMLDialogElement>('dialog.way-back-sheet');
    if (key && sheet) {
      key.click();
      // Closed: the focus comes back to this key, not to "Show me how" further down.
      sheet.addEventListener('close', () => how.focus(), { once: true });
      return;
    }
    // No dialog in this browser: the panel opens where it stands, under the step's text.
    const details = root.querySelector<HTMLDetailsElement>('details[data-way-back-how]');
    if (!details) return;
    // It waits in the step's "Help" fold (src/components/StepExtra.astro): open that first.
    const fold = details.parentElement?.closest<HTMLDetailsElement>('details[data-step-extra]');
    if (fold) fold.open = true;
    details.open = true;
    details.scrollIntoView({ block: 'start' });
    details.querySelector('summary')?.focus({ preventScroll: true });
  });
  card.querySelector('[data-come-back-close]')?.addEventListener('click', () => {
    try {
      localStorage.setItem(comeBackKey(), 'closed');
    } catch {
      /* private mode: it shows again next time */
    }
    card.hidden = true;
    // The picture takes back the room the card had (src/scripts/fit.ts).
    document.dispatchEvent(new Event(LAYOUT_CHANGED));
    // The key that had the focus is gone: the focus moves on to what follows the card, the picture
    // (or the practice screen, a link of the text, the tick). When its top is on the screen the page
    // stays where it is, so it does not jump past the start of the text.
    const next = root.querySelector<HTMLElement>(AFTER_CARD);
    const top = next?.getBoundingClientRect().top ?? -1;
    next?.focus({ preventScroll: top >= 0 && top < window.innerHeight });
  });
}
