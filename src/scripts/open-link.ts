/**
 * The way back (src/components/WayBack.astro, WayBackHow.astro, src/lib/come-back.ts): its words
 * differ by device, and on a phone by browser (src/lib/open-link.ts › BROWSER_WAYS). A page whose
 * address has the device already says that device's way; on any other page this shows the words
 * for the browser's own device (from its name for itself) and hides the others: the tabs key on
 * Android, More then All Tabs in Safari on an iPhone, the lesson's tab on a computer. Then, on
 * either page, a browser with its own words gets them: Chrome, Firefox or Edge on an iPhone (the
 * tabs key at the bottom), Samsung Internet. Nothing is stored or sent. Without JavaScript the
 * words for any device stay, and the "Show me how" panel shows every device and browser.
 *
 * On a step with the "Open …" key the key is the amber one until the learner presses it: then the
 * main key ("I did it, next") takes the amber back (docs/DESIGN.md, "The marker").
 */
import { type BackFamily, type BackWay, familyOfWay } from '../lib/open-link';
import { browserDevice } from '../lib/progress/my-device';

/** The device a browser says it runs on: an iPad (tabs at the top, like a computer) counts as a computer. */
export function familyOf(userAgent: string): BackFamily {
  if (/Android/i.test(userAgent)) return 'android';
  if (/iPhone|iPod/.test(userAgent)) return 'iphone';
  return 'computer';
}

/**
 * Whose steps a browser follows in a lesson that asks the device first (src/components/DevicePicker.astro):
 * an Android's, an iPhone's or a computer's (`/windows/`, `/mac/` …, one way back). An iPad follows
 * the iPhone's, which the question calls "iPhone or iPad": it says it is a Mac, its touch screen tells
 * it apart, as an Android tablet asking for the desktop site (it says Linux) does: browserDevice
 * (src/lib/progress/my-device.ts), the one reading of it. public/frame-guard.js tells the same.
 */
export function pathOf(userAgent: string, touchPoints = typeof navigator === 'undefined' ? 0 : navigator.maxTouchPoints): BackFamily {
  // An Android tablet asking for the desktop site says Linux: its touch screen tells it too (browserDevice).
  const device = browserDevice(userAgent, touchPoints);
  return device === 'android' || device === 'iphone' ? device : 'computer';
}

/**
 * The words for this browser (src/lib/open-link.ts › BROWSER_WAYS): Chrome (CriOS), Firefox (FxiOS)
 * and Edge (EdgiOS) on an iPhone, Samsung Internet (SamsungBrowser) on Android have their own;
 * any other browser gets its device's (Safari's on an iPhone, Chrome's on Android).
 */
export function wayOf(userAgent: string): BackWay {
  const family = familyOf(userAgent);
  if (family === 'iphone' && /\b(?:CriOS|FxiOS|EdgiOS)\//.test(userAgent)) return 'iphoneOther';
  if (family === 'android' && /\bSamsungBrowser\//.test(userAgent)) return 'androidSamsung';
  return family;
}

/**
 * Of the ways in `items` (their `data-for`), the one to show for a browser with way `way`: its own
 * when there is one for the device they are written for (`device`), else that device's usual one.
 */
function pick(items: HTMLElement[], device: BackFamily, way: BackWay): string {
  const own = familyOfWay(way) === device && items.some((el) => el.dataset.for === way);
  return own ? way : device;
}

/** Add the line `id` to the description of the keys described by it (`on`), or take it out. */
function describe(root: ParentNode, id: string, on: boolean) {
  for (const key of root.querySelectorAll<HTMLElement>(`[aria-describedby~="${id}"], [data-described-by~="${id}"]`)) {
    key.dataset.describedBy ??= key.getAttribute('aria-describedby') ?? '';
    const ids = key.dataset.describedBy.split(' ').filter((one) => one && (on || one !== id));
    if (ids.length) key.setAttribute('aria-describedby', ids.join(' '));
    else key.removeAttribute('aria-describedby');
  }
}

/**
 * Show the words of the browser's way (`way`, on a device `family`) in every way back: a line or a
 * panel that does not know its device yet takes `family`'s; one written for a device (its page's
 * address has it) keeps it. Either way, a browser with words of its own gets them. A task done on a
 * phone (`data-phone-task`) goes by whose steps the browser follows (`path`, pathOf): an iPad does it
 * itself, as an iPhone does, where its tabs (at the top) are a computer's.
 */
export function showWayBack(root: ParentNode, family: BackFamily, way: BackWay = family, path: BackFamily = family) {
  for (const line of root.querySelectorAll<HTMLElement>('[data-way-back]')) {
    const words = [...line.querySelectorAll<HTMLElement>(':scope > [data-for]')];
    // A phone task's line, and the buttons of the device in hand in "Stuck?" (`data-in-hand`: how to
    // take the screenshot and add it to the AI app), go by whose steps the browser follows (`path`):
    // an iPad's are an iPhone's, not the keyboard keys of a computer, whose tabs it shares.
    const byPath = line.dataset.phoneTask !== undefined || line.dataset.inHand !== undefined;
    const device = (line.dataset.family as BackFamily | undefined) ?? (byPath ? path : family);
    const shown = pick(words, device, way);
    for (const w of words) w.hidden = w.dataset.for !== shown;
    // The short line under a step's title names the tab on every device (a phone's key to it only
    // on a phone); any other line with nothing for this device stays out of sight.
    if (!line.hasAttribute('data-short')) line.hidden = !line.querySelector(':scope > [data-for]:not([hidden])');
    // A line out of sight describes nothing: referred to by its id, a screen reader would still read
    // it (review of the player round: on a computer the Open key of a phone-only step read every
    // phone's way to its tabs).
    if (line.id) describe(root, line.id, !line.hidden);
  }
  // A step written for a browser too (`browsers:`, src/components/Player.astro): its text, picture
  // and tip for the browser shown, the step's own (its device's usual browser) for any other.
  const versions = [...root.querySelectorAll<HTMLElement>('[data-step-way]')];
  for (const device of new Set(versions.map((v) => v.dataset.family as BackFamily))) {
    const mine = versions.filter((v) => v.dataset.family === device);
    const own = familyOfWay(way) === device && mine.some((v) => v.dataset.stepWay === way);
    for (const v of mine) v.hidden = v.dataset.stepWay !== (own ? way : device);
  }
  // A task in a phone's app, read on a computer (walkthrough round 10, lesson 4 step 4): the way
  // between a computer's tabs has nothing to do with it.
  // Its <details> may already be a key opening a sheet (src/scripts/explain.ts), with the same class and mark.
  for (const how of root.querySelectorAll<HTMLElement>('.way-back-how[data-phone-task]')) how.hidden = path === 'computer';
  // "Stuck?" on such a task (walkthrough round 17, lesson 24): the screen to show the AI is the
  // phone's, which a computer cannot photograph, so a computer asks the AI in words about the phone
  // (`words`); a phone keeps its own route (`here`: the screenshot, or before the screenshot lesson
  // the question in words), and so does an iPad, which does the task itself (`path`) (src/components/HelpPanel.astro).
  for (const route of root.querySelectorAll<HTMLElement>('[data-help-way]')) {
    route.hidden = (route.dataset.helpWay === 'words') !== (path === 'computer');
  }
  // Its screenshot route: a phone (an iPad too) copies the ready question before the AI app opens, so
  // the learner need not come back from the app for it; a computer copies it after adding the
  // screenshot from the clipboard, which copying would replace (walkthrough round 21).
  for (const item of root.querySelectorAll<HTMLElement>('[data-help-order]')) {
    item.hidden = (item.dataset.helpOrder === 'phone') !== (path !== 'computer');
  }
  // Its "In this step" with nothing left in sight (no tip, the way back a phone's): out of sight,
  // with the "Still not clear?" after it, which would follow nothing (review of PR 210).
  for (const step of root.querySelectorAll<HTMLElement>('.help-step')) {
    const empty = [...step.children].every((part) => part.tagName === 'H3' || (part as HTMLElement).hidden);
    step.hidden = empty;
    const next = step.nextElementSibling as HTMLElement | null;
    if (next?.matches('h3.help-or')) next.hidden = empty;
  }
  for (const panel of root.querySelectorAll<HTMLElement>('[data-way-back-panel]')) {
    const ways = [...panel.querySelectorAll<HTMLElement>('.way-back-device[data-for]')];
    const device = (panel.dataset.family as BackFamily | undefined) ?? family;
    if (!ways.some((w) => w.dataset.for === device)) continue;
    const shown = pick(ways, device, way);
    for (const w of ways) {
      w.hidden = w.dataset.for !== shown;
      // One way left: its name as a heading over it says nothing new.
      w.removeAttribute('aria-labelledby');
      w.querySelector<HTMLElement>('.way-back-device-name')?.setAttribute('hidden', '');
    }
  }
}

export function initOpenLink(root: ParentNode = document, userAgent = navigator.userAgent) {
  showWayBack(root, familyOf(userAgent), wayOf(userAgent), pathOf(userAgent));
  // The Open key leads until it is pressed; then "I did it, next" is the key to press.
  const key = root.querySelector<HTMLElement>('[data-open]');
  const next = root.querySelector<HTMLElement>('.player-nav [data-open-first]');
  if (!key || !next) return;
  // A step done on a phone, read on a computer (as Copy, src/scripts/prompt-copy.ts): the site is
  // opened on the phone, so the Open key here stays plain and the step's main key takes the amber.
  if (familyOf(userAgent) === 'computer' && key.dataset.phonesOnly !== undefined && key.closest('.player-say')) {
    key.classList.add('button-secondary');
    next.classList.remove('button-secondary');
    delete next.dataset.openFirst;
    return;
  }
  key.addEventListener('click', () => {
    next.classList.remove('button-secondary');
    key.classList.add('button-secondary');
    delete next.dataset.openFirst;
  });
}
