/**
 * Where lessons live on disk and how to read and edit them, for the command-line tools
 * (new-lesson, lessons:check, i18n:status, new-locale, fork test, capture) and the unit tests.
 * The site itself reads them through Astro's content collections (src/content.config.ts).
 *
 *   content/<lang>/lessons/<id>/index.md     one lesson; media in public/media/<lang>/<id>/
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isMap, parse, parseDocument } from 'yaml';

export const LOCALE_CODE = /^[a-z]{2,3}(-[A-Z]{2})?$/;

export const lessonsDir = (lang: string, root = '.') => join(root, 'content', lang, 'lessons');
export const lessonDir = (lang: string, id: string, root = '.') => join(lessonsDir(lang, root), id);
export const lessonFile = (lang: string, id: string, root = '.') => join(lessonDir(lang, id, root), 'index.md');
/** The lesson's own media folder (under public/), as written in the front matter. */
export const mediaFolder = (lang: string, id: string) => `media/${lang}/${id}/`;

/** Languages that have a content folder. */
export function contentLangs(root = '.'): string[] {
  const dir = join(root, 'content');
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && LOCALE_CODE.test(d.name))
    .map((d) => d.name)
    .sort();
}

/** Lesson ids of one language (folders that have an index.md), sorted. */
export function lessonIds(lang: string, root = '.'): string[] {
  const dir = lessonsDir(lang, root);
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(dir, d.name, 'index.md')))
    .map((d) => d.name)
    .sort();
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
 * Set top-level front matter fields, keeping comments, order and formatting of everything else.
 * `after` places a new field right after an existing one (e.g. status after id).
 */
export function setFrontMatter(text: string, fields: Record<string, unknown>, after = 'id'): string {
  const parts = splitFrontMatter(text);
  if (!parts) throw new Error('no front matter');
  const doc = parseDocument(parts.front);
  const map = doc.contents;
  if (!isMap(map)) throw new Error('front matter is not a list of "key: value" lines');
  for (const [key, value] of Object.entries(fields)) {
    if (doc.has(key)) {
      doc.set(key, value);
      continue;
    }
    const at = map.items.findIndex((p) => (p.key as { value?: unknown } | null)?.value === after);
    map.items.splice(at >= 0 ? at + 1 : map.items.length, 0, doc.createPair(key, value));
  }
  return `---\n${doc.toString({ lineWidth: 0 })}---\n${parts.body}`;
}

/**
 * The words of a lesson a translator translates, in order. Two versions of a lesson with the same
 * text give the same list, whatever else changed (status, order, media paths, formatting).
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
  const then = fileAt(rev, path, root);
  if (then === undefined) return 'unknown';
  const thenParts = splitFrontMatter(then);
  if (!thenParts) return 'unknown';
  const now = readLesson(sourceLang, id, root);
  const a = translatableText(parse(thenParts.front) ?? {}, thenParts.body);
  const b = translatableText(now.data, now.body);
  return JSON.stringify(a) === JSON.stringify(b) ? 'current' : 'outdated';
}
