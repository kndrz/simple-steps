#!/usr/bin/env node
/**
 * Check every lesson in every language of the site (docs/LESSONS.md):
 *
 *   npm run lessons:check                     all lessons
 *   npm run lessons:check -- --lang lt        one language (also one that is not in locales yet)
 *   npm run lessons:check -- --lesson 01-email
 *   npm run lessons:check -- --quiet          errors only, and the outside sites on one line
 *
 * Schema, folder = id, pictures and videos exist (in this language's folders, within the size
 * budget), captions for every video, links between lessons, no TODO left, the source of a
 * translation exists, the same steps and media file names in every language, no raw HTML (lessons
 * and pages), outside links https only, plus hints: plain language, and a `reviewed:` day that is over 6 months old
 * (facts about other companies' apps go stale). Levels, tracks and skills (src/lib/curriculum.ts):
 * known ids, no cycles, one number per lesson, the same ids in every language, plus hints (a skill
 * nobody teaches, a level without a safety lesson …). Errors in a published lesson (or in
 * levels.yaml, groups.yaml, skills.yaml) fail (exit 1); in a draft or review lesson they are
 * listed as reminders. Part of `npm run gate`. Only the languages of `locales` in site.config.yaml
 * are checked; a content folder of another language (a fork keeps upstream's) gets one line.
 *
 * For the reviewer: every outside site a lesson leads to, its "Open …" keys included, per lesson
 * and (with --quiet too, so in the gate's log) all together, the rare ones first: a new one shows.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { parse } from 'yaml';
import {
  checkAcrossLanguages,
  checkPageText,
  checkLesson,
  externalHosts,
  forStatus,
  formatIssue,
  allowUnverifiedProblem,
  linkProblems,
  localeMetaProblems,
  openWordsOf,
  patternStrictOf,
  positionWordsOf,
  hintWordsOf,
  rawHtml,
  textBudgetOf,
  unverifiedAllowed,
  type CheckContext,
  type Issue,
} from '../src/lib/lesson-check.ts';
import { asShown, pickVersions, shownAs } from '../src/lib/lesson-versions.ts';
import type { z } from 'astro/zod';
import { allSkillNames, allSkills, skillHomeIssues, type CurriculumLesson, curriculumIssues, type Ladder } from '../src/lib/curriculum.ts';
import { offWordsOf, platformNamesOf, playerKeysOf, stepKeysOf } from '../src/lib/picture-checks.ts';
import { pictureMarkCount, pictureNumbers } from '../src/lib/picture-numbers.ts';
import { type Practice, practiceSchema } from '../src/lib/practice.ts';
import { groupsSchema, type Lesson, lessonSchema, levelsSchema, skillNamesSchema, skillsSchema } from '../src/lib/schema.ts';
import { lessonIds, notInLocales, practiceFile, readLesson, readSiteConfig, siteLangs } from './lib/lessons.ts';
import { budgetProblems } from './lib/media.mjs';
import { answerHelp, isMain } from './lib/cli.ts';

interface Loaded {
  lang: string;
  id: string;
  lesson?: Lesson;
  body: string;
  /** Its practice.yaml ("Try it", "Check yourself"), when there is one and it is valid. */
  practice?: Practice;
  issues: Issue[];
}

/** practice.yaml next to a lesson: its data, nothing when there is none, or its problems (schema issues). */
function loadPractice(lang: string, id: string, root: string): { practice?: Practice; issues: Issue[] } {
  const file = practiceFile(lang, id, root);
  if (!existsSync(file)) return { issues: [] };
  try {
    const parsed = practiceSchema.safeParse(parse(readFileSync(file, 'utf8')));
    if (parsed.success) return { practice: parsed.data, issues: [] };
    return {
      issues: parsed.error.issues.map((i) => ({
        rule: 'schema',
        level: 'error' as const,
        where: `practice.yaml › ${i.path.join('.') || 'file'}`,
        message: i.message,
      })),
    };
  } catch (e) {
    return {
      issues: [
        { rule: 'schema', level: 'error', where: 'practice.yaml', message: (e as Error).message.split('\n')[0] ?? 'not valid YAML' },
      ],
    };
  }
}

export function loadAll(root = '.', langs = siteLangs(root).langs): Loaded[] {
  const out: Loaded[] = [];
  for (const lang of langs) {
    for (const id of lessonIds(lang, root)) {
      try {
        const file = readLesson(lang, id, root);
        const parsed = lessonSchema.safeParse(file.data);
        const { practice, issues: practiceIssues } = loadPractice(lang, id, root);
        if (parsed.success) out.push({ lang, id, lesson: parsed.data, body: file.body, practice, issues: practiceIssues });
        else {
          const issues = parsed.error.issues.map((i) => ({
            rule: 'schema',
            level: 'error' as const,
            where: i.path.join('.') || 'front matter',
            message: i.message,
          }));
          out.push({ lang, id, body: file.body, issues });
        }
      } catch (e) {
        out.push({
          lang,
          id,
          body: '',
          issues: [{ rule: 'schema', level: 'error', where: 'file', message: String((e as Error).message) }],
        });
      }
    }
  }
  return out;
}

/** The language the others are compared with: defaultLocale of site.config.yaml (when readable). */
function siteConfig(root: string): {
  locales?: string[];
  features?: Record<string, boolean>;
  defaultLocale?: string;
  allowUnverified?: unknown;
  url?: unknown;
  templateLocale?: unknown;
} {
  return readSiteConfig(root);
}

/** The language forks copy from: templateLocale of site.config.yaml (en when it does not say). */
function templateLang(root: string): string {
  const value = siteConfig(root).templateLocale;
  return typeof value === 'string' && value ? value : 'en';
}

function defaultLang(root: string): string | undefined {
  return siteConfig(root).defaultLocale;
}

/** An issue of a file every lesson of a language shares (levels.yaml, groups.yaml, skills.yaml). */
export interface FileIssue {
  lang: string;
  issue: Issue;
}

/** A YAML file of content/ checked against its schema: its data, nothing when it is missing, or the problem. */
function readYaml<S extends z.ZodType>(root: string, path: string, schema: S): { data?: z.output<S>; problem?: string } {
  const file = join(root, path);
  if (!existsSync(file)) return {};
  try {
    const parsed = schema.safeParse(parse(readFileSync(file, 'utf8')));
    if (parsed.success) return { data: parsed.data };
    const first = parsed.error.issues[0];
    return { problem: `${first?.path.join('.') || 'file'}: ${first?.message ?? 'not valid'}` };
  } catch (e) {
    return { problem: (e as Error).message.split('\n')[0] };
  }
}

/**
 * The curriculum rules for every language: over its own lessons and the ones it falls back to (as
 * learners get them), with its levels.yaml and groups.yaml (or the default language's). Issues of
 * a lesson go to that lesson in its own language; issues of a file are returned.
 */
function checkCurriculum(root: string, all: Loaded[], langs: string[]): FileIssue[] {
  const files: FileIssue[] = [];
  const def = defaultLang(root) ?? langs[0] ?? '';
  const fileError = (lang: string, where: string, message: string) =>
    files.push({ lang, issue: { rule: 'schema', level: 'error', where, message } });

  const skillsFile = readYaml(root, 'content/skills.yaml', skillsSchema);
  if (skillsFile.problem) fileError(def, 'content/skills.yaml', skillsFile.problem);
  const shared = skillsFile.data?.skills ?? [];
  // With the new skills lessons bring in their own skills: (src/lib/curriculum.ts › allSkills).
  const skills = allSkills(
    shared,
    all.flatMap((x) => (x.lesson ? [{ id: x.id, skills: x.lesson.skills }] : [])),
  );

  const own = new Map(
    langs.map((lang) => {
      const read = <S extends z.ZodType>(name: string, schema: S) => {
        const r = readYaml(root, `content/${lang}/${name}`, schema);
        if (r.problem) fileError(lang, `content/${lang}/${name}`, r.problem);
        return r.data;
      };
      const levels = read('levels.yaml', levelsSchema);
      const tracks = read('groups.yaml', groupsSchema)?.groups.map((g) => g.id);
      const names = read('skills.yaml', skillNamesSchema)?.names;
      return [lang, { levels, tracks, names }] as const;
    }),
  );
  const order = (lang: string) => [...new Set([lang, def, ...langs])];
  const ladderOf = (lang: string): { ladder: Ladder; from: string } | undefined => {
    const from = order(lang).find((l) => own.get(l)?.levels);
    const levels = from ? own.get(from)?.levels : undefined;
    return from && levels ? { ladder: levels, from } : undefined;
  };
  const tracksOf = (lang: string): { tracks: string[]; from: string } | undefined => {
    const from = order(lang).find((l) => own.get(l)?.tracks);
    const tracks = from ? own.get(from)?.tracks : undefined;
    return from && tracks ? { tracks, from } : undefined;
  };

  // One home for each skill a lesson brings, across the languages (src/lib/curriculum.ts › skillHomeIssues).
  const homes = skillHomeIssues(all.flatMap((x) => (x.lesson ? [{ lang: x.lang, id: x.id, skills: x.lesson.skills }] : [])));
  for (const h of homes)
    all
      .find((x) => x.lang === h.lang && x.id === h.id)
      ?.issues.push({ rule: 'skill', level: 'error', where: 'skills', message: h.message });

  const seen = new Set<string>();
  for (const lang of langs) {
    const ladder = ladderOf(lang);
    const tracks = tracksOf(lang);
    if (!ladder || !tracks) {
      if (!ladder) fileError(lang, `content/${lang}/levels.yaml`, 'missing or not valid, and no other language has one to fall back to');
      if (!tracks) fileError(lang, `content/${lang}/groups.yaml`, 'missing or not valid, and no other language has one to fall back to');
      continue;
    }
    // Its own lessons, then the ones it falls back to (the default language's first).
    const lessons = new Map<string, CurriculumLesson>();
    for (const l of order(lang)) {
      for (const x of all) if (x.lang === l && x.lesson && !lessons.has(x.id)) lessons.set(x.id, x.lesson);
    }
    const refLadder = ladderOf(def);
    const refTracks = tracksOf(def);
    const issues = curriculumIssues({
      lessons: [...lessons.values()],
      ladder: ladder.ladder,
      tracks: tracks.tracks,
      skills,
      shared,
      names: (() => {
        const file = own.get(lang)?.names;
        const mine = all.filter((x) => x.lang === lang && x.lesson).map((x) => ({ skills: x.lesson?.skills }));
        return file ? allSkillNames(file, mine) : undefined;
      })(),
      reference: lang !== def && refLadder && refTracks ? { lang: def, ladder: refLadder.ladder, tracks: refTracks.tracks } : undefined,
      files: {
        levels: `content/${ladder.from}/levels.yaml`,
        tracks: `content/${tracks.from}/groups.yaml`,
        names: `content/${lang}/skills.yaml`,
      },
    });
    for (const { lesson, ...issue } of issues) {
      if (lesson) {
        all.find((x) => x.lang === lang && x.id === lesson)?.issues.push(issue);
        continue;
      }
      // Two languages that share one levels.yaml would report the same thing twice.
      const key = `${issue.where} ${issue.rule} ${issue.message}`;
      if (!seen.has(key)) files.push({ lang, issue });
      seen.add(key);
    }
  }
  return files;
}

/** Every lesson, checked (see checkContent). */
export function checkAll(root = '.', only: { lang?: string; lesson?: string } = {}): Loaded[] {
  return checkContent(root, only).lessons;
}

/** locales/<lang>.json (empty when the language has no UI strings). */
function localeFile(root: string, lang: string): { meta?: Record<string, string>; open?: { button?: string } } {
  const file = join(root, 'locales', `${lang}.json`);
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
}

/** Count only built routes, with the same full, short and fallback versions as content.ts. */
export function lessonLinks(all: Pick<Loaded, 'lang' | 'id' | 'lesson'>[], config: ReturnType<typeof siteConfig>) {
  const full = new Map<string, Map<string, Lesson>>();
  const short = new Map<string, Map<string, Lesson>>();
  const site = {
    showUnpublished: process.env.SHOW_DRAFTS === 'true',
    allowUnverified: unverifiedAllowed(config.allowUnverified, config.url),
  };
  for (const { lang, id, lesson } of all) {
    if (!lesson) continue;
    const how = shownAs(lesson, site);
    if (how === 'none') continue;
    const target = how === 'short' ? short : full;
    const versions = target.get(lang) ?? new Map<string, Lesson>();
    versions.set(id, asShown(lesson, config.features ?? {}, how === 'short'));
    target.set(lang, versions);
  }
  const locales = config.locales ?? [...new Set(all.map((l) => l.lang))];
  const routes = new Map<string, Map<string, number>>();
  for (const lang of new Set(all.map((l) => l.lang).concat(locales))) {
    const order = [...new Set([lang, config.defaultLocale ?? lang, ...locales])];
    routes.set(
      lang,
      new Map(pickVersions(order, full, short).map(({ slug, version }) => [slug, version.draft ? 0 : version.steps.length])),
    );
  }
  return {
    lessonExists: (lang: string, id: string) => routes.get(lang)?.has(id) ?? false,
    lessonSteps: (lang: string, id: string) => routes.get(lang)?.get(id),
  };
}

/** Every lesson with its issues, and the issues of the files of levels, tracks and skills. */
export function checkContent(
  root = '.',
  only: { lang?: string; lesson?: string } = {},
): { lessons: Loaded[]; files: FileIssue[]; others: string[] } {
  const { langs, others } = siteLangs(root, only.lang);
  const all = loadAll(root, langs);
  // Each language's UI strings, read once: the rules ask for its words at every step of every lesson.
  const strings = new Map<string, ReturnType<typeof localeFile>>();
  const locale = (lang: string) => strings.get(lang) ?? strings.set(lang, localeFile(root, lang)).get(lang)!;
  /** Its meta (empty when the language has no UI strings: localeMetaProblems then says so). */
  const meta = (lang: string) => locale(lang).meta ?? {};
  const pub = (p: string) => join(root, 'public', p);
  const pages = (lang: string) =>
    existsSync(join(root, 'content', lang, 'pages'))
      ? readdirSync(join(root, 'content', lang, 'pages')).map((f) => f.replace(/\.md$/, ''))
      : [];
  // Links may point at a lesson in the same language or (fallback) any language that has it.
  const ctx: CheckContext = {
    exists: (p) => existsSync(pub(p)),
    read: (p) => (existsSync(pub(p)) ? readFileSync(pub(p), 'utf8') : undefined),
    ...lessonLinks(all, siteConfig(root)),
    pageExists: (lang, slug) => pages(lang).includes(slug) || langs.some((l) => pages(l).includes(slug)),
    quotes: (lang) => meta(lang).quotes,
    allowUnverified: unverifiedAllowed(siteConfig(root).allowUnverified, siteConfig(root).url),
    sameFile: (a, b) => existsSync(pub(a)) && existsSync(pub(b)) && readFileSync(pub(a)).equals(readFileSync(pub(b))),
    pictureNumbers: pictureNumbers(root),
    pictureMarks: pictureMarkCount(root),
    positionWords: (lang) => positionWordsOf(meta(lang)),
    openWords: (lang) => openWordsOf(locale(lang)),
    hintWords: (lang) => hintWordsOf(meta(lang)),
    textBudget: (lang) => textBudgetOf(meta(lang)),
    patternStrict: (lang) => patternStrictOf(meta(lang)),
    offWords: (lang) => offWordsOf(meta(lang)),
    playerKeys: (lang) => playerKeysOf(locale(lang) as { player?: Record<string, unknown> }),
    stepKeys: (lang) => stepKeysOf(locale(lang) as { player?: Record<string, unknown> }),
    platformNames: (lang) => platformNamesOf(locale(lang) as { platforms?: Record<string, unknown> }),
  };
  const budgetSeen = new Set<string>();
  for (const l of all) {
    if (!l.lesson) continue;
    const issues = checkLesson({ lang: l.lang, folder: l.id, lesson: l.lesson, body: l.body, practice: l.practice }, ctx);
    const files: [string, (string | undefined)[]][] = [
      ...l.lesson.steps.map((step, i): [string, (string | undefined)[]] => [
        `step ${i + 1}`,
        [step.image?.src, step.video?.mp4, step.video?.webm, step.video?.poster],
      ]),
      ...(l.practice?.check ?? []).map((q, i): [string, (string | undefined)[]] => [
        `practice › check › question ${i + 1}`,
        [q.image?.src],
      ]),
    ];
    for (const [where, paths] of files) {
      for (const p of paths) {
        if (!p || !existsSync(pub(p)) || budgetSeen.has(p)) continue;
        budgetSeen.add(p);
        for (const problem of budgetProblems(p, readFileSync(pub(p)))) {
          issues.push({ rule: 'budget', level: 'error', where, message: problem });
        }
      }
    }
    l.issues.push(...issues);
  }
  const ids = new Set(all.map((l) => l.id));
  for (const id of ids) {
    const versions = all.filter((l) => l.id === id && l.lesson).map((l) => ({ lang: l.lang, lesson: l.lesson!, practice: l.practice }));
    const letters = (lang: string) => meta(lang).letters ?? '';
    // The version the others are held to: the default language's, unless it is not published. A
    // copy nobody has translated yet (npm run new-locale) goes stale with each pull from upstream;
    // its differences are its own then (warnings, as for any draft), never errors on the published
    // lesson it was copied from (docs/FORKING.md › Staying up to date).
    const published = versions.filter((v) => v.lesson.status === 'published');
    const def = defaultLang(root);
    const reference = published.some((v) => v.lang === def) ? def : (published[0]?.lang ?? def);
    for (const issue of checkAcrossLanguages(versions, reference, letters, langs)) {
      const target = all.find((l) => l.id === id && (l.lang === issue.where || issue.where === 'all languages'));
      target?.issues.push(issue);
    }
  }
  const files = checkCurriculum(root, all, langs);
  const copied = allowUnverifiedProblem(siteConfig(root).allowUnverified, siteConfig(root).url);
  if (copied) {
    files.push({
      lang: defaultLang(root) ?? '',
      issue: { rule: 'unverified', level: 'warning', where: 'site.config.yaml', message: copied },
    });
  }
  // Every language's quotation marks, alphabet and word lists: the rules above use them, and would
  // skip a language without them, or hold it to another language's marks and words.
  const template = templateLang(root);
  for (const lang of langs) {
    const copy = lang === template ? undefined : { lang, template, templateMeta: meta(template) };
    for (const message of localeMetaProblems(meta(lang), copy)) {
      files.push({ lang, issue: { rule: 'schema', level: 'error', where: `locales/${lang}.json`, message } });
    }
  }
  for (const l of all) if (l.lesson) l.issues = forStatus(l.issues, l.lesson.status);
  return {
    lessons: all.filter((l) => (!only.lang || l.lang === only.lang) && (!only.lesson || l.id === only.lesson)),
    files: only.lesson ? [] : files.filter((f) => !only.lang || f.lang === only.lang),
    others: only.lang ? [] : others,
  };
}

/** Every text in a lesson's data, whatever its field: a new field is read without a line here. */
function textsIn(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  return value && typeof value === 'object' ? Object.values(value).flatMap(textsIn) : [];
}

/** Outside hosts a lesson leads to ("www.example.org"): its links and its "Open …" keys. */
export const lessonHosts = (l: Pick<Loaded, 'lesson' | 'practice' | 'body'>) => [
  ...new Set([...textsIn(l.lesson), ...textsIn(l.practice), l.body].flatMap(externalHosts)),
];

/** content/<lang>/pages/*.md (legal pages), as written. */
function pageFiles(root: string, langs: string[]): { lang: string; file: string; text: string }[] {
  return langs.flatMap((lang) => {
    const dir = join(root, 'content', lang, 'pages');
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')) : [];
    return files.map((file) => ({ lang, file: `${lang}/pages/${file}`, text: readFileSync(join(dir, file), 'utf8') }));
  });
}

/**
 * content/<lang>/pages/*.md: raw HTML, the links (as in a lesson), and rule open (a page never sends
 * the reader to a web address as plain words: a link opens in a new tab). One line per problem.
 */
export function pageProblems(root = '.', langs = siteLangs(root).langs, lessons = loadAll(root)): string[] {
  const all = siteLangs(root).langs;
  const ctx = {
    ...lessonLinks(lessons, siteConfig(root)),
    pageExists: (_lang: string, slug: string) => all.some((l) => existsSync(join(root, 'content', l, 'pages', `${slug}.md`))),
  };
  return pageFiles(root, langs).flatMap(({ lang, file, text }) => {
    const tag = rawHtml(text);
    const body = text.replace(/^---\n[\s\S]*?\n---\n?/, '');
    return [
      ...(tag ? [`raw HTML "${tag.slice(0, 60)}": pages are Markdown only [html]`] : []),
      ...linkProblems(body, lang, ctx).map((message) => `${message} [link]`),
      ...checkPageText('text', body, openWordsOf(localeFile(root, lang))).map((i) => `${i.message} [${i.rule}]`),
    ].map((message) => `error    ${file}: ${message}`);
  });
}

/** Every outside site and where it is linked from, the rare ones first: "bank.example (en/04-scams), chatgpt.com (32 places)". */
export function outsideSites(places: { name: string; hosts: string[] }[]): string {
  const from = new Map<string, string[]>();
  for (const { name, hosts } of places) for (const h of hosts) from.set(h, [...(from.get(h) ?? []), name]);
  return [...from]
    .sort(([a, x], [b, y]) => x.length - y.length || a.localeCompare(b))
    .map(([host, names]) => `${host} (${names.length > 2 ? `${names.length} places` : names.join(', ')})`)
    .join(', ');
}

function main() {
  answerHelp(import.meta.url);
  const { values } = parseArgs({
    options: { lang: { type: 'string' }, lesson: { type: 'string' }, quiet: { type: 'boolean', default: false } },
  });
  const { lessons: results, files, others } = checkContent('.', { lang: values.lang, lesson: values.lesson });
  for (const lang of others) console.log(`skipped  ${notInLocales(lang)}`);
  const pageLangs = values.lesson ? [] : siteLangs('.', values.lang).langs;
  const pages = values.lesson ? [] : pageProblems('.', pageLangs, values.lang ? loadAll() : results);
  for (const p of pages) console.log(p);
  let errors = pages.length;
  let warnings = 0;
  for (const { lang, issue } of files) {
    if (issue.level === 'error') errors++;
    else warnings++;
    if (issue.level === 'error' || !values.quiet) console.log(formatIssue(issue, lang));
  }
  const statuses: Record<string, number> = {};
  const outside = pageFiles('.', pageLangs).map((p) => ({ name: p.file, hosts: externalHosts(p.text) }));
  for (const r of results) {
    const status = r.lesson?.status ?? 'invalid';
    statuses[status] = (statuses[status] ?? 0) + 1;
    const hosts = lessonHosts(r);
    outside.push({ name: `${r.lang}/${r.id}`, hosts });
    if (hosts.length && !values.quiet) console.log(`links    ${r.lang}/${r.id}  outside: ${hosts.join(', ')}`);
    for (const issue of r.issues) {
      if (issue.level === 'error') errors++;
      else warnings++;
      if (issue.level === 'error' || !values.quiet)
        console.log(formatIssue(issue, `${r.lang}/${r.id}${status === 'published' ? '' : ` (${status})`}`));
    }
  }
  const sites = outsideSites(outside);
  if (sites && !values.lesson) console.log(`links    every outside site: ${sites}`);
  const summary = Object.entries(statuses)
    .map(([s, n]) => `${n} ${s}`)
    .join(', ');
  const line = `lessons:check: ${results.length} lessons (${summary}), ${errors} error(s), ${warnings} hint(s)`;
  if (errors) {
    console.error(`${line}\nFix the errors above, or set the lesson back to "status: draft" (docs/LESSONS.md).`);
    process.exit(1);
  }
  console.log(`${line}: OK`);
}

if (isMain(import.meta.url)) main();
