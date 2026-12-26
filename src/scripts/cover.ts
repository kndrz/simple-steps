/**
 * A lesson's cover: when the learner already began, the giant key says "Continue from step n" (after
 * the end with a task skipped: that task, src/lib/progress/state.ts; every step done with the
 * questions left: "Answer the questions"); the "Explain it simply" key opens its dialog;
 * the way back under "Open chatgpt.com" (src/scripts/open-link.ts) is written for the device.
 * A lesson with steps per device (src/lib/progress/devices.ts): counted over the device's own steps.
 * On its first page, which asks "Which device do you have?", the device the learner used before
 * (when their steps tell it) comes first and says "You were here last time". Nothing more: no
 * jump, nothing stored.
 */
import { progressStore } from '../lib/progress';
import { parseVariants, viewHref } from '../lib/progress/devices';
import { continueHref, lessonView, parseTicks } from '../lib/progress/state';
import { initDetour } from './detour';
import { initExplain } from './explain';
import { initOpenLink } from './open-link';

const cover = document.querySelector<HTMLElement>('[data-cover]');
if (cover) {
  const p = progressStore().get().lessons[cover.dataset.cover!];
  const variants = parseVariants(cover.dataset.variants);
  const facts = {
    steps: variants ?? Number(cover.dataset.steps),
    ticks: parseTicks(cover.dataset.ticks),
    check: cover.hasAttribute('data-check'),
  };
  const lv = lessonView(p, facts, cover.dataset.device);
  const { status, view } = lv;
  const go = cover.querySelector<HTMLAnchorElement>('[data-go]');
  // Under way: where they stopped; reached the end with a task skipped: that task.
  const goOn = status.state === 'end' || (status.state === 'started' && !view.allSeen && view.position > 1);
  if (status.state === 'finished') {
    // Finished: said above the key (or above the device question), and the key goes through the
    // steps again from the start.
    const done = cover.querySelector<HTMLElement>('[data-cover-done]');
    if (done) done.hidden = false;
    // "Not checked on a real screen yet" is for who has the steps ahead: done, they saw the screen.
    const unverified = cover.querySelector<HTMLElement>('[data-unverified-note]');
    if (unverified) unverified.hidden = true;
    if (go) go.textContent = go.dataset.again ?? go.textContent;
  } else if (go && status.state === 'questions') {
    // Every step done, the questions left: they are what is still to do.
    go.href = continueHref(go.dataset.base ?? '', lv);
    go.textContent = go.dataset.toCheck ?? '';
  } else if (go && goOn) {
    go.href = viewHref(go.dataset.base ?? '', view);
    go.textContent = (go.dataset.continue ?? '').replace('{n}', String(view.position));
  }
  const choices = cover.querySelector<HTMLElement>('[data-device-choices]');
  const mine =
    view.known && view.device && p?.seenSteps.length ? choices?.querySelector<HTMLElement>(`[data-device="${view.device}"]`) : null;
  if (choices && mine) {
    choices.prepend(mine);
    // "You were here last time" fits a lesson under way; a finished one says Done above (walkthrough round 10).
    const here = mine.querySelector<HTMLElement>('[data-here]');
    if (here) here.hidden = status.state === 'finished';
  }
}
initDetour();
initExplain();
initOpenLink();
