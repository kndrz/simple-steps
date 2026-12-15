/**
 * The rules a lesson must pass before it is published (docs/LESSONS.md), shared by
 * `npm run lessons:check` (every lesson, with hints) and the build (published lessons: errors stop it).
 * Pure functions: the caller says how to look at files, so tests need no disk.
 */
import type { Explain, Lesson, Step } from './schema';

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
  /** The day of the check, for `reviewed:` (left out: now). */
  today?: Date;
}

export interface LessonInput {
  lang: string;
  /** The folder name: content/<lang>/lessons/<folder>/index.md */
  folder: string;
  lesson: Lesson;
  /** Markdown under the front matter (the lesson's introduction). */
  body: string;
}

/**
 * A "picture coming" card stands in for a picture nobody could capture yet. The capture tool writes
 * an empty mark file next to it: <picture>.placeholder. A published lesson may not have any.
 */
export const PLACEHOLDER_MARK = '.placeholder';

/** `reviewed:` older than this many months gets a hint: other companies' apps change that fast. */
export const REVIEW_MONTHS = 6;

/** Plain-language limits (hints, not errors). */
export const READABILITY = { sentenceWords: 20, stepWords: 80, altChars: 200 };

/**
 * What marks the spot in a drawing: the marker colour (ring, arrow, number), the tick and the
 * cross (DESIGN.md, "Pointing in screenshots"). Screenshots get their marks from the capture tool,
 * which refuses a picture without one.
 */
export const MARK_COLOURS = ['#ffc53d', '#218358', '#ce2c31'];
/** A drawing with nothing to press (an idea, a thing done away from the screen) says so itself. */
export const NO_MARK = 'data-mark="none"';

/** Does this drawing (SVG text) show where to look or press, or say that there is nothing to press? */
export function hasMark(svg: string): boolean {
  const s = svg.toLowerCase();
  return MARK_COLOURS.some((c) => s.includes(c)) || new RegExp(`<svg\\b[^>]*\\b${NO_MARK}`).test(s);
}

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
    .replace(/\{\{\s*(?:#if\b[^}]*|else|\/if)\s*\}\}/g, '\n\n') // each branch of an {{#if}} is a text of its own
    .replace(/[*_`#>]/g, ' ')
    .replace(/\{\{[^}]*\}\}/g, 'X');
  return plain
    .split(/(?<=[.!?…])\s+|\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export const wordCount = (text: string) => text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/** A date as it is written in a lesson: 2026-12-14. */
const isoDay = (d: Date) => d.toISOString().slice(0, 10);

/**
 * Why a lesson's `reviewed:` day needs a look, or undefined: it is over REVIEW_MONTHS old (apps,
 * menus, prices and age rules change), or it is a day that has not come yet (a typo).
 */
export function reviewProblem(reviewed: Date | undefined, today = new Date()): string | undefined {
  if (!reviewed) return undefined;
  if (isoDay(reviewed) > isoDay(today)) return `reviewed: ${isoDay(reviewed)} is a day that has not come yet`;
  const due = new Date(reviewed);
  due.setUTCMonth(due.getUTCMonth() + REVIEW_MONTHS);
  if (isoDay(today) <= isoDay(due)) return undefined;
  return `facts last checked on ${isoDay(reviewed)}, over ${REVIEW_MONTHS} months ago: check them against the real apps and pages, then set reviewed: to that day`;
}

export function checkLesson({ lang, folder, lesson, body }: LessonInput, ctx: CheckContext): Issue[] {
  const issues: Issue[] = [];
  const add = (level: Level, rule: string, where: string, message: string) => issues.push({ rule, level, where, message });
  const id = lesson.id;

  if (id !== folder) add('error', 'id', 'lesson', `id is "${id}" but the folder is "${folder}": they must be the same`);

  // A hint, never an error: a day passing must not break a build that was green the day before.
  const stale = reviewProblem(lesson.reviewed, ctx.today);
  if (stale) add('warning', 'reviewed', 'lesson', stale);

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

  // "Explain it simply": the drawing exists (a diagram is drawn from its parts), its description and
  // its lines are as plain as the rest.
  const explain = (where: string, e: Explain | undefined) => {
    if (!e) return;
    media(`${where} › drawing`, e.image);
    text(`${where} › alt`, e.alt);
    if (e.alt.length > READABILITY.altChars) {
      add('warning', 'alt', `${where} › drawing`, `alt text has ${e.alt.length} characters (aim for ≤ ${READABILITY.altChars})`);
    }
    for (const [i, line] of e.lines.entries()) text(`${where}, line ${i + 1}`, line, 'block');
  };

  text('title', lesson.title);
  text('summary', lesson.summary);
  for (const [i, line] of ((lesson as { short?: string[] }).short ?? []).entries()) text(`short version, line ${i + 1}`, line, 'block');
  explain('explanation', lesson.explain);
  text('introduction', body, 'block');

  for (const [i, step] of lesson.steps.entries()) {
    const at = `step ${i + 1}`;
    text(`${at} › title`, step.title);
    text(`${at} › text`, step.text, 'block');
    text(`${at} › tip`, step.tip, 'block');
    text(`${at} › warning`, step.warning, 'block');
    explain(`${at} › explanation`, step.explain);
    const words = wordCount(step.text);
    if (words > READABILITY.stepWords) {
      add('warning', 'readability', at, `${words} words: split it into two steps (aim for ≤ ${READABILITY.stepWords})`);
    }

    if (!step.image && !step.video && !step.only) {
      add('warning', 'step-media', at, 'no picture or video: beginners need to see where to press');
    }
    if (step.image) {
      media(`${at} › image`, step.image.src);
      text(`${at} › image alt`, step.image.alt);
      if (step.image.alt.length > READABILITY.altChars) {
        add('warning', 'alt', `${at} › image`, `alt text has ${step.image.alt.length} characters (aim for ≤ ${READABILITY.altChars})`);
      }
      const drawing = step.image.src.endsWith('.svg') ? ctx.read(step.image.src) : undefined;
      if (drawing !== undefined && !hasMark(drawing)) {
        add(
          'warning',
          'mark',
          `${at} › image`,
          `public/${step.image.src} marks nothing: a step picture shows where to look or press (ring, arrow, number, tick or cross). Nothing to press in it? Say so in the drawing: <svg … ${NO_MARK}> (docs/CAPTURE.md)`,
        );
      }
      if (step.image.src.startsWith('third-party/') && !(step.image as { credit?: string }).credit) {
        add('error', 'credit', `${at} › image`, "another company's screenshot needs a credit: line (trademark owner)");
      }
      if (ctx.exists(`${step.image.src}${PLACEHOLDER_MARK}`)) {
        add(
          'error',
          'placeholder',
          `${at} › image`,
          `public/${step.image.src} is a "picture coming" card: run the capture again or make the picture by hand (capture/manual/README.md)`,
        );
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
  checkDevices(lesson, add);
  return issues;
}

/**
 * Steps for some devices only (`only:`, docs/LESSONS.md "One lesson, several devices"). The schema
 * already checks that `only:` names devices of `platforms:` and that every device keeps steps.
 * Here: such a step exists because that device's screen differs, so it shows it in a picture of
 * its own. Two steps for the same device that look alike are fine (a device may need more steps).
 */
function checkDevices(lesson: Lesson, add: (level: Level, rule: string, where: string, message: string) => void) {
  const devices = lesson.platforms ?? [];
  const pictures = new Map<string, { n: number; only: readonly string[] }>();
  for (const [i, step] of lesson.steps.entries()) {
    const only = step.only;
    if (!only) continue;
    const at = `step ${i + 1}`;
    const picture = step.image?.src ?? step.video?.poster ?? step.video?.mp4 ?? step.video?.webm;
    if (!picture) {
      add(
        'error',
        'devices',
        at,
        `a step for ${only.join(', ')} only needs a picture or clip of its own: it is there because that device's screen differs`,
      );
    }
    if (devices.length > 0 && devices.every((d) => only.includes(d))) {
      add('warning', 'devices', at, `only: names every device of the lesson (${devices.join(', ')}): leave the line out`);
    }
    const twin = picture ? pictures.get(picture) : undefined;
    if (picture && twin && [...twin.only].sort().join() !== [...only].sort().join()) {
      add(
        'warning',
        'devices',
        at,
        `shows the same picture as step ${twin.n} (public/${picture}), which is for ${twin.only.join(', ')}: each device's step shows that device's screen`,
      );
    }
    if (picture && !twin) pictures.set(picture, { n: i + 1, only });
  }
}

/** File name of a media path: "media/lt/01-email/3.webp" → "3.webp". */
const fileName = (path: string | undefined) => path?.split('/').pop() ?? '';

/**
 * What a step is made of, apart from its words: the kind of media and its file names (without the
 * language folder) and whether it has the "I did it" tick. The same in every language, so a
 * translator only translates text (docs/LESSONS.md, "Translation-ready checklist").
 */
export function stepShape(step: Step): { media: string; confirm: boolean; notes: string; explain: string; devices: string } {
  const v = step.video;
  const media = step.image
    ? `picture ${fileName(step.image.src)}`
    : v
      ? `video ${[v.mp4, v.webm, v.captions, v.poster].map(fileName).filter(Boolean).join(' + ')}`
      : 'no picture';
  const notes = [step.tip ? 'tip' : '', step.warning ? 'warning' : ''].filter(Boolean).join(' + ') || 'no tip or warning';
  const devices = step.only ? `only: [${step.only.join(', ')}]` : 'no only:';
  return { media, confirm: step.confirm, notes, explain: explainShape(step.explain), devices };
}

/**
 * The lesson's place in the curriculum (docs/LESSONS.md, "Levels, tracks and skills"): its level,
 * AI stage, skills and devices. Ids, not words, so they are the same in every language.
 */
export function curriculumShape(lesson: Lesson): Record<'level' | 'ai-stage' | 'teaches' | 'uses' | 'platforms', string> {
  const ids = (list: readonly string[] | undefined) => (list ? `[${list.join(', ')}]` : 'none');
  return {
    level: lesson.level,
    'ai-stage': lesson['ai-stage'] ?? 'none',
    teaches: ids(lesson.teaches),
    uses: ids(lesson.uses),
    platforms: ids(lesson.platforms),
  };
}

/**
 * The picture of an "Explain it simply" panel: a drawn scene (a shared file, so the whole path
 * counts) or a diagram of the kit (its layout and parts, which are the same in every language).
 */
function explainShape(e: Explain | undefined): string {
  if (!e) return 'no explanation';
  if (e.image) return `the explanation drawing ${e.image}`;
  const { diagram, parts, left, right, before, after, rows, layers } = e;
  return `the explanation diagram ${JSON.stringify({ diagram, parts, left, right, before, after, rows, layers })}`;
}

/**
 * Rules across languages for one lesson id: the source of a translation exists, every language
 * puts the lesson in the same place (level, AI stage, skills, devices), and every language has the
 * same steps (count, order, media file names, ticks, `only:`) as the reference language (the
 * default one when it has the lesson). A version with `draft: true` has no final steps yet and its
 * steps are not compared.
 */
export function checkAcrossLanguages(versions: { lang: string; lesson: Lesson }[], referenceLang?: string): Issue[] {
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

  // "Explain it simply" on the lesson's first page: every language has it, with the same drawing
  // (a draft lesson shows its first page too, so drafts are compared as well).
  const first = versions.find((v) => v.lang === referenceLang) ?? versions[0];
  for (const { lang, lesson } of versions) {
    if (!first || lang === first.lang) continue;
    const mine = explainShape(lesson.explain);
    const theirs = explainShape(first.lesson.explain);
    if (mine !== theirs) {
      issues.push({
        rule: 'structure',
        level: 'error',
        where: lang,
        message: `the lesson has ${mine}, but ${first.lang} has ${theirs}: every language keeps explain: with the same drawing and translates alt and lines`,
      });
    }
  }

  // Level, AI stage, skills and devices: the same in every language (drafts too: they sit in the lists).
  for (const { lang, lesson } of versions) {
    if (!first || lang === first.lang) continue;
    const mine = curriculumShape(lesson);
    const theirs = curriculumShape(first.lesson);
    for (const key of Object.keys(mine) as (keyof typeof mine)[]) {
      if (mine[key] === theirs[key]) continue;
      issues.push({
        rule: 'structure',
        level: 'error',
        where: lang,
        message: `${key}: ${mine[key]}, but ${first.lang} has ${theirs[key]}: level, ai-stage, teaches, uses and platforms are ids, the same in every language`,
      });
    }
  }

  // Same structure in every language.
  const written = versions.filter((v) => !v.lesson.draft);
  const ref = written.find((v) => v.lang === referenceLang) ?? written[0];
  for (const { lang, lesson } of written) {
    if (!ref || lang === ref.lang) continue;
    const add = (level: Level, message: string) => issues.push({ rule: 'structure', level, where: lang, message });
    const same = 'every language keeps the same steps, in the same order, with the same media file names';
    if (lesson.steps.length !== ref.lesson.steps.length) {
      add('error', `${lesson.steps.length} steps, but ${ref.lang} has ${ref.lesson.steps.length}: ${same}`);
      continue;
    }
    if ((lesson.needs ?? '') !== (ref.lesson.needs ?? '')) {
      add('error', `needs: "${lesson.needs ?? ''}", but ${ref.lang} has "${ref.lesson.needs ?? ''}": keep this line as it is`);
    }
    for (const [i, step] of lesson.steps.entries()) {
      const mine = stepShape(step);
      const theirs = stepShape(ref.lesson.steps[i] as Step);
      if (mine.media !== theirs.media) {
        add('error', `step ${i + 1} has ${mine.media}, but ${ref.lang} has ${theirs.media}: ${same} (only the language folder differs)`);
      }
      if (mine.confirm !== theirs.confirm) {
        add('error', `step ${i + 1} has confirm: ${mine.confirm}, but ${ref.lang} has confirm: ${theirs.confirm}: keep this line as it is`);
      }
      if (mine.devices !== theirs.devices) {
        add('error', `step ${i + 1} has ${mine.devices}, but ${ref.lang} has ${theirs.devices}: keep this line as it is`);
      }
      if (mine.explain !== theirs.explain) {
        add(
          'error',
          `step ${i + 1} has ${mine.explain}, but ${ref.lang} has ${theirs.explain}: every language keeps explain: with the same drawing and translates alt and lines`,
        );
      }
      if (mine.notes !== theirs.notes) {
        add(
          'warning',
          `step ${i + 1} has ${mine.notes}, but ${ref.lang} has ${theirs.notes}: translate tips and warnings, do not add or drop them`,
        );
      }
    }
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
