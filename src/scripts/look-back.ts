/**
 * The quick look back in the browser (src/components/LookBack.astro, src/lib/progress/look-back.ts):
 * the one link shows when a lesson is due for this tab's learner, with that lesson's name, and goes
 * when nothing is. Opening it notes the look back on the device (the store's markLookBack: one change
 * applied to what is stored now, so another tab that still shows the link cannot count it twice and
 * a change in another tab cannot bring it back). Another tab's change draws it again.
 */
import { onProgressChange, progressStore } from '../lib/progress';
import { type DueLookBack, dueLookBack, parseLookBackLessons } from '../lib/progress/look-back';

/** What the link needs of a lesson besides its facts (src/lib/practice-page.ts › LookBackEntry). */
interface Shown {
  title: string;
  lang?: string;
  href: string;
}

function shownOf(text: string | undefined): Map<string, Shown> {
  const out = new Map<string, Shown>();
  try {
    const list: unknown = JSON.parse(text ?? '[]');
    for (const l of Array.isArray(list) ? list : []) {
      if (l && typeof l.id === 'string' && typeof l.title === 'string' && typeof l.href === 'string')
        out.set(l.id, { title: l.title, href: l.href, ...(typeof l.lang === 'string' ? { lang: l.lang } : {}) });
    }
  } catch {
    /* not valid: nothing to offer */
  }
  return out;
}

/**
 * Wire one look-back box; returns the function that draws it (also called on another tab's change).
 * `allowed`: false while the page shows something else in its place (home's "Who is learning?").
 */
export function initLookBack(box: HTMLElement, allowed: () => boolean = () => true): () => void {
  const link = box.querySelector<HTMLAnchorElement>('[data-look-back-link]');
  const title = box.querySelector<HTMLElement>('[data-look-back-title]');
  const text = box.querySelector('script[data-look-back-lessons]')?.textContent ?? undefined;
  const lessons = parseLookBackLessons(text);
  const shown = shownOf(text);
  let due: DueLookBack | undefined;

  const render = () => {
    due = link && title && allowed() ? dueLookBack(progressStore().get(), Date.now(), lessons) : undefined;
    const lesson = due && shown.get(due.id);
    box.hidden = !lesson;
    if (!lesson || !link || !title) return;
    // The check page offers the way back to this page (src/components/CheckYourself.astro).
    link.href = `${lesson.href}?from=${encodeURIComponent(box.dataset.lookBack ?? '')}`;
    title.textContent = lesson.title;
    if (lesson.lang) title.lang = lesson.lang;
    else title.removeAttribute('lang');
  };
  // Opened: by a press, a key or a touch (all click), or into a new tab by the middle button.
  const opened = (event: MouseEvent) => {
    if (event.type === 'auxclick' && event.button !== 1) return;
    if (!due) return;
    progressStore().markLookBack(due.id, due.count);
    setTimeout(render); // opened in another tab: this one no longer offers it
  };
  link?.addEventListener('click', opened);
  link?.addEventListener('auxclick', opened);
  onProgressChange(render);
  return render;
}

/** Every look-back box of the page, drawn at once (My progress, the Practise page). */
export function showLookBacks() {
  for (const box of document.querySelectorAll<HTMLElement>('[data-look-back]')) initLookBack(box)();
}
