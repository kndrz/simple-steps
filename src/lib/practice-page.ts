/**
 * The Practise page (/practice/) and the quick look back (src/components/LookBack.astro): which
 * lessons have a practice, in the walking order of the site (content.ts), with their addresses.
 * A lesson whose switch is off on this site (`needs:`) is left out, as in the lists; a lesson with
 * only its short version has no practice.
 */
import { fill, type LocalizedLesson, lessonFacts, lessonLevelsFor, lessonsFor, practiceFor } from './content';
import type { LessonFacts } from './progress/state';
import { isStaySafe } from './progress/look-back';
import { localeHref } from './urls';

/** One lesson on the Practise page: its name, and the address of its Try it and of its questions. */
export interface PracticeRow {
  lesson: LocalizedLesson;
  title: string;
  /**
   * The step that holds the Try it. A lesson with steps per device asks for the device there first
   * (src/pages/[...lang]/lessons/[lesson]/[step].astro), unless every device plays that step.
   */
  tryHref?: string;
  /** Its Check yourself page. */
  checkHref?: string;
}

export interface PracticeLevel {
  id: string;
  title: string;
  /** The language of the level's name (another one while levels.yaml is not translated). */
  lang: string;
  rows: PracticeRow[];
}

async function rowOf(lang: string, lesson: LocalizedLesson): Promise<PracticeRow | undefined> {
  const practice = await practiceFor(lesson);
  const tryStep = practice?.try?.step;
  const questions = practice?.check?.length ?? 0;
  if (tryStep === undefined && !questions) return undefined;
  return {
    lesson,
    title: fill(lesson.data.title, lesson.lang, lesson.source),
    ...(tryStep !== undefined ? { tryHref: localeHref(lang, 'lessons', lesson.slug, tryStep) } : {}),
    ...(questions ? { checkHref: `${localeHref(lang, 'lessons', lesson.slug, 'check')}#from=practice` } : {}),
  };
}

/** Every lesson with a Try it or questions, level by level in the walking order; levels without one are left out. */
export async function practiceLevelsFor(lang: string): Promise<PracticeLevel[]> {
  const out: PracticeLevel[] = [];
  for (const level of await lessonLevelsFor(lang)) {
    const rows = (await Promise.all(level.lessons.map((l) => rowOf(lang, l)))).filter((r): r is PracticeRow => r !== undefined);
    if (rows.length) out.push({ id: level.id, title: level.title, lang: level.lang, rows });
  }
  return out;
}

/** A lesson the look back may offer, as the page hands it to its script (src/scripts/look-back.ts). */
export interface LookBackEntry extends LessonFacts {
  id: string;
  staySafe: boolean;
  title: string;
  /** The language of the title when it is not the page's (a lesson not translated yet). */
  lang?: string;
  /** Its Check yourself page. */
  href: string;
}

/** Every lesson with questions, in the walking order, for the look back (src/lib/progress/look-back.ts). */
export async function lookBackLessonsFor(lang: string): Promise<LookBackEntry[]> {
  const out: LookBackEntry[] = [];
  for (const lesson of await lessonsFor(lang)) {
    if (!(await practiceFor(lesson))?.check?.length) continue;
    out.push({
      id: lesson.slug,
      ...lessonFacts(lesson),
      staySafe: isStaySafe(lesson.data),
      title: fill(lesson.data.title, lesson.lang, lesson.source),
      ...(lesson.fallback ? { lang: lesson.lang } : {}),
      href: localeHref(lang, 'lessons', lesson.slug, 'check'),
    });
  }
  return out;
}
