/**
 * "Which device do you have?", asked once (src/lib/progress/my-device.ts, src/components/DevicePicker.astro).
 * On a page that asks: when the learner already said which device they have and the lesson has
 * steps for it, the page is replaced by that device's own (its first page, or the same step on
 * it), so the question is not asked again; Back leads where they came from. Asked on purpose
 * ("Not your device? Choose another", `#choose`), or nothing kept yet: the question stays, a
 * line says the answer will be kept, and the device they press is kept for the next lessons.
 * Progress from before this was kept tells the device too (fromProgress). The kind said at the
 * start (/start/ question 1) puts that kind's devices first, the others one press away (pickOrder). Until this runs,
 * DeviceWait.astro (public/device-wait.js) keeps the question out of sight when a device is kept (`device-wait`).
 */
import { pageData } from '../lib/client/ui';
import { myDevices, progressStore } from '../lib/progress';
import type { Variants } from '../lib/progress/devices';
import { browserDevice, fromProgress, kindOf, pickOrder, remembered } from '../lib/progress/my-device';
import { cameBackHere } from './detour';

const list = document.querySelector<HTMLElement>('[data-device-choices]');
if (list) {
  const store = myDevices();
  const progress = progressStore();
  const learner = progress.activeProfile().id;
  // Asked before this question was kept: the device their progress tells, for a kind nothing is kept for.
  const before = fromProgress(progress.get().lessons, pageData<Record<string, Variants>>('device-variants'));
  if (before.phone || before.computer) store.fill(learner, before);
  const reading = browserDevice(navigator.userAgent, navigator.maxTouchPoints);
  const items = [...list.querySelectorAll<HTMLElement>('li[data-device]')];
  const choices = items.map((li) => li.dataset.device ?? '');
  const mine = remembered(store.get(learner), choices, reading);
  const to = mine ? list.querySelector<HTMLAnchorElement>(`li[data-device="${mine}"] a`) : null;
  // Back here by a detour's key back ("Stuck?" → the screenshot lesson → back): the learner stays
  // on the step they left, which says they are back; they pick there.
  if (to && location.hash !== '#choose' && !cameBackHere()) {
    location.replace(to.href);
  } else {
    document.documentElement.classList.remove('device-wait');
    const remember = document.querySelector<HTMLElement>('[data-device-remember]');
    if (remember) remember.hidden = false;
    // "Not sure which one you have?": the device this page seems to be read on, when the lesson has it.
    const seems = document.querySelector<HTMLElement>('[data-device-seems]');
    const name = reading ? list.querySelector(`li[data-device="${reading}"] .choice-title`)?.textContent : null;
    if (seems && name) {
      seems.textContent = (seems.dataset.text ?? '').replace('{device}', name);
      seems.hidden = false;
    }
    // A lesson for computers only, read on a phone or tablet (the 320 × 568 walk: lessons 57, 89,
    // 103 and 105 showed the computers alone, no Next and no word why): it says so, with a way to
    // the lessons and to the lesson that does it on a phone when there is one (DevicePicker.astro).
    const computerOnly = document.querySelector<HTMLElement>('[data-computer-only]');
    if (computerOnly && (reading === 'android' || reading === 'iphone')) computerOnly.hidden = false;
    // Said at the start "a phone" (or "a computer"): a lesson for both shows that kind's devices,
    // the one this page is read on first, and the others behind "Show computers too" (first-visit
    // review 2). Not when asked again on purpose (#choose): then every device, as before.
    const order = pickOrder(choices, location.hash === '#choose' ? undefined : store.get(learner).kind, reading);
    const more = document.querySelector<HTMLElement>('[data-device-more]');
    if (order.later.length && more) {
      for (const device of [...order.shown].reverse()) {
        const li = items.find((x) => x.dataset.device === device);
        if (li && list.firstElementChild !== li) list.prepend(li);
      }
      const later = items.filter((li) => order.later.includes(li.dataset.device ?? ''));
      for (const li of later) li.hidden = true;
      more.hidden = false;
      const key = more.querySelector('button');
      if (key && kindOf(order.later[0] ?? '') === 'phone') key.textContent = key.dataset.phones ?? key.textContent;
      key?.addEventListener('click', () => {
        for (const li of later) li.hidden = false;
        more.hidden = true;
        later[0]?.querySelector('a')?.focus();
      });
    }
    // Before anything is stored the learner is only a draft, with a new id on each page: written down first.
    for (const li of items)
      li.querySelector('a')?.addEventListener('click', () => store.pick(progressStore().keepLearner(), li.dataset.device ?? ''));
  }
}
