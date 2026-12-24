/**
 * A detour (src/components/DetourKey.astro, DetourBack.astro): the learner leaves a step to learn
 * the skill it needs in another lesson, and comes back to the very same step when they want to.
 * Where they were is kept in sessionStorage, in this tab only, and goes when they are back or the
 * tab closes (docs/SECURITY-MODEL.md, "What the browser stores"); nothing is sent.
 */
import { clientSettings } from '../lib/progress';

/** Where the learner left: the lesson they were sent to, the step's page, its number and its lesson's title. */
export interface Detour {
  lesson: string;
  to: string;
  step: string;
  title: string;
}

const key = () => `${clientSettings().siteId}:detour`;

/** A page of this website, never another site's ("//other.example"). */
const ownPath = (path: unknown): path is string => typeof path === 'string' && /^\/(?![/\\])/.test(path);

/** What is kept, when it is whole; else undefined. */
export function parseDetour(text: string | null): Detour | undefined {
  try {
    const d = JSON.parse(text ?? 'null') as Partial<Detour> | null;
    if (!d || !ownPath(d.to) || [d.lesson, d.step, d.title].some((v) => typeof v !== 'string')) return undefined;
    return d as Detour;
  } catch {
    return undefined;
  }
}

/** The device a browser says it runs on, as the lessons name them (src/lib/schema.ts › PLATFORMS); undefined: not known. */
export function platformOf(userAgent: string): string | undefined {
  if (/Android/i.test(userAgent)) return 'android';
  if (/iPhone|iPod/.test(userAgent)) return 'iphone';
  if (/CrOS/.test(userAgent)) return 'chromebook';
  if (/Windows/.test(userAgent)) return 'windows';
  // An iPad calls itself a Mac: it keeps the question, which the learner answers.
  if (/Macintosh/.test(userAgent) && !(typeof navigator !== 'undefined' && navigator.maxTouchPoints > 1)) return 'mac';
  return undefined;
}

function read(): Detour | undefined {
  try {
    return parseDetour(sessionStorage.getItem(key()));
  } catch {
    return undefined; // storage switched off: the browser's own Back still works
  }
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
        step: a.dataset.detourStep ?? '',
        title: a.dataset.detourTitle ?? '',
      };
      try {
        sessionStorage.setItem(key(), JSON.stringify(from));
      } catch {
        /* storage switched off: the lesson opens without the key back */
      }
    });
  }

  const from = read();
  // Back on the step, or gone on to anything but the lesson it was for: the detour is over, so no
  // key back turns up days later in this tab.
  const page = document.querySelector<HTMLElement>('[data-lesson], [data-cover], [data-finished]');
  const here = page?.dataset.lesson ?? page?.dataset.cover ?? page?.dataset.finished;
  if (from && (from.to === location.pathname || (here !== undefined && here !== from.lesson && !from.to.includes(`/${here}/`)))) {
    try {
      sessionStorage.removeItem(key());
    } catch {
      /* nothing kept */
    }
    return;
  }
  // The last step of the lesson the detour was for: its main key goes straight back to the step left,
  // past the questions and the end page (they wait for another day).
  const last = root.querySelector<HTMLAnchorElement>('a[data-last-step][data-detour-done]');
  if (from && last && here === from.lesson) {
    last.setAttribute('href', from.to);
    const words = last.querySelector('span');
    if (words) words.textContent = last.dataset.detourDone ?? words.textContent;
  }
  for (const line of root.querySelectorAll<HTMLElement>('[data-detour-back]')) {
    if (!from || line.dataset.detourBack !== from.lesson) continue;
    const link = line.querySelector('a');
    const words = line.querySelector<HTMLElement>('[data-text]');
    if (!link || !words) continue;
    link.setAttribute('href', from.to);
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
