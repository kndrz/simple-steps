/**
 * A list of lessons (by level, by topic, one level), in the browser: finished lessons (every task
 * done, src/lib/progress/state.ts) get the green tick, started ones a "Continue from step n" key
 * (after the end with a task skipped: that task), and one lesson, the next one, gets the marker
 * key. The next one is the first unfinished lesson in the walking order of the whole site (the
 * list's data-walk: every lesson with steps, with its steps and tasks), so every list marks the same lesson,
 * whatever order it shows them in, and a list that does not hold it (one level) marks none.
 * A first-time visitor gets no marker at all: they came for something, and pick it themselves.
 * Lessons that only have their short version yet (drafts) have no steps to follow, so no state.
 * A lesson with steps per device (data-variants) is counted over the learner's device; when the
 * steps seen do not tell the device, "Continue" opens the lesson's first page, which asks for it.
 * Logged in with the optional backend: drawn again once progress from other devices arrives.
 */
import { $ } from '../lib/client/ui';
import { onProgressChange, progressStore, syncInBackground, type ProgressData } from '../lib/progress';
import { parseVariants, viewHref } from '../lib/progress/devices';
import { begun, type LessonFacts, lessonView } from '../lib/progress/state';

const list = document.querySelector<HTMLElement>('[data-lesson-list]');

/** The site's lessons with steps, in the walking order, with their steps and tasks (data-walk on the list). */
function walkingOrder(text: string | undefined): (LessonFacts & { id: string })[] {
  try {
    const lessons: unknown = JSON.parse(text ?? '[]');
    if (!Array.isArray(lessons)) return [];
    return lessons.flatMap((l) => {
      if (!l || typeof l.id !== 'string') return [];
      const steps = typeof l.steps === 'number' ? l.steps : parseVariants(JSON.stringify(l.steps));
      const ticks = Array.isArray(l.ticks) ? l.ticks.filter((n: unknown): n is number => Number.isInteger(n)) : [];
      return steps === undefined ? [] : [{ id: l.id, steps, ticks }];
    });
  } catch {
    return [];
  }
}

function render(data: ProgressData) {
  if (!list) return;
  const progress = data.lessons;
  const at = (id: string) => (Object.hasOwn(progress, id) ? progress[id] : undefined);
  const walk = walkingOrder(list.dataset.walk);
  const facts = new Map(walk.map((l) => [l.id, l]));
  const cards = [...list.querySelectorAll<HTMLElement>('[data-lesson-id]:not([data-draft])')];
  // Finished means every task done (src/lib/progress/state.ts): a lesson with a task skipped is not.
  const finished = (id: string) => {
    const f = facts.get(id);
    return !!f && lessonView(at(id), f).status.state === 'finished';
  };
  const next = walk.some((l) => begun(at(l.id))) ? walk.find((l) => !finished(l.id))?.id : undefined;
  for (const card of cards) {
    const id = card.dataset.lessonId ?? '';
    const p = at(id);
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

    const { status, view } = lessonView(
      p,
      facts.get(id) ?? { steps: parseVariants(card.dataset.variants) ?? Number(card.dataset.steps), ticks: [] },
    );
    if (status.state === 'finished') {
      card.classList.add('is-done');
      $<HTMLElement>('[data-done]', card).hidden = false;
      go.hidden = true;
      continue;
    }
    // Started, or reached the end with a task left: "Continue" leads where they stopped, or to the first task they skipped.
    const started = status.state === 'started' || status.state === 'end';
    const isNext = id === next;
    if (started) {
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
