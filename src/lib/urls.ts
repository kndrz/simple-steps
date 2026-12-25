import { loadConfig } from './config';
import { localePath, localeSegment } from './locale-path';

/**
 * A page of the site in one language: localeHref('lt', 'lessons') → "/lessons/" when lt is the
 * default language, localeHref('en', 'lessons') → "/en/lessons/". Use this for every page link.
 */
export function localeHref(lang: string, ...parts: (string | number)[]): string {
  return localePath(loadConfig(), lang, ...parts);
}

/**
 * The list of lessons, opened at one lesson's card (LessonCard.astro's id): a learner who leaves a
 * lesson by "Lessons" finds the lesson they were in, with its "Continue", without a long search.
 */
export function lessonsAt(lang: string, slug: string): string {
  return `${localeHref(lang, 'lessons')}#lesson-${slug}`;
}

/** The route parameter for a language: undefined for the default language (src/pages/[...lang]/). */
export function langParam(lang: string): string | undefined {
  return localeSegment(loadConfig(), lang);
}

/** The language of a page from its route parameter (none = the default language). */
export function langOf(param: string | undefined): string {
  return param ?? loadConfig().defaultLocale;
}

/** A file from public/ (no trailing slash). */
export function asset(path: string): string {
  return loadConfig().basePath + path.replace(/^\/+/, '');
}

/** Absolute address (canonical links). */
export function absolute(path: string): string {
  return loadConfig().url + path;
}
