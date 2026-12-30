/**
 * The lesson facts the browser needs only once there is progress on the device (finding 28 of the
 * 2026-12-28 review: home carried two lists of every lesson inline, the lesson lists one more, 110 to
 * 240 KB a page). Each list is one small file per language (src/pages/lesson-data/[file].json.ts),
 * fetched from this site only when a script needs it (src/lib/client/lesson-data.ts) and cached by
 * the browser across pages: a first visit downloads none of them.
 */
import { fill, hasCheck, lessonsFor, walkFor } from './content';
import { lookBackLessonsFor } from './practice-page';
import { forEveryDevice, variantsOf } from './progress/devices';
import { ticksOf } from './schema';
import { asset, localeHref } from './urls';

/** The lists: home's lessons, the walking order, the look back's lessons, the search words. */
export const LESSON_DATA = ['home', 'walk', 'look-back', 'search'] as const;
export type LessonDataKind = (typeof LESSON_DATA)[number];

/** The address of one list in one language. */
export function lessonDataHref(lang: string, kind: LessonDataKind): string {
  return asset(`lesson-data/${kind}-${lang}.json`);
}

/** Home's lessons, as src/scripts/home.ts reads them. */
async function homeLessons(lang: string) {
  return Promise.all(
    (await lessonsFor(lang)).map(async (l) => ({
      id: l.slug,
      title: fill(l.data.title, l.lang, l.source),
      steps: l.data.steps.length,
      variants: variantsOf(l.data),
      ...(l.data.platforms?.length && !forEveryDevice(l.data.platforms) ? { platforms: l.data.platforms } : {}),
      ticks: ticksOf(l.data),
      check: await hasCheck(l),
      draft: l.data.draft,
      url: localeHref(lang, 'lessons', l.slug),
    })),
  );
}

/**
 * The words the search box on the lessons list looks in, by lesson (src/scripts/lesson-search.ts):
 * title, summary and the short version, without Markdown marks.
 */
async function searchWords(lang: string): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  for (const l of await lessonsFor(lang)) {
    out[l.slug] = [l.data.title, l.data.summary, ...l.data.short]
      .map((x) => fill(x, l.lang, l.source))
      .join(' ')
      .replace(/[*_`]/g, '');
  }
  return out;
}

/** One list in one language, as the JSON text its file holds. */
export async function lessonDataText(lang: string, kind: LessonDataKind): Promise<string> {
  if (kind === 'walk') return walkFor(lang);
  if (kind === 'home') return JSON.stringify(await homeLessons(lang));
  if (kind === 'look-back') return JSON.stringify(await lookBackLessonsFor(lang));
  return JSON.stringify(await searchWords(lang));
}
