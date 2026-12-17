/**
 * A lesson's cover: when the learner already began, the giant key says "Continue from step n"; the "Explain it simply" key opens its dialog;
 * the way back under "Open chatgpt.com" (src/scripts/open-link.ts) is written for the device.
 * A lesson with steps per device (src/lib/progress/devices.ts): counted over the device's own steps.
 * On its first page, which asks "Which device do you have?", the device the learner used before
 * (when their steps tell it) comes first and says "You were here last time". Nothing more: no
 * jump, nothing stored.
 */
import { progressStore } from '../lib/progress';
import { parseVariants, viewFor, viewHref } from '../lib/progress/devices';
import { initExplain } from './explain';
import { initOpenLink } from './open-link';

const cover = document.querySelector<HTMLElement>('[data-cover]');
if (cover) {
  const p = progressStore().get().lessons[cover.dataset.cover!];
  const variants = parseVariants(cover.dataset.variants);
  const view = viewFor(p, variants ?? Number(cover.dataset.steps), cover.dataset.device);
  const go = cover.querySelector<HTMLAnchorElement>('[data-go]');
  if (go && p && !p.finishedAt && !view.allSeen && view.position > 1) {
    go.href = viewHref(go.dataset.base ?? '', view);
    go.textContent = (go.dataset.continue ?? '').replace('{n}', String(view.position));
  }
  const choices = cover.querySelector<HTMLElement>('[data-device-choices]');
  const mine =
    view.known && view.device && p?.seenSteps.length ? choices?.querySelector<HTMLElement>(`[data-device="${view.device}"]`) : null;
  if (choices && mine) {
    choices.prepend(mine);
    const here = mine.querySelector<HTMLElement>('[data-here]');
    if (here) here.hidden = false;
  }
}
initExplain();
initOpenLink();
