/**
 * The rules a lesson must pass before it is published (docs/LESSONS.md), shared by
 * `npm run lessons:check` (every lesson, with hints) and the build (published lessons: errors stop it).
 * Pure functions: the caller says how to look at files, so tests need no disk.
 */
import type { Lesson } from './schema';

export type Level = 'error' | 'warning';

export interface Issue {
  rule: string;
  level: Level;
  /** "lesson", "step 3", "step 3 › video" … */
  where: string;
  message: string;
}

export interface CheckContext {
  /** Does this file exist under public/? */
  exists(publicPath: string): boolean;
  /** Text of a file under public/ (undefined when missing). */
  read(publicPath: string): string | undefined;
  /** Is there a lesson with this id that learners of `lang` can open? */
  lessonExists(lang: string, id: string): boolean;
  /** Is there a page (privacy, terms …) with this slug for `lang`? */
  pageExists(lang: string, slug: string): boolean;
}

export interface LessonInput {
  lang: string;
  /** The folder name: content/<lang>/lessons/<folder>/index.md */
  folder: string;
  lesson: Lesson;
  /** Markdown under the front matter (the lesson's introduction). */
  body: string;
}

/** Plain-language limits (hints, not errors). */
export const READABILITY = { sentenceWords: 20, stepWords: 80, altChars: 200 };

/** Links a lesson may contain: web addresses, email, phone, and the site's own lessons and pages. */
const LINK = /\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
/** Allowed ways out of the site: https only (no plain http), email and phone. */
const EXTERNAL = /^(https:\/\/|mailto:|tel:)/i;
/** Bare web addresses Markdown turns into links on its own. */
const AUTOLINK = /(?:^|[\s(])((?:https?:\/\/|www\.)[^\s<>)]+)/gi;
/** A raw HTML tag or comment (the build shows it as text; lessons are Markdown only). */
const RAW_HTML = /<\/?[a-z][\w-]*(?:\s[^<>]*)?\/?>|<!--|<![a-z]/i;

/** Every Markdown link target in a text (bare `https://…` / `www.…` addresses included). */
export function linkTargets(markdown: string): string[] {
  const links = [...markdown.matchAll(LINK)].map((m) => m[1] ?? '');
  const bare = [...markdown.replace(LINK, ' ').matchAll(AUTOLINK)].map((m) => m[1] ?? '');
  return [...links, ...bare].filter(Boolean);
}

/** The first raw HTML tag in a Markdown text (outside `code`), or undefined. */
export function rawHtml(markdown: string): string | undefined {
  const withoutCode = markdown.replace(/`[^`]*`/g, '');
  return withoutCode.match(RAW_HTML)?.[0];
}

/** Host names of every outside web link in a text ("www.example.org"), for reviewers. */
export function externalHosts(markdown: string): string[] {
  const hosts = new Set<string>();
  for (const target of linkTargets(markdown)) {
    const url = target.startsWith('www.') ? `https://${target}` : target;
    if (!/^https?:\/\//i.test(url)) continue;
    try {
      hosts.add(new URL(url).host.toLowerCase());
    } catch {
      // a broken address is reported by the link rule
    }
  }
  return [...hosts];
}

/** Sentences of a Markdown text (rough: split at . ! ? … followed by a space or a line end). */
export function sentences(markdown: string): string[] {
  const plain = markdown
    .replace(LINK, (whole) => whole.replace(/^\[([^\]]*)\].*$/, '$1'))
    .replace(/[*_`#>]/g, ' ')
    .replace(/\{\{[^}]*\}\}/g, 'X');
  return plain
    .split(/(?<=[.!?…])\s+|\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export const wordCount = (text: string) => text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

export function checkLesson({ lang, folder, lesson, body }: LessonInput, ctx: CheckContext): Issue[] {
  const issues: Issue[] = [];
  const add = (level: Level, rule: string, where: string, message: string) => issues.push({ rule, level, where, message });
  const id = lesson.id;

  if (id !== folder) add('error', 'id', 'lesson', `id is "${id}" but the folder is "${folder}": they must be the same`);

  // Media: present, in this language's folders, within the conventions.
  const own = new RegExp(`^(media/(${escapeRegExp(lang)}|shared)/|media/[^/]+$|third-party/${escapeRegExp(lang)}/)`);
  const media = (where: string, path: string | undefined) => {
    if (!path) return;
    if (!ctx.exists(path)) add('error', 'media-missing', where, `public/${path} does not exist`);
    if (!own.test(path)) {
      add('error', 'media-folder', where, `${path} is not in media/${lang}/, media/shared/ or third-party/${lang}/`);
    } else if (path.startsWith(`media/${lang}/`) && !path.startsWith(`media/${lang}/${id}/`)) {
      add('warning', 'media-folder', where, `${path}: this lesson's own pictures go in media/${lang}/${id}/`);
    }
  };

  // Every string learners read: TODO markers, links, readability.
  const text = (where: string, value: string | undefined, kind: 'block' | 'inline' = 'inline') => {
    if (!value) return;
    if (/\bTODO\b/.test(value)) add('error', 'todo', where, 'still has a TODO');
    const tag = rawHtml(value);
    if (tag) add('error', 'html', where, `raw HTML "${clip(tag)}": lessons are Markdown only (the site would show it as text)`);
    for (const target of linkTargets(value)) checkLink(where, target);
    if (kind === 'block') {
      for (const s of sentences(value)) {
        const n = wordCount(s);
        if (n > READABILITY.sentenceWords) {
          add('warning', 'readability', where, `a sentence of ${n} words (aim for ≤ ${READABILITY.sentenceWords}): "${clip(s)}"`);
        }
      }
    }
  };

  const checkLink = (where: string, target: string) => {
    if (/^(http:\/\/|www\.)/i.test(target)) {
      add('error', 'link', where, `${target}: write outside links in full with https:// (never plain http)`);
      return;
    }
    if (/^https:\/\//i.test(target)) {
      if (!URL.canParse(target)) add('error', 'link', where, `${target}: not a valid web address`);
      return;
    }
    if (EXTERNAL.test(target) || target.startsWith('{{') || target.startsWith('#')) return;
    const lessonId = target.match(/^lesson:([^/#]+)(?:\/(\d+))?$/)?.[1];
    if (lessonId) {
      if (!ctx.lessonExists(lang, lessonId)) add('error', 'link', where, `${target}: there is no lesson "${lessonId}"`);
      return;
    }
    const pageSlug = target.match(/^page:([a-z0-9-]+)$/)?.[1];
    if (pageSlug) {
      if (!ctx.pageExists(lang, pageSlug)) add('error', 'link', where, `${target}: there is no page "${pageSlug}"`);
      return;
    }
    add(
      'error',
      'link',
      where,
      `${target}: link to the site's own lessons as lesson:<id> (or lesson:<id>/<step>) and pages as page:<slug>, so the link works in every fork and language`,
    );
  };

  text('title', lesson.title);
  text('summary', lesson.summary);
  for (const [i, line] of ((lesson as { short?: string[] }).short ?? []).entries()) text(`short version, line ${i + 1}`, line, 'block');
  text('introduction', body, 'block');

  for (const [i, step] of lesson.steps.entries()) {
    const at = `step ${i + 1}`;
    text(`${at} › title`, step.title);
    text(`${at} › text`, step.text, 'block');
    text(`${at} › tip`, step.tip, 'block');
    text(`${at} › warning`, step.warning, 'block');
    const words = wordCount(step.text);
    if (words > READABILITY.stepWords) {
      add('warning', 'readability', at, `${words} words: split it into two steps (aim for ≤ ${READABILITY.stepWords})`);
    }

    if (!step.image && !step.video) {
      add('warning', 'step-media', at, 'no picture or video: beginners need to see where to press');
    }
    if (step.image) {
      media(`${at} › image`, step.image.src);
      text(`${at} › image alt`, step.image.alt);
      if (step.image.alt.length > READABILITY.altChars) {
        add('warning', 'alt', `${at} › image`, `alt text has ${step.image.alt.length} characters (aim for ≤ ${READABILITY.altChars})`);
      }
      if (step.image.src.startsWith('third-party/') && !(step.image as { credit?: string }).credit) {
        add('error', 'credit', `${at} › image`, "another company's screenshot needs a credit: line (trademark owner)");
      }
    }
    if (step.video) {
      const v = step.video;
      for (const p of [v.mp4, v.webm, v.poster]) media(`${at} › video`, p);
      media(`${at} › captions`, v.captions);
      if (ctx.exists(v.captions) && !/^﻿?WEBVTT/.test(ctx.read(v.captions) ?? '')) {
        add('error', 'captions', `${at} › captions`, `public/${v.captions} is not a WebVTT file (first line must be WEBVTT)`);
      }
      if (!v.poster) add('error', 'poster', `${at} › video`, 'a video needs a poster picture (nothing blank before Play)');
    }
  }
  return issues;
}

/**
 * Rules across languages for one lesson id: the source of a translation exists, and every
 * language puts the lesson in the same place.
 */
export function checkAcrossLanguages(versions: { lang: string; lesson: Lesson }[]): Issue[] {
  const issues: Issue[] = [];
  const byLang = new Map(versions.map((v) => [v.lang, v.lesson]));
  for (const { lang, lesson } of versions) {
    const from = lesson.translatedFrom;
    if (from && !byLang.has(from.lang)) {
      issues.push({
        rule: 'translation',
        level: 'error',
        where: `${lang}`,
        message: `translatedFrom.lang is "${from.lang}", but content/${from.lang}/lessons/${lesson.id}/ does not exist`,
      });
    }
    if (from && from.lang === lang) {
      issues.push({ rule: 'translation', level: 'error', where: `${lang}`, message: 'translatedFrom.lang names its own language' });
    }
  }
  const orders = new Set(versions.map((v) => v.lesson.order));
  if (orders.size > 1) {
    issues.push({
      rule: 'order',
      level: 'warning',
      where: 'all languages',
      message: `order differs between languages (${versions.map((v) => `${v.lang}: ${v.lesson.order}`).join(', ')})`,
    });
  }
  return issues;
}

/** For a draft or review lesson errors are reminders: they block publishing, not the build. */
export function forStatus(issues: Issue[], status: Lesson['status']): Issue[] {
  return status === 'published' ? issues : issues.map((i) => ({ ...i, level: 'warning' as const }));
}

/** One line per issue: "error  lt/01-email  step 3 › image  public/… does not exist [media-missing]" */
export function formatIssue(issue: Issue, lesson: string): string {
  return `${issue.level === 'error' ? 'error  ' : 'warning'}  ${lesson}  ${issue.where}: ${issue.message} [${issue.rule}]`;
}

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const clip = (s: string) => (s.length > 70 ? `${s.slice(0, 67)}…` : s);
