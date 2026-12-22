/**
 * /sitemap.xml for search engines: every language's home, lists of lessons (by level, by topic),
 * the levels and each level's page, the start question, the first page of "Where do I start?",
 * the Practise page, each published lesson and the info pages. Only on a public build: a hidden
 * test build (NOINDEX=true) has no sitemap at all (getStaticPaths returns nothing).
 */
import type { APIRoute } from 'astro';
import { loadConfig } from '../lib/config';
import { isNoindexBuild } from '../lib/context';
import { levelPaths, listedLessonPaths, pagePaths, practicePaths, wherePaths } from '../lib/paths';
import { hasStartQuestion } from '../lib/start';
import { absolute, langOf, localeHref } from '../lib/urls';

export function getStaticPaths() {
  return isNoindexBuild() ? [] : [{ params: { sitemap: 'sitemap' } }];
}

const escapeXml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async () => {
  const config = loadConfig();
  const urls: string[] = [];
  for (const lang of config.locales) {
    urls.push(localeHref(lang), localeHref(lang, 'lessons'), localeHref(lang, 'lessons', 'topics'), localeHref(lang, 'levels'));
    if (hasStartQuestion(config.start)) urls.push(localeHref(lang, 'start'));
  }
  for (const { params } of await levelPaths()) urls.push(localeHref(langOf(params.lang), 'levels', params.level));
  // The questions after the first are steps of one walk, like a lesson's steps: not listed.
  for (const { params } of await wherePaths(true)) urls.push(localeHref(langOf(params.lang), 'where'));
  for (const { params } of await practicePaths()) urls.push(localeHref(langOf(params.lang), 'practice'));
  // A lesson whose switch is off on this site keeps its page but is not listed (src/lib/paths.ts).
  for (const { params, props } of await listedLessonPaths()) {
    if (props.lesson.data.status === 'published') urls.push(localeHref(langOf(params.lang), 'lessons', params.lesson));
  }
  for (const { params } of await pagePaths()) urls.push(localeHref(langOf(params.lang), params.page));
  const body = [...new Set(urls)].map((u) => `  <url><loc>${escapeXml(absolute(u))}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    },
  );
};
