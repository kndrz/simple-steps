/**
 * "Which device do you have?", asked once (src/lib/progress/my-device.ts, src/components/DevicePicker.astro).
 * On a page that asks: when the learner already said which device they have and the lesson has
 * steps for it, the page is replaced by that device's own (its first page, or the same step on
 * it), so the question is not asked again; Back leads where they came from. Asked on purpose
 * ("Not your device? Choose another", `#choose`), or nothing kept yet: the question stays, a
 * line says the answer will be kept, and the device they press is kept for the next lessons.
 */
import { myDevices, progressStore } from '../lib/progress';
import { browserDevice, remembered } from '../lib/progress/my-device';

const list = document.querySelector<HTMLElement>('[data-device-choices]');
if (list) {
  const store = myDevices();
  const learner = progressStore().activeProfile().id;
  const reading = browserDevice(navigator.userAgent, navigator.maxTouchPoints);
  const items = [...list.querySelectorAll<HTMLElement>('li[data-device]')];
  const choices = items.map((li) => li.dataset.device ?? '');
  const mine = remembered(store.get(learner), choices, reading);
  const to = mine ? list.querySelector<HTMLAnchorElement>(`li[data-device="${mine}"] a`) : null;
  if (to && location.hash !== '#choose') {
    location.replace(to.href);
  } else {
    const remember = document.querySelector<HTMLElement>('[data-device-remember]');
    if (remember) remember.hidden = false;
    // "Not sure which one you have?": the device this page seems to be read on, when the lesson has it.
    const seems = document.querySelector<HTMLElement>('[data-device-seems]');
    const name = reading ? list.querySelector(`li[data-device="${reading}"] .choice-title`)?.textContent : null;
    if (seems && name) {
      seems.textContent = (seems.dataset.text ?? '').replace('{device}', name);
      seems.hidden = false;
    }
    // Before anything is stored the learner is only a draft, with a new id on each page: written down first.
    for (const li of items)
      li.querySelector('a')?.addEventListener('click', () => store.pick(progressStore().keepLearner(), li.dataset.device ?? ''));
  }
}
