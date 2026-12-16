/**
 * Learners ("profiles") as the pages show them. A learner nobody named yet has only the
 * default picture as a label. Names and pictures never leave this browser.
 */
import { $, must } from '../lib/client/ui';
import { pictureName } from '../lib/pictures';
import { clientSettings, type ProgressStore } from '../lib/progress';
import type { Profile } from '../lib/progress/types';

/** The label a learner gets before anyone names them (src/lib/progress/local.ts). */
const DEFAULT_LABEL = '\u{1F642}';

/** The name of the learner's picture (src/lib/pictures.ts); old profiles stored an emoji. */
export const pictureOf = (p: Profile) => pictureName(p.emoji);

export function nameOf(p: Profile): string | null {
  const label = p.label.trim();
  // No name typed: the picture stood in for it (its name, or the emoji of older profiles).
  return label && label !== DEFAULT_LABEL && label !== p.emoji && label !== pictureOf(p) ? label : null;
}

/**
 * Draw the learner's picture into `slot`: a copy of its drawing from the page's template
 * (src/components/LearnerPictures.astro). Nodes, not HTML text, so Trusted Types stay happy.
 */
export function showPicture(slot: HTMLElement, p: Profile) {
  const template = document.querySelector<HTMLTemplateElement>('template[data-learner-pictures]');
  const drawing = template?.content.querySelector(`[data-picture="${pictureOf(p)}"]`);
  slot.replaceChildren(...(drawing ? [drawing.cloneNode(true)] : []));
}

/**
 * Tiles for every learner on this device; a press makes that learner the active one.
 * `showCurrent` marks who is learning now (not on the home question, where that is what we ask).
 */
export function renderTiles(list: HTMLElement, store: ProgressStore, onPick: (p: Profile) => void, showCurrent = true) {
  const template = list.parentElement?.querySelector<HTMLTemplateElement>('template[data-who-tile]');
  if (!template) return;
  const active = store.activeProfile().id;
  const many = store.listProfiles().length > 1;
  list.replaceChildren();
  for (const profile of store.listProfiles()) {
    const item = must(template.content.firstElementChild, 'the learner tile in its template').cloneNode(true) as HTMLElement;
    showPicture($('[data-learner-picture]', item), profile);
    $('[data-name]', item).textContent = nameOf(profile) ?? list.dataset.unnamed ?? '';
    $<HTMLElement>('[data-now]', item).hidden = !(showCurrent && many && profile.id === active);
    $('button', item).addEventListener('click', () => {
      store.setActiveProfile(profile.id);
      markAsked();
      onPick(profile);
    });
    list.append(item);
  }
}

// "Who is learning?" is asked once per browser session on a shared device.
const askedKey = () => `${clientSettings().siteId}:who-asked`;

export function wasAsked(): boolean {
  try {
    return sessionStorage.getItem(askedKey()) === '1';
  } catch {
    return true;
  }
}

export function markAsked() {
  try {
    sessionStorage.setItem(askedKey(), '1');
  } catch {
    /* private mode: ask again next time */
  }
}
