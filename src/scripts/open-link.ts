/**
 * The way back (src/components/WayBack.astro, WayBackHow.astro, src/lib/come-back.ts): its words
 * differ by device. A page whose address has the device already says that device's way; on any
 * other page this shows the words for the browser's own device (from its name for itself) and
 * hides the others: the tabs key on Android, More then All Tabs on an iPhone, the lesson's tab on
 * a computer. Nothing is stored or sent. Without JavaScript the words for any device stay, and the
 * "Show me how" panel shows every device.
 *
 * On a step with the "Open …" key the key is the amber one until the learner presses it: then the
 * main key ("I did it, next") takes the amber back (docs/DESIGN.md, "The marker").
 */
import type { BackFamily } from '../lib/open-link';

/** The device a browser says it runs on: an iPad (tabs at the top, like a computer) counts as a computer. */
export function familyOf(userAgent: string): BackFamily {
  if (/Android/i.test(userAgent)) return 'android';
  if (/iPhone|iPod/.test(userAgent)) return 'iphone';
  return 'computer';
}

/** Show the words of `family` in every way back that does not know its device yet. */
export function showWayBack(root: ParentNode, family: BackFamily) {
  for (const line of root.querySelectorAll<HTMLElement>('[data-way-back]:not([data-family])')) {
    // The short line under a step's title names the tab only: it has no device's words.
    if (line.hasAttribute('data-short')) continue;
    for (const words of line.querySelectorAll<HTMLElement>(':scope > [data-for]')) words.hidden = words.dataset.for !== family;
    // A line with nothing for this device stays out of sight.
    line.hidden = !line.querySelector(':scope > [data-for]:not([hidden])');
  }
  for (const panel of root.querySelectorAll<HTMLElement>('[data-way-back-panel]')) {
    const ways = [...panel.querySelectorAll<HTMLElement>('.way-back-device[data-for]')];
    if (!ways.some((w) => w.dataset.for === family)) continue;
    for (const way of ways) {
      way.hidden = way.dataset.for !== family;
      // One device left: its name as a heading over the only way says nothing new.
      way.removeAttribute('aria-labelledby');
      way.querySelector<HTMLElement>('.way-back-device-name')?.setAttribute('hidden', '');
    }
  }
}

export function initOpenLink(root: ParentNode = document, userAgent = navigator.userAgent) {
  showWayBack(root, familyOf(userAgent));
  // The Open key leads until it is pressed; then "I did it, next" is the key to press.
  const key = root.querySelector<HTMLElement>('[data-open]');
  const next = root.querySelector<HTMLElement>('.player-nav [data-open-first]');
  if (!key || !next) return;
  key.addEventListener('click', () => {
    next.classList.remove('button-secondary');
    key.classList.add('button-secondary');
    delete next.dataset.openFirst;
  });
}
