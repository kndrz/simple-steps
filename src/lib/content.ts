/**
 * Lessons, their tracks (groups), levels, skills and pages per language, with fallback: a lesson that is not translated yet
 * is shown from the default language, else from another published language (marked so, with the
 * right lang attribute). Lessons and pages that are not `published` exist only in `npm run dev` and
 * preview builds (SHOW_DRAFTS=true); a draft translation falls back like a missing one. One
 * exception keeps the list whole: a lesson in `review` that no language has published yet shows
 * its short version (not its steps) in production; so does a lesson marked `unverified:` on a
 * site that does not allow it (shownAs in lesson-versions.ts).
 */
import { keepShortHyphens, keepWordsWhole } from './hyphens';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { getCollection } from 'astro:content';
import { loadConfig } from './config';
import { localeFiles, makeT, templateContext } from './i18n';
import { allSkillNames, allSkills, curriculumIssues, learnFirst, levelPath, type WhereQuestion, whereWalk } from './curriculum';
import {
  checkLesson,
  formatIssue,
  hintWordsOf,
  openWordsOf,
  patternStrictOf,
  textBudgetOf,
  type CheckContext,
  unverifiedAllowed,
} from './lesson-check';
import { asShown, pickVersions, shownAs, switchedOff, withCountrySites } from './lesson-versions';
import { resolveContentLinks } from './links';
import type { StartLesson } from './start';
import { emailWords } from './email-copy';
import { createMarkdown } from './markdown';
import { offWordsOf, platformNamesOf, playerKeysOf, stepKeysOf } from './picture-checks';
import { pictureMarkCount, pictureNumbers } from './picture-numbers';
import { renderTemplate } from './template';
import { backFamily, type BackFamily } from './open-link';
import { localeHref } from './urls';
import type { Practice } from './practice';
import type { LessonFacts } from './progress/state';
import { deviceForNext, forEveryDevice, sharedStart, variantsOf } from './progress/devices';
import { ticksOf, type AiStage, type Group, type Lesson, type Level } from './schema';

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
    const practice = new Map((await getCollection('practice')).map((e) => [e.id.replace(/\/practice$/, ''), e.data as Practice]));
    const reachable = (list: { lang: string; slug: string }[], lang: string, slug: string) =>
      list.some((x) => x.slug === slug && (x.lang === lang || x.lang === config.defaultLocale));
    const ctx: CheckContext = {
      exists: (p) => existsSync(resolve('public', p)),
      read: (p) => (existsSync(resolve('public', p)) ? readFileSync(resolve('public', p), 'utf8') : undefined),
      lessonExists: (lang, id) => reachable(lessons, lang, id),
      pageExists: (lang, slug) => reachable(pages, lang, slug),
      allowUnverified: unverifiedAllowed(config.allowUnverified, config.url),
      sameFile: (a, b) => {
        const [x, y] = [resolve('public', a), resolve('public', b)];
        return existsSync(x) && existsSync(y) && readFileSync(x).equals(readFileSync(y));
      },
      pictureNumbers: pictureNumbers(),
      pictureMarks: pictureMarkCount(),
      quotes: (lang) => {
        const quotes = (localeFiles[lang]?.meta as Record<string, unknown> | undefined)?.quotes;
        return typeof quotes === 'string' ? quotes : undefined;
      },
      openWords: (lang) => openWordsOf(localeFiles[lang] as Parameters<typeof openWordsOf>[0]),
      textBudget: (lang) => textBudgetOf(localeFiles[lang]?.meta as Record<string, unknown> | undefined),
      patternStrict: (lang) => patternStrictOf(localeFiles[lang]?.meta as Record<string, unknown> | undefined),
      // The optional word lists: rule label skips a cookie window's key.
      hintWords: (lang) => hintWordsOf(localeFiles[lang]?.meta as Record<string, unknown> | undefined),
      offWords: (lang) => offWordsOf(localeFiles[lang]?.meta as Record<string, unknown> | undefined),
      playerKeys: (lang) => playerKeysOf(localeFiles[lang] as { player?: Record<string, unknown> } | undefined),
      stepKeys: (lang) => stepKeysOf(localeFiles[lang] as { player?: Record<string, unknown> } | undefined),
      platformNames: (lang) => platformNamesOf(localeFiles[lang] as { platforms?: Record<string, unknown> } | undefined),
    };
    const problems = lessons
      .filter((l) => l.data.status === 'published')
      .flatMap((l) =>
        checkLesson(
          { lang: l.lang, folder: l.slug, lesson: l.data, body: l.body, practice: practice.get(`${l.lang}/lessons/${l.slug}`) },
          ctx,
        )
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
  const site = { showUnpublished: showUnpublished(), allowUnverified: unverifiedAllowed(config.allowUnverified, config.url) };
  for (const entry of await getCollection(collection)) {
    const { lang: l, slug } = split(entry.id);
    if (!config.locales.includes(l)) continue;
    // A lesson in review (or unverified where the site does not allow it) is not live, but its
    // short version is, when no language has it live in full.
    const how =
      collection === 'lessons' ? shownAs(entry.data as Lesson, site) : isPublished(entry.data) || site.showUnpublished ? 'full' : 'none';
    if (how === 'none') continue;
    const shortOnly = how === 'short';
    const target = shortOnly ? inReview : byLang;
    const own = target.get(l) ?? new Map<string, Localized<T>>();
    target.set(l, own);
    const data =
      collection === 'lessons'
        ? withCountrySites(asShown(entry.data as Lesson, config.features, shortOnly), config.countrySites)
        : entry.data;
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
  return {
    levels: data.levels.map(joinShortHyphens),
    aiStages: data.aiStages.map(joinShortHyphens),
    lang: from,
    source: `content/${from}/levels.yaml`,
  };
}

/** The words of a level or AI stage ("„Wi-Fi“" in a summary) keep short hyphens whole; the id stays as written. */
function joinShortHyphens<T extends { id: string }>(entry: T): T {
  const words = (v: unknown): unknown => (typeof v === 'string' ? keepWordsWhole(v) : Array.isArray(v) ? v.map(words) : v);
  return Object.fromEntries(Object.entries(entry).map(([k, v]) => [k, k === 'id' ? v : words(v)])) as T;
}

/** The skills lessons teach and use (content/skills.yaml), as ids every language shares. Empty when a site has none. */
export async function skillIds(): Promise<string[]> {
  const shared = (await getCollection('skills')).flatMap((e) => e.data.skills);
  const lessons = (await getCollection('lessons')).map((e) => ({ id: split(e.id).slug, skills: e.data.skills }));
  return allSkills(shared, lessons);
}

/** content/skills.yaml alone, without the skills lessons bring. */
async function sharedSkillIds(): Promise<string[]> {
  return (await getCollection('skills')).flatMap((e) => e.data.skills);
}

/** The names a language's own files give: content/<lang>/skills.yaml, then its lessons' `skills:`. */
async function ownSkillNames(lang: string): Promise<Record<string, string>> {
  const file = (await getCollection('skillNames')).find((e) => langOfEntry(e.id) === lang)?.data.names;
  const lessons = (await getCollection('lessons')).filter((e) => langOfEntry(e.id) === lang).map((e) => e.data);
  return allSkillNames(file, lessons);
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
  const langs = [...new Set((await getCollection('lessons')).map((e) => langOfEntry(e.id)))];
  for (const e of await getCollection('skillNames')) if (!langs.includes(langOfEntry(e.id))) langs.push(langOfEntry(e.id));
  const files = new Map(await Promise.all(langs.map(async (l) => [l, await ownSkillNames(l)] as const)));
  const order = fallbackOrder(lang);
  const names: Record<string, SkillName> = {};
  for (const id of await skillIds()) {
    const from = order.find((l) => files.get(l)?.[id]);
    names[id] = { name: (from && files.get(from)?.[id]) || id, lang: from ?? lang };
  }
  return names;
}

/** Rules whose errors stop the build for any lesson it shows: a lesson without a known level or track has no place in the lists. */
const PLACEMENT_RULES = new Set(['level', 'track']);

const curriculumChecked = new Map<string, Promise<void>>();

/**
 * The curriculum rules (src/lib/curriculum.ts) over the lessons of one language, as this build
 * shows them. The build stops on an error of a published lesson or of a file (levels.yaml,
 * groups.yaml, skills.yaml), and on a shown lesson whose level or track does not exist. Hints are
 * for `npm run lessons:check`. Runs once per language and build.
 */
function validateCurriculum(lang: string, lessons: LocalizedLesson[]): Promise<void> {
  const known = curriculumChecked.get(lang);
  if (known) return known;
  const run = (async () => {
    const config = loadConfig();
    const [levels, groups, skills] = await Promise.all([levelsFor(lang), groupsFor(lang), skillIds()]);
    // A language without its own skills.yaml shows the default language's names, checked there.
    const hasFile = (await getCollection('skillNames')).some((e) => langOfEntry(e.id) === lang);
    const [own, shared] = await Promise.all([hasFile ? ownSkillNames(lang) : undefined, sharedSkillIds()]);
    const reference =
      lang === config.defaultLocale
        ? undefined
        : await Promise.all([levelsFor(config.defaultLocale), groupsFor(config.defaultLocale)]).then(([l, g]) => ({
            lang: config.defaultLocale,
            ladder: l,
            tracks: g.groups.map((x) => x.id),
          }));
    const published = new Set(
      (await getCollection('lessons')).filter((e) => e.data.status === 'published').map((e) => `${langOfEntry(e.id)}/${split(e.id).slug}`),
    );
    const bySlug = new Map(lessons.map((l) => [l.slug, l]));
    const issues = curriculumIssues({
      lessons: lessons.map((l) => ({ ...l.data, id: l.slug })),
      ladder: levels,
      tracks: groups.groups.map((g) => g.id),
      skills,
      shared,
      names: own,
      reference,
      files: { levels: levels.source, tracks: groups.source, names: `content/${lang}/skills.yaml` },
    });
    const problems = issues
      .filter((i) => i.level === 'error')
      .flatMap((i) => {
        const lesson = i.lesson ? bySlug.get(i.lesson) : undefined;
        if (!lesson) return [formatIssue(i, `content/${lang}`)];
        const blocking = published.has(`${lesson.lang}/${lesson.slug}`) || PLACEMENT_RULES.has(i.rule);
        return blocking ? [formatIssue(i, `content/${lesson.lang}/lessons/${lesson.slug}`)] : [];
      });
    if (problems.length) {
      throw new Error(`Levels, tracks and skills must pass their checks (npm run lessons:check):\n${problems.join('\n')}`);
    }
  })();
  curriculumChecked.set(lang, run);
  return run;
}

/** A lesson as the curriculum functions take it, with the way back to the lesson. */
const forCurriculum = (l: LocalizedLesson) => ({ ...l.data, id: l.slug, localized: l });

/** True while a switch this lesson needs is off on this site (src/lib/lesson-versions.ts › switchedOff). */
export function isSwitchedOff(lesson: LocalizedLesson): boolean {
  return switchedOff(lesson.data, loadConfig().features);
}

/**
 * Every lesson that has a page, in the walking order of the site: the lessons of lessonsFor() and
 * those whose switch is off on this site (they keep their address, but no list shows them).
 */
export async function lessonPagesFor(lang: string): Promise<LocalizedLesson[]> {
  const list = await localized<Lesson>('lessons', lang);
  await validateCurriculum(lang, list);
  const { levels } = await levelsFor(lang);
  return levelPath(list.map(forCurriculum), levels).map((l) => l.localized);
}

/**
 * Every lesson in the walking order of the site, the level path: level by level from the first
 * rung, each level in its suggested order (src/lib/curriculum.ts › levelPath). "Next lesson", home,
 * the lists, my progress and the progress card all follow it. A lesson whose switch is off on
 * this site (`needs:`) is left out: nobody is sent to something that is not there.
 */
export async function lessonsFor(lang: string): Promise<LocalizedLesson[]> {
  return (await lessonPagesFor(lang)).filter((l) => !isSwitchedOff(l));
}

/**
 * The lessons a learner may be sent to on a detour and brought back from (src/scripts/detour.ts):
 * the ones a step's `detour:` names, and the one "Stuck?" teaches the screenshot in
 * (site.config.yaml › askAi › lesson). Their pages have the key back, and their last step goes back.
 */
export async function isDetourTarget(lang: string, slug: string): Promise<boolean> {
  if (loadConfig().askAi?.lesson === slug) return true;
  return (await lessonsFor(lang)).some((l) => l.data.steps.some((s) => s.detour?.lesson === slug));
}

/**
 * A lesson the walking order puts before the one "Stuck?" teaches the screenshot in (site.config.yaml ›
 * askAi › lesson): its learner may not have met a screenshot yet, so its "Stuck?" asks the AI in words
 * (src/components/HelpPanel.astro; walkthrough round 23: lesson 23, at the first level, began with one).
 */
export async function beforeScreenshot(lang: string, slug: string): Promise<boolean> {
  const shot = loadConfig().askAi?.lesson;
  if (!shot) return false;
  const path = (await lessonsFor(lang)).map((l) => l.slug);
  const at = path.indexOf(slug);
  return at !== -1 && at < path.indexOf(shot);
}

/**
 * Every lesson with a page in one language, in the walking order, as starting needs to know it
 * (src/lib/start.ts: the lesson "Start here" opens, the tasks of the start question).
 */
export async function startLessonsFor(lang: string): Promise<(StartLesson & { localized: LocalizedLesson })[]> {
  return (await lessonPagesFor(lang)).map((l) => ({
    slug: l.slug,
    shortOnly: Boolean(l.data.draft) || l.data.steps.length === 0,
    practiceFirst: l.data.practiceFirst === true,
    // A lesson for every device plays its shared first steps without asking (lessons 0, 23 and 25): only one whose step 1 differs asks first.
    perDevice: variantsOf(l.data) !== undefined && !sharedStart(variantsOf(l.data)).includes(1),
    switchedOff: isSwitchedOff(l),
    localized: l,
  }));
}

/** What the browser needs to tell how far a learner is in a lesson (src/lib/progress/state.ts › lessonView). */
export function lessonFacts(lesson: LocalizedLesson, check = false): LessonFacts {
  const { platforms } = lesson.data;
  return {
    steps: variantsOf(lesson.data) ?? lesson.data.steps.length,
    ticks: ticksOf(lesson.data),
    ...(check ? { check } : {}),
    ...(platforms?.length && !forEveryDevice(platforms) ? { platforms } : {}),
  };
}

/** The lesson has questions at the end (practice.yaml `check:`): its last step leads to them. */
export async function hasCheck(lesson: LocalizedLesson): Promise<boolean> {
  return Boolean((await practiceFor(lesson))?.check?.length);
}

/** lessonFacts with its questions at the end, for a page whose script tells "only the questions are left". */
export async function lessonFactsWithCheck(lesson: LocalizedLesson): Promise<LessonFacts> {
  return lessonFacts(lesson, await hasCheck(lesson));
}

/**
 * The walking order of the whole site (lessons with steps) as the lesson lists hand it to their
 * script, so "next for you" is the same lesson in every list, and in none when it is not on the
 * page (src/scripts/lessons.ts): each lesson's id with its steps, tasks and whether questions end it.
 */
export async function walkFor(lang: string): Promise<string> {
  const lessons = (await lessonsFor(lang)).filter((l) => !l.data.draft);
  return JSON.stringify(await Promise.all(lessons.map(async (l) => ({ id: l.slug, ...(await lessonFactsWithCheck(l)) }))));
}

/** A lesson the end of another may offer next, with what its card says (src/components/LessonDone.astro). */
export interface NextCard extends LessonFacts {
  id: string;
  /** Its address, on the learner's device when it has steps for it. */
  href: string;
  title: string;
  /** The language of its words when they are a fallback. */
  lang?: string;
  about: string;
  minutes: number;
  /** Its number of steps on that device, or the same on every device; none when it differs. */
  count?: number;
}

/**
 * The number of steps a lesson's card says: on the device, or the same on every device, else none
 * (as on its card in the lists).
 */
export function stepsToSay(lesson: LocalizedLesson, device: string | undefined): number | undefined {
  const variants = variantsOf(lesson.data);
  if (!variants) return lesson.data.steps.length;
  const own = deviceForNext(lesson.data, device);
  const counts = own && variants[own] ? [variants[own].length] : [...new Set(Object.values(variants).map((l) => l.length))];
  return counts.length === 1 ? counts[0] : undefined;
}

/**
 * Every lesson with steps, in the walking order, as the end of a lesson hands them to its script:
 * with the one "next lesson" rule (src/lib/progress/state.ts › nextLessonId) and the learner's
 * progress, it may offer another than the one written in the page (one already finished).
 */
export async function nextCardsFor(lang: string, device: string | undefined): Promise<NextCard[]> {
  const lessons = (await lessonsFor(lang)).filter((l) => !l.data.draft);
  return Promise.all(
    lessons.map(async (l) => {
      const own = deviceForNext(l.data, device);
      const count = stepsToSay(l, device);
      return {
        id: l.slug,
        ...(await lessonFactsWithCheck(l)),
        href: localeHref(lang, 'lessons', l.slug, ...(own ? [own] : [])),
        title: fill(l.data.title, l.lang, l.source),
        ...(l.fallback ? { lang: l.lang } : {}),
        about: fill(l.data.summary, l.lang, l.source),
        minutes: l.data.minutes,
        ...(count !== undefined ? { count } : {}),
      };
    }),
  );
}

/** A drawing of the way back on one device, as the lesson that teaches it shows it. */
export interface WayBackPicture {
  src: string;
  alt: string;
  /** The language of `alt` (the lesson's, which may be a fallback). */
  lang: string;
}

/**
 * The drawings of the way back, per device (android, iphone, computer), from the steps that teach
 * it (`comeBack: true`, lesson 0: one step per device, `only:`). "Show me how to switch tabs"
 * (src/components/WayBackHow.astro) shows the learner's own one, numbered like its lines
 * (locales › wayBack.how.<device>). Empty on a site without such a step: the lines stay, without
 * a picture.
 */
export async function wayBackPictures(lang: string): Promise<Partial<Record<BackFamily, WayBackPicture>>> {
  const out: Partial<Record<BackFamily, WayBackPicture>> = {};
  for (const l of await lessonsFor(lang)) {
    for (const s of l.data.steps) {
      if (!s.comeBack || !s.image) continue;
      for (const device of s.only ?? ['android', 'iphone', 'windows']) {
        const family = backFamily(device);
        if (family && !out[family]) out[family] = { src: s.image.src, alt: fill(s.image.alt, l.lang, l.source), lang: l.lang };
      }
    }
    if (Object.keys(out).length) return out;
  }
  return out;
}

export interface LessonGroup extends Group {
  /** Language of the group's name (for the lang attribute on fallback). */
  lang: string;
  lessons: LocalizedLesson[];
}

/**
 * The lessons by topic: each track of groups.yaml with its lessons, in the walking order (so the
 * easier ones come first). Tracks without lessons are left out.
 */
export async function lessonGroupsFor(lang: string): Promise<LessonGroup[]> {
  const { groups, lang: groupLang } = await groupsFor(lang);
  const lessons = await lessonsFor(lang);
  return groups
    .map((g) => ({ ...g, lang: groupLang, lessons: lessons.filter((l) => l.data.group === g.id) }))
    .filter((g) => g.lessons.length > 0);
}

export interface LessonLevel extends Level {
  /** Language of the level's words (for the lang attribute on fallback). */
  lang: string;
  /** The lessons of this level, in suggested order (src/lib/curriculum.ts › suggestedOrder). */
  lessons: LocalizedLesson[];
}

/** The lessons by level, from the first rung to the last, each in suggested order. Levels without lessons are left out. */
export async function lessonLevelsFor(lang: string): Promise<LessonLevel[]> {
  const { levels, lang: levelLang } = await levelsFor(lang);
  const lessons = await lessonsFor(lang);
  return levels
    .map((level) => ({ ...level, lang: levelLang, lessons: lessons.filter((l) => l.data.level === level.id) }))
    .filter((level) => level.lessons.length > 0);
}

export interface Where {
  /** One question per page, in order; empty when this site has none (then there is no "Where do I start?"). */
  questions: WhereQuestion[];
  /** Language of the questions (levels.yaml may fall back to another language's). */
  lang: string;
}

/**
 * "Where do I start?" (src/lib/curriculum.ts › whereWalk): the questions of levels.yaml, each
 * answer leading to a level that has lessons in this build.
 */
export async function whereFor(lang: string): Promise<Where> {
  const { levels, lang: from } = await levelsFor(lang);
  const shown = new Set((await lessonLevelsFor(lang)).map((l) => l.id));
  return { questions: whereWalk(levels, (id) => shown.has(id)), lang: from };
}

export interface LearnFirstEntry {
  /** The skill the lesson is there for, with its name in this language (or the fallback's). */
  skill: string;
  name: SkillName;
  lesson: LocalizedLesson;
}

/**
 * "Good to know first" on a lesson's cover: the lessons of this build that teach what it uses
 * (src/lib/curriculum.ts › learnFirst), each with the skill as the reason. Empty: show nothing.
 */
export async function learnFirstFor(lang: string, lesson: LocalizedLesson): Promise<LearnFirstEntry[]> {
  const { levels } = await levelsFor(lang);
  const lessons = (await lessonsFor(lang)).map(forCurriculum);
  const names = await skillNamesFor(lang);
  return learnFirst(forCurriculum(lesson), lessons, levels).map((e) => ({
    skill: e.skill,
    name: names[e.skill] ?? { name: e.skill, lang },
    lesson: e.lesson.localized,
  }));
}

/**
 * A lesson's "Try it" screen and "Check yourself" questions (content/<lang>/lessons/<id>/practice.yaml),
 * in the language its text is shown in (so a fallback lesson brings its own). None for a lesson
 * that shows only its short version.
 */
export async function practiceFor(lesson: LocalizedLesson): Promise<Practice | undefined> {
  if (lesson.data.draft || lesson.data.steps.length === 0) return undefined;
  const entry = (await getCollection('practice')).find((e) => e.id === `${lesson.lang}/lessons/${lesson.slug}/practice`);
  return entry?.data as Practice | undefined;
}

export async function pagesFor(lang: string): Promise<LocalizedPage[]> {
  return localized('pages', lang);
}

const prepare = (text: string, lang: string, source: string) =>
  keepShortHyphens(resolveContentLinks(renderTemplate(text, templateContext(lang), source, { escapeHtml: true }), lang, localeHref));

/** One Markdown renderer per language: its outside links say "(opens in a new tab)" in that language. */
const renderers = new Map<string, ReturnType<typeof createMarkdown>>();
const markdownFor = (lang: string) => {
  let md = renderers.get(lang);
  if (!md) {
    const t = makeT(lang);
    md = createMarkdown(t('open.newTab'), emailWords(t));
    renderers.set(lang, md);
  }
  return md;
};

/**
 * Fill {{placeholders}} (HTML-escaped), resolve lesson:/page: links, then Markdown to HTML (raw HTML
 * is escaped; outside links open in a new tab, src/lib/markdown.ts; build time only).
 */
export function renderMarkdown(text: string, lang: string, source: string): string {
  return markdownFor(lang).parse(prepare(text, lang, source), { async: false });
}

export function renderInline(text: string, lang: string, source: string): string {
  return markdownFor(lang).parseInline(prepare(text, lang, source), { async: false });
}

/** Fill placeholders in a plain string (titles, alt text). */
export function fill(text: string, lang: string, source: string): string {
  return keepWordsWhole(renderTemplate(text, templateContext(lang), source));
}
