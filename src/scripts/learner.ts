/**
 * Learners ("profiles") as the pages show them. A learner nobody named yet has only the
 * default picture as a label. Names and pictures never leave this browser.
 */
import { $, must } from '../lib/client/ui';
import { DEFAULT_PICTURE, pictureName } from '../lib/pictures';
import { clientSettings, type ProgressStore } from '../lib/progress';
import type { Profile } from '../lib/progress/types';

/** The name of the learner's picture (src/lib/pictures.ts); old profiles stored an emoji. */
export const pictureOf = (p: Profile) => pictureName(p.emoji);

export function nameOf(p: Profile): string | null {
  const label = p.label.trim();
  // No name typed: the picture's name stands in for it (src/lib/progress/local.ts › migratePictures).
  return label && label !== DEFAULT_PICTURE && label !== p.emoji && label !== pictureOf(p) ? label : null;
}

/**
 * What a tile or a key calls the learner: their name, else their picture's name ("Cat", from the
 * list's `data-picture-names`), else "No name".
 */
export function labelOf(p: Profile, list: HTMLElement): string {
  const named = nameOf(p);
  if (named) return named;
  let pictures: Record<string, string> = {};
  try {
    pictures = JSON.parse(list.dataset.pictureNames ?? '{}');
  } catch {
    /* no names: "No name" */
  }
  return pictures[pictureOf(p)] ?? list.dataset.unnamed ?? '';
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
    $('[data-name]', item).textContent = labelOf(profile, list);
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
