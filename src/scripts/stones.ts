/**
 * The stones of a lesson (src/components/Stones.astro), painted from the learner's saved progress:
 * green with a tick on a step that is done (a step to do they left with "Continue", or a step to
 * read they opened: reading it is all it asks), a full grey stone on a step to do they saw without
 * doing it, an empty one on a step not seen yet. The path into a stone is green when the stone
 * before it is done. "Now" keeps its number.
 */
import type { LessonProgress } from '../lib/progress/types';

/**
 * What a stone shows for step `n`. `ticks`: the lesson's steps to do; left out (an older page),
 * every step counts as one, so only a tick makes a stone green.
 */
export function stoneLook(
  progress: Pick<LessonProgress, 'seenSteps' | 'doneSteps'> | undefined,
  n: number,
  ticks?: readonly number[],
): 'ticked' | 'passed' | 'ahead' {
  if (progress?.doneSteps?.includes(n)) return 'ticked';
  if (!progress?.seenSteps.includes(n)) return 'ahead';
  return ticks && !ticks.includes(n) ? 'ticked' : 'passed';
}

function numbers(text: string | undefined): number[] | undefined {
  if (text === undefined) return undefined;
  try {
    const list: unknown = JSON.parse(text);
    return Array.isArray(list) ? list.map(Number) : undefined;
  } catch {
    return undefined;
  }
}

export function paintStones(progress: LessonProgress | undefined, root: ParentNode = document) {
  for (const row of root.querySelectorAll<HTMLElement>('[data-stones]')) {
    const steps = numbers(row.dataset.steps ?? '[]');
    if (!steps) continue;
    const ticks = numbers(row.dataset.ticks);
    const stones = [...row.querySelectorAll<HTMLElement>('[data-stone]')];
    let before: 'ticked' | 'passed' | 'ahead' | undefined;
    stones.forEach((stone, i) => {
      const n = Number(steps[i]);
      const look = stoneLook(progress, n, ticks);
      if (!stone.classList.contains('is-now')) {
        stone.classList.toggle('is-done', look === 'ticked');
        stone.classList.toggle('is-passed', look === 'passed');
      }
      const path = stone.previousElementSibling;
      if (path?.classList.contains('path')) path.classList.toggle('is-done', before === 'ticked');
      // The step on screen is not behind the learner yet: the path out of it stays grey.
      before = stone.classList.contains('is-now') ? 'passed' : look;
    });
  }
}
