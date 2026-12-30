/**
 * The lesson facts a page's script fetches once there is progress on the device, one file per list
 * and language (src/lib/lesson-data.ts): home-lt.json, walk-lt.json, look-back-lt.json, search-lt.json, …
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { loadConfig } from '../../lib/config';
import { LESSON_DATA, type LessonDataKind, lessonDataText } from '../../lib/lesson-data';

export const getStaticPaths: GetStaticPaths = () =>
  loadConfig().locales.flatMap((lang) => LESSON_DATA.map((kind) => ({ params: { file: `${kind}-${lang}` }, props: { lang, kind } })));

export const GET: APIRoute = async ({ props }) => {
  const { lang, kind } = props as { lang: string; kind: LessonDataKind };
  return new Response(await lessonDataText(lang, kind), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
