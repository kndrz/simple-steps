/**
 * A step to do is ticked by its main key, "Continue": the tick is saved for the learner, then the
 * link goes on as usual (without JavaScript it is a plain Next). There is one key for "done", no
 * box beside it and no skip (redesign 2026-12-23).
 * A step with a practice (src/scripts/try-it.ts) is ticked only once the practice was done to its
 * end (`data-try-finished`), and a step with a box to type in (PracticeField.astro) once its words
 * were changed: going on without it moves the learner on but counts nothing, so "Tasks done" and
 * "Now you can" never count a task skipped (live review 2026-12-28, finding 3).
 */
import { type ProgressStore, syncInBackground } from '../lib/progress';

/** `store` gives the progress store of the moment (src/lib/progress › progressStore). */
export function initDidIt(store: () => ProgressStore, lesson: string, step: number) {
  document.querySelector('[data-did-it-next]')?.addEventListener('click', () => {
    if (!practised()) return;
    store().setStepDone(lesson, step, true); // localStorage writes at once, before the browser follows the link
    syncInBackground();
  });
}

/** Every practice on the step done: each one shown finished, each box's words changed and not empty. */
function practised(): boolean {
  const tries = [...document.querySelectorAll<HTMLElement>('[data-try]:not([hidden])')];
  const boxes = [...document.querySelectorAll<HTMLTextAreaElement>('.practice-field textarea')];
  return (
    tries.every((p) => 'tryFinished' in p.dataset) &&
    boxes.every((box) => box.value.trim() !== '' && box.value.trim() !== box.defaultValue.trim())
  );
}
