/**
 * The come-back card (src/components/Player.astro, src/lib/come-back.ts): "Doing it on this phone
 * or computer? Keep this lesson open". It waits hidden in the page and shows until the learner
 * presses "Got it"; from then on this device never shows it again. Without JavaScript it stays
 * hidden (lesson 0 teaches the same).
 */
import { clientSettings } from '../lib/progress';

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
  card.querySelector('[data-come-back-close]')?.addEventListener('click', () => {
    try {
      localStorage.setItem(comeBackKey(), 'closed');
    } catch {
      /* private mode: it shows again next time */
    }
    card.hidden = true;
    // The key that had the focus is gone: the focus moves on to what follows, the tick.
    root.querySelector<HTMLElement>('[data-did-it] input, .player-nav [rel="next"]')?.focus();
  });
}
