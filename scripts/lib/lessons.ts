/**
 * Where lessons live on disk and how to read and edit them, for the command-line tools
 * (new-lesson, lessons:check, i18n:status, new-locale, fork test, capture) and the unit tests.
 * The site itself reads them through Astro's content collections (src/content.config.ts).
 *
 *   content/<lang>/lessons/<id>/index.md     one lesson; media in public/media/<lang>/<id>/
 *   content/<lang>/lessons/<id>/practice.yaml   optional: "Try it" and "Check yourself"
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isCollection, isMap, isScalar, parse, parseDocument } from 'yaml';

export const LOCALE_CODE = /^[a-z]{2,3}(-[A-Z]{2})?$/;

export const lessonsDir = (lang: string, root = '.') => join(root, 'content', lang, 'lessons');
export const lessonDir = (lang: string, id: string, root = '.') => join(lessonsDir(lang, root), id);
export const lessonFile = (lang: string, id: string, root = '.') => join(lessonDir(lang, id, root), 'index.md');
/** A lesson's "Try it" screen and "Check yourself" questions (optional). */
export const practiceFile = (lang: string, id: string, root = '.') => join(lessonDir(lang, id, root), 'practice.yaml');
/** The lesson's own media folder (under public/), as written in the front matter. */
export const mediaFolder = (lang: string, id: string) => `media/${lang}/${id}/`;

/**
 * The files of content/<lang>/ that name the tracks, the levels (with the AI ladder and the start
 * questions) and the skills. Ids are the same in every language; a translator translates the words.
 */
export const NAME_FILES = ['groups.yaml', 'levels.yaml', 'skills.yaml'];

/** Languages that have a content folder. */
export function contentLangs(root = '.'): string[] {
  const dir = join(root, 'content');
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && LOCALE_CODE.test(d.name))
    .map((d) => d.name)
    .sort();
}

/** site.config.yaml (or the file in $SITE_CONFIG) as written, not checked; {} when there is none or it is no YAML. */
export function readSiteConfig(root = '.'): Record<string, unknown> {
  try {
    return (parse(readFileSync(process.env.SITE_CONFIG || join(root, 'site.config.yaml'), 'utf8')) as Record<string, unknown>) ?? {};
  } catch {
    return {};
  }
}

/**
 * The languages of content/ this site publishes (`locales` of site.config.yaml), and `others`: folders
 * of languages it does not (a fork keeps upstream's, or a language is not switched on yet). Every
 * folder counts when the config names no locales. `also`: a language asked for by name (--lang),
 * switched on or not.
 */
export function siteLangs(root = '.', also?: string): { langs: string[]; others: string[] } {
  const all = contentLangs(root);
  const locales = readSiteConfig(root).locales;
  if (!Array.isArray(locales)) return { langs: all, others: [] };
  const langs = all.filter((l) => locales.includes(l) || l === also);
  return { langs, others: all.filter((l) => !langs.includes(l)) };
}

/** The one line the checks print for a content folder of a language the site does not publish. */
export const notInLocales = (lang: string) =>
  `${lang} is not in locales of site.config.yaml, so it is not checked: delete content/${lang}/ or ignore it`;

/** Lesson ids in the order of their numbers: "99-…" before "100-…" (plain text order puts "100-…" after "10-…"). */
export const byLessonNumber = (a: string, b: string): number =>
  (Number.parseInt(a, 10) || 0) - (Number.parseInt(b, 10) || 0) || (a < b ? -1 : a > b ? 1 : 0);

/** Lesson ids of one language (folders that have an index.md), by number. */
export function lessonIds(lang: string, root = '.'): string[] {
  const dir = lessonsDir(lang, root);
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(dir, d.name, 'index.md')))
    .map((d) => d.name)
    .sort(byLessonNumber);
}

/** Front matter and body of a Markdown file, or null when it has none. */
export function splitFrontMatter(text: string): { front: string; body: string } | null {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? { front: m[1] ?? '', body: m[2] ?? '' } : null;
}

export interface LessonFile {
  lang: string;
  id: string;
  path: string;
  text: string;
  /** The front matter as written (not yet checked against the schema). */
  data: Record<string, unknown>;
  body: string;
}

export function readLesson(lang: string, id: string, root = '.'): LessonFile {
  const path = lessonFile(lang, id, root);
  const text = readFileSync(path, 'utf8');
  const parts = splitFrontMatter(text);
  if (!parts) throw new Error(`${path}: no front matter (it must start with a line "---")`);
  return { lang, id, path, text, data: (parse(parts.front) ?? {}) as Record<string, unknown>, body: parts.body };
}

/**
 * Set top-level front matter fields, keeping comments, order and formatting of everything else (a
 * comment after a value that changes stays too). A new field goes right after `after` (e.g. status
 * after id), or after the field before it in `fields`, so several new fields keep their order.
 * Fields named in `flow` are written on one line: `teaches: [ai-draft, copy-paste]`.
 */
export function setFrontMatter(
  text: string,
  fields: Record<string, unknown>,
  after = 'id',
  options: { flow?: readonly string[] } = {},
): string {
  const parts = splitFrontMatter(text);
  if (!parts) throw new Error('no front matter');
  const doc = parseDocument(parts.front);
  const map = doc.contents;
  if (!isMap(map)) throw new Error('front matter is not a list of "key: value" lines');
  let anchor = after;
  for (const [key, value] of Object.entries(fields)) {
    const node = doc.createNode(value, { aliasDuplicateObjects: false });
    const old = doc.get(key, true);
    // On one line when asked, or when it was on one line (`translatedFrom: {lang: lt, rev: …}` stays so).
    if ((options.flow?.includes(key) || (isCollection(old) && old.flow)) && isCollection(node)) node.flow = true;
    if (isScalar(old) && isScalar(node)) old.value = node.value;
    else if (doc.has(key)) doc.set(key, node);
    else {
      const at = map.items.findIndex((p) => (p.key as { value?: unknown } | null)?.value === anchor);
      map.items.splice(at >= 0 ? at + 1 : map.items.length, 0, doc.createPair(key, node));
    }
    anchor = key;
  }
  return `---\n${doc.toString({ lineWidth: 0, flowCollectionPadding: false })}---\n${parts.body}`;
}

/**
 * The words of a lesson a translator translates, in order. Two versions of a lesson with the same
 * text give the same list, whatever else changed (status, order, track, level, AI stage, skills,
 * devices, media paths, formatting): a new tag never marks a translation outdated.
 */
export function translatableText(data: Record<string, unknown>, body = ''): string[] {
  const out: string[] = [];
  const add = (v: unknown) => {
    if (typeof v === 'string') out.push(v.trim());
    else if (Array.isArray(v)) v.forEach(add);
  };
  const explain = (v: unknown) => {
    const e = v as Record<string, unknown> | undefined;
    add(e?.alt);
    add(e?.lines);
  };
  add(data.title);
  add(data.summary);
  add(data.short);
  explain(data.explain);
  for (const step of (data.steps as Record<string, unknown>[] | undefined) ?? []) {
    for (const key of ['title', 'text', 'tip', 'warning']) add(step[key]);
    add((step.image as Record<string, unknown> | undefined)?.alt);
    add((step.image as Record<string, unknown> | undefined)?.credit);
    explain(step.explain);
  }
  add(body);
  return out;
}

/** Keys of practice.yaml whose values are ids or numbers, never words (src/lib/practice.ts). */
const PRACTICE_IDS = new Set(['id', 'screen', 'do', 'target', 'show', 'step', 'src', 'icon', 'right', 'typos', 'switch']);

/**
 * The words of a practice.yaml a translator translates, in order (everything but its ids), so
 * `i18n:status` marks a translation outdated when the source's practice words change.
 */
export function practiceText(data: unknown): string[] {
  const out: string[] = [];
  const walk = (v: unknown, key?: string) => {
    if (key && PRACTICE_IDS.has(key)) return;
    if (typeof v === 'string') out.push(v.trim());
    else if (Array.isArray(v)) for (const x of v) walk(x);
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, k);
  };
  walk(data);
  return out;
}

// ------------------------------------------------------------------------- git

function git(args: string[], root: string): string | undefined {
  try {
    return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return undefined;
  }
}

/** Short hash of the last commit that changed a file (undefined: not committed yet, or no git). */
export function lastCommit(path: string, root = '.'): string | undefined {
  return git(['log', '-1', '--format=%h', '--', path.replace(/^\.\//, '')], root) || undefined;
}

/** A file's text at a commit (undefined: unknown commit, or the file did not exist there). */
export function fileAt(rev: string, path: string, root = '.'): string | undefined {
  return git(['show', `${rev}:${path.replace(/^\.\//, '')}`], root);
}

export type Freshness = 'current' | 'outdated' | 'unknown';

/**
 * Is a translation still in step with its source lesson? Compares the source's translatable text
 * at `rev` (where the translation started) with the source as it is now.
 */
export function translationFreshness(sourceLang: string, id: string, rev: string, root = '.'): Freshness {
  const path = lessonFile(sourceLang, id);
  if (!existsSync(join(root, path))) return 'unknown';
  // The commit must be in this branch's history, not only somewhere in the local object store: a
  // rebase leaves the old commits behind locally, so a stale rev passed here and failed on a fresh clone.
  if (git(['merge-base', '--is-ancestor', rev, 'HEAD'], root) === undefined) return 'unknown';
  const then = fileAt(rev, path, root);
  if (then === undefined) return 'unknown';
  const thenParts = splitFrontMatter(then);
  if (!thenParts) return 'unknown';
  const now = readLesson(sourceLang, id, root);
  const a = translatableText(parse(thenParts.front) ?? {}, thenParts.body);
  const b = translatableText(now.data, now.body);
  // The practice words too ("Try it", "Check yourself"). Git is asked only when the source has a
  // practice.yaml now (a removed one is a structure error in lessons:check already).
  const practice = practiceFile(sourceLang, id);
  const has = existsSync(join(root, practice));
  const thenPractice = has ? practiceText(parse(fileAt(rev, practice, root) ?? '') ?? {}) : [];
  const nowPractice = has ? practiceText(parse(readFileSync(join(root, practice), 'utf8')) ?? {}) : [];
  return JSON.stringify([a, thenPractice]) === JSON.stringify([b, nowPractice]) ? 'current' : 'outdated';
}
