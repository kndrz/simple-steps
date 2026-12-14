#!/usr/bin/env node
/**
 * Check every lesson in every language (docs/LESSONS.md):
 *
 *   npm run lessons:check                     all lessons
 *   npm run lessons:check -- --lang lt        one language
 *   npm run lessons:check -- --lesson 01-email
 *   npm run lessons:check -- --quiet          errors only
 *
 * Schema, folder = id, pictures and videos exist (in this language's folders, within the size
 * budget), captions for every video, links between lessons, no TODO left, the source of a
 * translation exists, the same steps and media file names in every language, no raw HTML (lessons
 * and pages), outside links https only (every outside host is listed per lesson, so a reviewer
 * sees new ones), plus hints: plain language, and a `reviewed:` day that is over 6 months old
 * (facts about other companies' apps go stale). Errors in a published lesson fail (exit 1);
 * in a draft or review lesson they are listed as reminders. Part of `npm run gate`.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { parse } from 'yaml';
import {
  checkAcrossLanguages,
  checkLesson,
  externalHosts,
  forStatus,
  formatIssue,
  rawHtml,
  type CheckContext,
  type Issue,
} from '../src/lib/lesson-check.ts';
import { lessonSchema, type Lesson } from '../src/lib/schema.ts';
import { contentLangs, lessonIds, readLesson } from './lib/lessons.ts';
import { budgetProblems } from './lib/media.mjs';

interface Loaded {
  lang: string;
  id: string;
  lesson?: Lesson;
  body: string;
  issues: Issue[];
}

export function loadAll(root = '.'): Loaded[] {
  const out: Loaded[] = [];
  for (const lang of contentLangs(root)) {
    for (const id of lessonIds(lang, root)) {
      try {
        const file = readLesson(lang, id, root);
        const parsed = lessonSchema.safeParse(file.data);
        if (parsed.success) out.push({ lang, id, lesson: parsed.data, body: file.body, issues: [] });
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
function defaultLang(root: string): string | undefined {
  try {
    const config = parse(readFileSync(process.env.SITE_CONFIG || join(root, 'site.config.yaml'), 'utf8')) as { defaultLocale?: string };
    return config.defaultLocale;
  } catch {
    return undefined;
  }
}

export function checkAll(root = '.', only: { lang?: string; lesson?: string } = {}): Loaded[] {
  const all = loadAll(root);
  const pub = (p: string) => join(root, 'public', p);
  const pages = (lang: string) =>
    existsSync(join(root, 'content', lang, 'pages'))
      ? readdirSync(join(root, 'content', lang, 'pages')).map((f) => f.replace(/\.md$/, ''))
      : [];
  // Links may point at a lesson in the same language or (fallback) any language that has it.
  const ctx: CheckContext = {
    exists: (p) => existsSync(pub(p)),
    read: (p) => (existsSync(pub(p)) ? readFileSync(pub(p), 'utf8') : undefined),
    lessonExists: (_lang, id) => all.some((l) => l.id === id),
    pageExists: (lang, slug) => pages(lang).includes(slug) || contentLangs(root).some((l) => pages(l).includes(slug)),
  };
  const budgetSeen = new Set<string>();
  for (const l of all) {
    if (!l.lesson) continue;
    const issues = checkLesson({ lang: l.lang, folder: l.id, lesson: l.lesson, body: l.body }, ctx);
    for (const [i, step] of l.lesson.steps.entries()) {
      for (const p of [step.image?.src, step.video?.mp4, step.video?.webm, step.video?.poster]) {
        if (!p || !existsSync(pub(p)) || budgetSeen.has(p)) continue;
        budgetSeen.add(p);
        for (const problem of budgetProblems(p, readFileSync(pub(p)))) {
          issues.push({ rule: 'budget', level: 'error', where: `step ${i + 1}`, message: problem });
        }
      }
    }
    l.issues.push(...issues);
  }
  const ids = new Set(all.map((l) => l.id));
  for (const id of ids) {
    const versions = all.filter((l) => l.id === id && l.lesson).map((l) => ({ lang: l.lang, lesson: l.lesson! }));
    for (const issue of checkAcrossLanguages(versions, defaultLang(root))) {
      const target = all.find((l) => l.id === id && (l.lang === issue.where || issue.where === 'all languages'));
      target?.issues.push(issue);
    }
  }
  for (const l of all) if (l.lesson) l.issues = forStatus(l.issues, l.lesson.status);
  return all.filter((l) => (!only.lang || l.lang === only.lang) && (!only.lesson || l.id === only.lesson));
}

/** Every text of a lesson learners read, joined (for the list of outside hosts). */
function lessonText(l: Loaded): string {
  if (!l.lesson) return '';
  const { title, summary, steps, explain } = l.lesson;
  const short = (l.lesson as { short?: string[] }).short ?? [];
  const parts = [title, summary, ...short, ...(explain?.lines ?? []), l.body];
  for (const s of steps) parts.push(s.title, s.text, s.tip ?? '', s.warning ?? '', s.image?.alt ?? '', ...(s.explain?.lines ?? []));
  return parts.join('\n');
}

/** Outside hosts a lesson links to ("www.example.org"). */
export const lessonHosts = (l: Loaded) => externalHosts(lessonText(l));

/** Raw HTML in content/<lang>/pages/*.md (legal pages): one line per page that has some. */
export function pageProblems(root = '.'): string[] {
  const problems: string[] = [];
  for (const lang of contentLangs(root)) {
    const dir = join(root, 'content', lang, 'pages');
    if (!existsSync(dir)) continue;
    for (const file of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
      const tag = rawHtml(readFileSync(join(dir, file), 'utf8'));
      if (tag) problems.push(`error    ${lang}/pages/${file}: raw HTML "${tag.slice(0, 60)}": pages are Markdown only [html]`);
    }
  }
  return problems;
}

function main() {
  const { values } = parseArgs({
    options: { lang: { type: 'string' }, lesson: { type: 'string' }, quiet: { type: 'boolean', default: false } },
  });
  const results = checkAll('.', { lang: values.lang, lesson: values.lesson });
  const pages = values.lesson ? [] : pageProblems('.');
  for (const p of pages) console.log(p);
  let errors = pages.length;
  let warnings = 0;
  const statuses: Record<string, number> = {};
  for (const r of results) {
    const status = r.lesson?.status ?? 'invalid';
    statuses[status] = (statuses[status] ?? 0) + 1;
    const hosts = lessonHosts(r);
    if (hosts.length && !values.quiet) console.log(`links    ${r.lang}/${r.id}  outside: ${hosts.join(', ')}`);
    for (const issue of r.issues) {
      if (issue.level === 'error') errors++;
      else warnings++;
      if (issue.level === 'error' || !values.quiet)
        console.log(formatIssue(issue, `${r.lang}/${r.id}${status === 'published' ? '' : ` (${status})`}`));
    }
  }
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

if (import.meta.url === `file://${process.argv[1]}`) main();
