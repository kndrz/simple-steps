/** The "I did it" tick under a step: remembered per learner, answered with one word of praise. */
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
}
