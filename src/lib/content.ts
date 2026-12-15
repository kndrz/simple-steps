/**
 * Lessons, their tracks (groups), levels, skills and pages per language, with fallback: a lesson that is not translated yet
 * is shown from the default language, else from another published language (marked so, with the
 * right lang attribute). Lessons and pages that are not `published` exist only in `npm run dev` and
 * preview builds (SHOW_DRAFTS=true); a draft translation falls back like a missing one. One
 * exception keeps the list whole: a lesson in `review` that no language has published yet shows
 * its short version (not its steps) in production.
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { getCollection } from 'astro:content';
import { loadConfig } from './config';
import { templateContext } from './i18n';
import { checkLesson, formatIssue, type CheckContext } from './lesson-check';
import { asShown, pickVersions } from './lesson-versions';
import { resolveContentLinks } from './links';
import { markdown } from './markdown';
import { renderTemplate } from './template';
import { localeHref } from './urls';
import type { AiStage, Group, Lesson, Level } from './schema';

interface Localized<T> {
  slug: string;
  data: T;
  body: string;
  /** Language the text is actually in (differs from the page language on fallback). */
  lang: string;
  fallback: boolean;
  source: string;
}

/** True in `npm run dev` and in preview builds (SHOW_DRAFTS=true): draft and review lessons are shown, with a ribbon. */
export function showUnpublished(): boolean {
  return import.meta.env.DEV || process.env.SHOW_DRAFTS === 'true';
}

/** Pages have no status; a lesson is live only when published. */
const isPublished = (data: object) => !('status' in data) || data.status === 'published';

function split(id: string) {
  const [lang = '', , ...rest] = id.split('/');
  return { lang, slug: rest.join('/') };
}

let validated: Promise<void> | undefined;

/**
 * A published lesson must pass the lesson checks (src/lib/lesson-check.ts): the build stops with
 * the list of problems, so no host can serve a lesson with a missing picture or a broken link.
 * Runs once per build. Drafts are checked by `npm run lessons:check` only.
 */
function validatePublishedLessons(): Promise<void> {
  validated ??= (async () => {
    const config = loadConfig();
    const shown = (l: string) => config.locales.includes(l);
    const lessons = (await getCollection('lessons'))
      .map((e) => ({ ...split(e.id), data: e.data as Lesson, body: e.body ?? '' }))
      // A lesson in review can be linked to: its short version is live (see localized()).
      .filter((l) => shown(l.lang) && (isPublished(l.data) || showUnpublished() || l.data.status === 'review'));
    const pages = (await getCollection('pages')).map((e) => split(e.id));
    const reachable = (list: { lang: string; slug: string }[], lang: string, slug: string) =>
      list.some((x) => x.slug === slug && (x.lang === lang || x.lang === config.defaultLocale));
    const ctx: CheckContext = {
      exists: (p) => existsSync(resolve('public', p)),
      read: (p) => (existsSync(resolve('public', p)) ? readFileSync(resolve('public', p), 'utf8') : undefined),
      lessonExists: (lang, id) => reachable(lessons, lang, id),
      pageExists: (lang, slug) => reachable(pages, lang, slug),
    };
    const problems = lessons
      .filter((l) => l.data.status === 'published')
      .flatMap((l) =>
        checkLesson({ lang: l.lang, folder: l.slug, lesson: l.data, body: l.body }, ctx)
          .filter((i) => i.level === 'error')
          .map((i) => formatIssue(i, `content/${l.lang}/lessons/${l.slug}`)),
      );
    if (problems.length) {
      throw new Error(`Published lessons must pass the lesson checks (npm run lessons:check):\n${problems.join('\n')}`);
    }
  })();
  return validated;
}

async function localized<T>(collection: 'lessons' | 'pages', lang: string): Promise<Localized<T>[]> {
  const config = loadConfig();
  if (collection === 'lessons') await validatePublishedLessons();
  const byLang = new Map<string, Map<string, Localized<T>>>();
  const inReview = new Map<string, Map<string, Localized<T>>>();
  for (const entry of await getCollection(collection)) {
    const { lang: l, slug } = split(entry.id);
    if (!config.locales.includes(l)) continue;
    const shown = isPublished(entry.data) || showUnpublished();
    // A lesson in review is not live, but its short version is (when no language has it published).
    const shortOnly = !shown && collection === 'lessons' && (entry.data as Lesson).status === 'review';
    if (!shown && !shortOnly) continue;
    const target = shown ? byLang : inReview;
    const own = target.get(l) ?? new Map<string, Localized<T>>();
    target.set(l, own);
    const data = collection === 'lessons' ? asShown(entry.data as Lesson, config.features, shortOnly) : entry.data;
    own.set(slug, {
      slug,
      data: data as T,
      body: entry.body ?? '',
      lang: l,
      fallback: false,
      source: entry.filePath ?? `content/${entry.id}`,
    });
  }
  const order = [...new Set([lang, config.defaultLocale, ...config.locales])];
  return pickVersions(order, byLang, inReview).map(({ version, from }) => (from === lang ? version : { ...version, fallback: true }));
}

export type LocalizedLesson = Localized<Lesson>;
export type LocalizedPage = Localized<{ title: string; description?: string }>;

export interface LocalizedGroups {
  groups: Group[];
  /** Language the group names are actually in. */
  lang: string;
  source: string;
}

/** The languages whose files stand in for `lang`'s, in order: its own, the default language's, then the others (as for lessons). */
function fallbackOrder(lang: string): string[] {
  const config = loadConfig();
  return [...new Set([lang, config.defaultLocale, ...config.locales])];
}

/** "lt/groups" → "lt" */
const langOfEntry = (id: string) => id.split('/')[0] ?? '';

/**
 * The tracks (topics) of the lessons list, in order: content/<lang>/groups.yaml, else the default
 * language's, else any other language's (the same fallback order as lessons).
 */
export async function groupsFor(lang: string): Promise<LocalizedGroups> {
  const files = new Map((await getCollection('groups')).map((e) => [langOfEntry(e.id), e.data.groups]));
  const from = fallbackOrder(lang).find((l) => files.has(l)) ?? lang;
  const groups = files.get(from);
  if (!groups) throw new Error(`content/${lang}/groups.yaml is missing: it names the tracks of the lessons list`);
  return { groups, lang: from, source: `content/${from}/groups.yaml` };
}

export interface LocalizedLevels {
  /** From the first rung to the last. */
  levels: Level[];
  /** The rungs of the AI ladder, in order. */
  aiStages: AiStage[];
  /** Language the words are actually in. */
  lang: string;
  source: string;
}

/**
 * The levels and the AI ladder: content/<lang>/levels.yaml, else the default language's, else any
 * other language's (as for tracks).
 */
export async function levelsFor(lang: string): Promise<LocalizedLevels> {
  const files = new Map((await getCollection('levels')).map((e) => [langOfEntry(e.id), e.data]));
  const from = fallbackOrder(lang).find((l) => files.has(l)) ?? lang;
  const data = files.get(from);
  if (!data) throw new Error(`content/${lang}/levels.yaml is missing: it names the levels of the lessons`);
  return { levels: data.levels, aiStages: data.aiStages, lang: from, source: `content/${from}/levels.yaml` };
}

/** The skills lessons teach and use (content/skills.yaml), as ids every language shares. Empty when a site has none. */
export async function skillIds(): Promise<string[]> {
  return (await getCollection('skills')).flatMap((e) => e.data.skills);
}

export interface SkillName {
  name: string;
  /** Language the name is in (differs from the page language on fallback). */
  lang: string;
}

/**
 * The name of every skill of content/skills.yaml in a language: from content/<lang>/skills.yaml,
 * else the default language's name, else another language's, else the id itself.
 */
export async function skillNamesFor(lang: string): Promise<Record<string, SkillName>> {
  const files = new Map((await getCollection('skillNames')).map((e) => [langOfEntry(e.id), e.data.names]));
  const order = fallbackOrder(lang);
  const names: Record<string, SkillName> = {};
  for (const id of await skillIds()) {
    const from = order.find((l) => files.get(l)?.[id]);
    names[id] = { name: (from && files.get(from)?.[id]) || id, lang: from ?? lang };
  }
  return names;
}

/** Every lesson in the order of the lessons list: group by group, then by `order`. */
export async function lessonsFor(lang: string): Promise<LocalizedLesson[]> {
  const list = await localized<Lesson>('lessons', lang);
  const { groups, source } = await groupsFor(lang);
  const place = new Map(groups.map((g, i) => [g.id, i]));
  for (const l of list) {
    if (!place.has(l.data.group)) throw new Error(`${l.source}: group "${l.data.group}" is not in ${source}`);
  }
  return list.sort(
    (a, b) =>
      (place.get(a.data.group) ?? 0) - (place.get(b.data.group) ?? 0) || a.data.order - b.data.order || a.slug.localeCompare(b.slug),
  );
}

export interface LessonGroup extends Group {
  /** Language of the group's name (for the lang attribute on fallback). */
  lang: string;
  lessons: LocalizedLesson[];
}

/** The lessons list as it is shown: each group with its lessons. Groups without lessons are left out. */
export async function lessonGroupsFor(lang: string): Promise<LessonGroup[]> {
  const { groups, lang: groupLang } = await groupsFor(lang);
  const lessons = await lessonsFor(lang);
  return groups
    .map((g) => ({ ...g, lang: groupLang, lessons: lessons.filter((l) => l.data.group === g.id) }))
    .filter((g) => g.lessons.length > 0);
}

export async function pagesFor(lang: string): Promise<LocalizedPage[]> {
  return localized('pages', lang);
}

const prepare = (text: string, lang: string, source: string) =>
  resolveContentLinks(renderTemplate(text, templateContext(lang), source, { escapeHtml: true }), lang, localeHref);

/** Fill {{placeholders}} (HTML-escaped), resolve lesson:/page: links, then Markdown to HTML (raw HTML is escaped; build time only). */
export function renderMarkdown(text: string, lang: string, source: string): string {
  return markdown.parse(prepare(text, lang, source), { async: false });
}

export function renderInline(text: string, lang: string, source: string): string {
  return markdown.parseInline(prepare(text, lang, source), { async: false });
}

/** Fill placeholders in a plain string (titles, alt text). */
export function fill(text: string, lang: string, source: string): string {
  return renderTemplate(text, templateContext(lang), source);
}
