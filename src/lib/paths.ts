import { loadConfig } from './config';
import { isSwitchedOff, lessonLevelsFor, lessonPagesFor, pagesFor, whereFor } from './content';
import { practiceLevelsFor } from './practice-page';
import { variantsOf } from './progress/devices';
import { ANY_TOPIC, DEVICE_KINDS, hasStartQuestion } from './start';
import { langParam } from './urls';

// The default language has no URL segment (it lives at the site root), so its `lang` param is
// undefined: src/pages/[...lang]/ matches zero or one segment. Pages read it with langOf().

export function localePaths() {
  return loadConfig().locales.map((lang) => ({ params: { lang: langParam(lang) } }));
}

/**
 * A page for every lesson, also one whose switch is off on this site (reachable by its address
 * only). "Next lesson" is the next one with steps in the walking order that the lists show.
 */
export async function lessonPaths() {
  const out = [];
  for (const lang of loadConfig().locales) {
    const lessons = await lessonPagesFor(lang);
    for (const [i, lesson] of lessons.entries()) {
      // The next lesson with steps (a draft has none to follow), as src/lib/progress/state.ts ›
      // nextLessonId walks; the end page's script skips the ones the learner already finished.
      const next = lessons.slice(i + 1).find((l) => !isSwitchedOff(l) && !l.data.draft) ?? null;
      out.push({ params: { lang: langParam(lang), lesson: lesson.slug }, props: { lesson, next } });
    }
  }
  return out;
}

/**
 * Lessons folded into another and deleted, per language: the lesson that took their place (its
 * `replaces:`) → their old ids, whose addresses forward to it (src/pages/[legacy]/[...rest].astro).
 * An old id that is still a lesson, or one that two lessons replace, stops the build (two pages would
 * claim the same address), as does a new lesson with an old one's number (a printed card names a
 * lesson by it).
 */
export async function foldedLessons(): Promise<Map<string, Map<string, readonly string[]>>> {
  const out = new Map<string, Map<string, readonly string[]>>();
  for (const lang of loadConfig().locales) {
    const lessons = await lessonPagesFor(lang);
    const ids = new Set(lessons.map((l) => l.slug));
    const number = (id: string) => Number(id.match(/^\d+/)?.[0]);
    const numbers = new Map(lessons.map((l) => [number(l.slug), l.slug]));
    const taken = new Set<string>();
    const folded = new Map<string, readonly string[]>();
    for (const lesson of lessons) {
      const old = lesson.data.replaces ?? [];
      for (const id of old) {
        if (ids.has(id))
          throw new Error(`${lang}/${lesson.slug} replaces ${id}, which is still a lesson: delete it, or take it out of replaces.`);
        if (taken.has(id)) throw new Error(`${lang}: two lessons replace ${id}; keep it in one of them.`);
        // A printed card names a lesson by its number: the old lesson's ticks would land in the new one.
        const heir = numbers.get(number(id));
        if (heir) throw new Error(`${lang}/${heir} has the number of ${id}, which ${lesson.slug} replaces: give it another number.`);
        taken.add(id);
      }
      if (old.length) folded.set(lesson.slug, old);
    }
    out.set(lang, folded);
  }
  return out;
}

/** The lessons a list, a path or the sitemap may name: not those whose switch is off on this site. */
export async function listedLessonPaths() {
  return (await lessonPaths()).filter(({ props }) => !isSwitchedOff(props.lesson));
}

/** Lessons whose steps are written: only these have a player, an end page and a print sheet. */
export async function playableLessonPaths() {
  return (await lessonPaths()).filter(({ props }) => !props.lesson.data.draft);
}

/**
 * Lessons with steps per device (src/lib/progress/devices.ts): one set of pages per device, under
 * /lessons/<id>/<device>/. Lessons that are the same on every device have none.
 */
export async function devicePaths() {
  return (await playableLessonPaths()).flatMap(({ params, props }) =>
    Object.entries(variantsOf(props.lesson.data) ?? {}).map(([device, list]) => ({
      params: { ...params, device },
      props: { ...props, device, list },
    })),
  );
}

/** A page per level that has lessons, with the levels before and after it (that have lessons too). */
export async function levelPaths() {
  const out = [];
  for (const lang of loadConfig().locales) {
    const levels = await lessonLevelsFor(lang);
    for (const [i, level] of levels.entries()) {
      out.push({
        params: { lang: langParam(lang), level: level.id },
        props: { level, before: levels[i - 1] ?? null, after: levels[i + 1] ?? null },
      });
    }
  }
  return out;
}

/**
 * "Where do I start?": one page per question, `n` = its number (question 1 is /where/ itself, so
 * its `n` is left out: wherePaths(true) gives only those). A site without questions has none.
 */
export async function wherePaths(first = false) {
  const out = [];
  for (const lang of loadConfig().locales) {
    const where = await whereFor(lang);
    for (const question of where.questions) {
      if ((question.n === 1) !== first) continue;
      const params = first ? { lang: langParam(lang) } : { lang: langParam(lang), n: String(question.n) };
      out.push({ params, props: { question, total: where.questions.length, textLang: where.lang } });
    }
  }
  return out;
}

/**
 * The Practise page (/practice/) of each language with a lesson that has a Try it or questions
 * (src/lib/practice-page.ts); a site without any practice has none.
 */
export async function practicePaths() {
  const out = [];
  for (const lang of loadConfig().locales) {
    const levels = await practiceLevelsFor(lang);
    if (levels.length) out.push({ params: { lang: langParam(lang) }, props: { levels } });
  }
  return out;
}

export async function pagePaths() {
  const out = [];
  for (const lang of loadConfig().locales) {
    for (const page of await pagesFor(lang)) out.push({ params: { lang: langParam(lang), page: page.slug }, props: { page } });
  }
  return out;
}

/**
 * The pages of the start flow (src/pages/[...lang]/start/, decision 014), `depth` answers deep: 1 the level
 * question (a device kind), 2 the topic question (and a level), 3 the suggested lessons (and a topic).
 * Topics: the lessons of start.choices, then ANY_TOPIC.
 */
export async function startPaths(depth: 1 | 2 | 3) {
  const config = loadConfig();
  const topics = [...(hasStartQuestion(config.start) ? (config.start?.choices ?? []).map((c) => c.lesson) : []), ANY_TOPIC];
  const out = [];
  for (const lang of config.locales) {
    const levels = (await lessonLevelsFor(lang)).map((l) => l.id);
    for (const device of Object.keys(DEVICE_KINDS)) {
      if (depth === 1) {
        out.push({ params: { lang: langParam(lang), device } });
        continue;
      }
      for (const level of levels) {
        if (depth === 2) {
          out.push({ params: { lang: langParam(lang), device, level } });
          continue;
        }
        for (const topic of topics) out.push({ params: { lang: langParam(lang), device, level, topic } });
      }
    }
  }
  return out;
}
