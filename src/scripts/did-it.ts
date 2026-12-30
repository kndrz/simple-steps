/**
 * A step to do is ticked by its main key, "Continue": the tick is saved for the learner, then the
 * link goes on as usual (without JavaScript it is a plain Next). There is one key for "done", no
 * box beside it and no skip (redesign 2026-12-23).
 * A step with a practice (src/scripts/try-it.ts) is ticked only once the practice was done to its
 * end (`data-try-finished`), and a step with a box (PracticeField.astro) once the box was pressed
 * (some steps only move the cursor in it or hide the keyboard, lessons 358, 485, 491: PR 503 review): going on without it moves the learner on but counts nothing, so "Tasks done" and
 * "Now you can" never count a task skipped (live review 2026-12-28, finding 3). Until then "Continue" is a
 * plain key, and amber once the practice or the box is done (src/scripts/marker.ts; council 2026-12-30).
 */
import { type ProgressStore, syncInBackground } from '../lib/progress';
import { boxUsed, updateMarker } from './marker';

/** `store` gives the progress store of the moment (src/lib/progress › progressStore). */
export function initDidIt(store: () => ProgressStore, lesson: string, step: number) {
  for (const box of document.querySelectorAll<HTMLTextAreaElement>('.practice-field textarea')) {
    // Pressed before this script ran (a slow phone): it has the focus already.
    if (document.activeElement === box) box.setAttribute('data-used', '');
    // Pressed (or written in): Next turns amber (src/scripts/marker.ts).
    box.addEventListener(
      'focus',
      () => {
        box.setAttribute('data-used', '');
        updateMarker();
      },
      { once: true },
    );
    box.addEventListener('input', () => updateMarker());
  }
  document.querySelector('[data-did-it-next]')?.addEventListener('click', () => {
    if (!practised()) return;
    store().setStepDone(lesson, step, true); // localStorage writes at once, before the browser follows the link
    syncInBackground();
  });
}

/** Every practice on the step done: each one shown finished, each box pressed. */
function practised(): boolean {
  const tries = [...document.querySelectorAll<HTMLElement>('[data-try]:not([hidden])')];
  const boxes = [...document.querySelectorAll<HTMLTextAreaElement>('.practice-field textarea')];
  return tries.every((p) => 'tryFinished' in p.dataset) && boxes.every(boxUsed);
}
