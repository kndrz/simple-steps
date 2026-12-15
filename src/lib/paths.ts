import { loadConfig } from './config';
import { lessonLevelsFor, lessonsFor, pagesFor, whereFor } from './content';
import { variantsOf } from './progress/devices';
import { langParam } from './urls';

// The default language has no URL segment (it lives at the site root), so its `lang` param is
// undefined: src/pages/[...lang]/ matches zero or one segment. Pages read it with langOf().

export function localePaths() {
  return loadConfig().locales.map((lang) => ({ params: { lang: langParam(lang) } }));
}

export async function lessonPaths() {
  const out = [];
  for (const lang of loadConfig().locales) {
    const lessons = await lessonsFor(lang);
    for (const [i, lesson] of lessons.entries()) {
      out.push({ params: { lang: langParam(lang), lesson: lesson.slug }, props: { lesson, next: lessons[i + 1] ?? null } });
    }
  }
  return out;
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

export async function pagePaths() {
  const out = [];
  for (const lang of loadConfig().locales) {
    for (const page of await pagesFor(lang)) out.push({ params: { lang: langParam(lang), page: page.slug }, props: { page } });
  }
  return out;
}
