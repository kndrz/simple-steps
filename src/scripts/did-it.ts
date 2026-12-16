/**
 * The "I did it" tick under a step: remembered per learner, answered with one word of praise.
 * On a step to do, the main key at the bottom says "I did it, next": it ticks the step, then the
 * link goes on as usual (without JavaScript it is a plain Next).
 */
import type { ProgressStore } from '../lib/progress';

export function initDidIt(store: ProgressStore, lesson: string, step: number) {
  const row = document.querySelector<HTMLElement>('[data-did-it]');
  const box = row?.querySelector<HTMLInputElement>('input[type="checkbox"]');
  const praise = row?.querySelector<HTMLElement>('[data-praise]');
  if (!row || !box || !praise) return;

  box.checked = store.get().lessons[lesson]?.doneSteps?.includes(step) ?? false;
  const show = () => {
    praise.textContent = box.checked ? (praise.dataset.praise ?? '') : '';
  };
  show();
  box.addEventListener('change', () => {
    store.setStepDone(lesson, step, box.checked);
    show();
  });
  // Saved before the browser follows the link (localStorage writes at once).
  document.querySelector('[data-did-it-next]')?.addEventListener('click', () => {
    if (!box.checked) store.setStepDone(lesson, step, true);
  });
}
