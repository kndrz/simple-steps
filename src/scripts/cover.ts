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
import { myDevices, onProgressChange, progressStore } from '../lib/progress';
import { saidDevice } from '../lib/progress/my-device';
import { parseVariants, viewHref } from '../lib/progress/devices';
import { continueHref, lessonView, parseTicks } from '../lib/progress/state';
import { initDetour } from './detour';
import { initExplain } from './explain';
import { initOpenLink } from './open-link';

const cover = document.querySelector<HTMLElement>('[data-cover]');
if (cover) {
  const variants = parseVariants(cover.dataset.variants);
  const facts = {
    steps: variants ?? Number(cover.dataset.steps),
    ticks: parseTicks(cover.dataset.ticks),
    check: cover.hasAttribute('data-check'),
  };
  const go = cover.querySelector<HTMLAnchorElement>('[data-go]');
  // The page as built: put back first, so drawing twice (Back, another tab) gives the same result.
  const built = { href: go?.getAttribute('href') ?? '', text: go?.textContent ?? '' };
  // Finished: said above the key (or above the device question), and the key goes through the steps again.
  const done = cover.querySelector<HTMLElement>('[data-cover-done]');
  // … and changed since then: said under it, with the word that it stays finished.
  const updated = cover.querySelector<HTMLElement>('[data-cover-updated]');
  // "Not checked on a real screen yet" is for who has the steps ahead: done, they saw the screen.
  const unverified = cover.querySelector<HTMLElement>('[data-unverified-note]');
  const choices = cover.querySelector<HTMLElement>('[data-device-choices]');
  const paint = () => {
    const p = progressStore().get().lessons[cover.dataset.cover!];
    // The device they said they have counts as known: "Continue" opens the step, not this page again (my-device.ts › saidDevice).
    const lv = lessonView(p, facts, cover.dataset.device, saidDevice(myDevices().get(progressStore().activeProfile().id)));
    const { status, view } = lv;
    if (go) {
      go.href = built.href;
      go.textContent = built.text;
    }
    if (done) done.hidden = status.state !== 'finished';
    if (updated) updated.hidden = !status.updated;
    if (unverified) unverified.hidden = status.state === 'finished';
    // Under way: where they stopped; reached the end with a task skipped: that task.
    const goOn = status.state === 'end' || (status.state === 'started' && view.position > 1);
    if (go && status.state === 'finished') go.textContent = go.dataset.again ?? go.textContent;
    else if (go && status.state === 'questions') {
      // Every step done, the questions left: they are what is still to do.
      go.href = continueHref(go.dataset.base ?? '', lv);
      go.textContent = go.dataset.toCheck ?? '';
    } else if (go && goOn) {
      go.href = viewHref(go.dataset.base ?? '', view);
      go.textContent = (go.dataset.continue ?? '').replace('{n}', String(view.position));
    }
    const mine =
      view.known && view.device && p?.seenSteps.length ? choices?.querySelector<HTMLElement>(`[data-device="${view.device}"]`) : null;
    for (const here of choices?.querySelectorAll<HTMLElement>('[data-here]') ?? []) here.hidden = true;
    if (choices && mine) {
      if (choices.firstElementChild !== mine) choices.prepend(mine); // moved once: a key that moves loses the keyboard's place
      // "You were here last time" fits a lesson under way; a finished one says Done above (walkthrough round 10).
      const here = mine.querySelector<HTMLElement>('[data-here]');
      if (here) here.hidden = status.state === 'finished';
    }
  };
  paint();
  onProgressChange(paint); // another tab, or the page shown again from the browser's memory
}
initDetour();
initExplain();
initOpenLink();
