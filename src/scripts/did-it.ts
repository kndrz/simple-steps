/**
 * A step to do is ticked by its main key, "Continue": the tick is saved for the learner, then the
 * link goes on as usual (without JavaScript it is a plain Next). There is one key for "done", no
 * box beside it and no skip (redesign 2026-12-23).
 */
import { type ProgressStore, syncInBackground } from '../lib/progress';

/** `store` gives the progress store of the moment (src/lib/progress › progressStore). */
export function initDidIt(store: () => ProgressStore, lesson: string, step: number) {
  document.querySelector('[data-did-it-next]')?.addEventListener('click', () => {
    store().setStepDone(lesson, step, true); // localStorage writes at once, before the browser follows the link
    syncInBackground();
  });
}
