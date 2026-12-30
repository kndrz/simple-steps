/**
 * The start flow's first question, "What will you learn on?" (/start/, decision 014): the kind
 * pressed (a phone or a computer) is kept on this device, per learner, beside the devices a lesson
 * asked about (src/lib/progress/my-device.ts), so a lesson's "Which device do you have?" shows that
 * kind first. Only the kind: the level and the topic stay in the address. Without JavaScript nothing
 * is kept and the links lead on as before.
 */
import { myDevices, progressStore } from '../lib/progress';

for (const key of document.querySelectorAll<HTMLAnchorElement>('[data-start-flow="1"] [data-answer]')) {
  key.addEventListener('click', () => {
    // Before anything is stored the learner is only a draft, with a new id on each page: written down first.
    myDevices().sayKind(progressStore().keepLearner(), key.dataset.answer ?? '');
  });
}
