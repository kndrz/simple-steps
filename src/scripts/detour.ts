/**
 * A detour (src/components/DetourKey.astro, DetourBack.astro): the learner leaves a step to learn
 * the skill it needs in another lesson, and comes back to the very same step when they want to.
 * Where they were is kept in sessionStorage, in this tab only, and goes when they are back or the
 * tab closes (docs/SECURITY-MODEL.md, "What the browser stores"); nothing is sent.
 */
import { clientSettings } from '../lib/progress';
import { EVERY_DEVICE } from '../lib/progress/devices';
import { browserDevice } from '../lib/progress/my-device';

/**
 * Where the learner left: the lesson they were sent to, the step's page, its number and its lesson's
 * title. `back`: they pressed a key back to that step, so arriving there ends this detour (the
 * browser's own Back and Forward do not: the key back is still there after Forward). `help`: they
 * left from "Stuck?" (its "How do I take a screenshot?" key, src/components/HelpPanel.astro), not
 * from the step's own key.
 */
export interface Detour {
  lesson: string;
  to: string;
  fragment?: string;
  step: string;
  title: string;
  back?: true;
  help?: true;
}

/** Only the questions page's navigation belongs in the return link. Keep comparisons pathname-only. */
export function checkFragment(path: string, hash: string): string {
  if (!path.endsWith('/check/')) return '';
  const params = new URLSearchParams(hash.slice(1));
  const kept = new URLSearchParams();
  const from = params.get('from');
  const device = params.get('device');
  if (from && ['lesson', 'home', 'progress', 'practice'].includes(from)) kept.set('from', from);
  if (device && EVERY_DEVICE.some((d) => d === device)) kept.set('device', device);
  return kept.toString() ? `#${kept}` : '';
}

const key = () => `${clientSettings().siteId}:detour`;

/** A page of this website, never another site's ("//other.example"). */
const ownPath = (path: unknown): path is string => typeof path === 'string' && /^\/(?![/\\])/.test(path);

/** What is kept, when it is whole; else undefined. */
export function parseDetour(text: string | null): Detour | undefined {
  try {
    return whole(JSON.parse(text ?? 'null'));
  } catch {
    return undefined;
  }
}

function whole(value: unknown): Detour | undefined {
  const d = value as Partial<Detour> | null;
  if (!d || typeof d !== 'object' || Array.isArray(d) || !ownPath(d.to) || [d.lesson, d.step, d.title].some((v) => typeof v !== 'string'))
    return undefined;
  if ((d.back !== undefined && d.back !== true) || (d.help !== undefined && d.help !== true)) return undefined;
  // A step number and a lesson's title, never a sentence of somebody else's: they become the key's words.
  if (!/^\d{1,3}$/.test(d.step ?? '') || (d.title ?? '').length > 120) return undefined;
  if (d.fragment !== undefined && (typeof d.fragment !== 'string' || d.fragment !== checkFragment(d.to, d.fragment))) return undefined;
  return d as Detour;
}

/**
 * Every detour the learner is on, the first one first: a detour taken while on another (a key in
 * the lesson they were sent to) goes back there first, then on to the step they first left.
 * One detour alone (what older pages kept) reads as a list of one; anything not whole, as none.
 */
export function parseDetours(text: string | null): Detour[] {
  try {
    const kept: unknown = JSON.parse(text ?? 'null');
    const list = Array.isArray(kept) ? kept.map(whole) : [whole(kept)];
    return list.every((d) => d !== undefined) ? (list as Detour[]) : [];
  } catch {
    return [];
  }
}

/** The list with its last detour marked: the learner pressed its key back. */
export function markBack(list: Detour[]): Detour[] {
  const top = list.at(-1);
  return top ? [...list.slice(0, -1), { ...top, back: true }] : list;
}

/** The list with a new detour on top. Leaving the same step again starts over from there: no step is kept twice. */
export function pushDetour(list: Detour[], from: Detour): Detour[] {
  const again = list.findIndex((d) => d.to === from.to);
  return [...(again === -1 ? list : list.slice(0, again)), from];
}

/**
 * What is left of the list on a page (`path`, in lesson `here`): back on the step the last detour
 * left by its key back, that detour is over and the one before it goes on (back there by the
 * browser's Back, it stays, so Forward finds the key back again); gone on to another page of the
 * lesson that step is in, it is over too (the learner carries on there); gone on to anything but
 * the lesson the last one was for (or the lesson of the step it left), every detour is over, so no
 * key back turns up days later in this tab.
 */
export function detoursOn(list: Detour[], path: string, here: string | undefined): Detour[] {
  const top = list.at(-1);
  if (!top) return [];
  if (top.to === path) return top.back ? list.slice(0, -1) : list;
  if (here !== undefined && here !== top.lesson && top.to.includes(`/${here}/`)) return detoursOn(list.slice(0, -1), path, here);
  if (here !== undefined && here !== top.lesson && !top.to.includes(`/${here}/`)) return [];
  return list;
}

/**
 * Back on the step a detour left, by its key back (not the browser's Back): the step says once that the
 * learner is back (beginner walk, round 2) and what to do now. `step`: they left by the step's own
 * key, so they do here what they just learnt. `help`: they left from "Stuck?", so they take the
 * screenshot and press "Stuck?" again ("use what you learnt" left them guessing: beginner walk on
 * main, 2026-12-24). Undefined: not back by the key, the step says nothing.
 */
export function cameBack(list: Detour[], path: string): 'step' | 'help' | undefined {
  const top = list.at(-1);
  if (top?.back !== true || top.to !== path) return undefined;
  return top.help ? 'help' : 'step';
}

/**
 * The device a browser says it runs on, as the lessons name them (src/lib/schema.ts › PLATFORMS);
 * undefined: not known. A tablet asking for the desktop site is the tablet, by its touch screen
 * (browserDevice, src/lib/progress/my-device.ts: an iPad follows the iPhone's steps, as the question
 * calls it "iPhone or iPad").
 */
export function platformOf(
  userAgent: string,
  touchPoints = typeof navigator === 'undefined' ? 0 : navigator.maxTouchPoints,
): string | undefined {
  return browserDevice(userAgent, touchPoints);
}

function read(): Detour[] {
  try {
    return parseDetours(sessionStorage.getItem(key()));
  } catch {
    return []; // storage switched off: the browser's own Back still works
  }
}

function write(list: Detour[]) {
  try {
    if (list.length === 0) sessionStorage.removeItem(key());
    else sessionStorage.setItem(key(), JSON.stringify(list));
  } catch {
    /* storage switched off: the lesson opens without the key back */
  }
}

/**
 * Back on this page by a detour's key back (cameBack), whichever script ran first: initDetour ends
 * the detour and marks the page, before that the list still says so. The device question then stays
 * where the learner came back to (src/scripts/my-device.ts), with its "You are back" line.
 */
export function cameBackHere(): boolean {
  return document.documentElement.hasAttribute('data-detour-came-back') || cameBack(read(), location.pathname) !== undefined;
}

/** A key back to the step: arriving there by it ends the detour. */
function onBack(link: HTMLAnchorElement) {
  link.addEventListener('click', () => write(markBack(read())));
}

export function initDetour(root: ParentNode = document) {
  for (const a of root.querySelectorAll<HTMLAnchorElement>('a[data-detour]')) {
    const hrefs = JSON.parse(a.dataset.detourHrefs || '{}') as Record<string, string>;
    const mine = hrefs[platformOf(navigator.userAgent) ?? ''];
    if (mine) a.href = mine;
    a.addEventListener('click', () => {
      const from: Detour = {
        lesson: a.dataset.detour ?? '',
        to: location.pathname,
        fragment: checkFragment(location.pathname, location.hash),
        step: a.dataset.detourStep ?? '',
        title: a.dataset.detourTitle ?? '',
        // The key in "Stuck?": back on the step, the line says to take the screenshot and ask again.
        ...(a.closest('[data-help]') ? { help: true as const } : {}),
      };
      // Read again: the list may have changed in this tab since the page opened (bfcache, Back).
      write(pushDetour(read(), from));
    });
  }

  // A step's address that asks the device (src/components/DeviceQuestion.astro) is a page of its lesson too.
  const page = document.querySelector<HTMLElement>('[data-lesson], [data-cover], [data-finished], [data-device-question]');
  const here = page?.dataset.lesson ?? page?.dataset.cover ?? page?.dataset.finished ?? page?.dataset.deviceQuestion;
  const kept = read();
  const home = cameBack(kept, location.pathname);
  // The line for how they left: `data-detour-home` alone is the step's own key's, "help" the one of "Stuck?".
  if (home) document.documentElement.setAttribute('data-detour-came-back', home);
  if (home)
    for (const note of root.querySelectorAll<HTMLElement>('[data-detour-home]')) note.hidden = (note.dataset.detourHome || 'step') !== home;
  const list = detoursOn(kept, location.pathname, here);
  if (list.length !== kept.length) write(list);
  const from = list.at(-1);
  // Back on a step, the detour before (if any) is still on, but its key back is not on this page:
  // only the lesson a detour was for has one.
  if (!from || from.to === location.pathname) return;
  // The last step of the lesson the detour was for: its main key goes straight back to the step left
  // ("Back to step 3"), past the questions and the end page (they wait for another day).
  const href = from.to + (from.fragment ?? '');
  const last = root.querySelector<HTMLAnchorElement>('a[data-last-step][data-detour-done]');
  if (last && here === from.lesson) {
    last.setAttribute('href', href);
    onBack(last);
    const words = last.querySelector('span');
    if (words && last.dataset.detourDone) words.textContent = last.dataset.detourDone.replace('{n}', from.step);
  }
  for (const line of root.querySelectorAll<HTMLElement>('[data-detour-back]')) {
    if (line.dataset.detourBack !== from.lesson) continue;
    const link = line.querySelector('a');
    const words = line.querySelector<HTMLElement>('[data-text]');
    if (!link || !words) continue;
    link.setAttribute('href', href);
    onBack(link);
    words.textContent = (words.dataset.text ?? '').replace('{n}', from.step).replace('{title}', () => from.title);
    line.hidden = false;
    // At the end the way back is the one thing to press next: the next lesson waits as a plain key.
    if (line.classList.contains('is-main')) {
      link.classList.remove('button-secondary', 'button-small');
      link.classList.add('button-giant');
      root.querySelector('[data-next-lesson]')?.classList.add('button-secondary');
      // What is left of this lesson does not matter on a detour: the way back stands alone on top.
      document.documentElement.classList.add('is-detour');
    }
  }
}
