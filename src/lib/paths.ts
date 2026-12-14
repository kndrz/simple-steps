import { loadConfig } from './config';
import { lessonsFor, pagesFor } from './content';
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

export async function pagePaths() {
  const out = [];
  for (const lang of loadConfig().locales) {
    for (const page of await pagesFor(lang)) out.push({ params: { lang: langParam(lang), page: page.slug }, props: { page } });
  }
  return out;
}
