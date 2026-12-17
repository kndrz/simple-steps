/**
 * The stones of a lesson (src/components/Stones.astro), painted from the learner's saved progress:
 * a tick only on a step they ticked "I did it", a full grey stone on a step they saw without a tick
 * (read, or skipped), an empty one on a step not seen yet. The path into a stone is green when the
 * stone before it is ticked. "Now" keeps its number.
 */
import type { LessonProgress } from '../lib/progress/types';

/** What a stone shows for step `n`. */
export function stoneLook(progress: Pick<LessonProgress, 'seenSteps' | 'doneSteps'> | undefined, n: number): 'ticked' | 'passed' | 'ahead' {
  if (progress?.doneSteps?.includes(n)) return 'ticked';
  return progress?.seenSteps.includes(n) ? 'passed' : 'ahead';
}

export function paintStones(progress: LessonProgress | undefined, root: ParentNode = document) {
  for (const row of root.querySelectorAll<HTMLElement>('[data-stones]')) {
    let steps: unknown;
    try {
      steps = JSON.parse(row.dataset.steps ?? '[]');
    } catch {
      continue;
    }
    if (!Array.isArray(steps)) continue;
    const stones = [...row.querySelectorAll<HTMLElement>('[data-stone]')];
    let before: 'ticked' | 'passed' | 'ahead' | undefined;
    stones.forEach((stone, i) => {
      const n = Number(steps[i]);
      const look = stoneLook(progress, n);
      if (!stone.classList.contains('is-now')) {
        stone.classList.toggle('is-done', look === 'ticked');
        stone.classList.toggle('is-passed', look === 'passed');
      }
      const path = stone.previousElementSibling;
      if (path?.classList.contains('path')) path.classList.toggle('is-done', before === 'ticked');
      before = look;
    });
  }
}
