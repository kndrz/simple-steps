/**
 * Where lessons live on disk and how to read and edit them, for the command-line tools
 * (new-lesson, lessons:check, i18n:status, new-locale, fork test, capture) and the unit tests.
 * The site itself reads them through Astro's content collections (src/content.config.ts).
 *
 *   content/<lang>/lessons/<id>/index.md     one lesson; media in public/media/<lang>/<id>/
 *   content/<lang>/lessons/<id>/practice.yaml   optional: "Try it" and "Check yourself"
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { isCollection, isMap, isScalar, parse, parseDocument, visit } from 'yaml';
import { isLocaleCode } from '../../src/lib/locale-code.ts';

export { isLocaleCode, localeCodeProblem } from '../../src/lib/locale-code.ts';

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
    .filter((d) => d.isDirectory() && isLocaleCode(d.name))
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

/** A git id (blob or commit) as a string scalar. */
const GIT_ID = /^[0-9a-f]{7,64}$/;

/** Writes every git id under `node` in double quotes: `source: "757ede362c49"`. */
function quoteIds(node: unknown) {
  visit(node as Parameters<typeof visit>[0], {
    Scalar(_, scalar) {
      if (typeof scalar.value === 'string' && GIT_ID.test(scalar.value)) scalar.type = 'QUOTE_DOUBLE';
    },
  });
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
    // A translation stamp's ids always in quotes: YAML reads an id of digits (or 1e5…) as a number.
    if (key === 'translatedFrom') quoteIds(node);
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

/** Is the whole git history here (not a shallow clone, and git works)? Only then can a stamp be called wrong. */
export function wholeHistory(root = '.'): boolean {
  return git(['rev-parse', '--is-shallow-repository'], root) === 'false';
}

/** A file's text, byte for byte, by its blob id (a stamp's `source` or `practice`); undefined when git does not have it. */
export function blobText(blob: string, root = '.'): string | undefined {
  if (!/^[0-9a-f]{7,64}$/.test(blob)) return undefined;
  try {
    return execFileSync('git', ['cat-file', 'blob', blob], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return undefined;
  }
}

/** A file's text at a commit (undefined: unknown commit, or the file did not exist there). */
export function fileAt(rev: string, path: string, root = '.'): string | undefined {
  return git(['show', `${rev}:${path.replace(/^\.\//, '')}`], root);
}

/**
 * What a translation was translated from (`translatedFrom:` in its front matter): the source's
 * language, and the source's text at that time as git blob ids, `source` for its index.md and
 * `practice` for its practice.yaml (when it had one). A blob id is the address of a file's content:
 * a rebase, a squash or GitHub's "Rebase and merge" rewrite commit ids, never these.
 * `rev` (the commit the translation started from) is the old form, still read until 0.3.0:
 * `npm run migrate -- stamps` turns it into `source:` and `practice:`.
 */
export interface Stamp {
  lang: string;
  source?: string;
  practice?: string;
  /** @deprecated a commit id; rewritten by a rebase (`npm run migrate -- stamps`). */
  rev?: string;
}

/** Hex digits of a blob id a stamp keeps, as a short commit id does: enough to tell the versions of a file apart. */
export const STAMP_DIGITS = 12;

/** The hash a repository names its files by, asked once: sha1, unless it was made with sha256 (or git does not work here). */
const hashNames = new Map<string, string>();
function hashName(root: string): string {
  const at = resolve(root);
  if (!hashNames.has(at)) hashNames.set(at, git(['rev-parse', '--show-object-format'], root) === 'sha256' ? 'sha256' : 'sha1');
  return hashNames.get(at)!;
}

/**
 * The git blob id of a file as it is now (what `git hash-object` says, nothing stored), or undefined
 * when the file does not exist. The bytes are hashed here, the way git hashes them: a git process per
 * file, two a lesson, was most of the time of `i18n:status`. Git itself is asked about a file with
 * Windows line endings, as it applies the checkout's settings (it hashes as the committed file).
 */
export function blobId(path: string, root = '.'): string | undefined {
  const file = join(root, path);
  if (!existsSync(file)) return undefined;
  const bytes = readFileSync(file);
  const id = bytes.includes('\r') ? git(['hash-object', '--', path.replace(/^\.\//, '')], root) : undefined;
  if (id && /^[0-9a-f]{40,64}$/.test(id)) return id;
  return createHash(hashName(root)).update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
}

/** The stamp of a translation of `lang`/`id` as its source is now (what `--mark` and `new-locale` write). */
export function stampOf(lang: string, id: string, root = '.'): Stamp {
  const source = blobId(lessonFile(lang, id), root);
  if (!source) throw new Error(`content/${lang}/lessons/${id}/index.md does not exist`);
  const practice = blobId(practiceFile(lang, id), root);
  return { lang, source: source.slice(0, STAMP_DIGITS), ...(practice ? { practice: practice.slice(0, STAMP_DIGITS) } : {}) };
}

/** "source 1a2b3c4d5e6f" or "rev 1a2b3c4": a stamp in a message. */
export const stampLabel = (s: Stamp): string => (s.source ? `source ${s.source}` : `rev ${s.rev}`);

/**
 * The text of a version of a file, by its blob id. With the whole history here, only a version the
 * file had in this branch's history counts: a version from a commit that a squash or an amend
 * dropped is still in the local store, but not on a fresh clone. (Its path first, as that is fast;
 * then anywhere, for a lesson whose folder was renamed.)
 */
function versionText(blob: string, path: string, root: string, whole: boolean, tip: string): string | undefined {
  if (!/^[0-9a-f]{7,64}$/.test(blob)) return undefined;
  if (whole) {
    const seen =
      git(['log', '-1', '--format=%h', `--find-object=${blob}`, tip, '--', path], root) ||
      git(['log', '-1', '--format=%h', `--find-object=${blob}`, tip], root);
    if (!seen) return undefined;
  }
  return git(['cat-file', 'blob', blob], root);
}

export type Freshness = 'current' | 'outdated' | 'unknown';

/**
 * Why a stamp could not be checked: `gone` (the source lesson is not here: a fork deleted that
 * language), `history` (no whole git history here, a shallow clone or no git: the version may exist
 * elsewhere), `wrong` (the history is all here, and the stamp names no version of the source in it).
 */
export type Unchecked = 'gone' | 'history' | 'wrong';

/**
 * Is a translation still in step with its source lesson? Current when the source's files are still
 * the ones its stamp names (no git needed). Otherwise their translatable text then (read from git by
 * blob id, or at `rev` for an old stamp) is compared with the text now: a change of status, tags,
 * comments or formatting keeps it current.
 * `whole`: is the whole history here (asked of git when needed and not given).
 * `tip`: the commit whose history counts. On a pull request that is the main branch, as a squash
 * merge keeps the files as they are now and drops every version the branch had in between.
 */
export function translationFreshness(
  stamp: Stamp,
  id: string,
  root = '.',
  whole?: () => boolean,
  tip = 'HEAD',
): { state: Freshness; why?: Unchecked } {
  const path = lessonFile(stamp.lang, id);
  if (!existsSync(join(root, path))) return { state: 'unknown', why: 'gone' };
  const practice = practiceFile(stamp.lang, id);
  const hasPractice = existsSync(join(root, practice));
  const history = whole ?? (() => wholeHistory(root));
  const unchecked = () => ({ state: 'unknown' as const, why: history() ? ('wrong' as const) : ('history' as const) });
  const nowText = readFileSync(join(root, path), 'utf8');
  // Git is asked about practice.yaml only when the source has one now (a removed one is a structure
  // error in lessons:check already).
  const nowPractice = hasPractice ? readFileSync(join(root, practice), 'utf8') : '';
  let thenText: string | undefined;
  let thenPractice: string | undefined = '';
  if (stamp.source) {
    const same = (stamped: string | undefined, file: string) => !!stamped && !!blobId(file, root)?.startsWith(stamped.toLowerCase());
    const sameText = same(stamp.source, path);
    const samePractice = !hasPractice || same(stamp.practice, practice);
    if (sameText && samePractice) return { state: 'current' };
    thenText = sameText ? nowText : versionText(stamp.source, path, root, history(), tip);
    // No practice in the stamp: the source had none when it was translated.
    if (hasPractice)
      thenPractice = samePractice ? nowPractice : stamp.practice ? versionText(stamp.practice, practice, root, history(), tip) : '';
  } else if (stamp.rev) {
    // The commit must be in this branch's history, not only somewhere in the local object store: a
    // rebase leaves the old commits behind locally, so a stale rev passed here and failed on a fresh clone.
    if (git(['merge-base', '--is-ancestor', stamp.rev, tip], root) === undefined) return unchecked();
    thenText = fileAt(stamp.rev, path, root);
    if (hasPractice) thenPractice = fileAt(stamp.rev, practice, root) ?? '';
  }
  if (thenText === undefined || thenPractice === undefined) return unchecked();
  // Line endings do not count (a checkout on Windows without git's conversion).
  const lf = (s: string) => s.replace(/\r\n/g, '\n');
  const words = (text: string, yaml: string) => {
    const parts = splitFrontMatter(lf(text));
    if (!parts) return undefined;
    return JSON.stringify([translatableText(parse(parts.front) ?? {}, parts.body), practiceText(parse(lf(yaml)) ?? {})]);
  };
  const then = words(thenText, thenPractice);
  if (then === undefined) return unchecked();
  return then === words(nowText, nowPractice) ? { state: 'current' } : { state: 'outdated' };
}
