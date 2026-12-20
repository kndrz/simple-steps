/**
 * A list of lessons (by level, by topic, one level), in the browser: done lessons get the green
 * tick, started ones a "Continue from step n" key, and one lesson, the next one, gets the marker
 * key. The next one is the first unfinished lesson in the walking order of the whole site (the
 * list's data-walk: the ids of every lesson with steps), so every list marks the same lesson,
 * whatever order it shows them in, and a list that does not hold it (one level) marks none.
 * A first-time visitor gets no marker at all: they came for something, and pick it themselves.
 * Lessons that only have their short version yet (drafts) have no steps to follow, so no state.
 * A lesson with steps per device (data-variants) is counted over the learner's device; when the
 * steps seen do not tell the device, "Continue" opens the lesson's first page, which asks for it.
 * Logged in with the optional backend: drawn again once progress from other devices arrives.
 */
import { $ } from '../lib/client/ui';
import { onProgressChange, progressStore, syncInBackground, type ProgressData } from '../lib/progress';
import { parseVariants, viewFor, viewHref } from '../lib/progress/devices';

const list = document.querySelector<HTMLElement>('[data-lesson-list]');

/** The ids of the site's lessons with steps, in the walking order (data-walk on the list). */
function walkingOrder(text: string | undefined): string[] {
  try {
    const ids: unknown = JSON.parse(text ?? '[]');
    return Array.isArray(ids) ? ids.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function render(data: ProgressData) {
  if (!list) return;
  const progress = data.lessons;
  const walk = walkingOrder(list.dataset.walk);
  const cards = [...list.querySelectorAll<HTMLElement>('[data-lesson-id]:not([data-draft])')];
  const begun = walk.some((id) => {
    const p = Object.hasOwn(progress, id) ? progress[id] : undefined;
    return !!p && (!!p.finishedAt || p.seenSteps.length > 0);
  });
  const next = begun ? walk.find((id) => !(Object.hasOwn(progress, id) && progress[id]?.finishedAt)) : undefined;
  for (const card of cards) {
    const p = progress[card.dataset.lessonId ?? ''];
    const go = $<HTMLAnchorElement>('[data-go]', card);
    const base = $<HTMLAnchorElement>('[data-lesson-link]', card).pathname;
    // Back to the built state first, so drawing twice (after a sync) gives the same result.
    go.dataset.href ??= go.getAttribute('href') ?? '';
    go.dataset.text ??= go.textContent ?? '';
    go.href = go.dataset.href;
    go.textContent = go.dataset.text;
    go.classList.remove('button-secondary');
    card.classList.remove('is-done', 'is-next');
    $<HTMLElement>('[data-done]', card).hidden = true;
    $<HTMLElement>('[data-next]', card).hidden = true;

    if (p?.finishedAt) {
      card.classList.add('is-done');
      $<HTMLElement>('[data-done]', card).hidden = false;
      go.hidden = true;
      continue;
    }
    const started = !!p && p.seenSteps.length > 0;
    const isNext = card.dataset.lessonId === next;
    if (started) {
      const view = viewFor(p, parseVariants(card.dataset.variants) ?? Number(card.dataset.steps));
      go.href = viewHref(base, view);
      go.textContent = (list.dataset.continue ?? '').replace('{n}', String(view.position));
    }
    if (isNext) {
      card.classList.add('is-next');
      $<HTMLElement>('[data-next]', card).hidden = false;
    } else {
      go.classList.add('button-secondary');
    }
    go.hidden = !(started || isNext);
  }
}

if (list) {
  render(progressStore().get());
  onProgressChange(() => render(progressStore().get()));
  syncInBackground(render);
}
