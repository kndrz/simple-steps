/**
 * The "I did it" tick under a step: remembered per learner, answered with one word of praise.
 * On a step to do, the main key at the bottom says "I did it, next": it ticks the step, then the
 * link goes on as usual (without JavaScript it is a plain Next).
 * The browser's Back button may show the step from its memory (back/forward cache) as it was
 * before the tick: the box is read again from the saved progress whenever the page is shown.
 */
import type { ProgressStore } from '../lib/progress';

/** `store` gives the progress store of the moment (src/lib/progress › progressStore). */
export function initDidIt(store: () => ProgressStore, lesson: string, step: number) {
  const row = document.querySelector<HTMLElement>('[data-did-it]');
  const box = row?.querySelector<HTMLInputElement>('input[type="checkbox"]');
  const praise = row?.querySelector<HTMLElement>('[data-praise]');
  if (!row || !box || !praise) return;

  const show = () => {
    praise.textContent = box.checked ? (praise.dataset.praise ?? '') : '';
  };
  const read = () => {
    box.checked = store().get().lessons[lesson]?.doneSteps?.includes(step) ?? false;
    show();
  };
  read();
  box.addEventListener('change', () => {
    store().setStepDone(lesson, step, box.checked);
    show();
  });
  // Saved before the browser follows the link (localStorage writes at once); the box shows it too,
  // so the page kept in the browser's memory is right when the learner comes back.
  document.querySelector('[data-did-it-next]')?.addEventListener('click', () => {
    if (!box.checked) store().setStepDone(lesson, step, true);
    box.checked = true;
    show();
  });
  // Back from the next step: shown again from the browser's memory (src/lib/progress reads the
  // storage again first, so a change made on another page counts).
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) read();
  });
}
