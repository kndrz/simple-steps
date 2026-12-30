/**
 * The quick look back in the browser (src/components/LookBack.astro, src/lib/progress/look-back.ts):
 * the one link shows when a lesson is due for this tab's learner, with that lesson's name, and goes
 * when nothing is. The link names the page it stands on in its fragment (`#from=home`), which the
 * browser never sends to the server. The look back counts once the check page has opened
 * (noteLookBack, the store's markLookBack: one change applied to what is stored now, so another tab
 * that still shows the link cannot count it twice and a change in another tab cannot bring it back);
 * a page that never loads counts nothing. Another tab's change draws the link again.
 */
import { anyLessonProgress, lessonDataText } from '../lib/client/lesson-data';
import { onProgressChange, progressStore } from '../lib/progress';
import { dueLookBack, parseLookBackLessons } from '../lib/progress/look-back';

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
  // The lessons with questions (src/lib/lesson-data.ts): fetched once the device holds progress.
  let lessons: ReturnType<typeof parseLookBackLessons> | undefined;
  let shown = new Map<string, Shown>();

  const render = () => {
    const data = progressStore().get();
    if (!lessons) {
      box.hidden = true;
      if (!anyLessonProgress(data.lessons)) return;
      void lessonDataText(box.dataset.lookBackSrc).then((text) => {
        if (lessons || text === undefined) return;
        lessons = parseLookBackLessons(text);
        shown = shownOf(text);
        render();
      });
      return;
    }
    const due = link && title && allowed() ? dueLookBack(data, Date.now(), lessons) : undefined;
    const lesson = due && shown.get(due.id);
    box.hidden = !lesson;
    if (!lesson || !link || !title) return;
    // The check page offers the way back to this page (src/components/CheckYourself.astro).
    link.href = `${lesson.href}#from=${encodeURIComponent(box.dataset.lookBack ?? '')}`;
    title.textContent = lesson.title;
    if (lesson.lang) title.lang = lesson.lang;
    else title.removeAttribute('lang');
  };
  onProgressChange(render);
  return render;
}

/** Every look-back box of the page, drawn at once (My progress, the Practise page); returns what draws them all again. */
export function showLookBacks(): () => void {
  const renders = [...document.querySelectorAll<HTMLElement>('[data-look-back]')].map((box) => initLookBack(box));
  const all = () => {
    for (const render of renders) render();
  };
  all();
  return all;
}

/**
 * The check page opened from a look back (src/components/CheckYourself.astro): count it when this
 * lesson is due now (the page's lesson, a JSON text as LookBack.astro hands it), else nothing. Loaded
 * again, or a look back not due yet, writes nothing.
 */
export function noteLookBack(text: string | undefined) {
  const lessons = parseLookBackLessons(text);
  if (lessons.length !== 1) return;
  const due = dueLookBack(progressStore().get(), Date.now(), lessons);
  if (due) progressStore().markLookBack(due.id, due.count);
}
