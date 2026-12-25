/**
 * How a newcomer starts (site.config.yaml › start; docs/DESIGN.md, "Home" and "Start question").
 *
 * - **The first try.** "Start here" on home opens one lesson at its step 1, a practice to try at
 *   once (`practiceFirst: true`): a first right answer within a minute, before any reading
 *   (decision 010). `start.first` names it; left out, there is none: "Start here" opens the start
 *   question (or the first lesson), never a practice-first lesson picked from the walk.
 * - **The start question**, "What do you want to do?" (`/start/`): up to four tasks, each the key
 *   of its words in locales/<lang>.json and the lesson it opens (`start.choices`).
 *
 * Pure: the pages hand in their language's lessons (src/lib/content.ts), the tests made-up ones.
 */
import type { SiteConfig } from './config';

/** What starting needs to know of a lesson, as one language shows it. */
export interface StartLesson {
  slug: string;
  /** Only its short version is shown here (a draft, or in review): no step 1 to open. */
  shortOnly: boolean;
  /** It opens with its Try it on step 1 (`practiceFirst: true`). */
  practiceFirst: boolean;
  /** Its step 1 without a device asks "Which device do you have?" first (its steps differ per device from step 1 on). */
  perDevice: boolean;
  /** A switch it needs is off on this site (`needs:`): in no list or path. */
  switchedOff: boolean;
}

type Start = SiteConfig['start'];

/** Why a lesson cannot be the first try, or undefined when it can. */
function notAFirstTry(lesson: StartLesson): string | undefined {
  if (lesson.switchedOff) return 'it is switched off on this site (needs:)';
  if (lesson.shortOnly) return 'only its short version is published here';
  if (!lesson.practiceFirst) return 'it does not open with its practice (practiceFirst: true)';
  if (lesson.perDevice) return 'its steps differ per device, so its step 1 would ask for the device first';
  return undefined;
}

/**
 * The lesson "Start here" opens at step 1 for a newcomer in one language: the one `start.first`
 * names. Undefined when the line is left out: "Start here" then opens the start question, or the
 * first lesson. No fallback to the first practice-first lesson of the walk: that could be any
 * lesson far down the path. Throws when `start.first` names a lesson that cannot be it, saying why.
 */
export function firstTry<L extends StartLesson>(start: Start, lessons: readonly L[], lang: string): L | undefined {
  const named = start?.first;
  if (!named) return undefined;
  const lesson = lessons.find((l) => l.slug === named);
  const why = lesson ? notAFirstTry(lesson) : `there is no such lesson in content/${lang}/ (nor in a language it falls back to)`;
  if (why) {
    throw new Error(
      `site.config.yaml: start.first is "${named}", but in ${lang} ${why}. Name a published lesson that opens with its practice, or leave start.first out: "Start here" then opens the start question (docs/FORKING.md, "The start question")`,
    );
  }
  return lesson;
}

/** The site has the start question (`/start/`, the link on home). */
export const hasStartQuestion = (start: Start): boolean => Boolean(start?.choices?.length);

/**
 * The tasks of the start question in one language, each with its lesson. Throws when a task names
 * a lesson this language has no page for, or one switched off here (no list names those).
 */
export function startChoices<L extends StartLesson>(start: Start, lessons: readonly L[], lang: string): { words: string; lesson: L }[] {
  return (start?.choices ?? []).map(({ words, lesson: id }) => {
    const lesson = lessons.find((l) => l.slug === id);
    const why = !lesson
      ? `there is no such lesson in content/${lang}/`
      : lesson.switchedOff
        ? 'it is switched off on this site (needs:)'
        : '';
    if (!lesson || why) throw new Error(`site.config.yaml: start.choices names "${id}" (${words}), but ${why}`);
    return { words, lesson };
  });
}
