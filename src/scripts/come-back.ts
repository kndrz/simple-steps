/**
 * The come-back card (src/components/ComeBack.astro, src/lib/come-back.ts): "Keep this lesson open,
 * then come back here.", under the step's title (on a "Try it" step after the
 * practice, before the step's words). player.css shows it from the first paint (no jump when it
 * appears), then this script alone decides, and it shows until the learner presses "Got it"; from then on this device never shows it again. Its
 * "How to come back here" opens the drawing of the way back over the step, like "Not back here?
 * Show me how" under the text. Without JavaScript it stays hidden (lesson 0 teaches the same).
 */
import { clientSettings } from '../lib/progress';
import { pathOf } from './open-link';

/** Sent on the document when a part above the picture comes or goes, or the text size changes: the step is fitted again. */
export const LAYOUT_CHANGED = 'player:layout';

/**
 * What follows the card, in reading order: the first of these after it on the page takes the focus
 * (the picture's key, a link of the step's text, the tick, Next).
 */
const AFTER_CARD = [
  '.player-media a[href]',
  '.player-media button',
  '.player-media input',
  '.player-body a[href]',
  '.player-say a[href]',
  '.player-say button',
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

export function initComeBack(root: ParentNode = document, userAgent = navigator.userAgent) {
  // From here on this script alone decides whether the card shows: player.css stops showing it
  // before the first paint, so a card any return below leaves hidden is hidden, out of the
  // screen reader's tree and the tab order. Set before card.hidden = false, in the same task: no paint between.
  document.documentElement.dataset.comeBackReady = '';
  const card = root.querySelector<HTMLElement>('[data-come-back]');
  if (!card || closed()) return;
  // A task done on a phone, read on a computer (walkthrough round 10, lesson 4 step 4): the lesson
  // stays open on the computer by itself, and "Do this on your phone" says what to do. An iPad does
  // the task itself, as an iPhone does ("iPhone or iPad": pathOf).
  if (card.hasAttribute('data-phone-task') && pathOf(userAgent) === 'computer') return;
  // A step of one device's own path, read on a browser that follows another's (the 2026-12-25 walk:
  // lessons 23 and 25 showed it to a phone on the Windows steps, to a laptop on the Android ones):
  // the task is done on that device, and the lesson stays open on this one by itself.
  if (card.dataset.path !== undefined && card.dataset.path !== pathOf(userAgent)) return;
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
    // player.css keeps an unclosed card in the page from the first paint (public/frame-guard.js).
    document.documentElement.dataset.comeBackClosed = '';
    card.hidden = true;
    // The picture takes back the room the card had (src/scripts/fit.ts).
    document.dispatchEvent(new Event(LAYOUT_CHANGED));
    // The key that had the focus is gone: the focus moves on to what follows the card, the picture
    // (or a link of the text, the tick). When its top is on the screen the page stays where it is,
    // so it does not jump past the start of the text. On a Try it step the step's words follow the
    // card: they take the focus themselves, read from their start (nothing to press there).
    // A step done on a phone has "Do this on your phone" first (src/components/WayBack.astro,
    // phoneFirst): shown (a computer), it takes the focus; hidden (a phone), the words do.
    let after = card.nextElementSibling;
    while (after instanceof HTMLElement && after.hidden) after = after.nextElementSibling;
    const words = after instanceof HTMLElement && after.matches('.step-text, .way-back-phone') ? after : undefined;
    words?.setAttribute('tabindex', '-1');
    const next =
      words ??
      [...root.querySelectorAll<HTMLElement>(AFTER_CARD)].find((el) => card.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
    const top = next?.getBoundingClientRect().top ?? -1;
    next?.focus({ preventScroll: top >= 0 && top < window.innerHeight });
  });
}
