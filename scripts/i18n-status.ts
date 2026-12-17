#!/usr/bin/env node
/**
 * What is translated, per language:
 *
 *   npm run i18n:status                       table + details
 *   npm run i18n:status -- --lang es          one language
 *   npm run i18n:status -- --json             for scripts
 *   npm run i18n:status -- --mark es/01-email after updating a translation: point its
 *                                             translatedFrom.rev at the source's latest commit
 *   npm run i18n:status -- --strict           the gate: fails when a published lesson of a language
 *                                             other than the default one has no translatedFrom,
 *                                             when a translatedFrom.rev names no commit of the source,
 *                                             or when a published lesson of the template language
 *                                             (templateLocale, the one forks copy) is outdated
 *
 * UI keys are compared with locales/<templateLocale>.json (site.config.yaml, default en). A lesson is "missing" in a language
 * when another language has it; "outdated" when its source text (translatedFrom: { lang, rev })
 * changed since that commit; "untracked" when it has no translatedFrom (written there first, or
 * translated before the field existed). The tracks, levels and skill names (groups.yaml,
 * levels.yaml, skills.yaml) are listed while missing or still the same as the template's. A to-do
 * list, not a gate; only --strict fails, on three things: a published translation nobody can follow
 * (untracked in a language other than the site's default), a `rev:` that is not a commit of the
 * source lesson (made up, mistyped, or from another repository), and an outdated published lesson
 * of the template language (forks copy it: it must say what its source says). Elsewhere outdated is
 * work, not a failure. "Unknown" is no failure only when it cannot be checked here: a shallow clone (CI checks
 * out the whole history), no git at all (a container run of a worktree), or a source language a
 * fork deleted. Only the languages of `locales` in site.config.yaml are listed; a content folder of
 * another language (a fork keeps upstream's) gets one line.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { flatKeys, type Strings } from '../src/lib/strings.ts';
import {
  contentLangs,
  lastCommit,
  lessonDir,
  lessonFile,
  lessonIds,
  LOCALE_CODE,
  NAME_FILES,
  notInLocales,
  readLesson,
  readSiteConfig,
  setFrontMatter,
  siteLangs,
  splitFrontMatter,
  translationFreshness,
} from './lib/lessons.ts';
import { answerHelp } from './lib/cli.ts';

export interface LangStatus {
  lang: string;
  ui: { missing: string[]; extra: string[] };
  lessons: {
    published: string[];
    unpublished: { id: string; status: string }[];
    missing: string[];
    outdated: { id: string; from: string; rev: string }[];
    /**
     * The source at `rev` could not be read. why: `gone` (the source lesson is not here: a fork
     * deleted that language), `history` (a shallow clone or no git: the commit may exist elsewhere),
     * `rev` (the history is all here, and `rev` is not a commit that has the source lesson).
     */
    unknown: { id: string; from: string; rev: string; why: 'gone' | 'history' | 'rev' }[];
    untracked: string[];
  };
  /** Pages (privacy, terms …) that are not published yet. */
  pagesUnpublished: string[];
  /**
   * The tracks, levels and skill names (NAME_FILES): missing (the language uses another's), or
   * still the same as the template language's (copied, not translated yet).
   */
  files: { missing: string[]; untranslated: string[] };
}

export function i18nStatus(root = '.', template = 'en'): LangStatus[] {
  const localeDir = join(root, 'locales');
  const uiLangs = existsSync(localeDir)
    ? readdirSync(localeDir)
        .filter((f) => f.endsWith('.json'))
        .map((f) => f.replace(/\.json$/, ''))
    : [];
  const read = (lang: string): Strings => JSON.parse(readFileSync(join(localeDir, `${lang}.json`), 'utf8'));
  const reference = uiLangs.includes(template) ? flatKeys(read(template)) : [];
  // The site's languages (every one there is, when the config names none).
  const locales = readSiteConfig(root).locales;
  const shown = (l: string) => !Array.isArray(locales) || locales.includes(l);
  const langs = [...new Set([...uiLangs, ...contentLangs(root)])].filter((l) => LOCALE_CODE.test(l) && shown(l)).sort();
  const allIds = new Set(siteLangs(root).langs.flatMap((l) => lessonIds(l, root)));
  let history: boolean | undefined;

  return langs.map((lang) => {
    const keys = uiLangs.includes(lang) ? flatKeys(read(lang)) : [];
    const status: LangStatus = {
      lang,
      ui: { missing: reference.filter((k) => !keys.includes(k)), extra: keys.filter((k) => !reference.includes(k)) },
      lessons: { published: [], unpublished: [], missing: [], outdated: [], unknown: [], untracked: [] },
      pagesUnpublished: [],
      files: { missing: [], untranslated: [] },
    };
    if (contentLangs(root).includes(lang)) {
      for (const name of NAME_FILES) {
        const own = join(root, 'content', lang, name);
        const twin = join(root, 'content', template, name);
        if (!existsSync(own)) status.files.missing.push(name);
        else if (lang !== template && existsSync(twin) && readFileSync(own, 'utf8') === readFileSync(twin, 'utf8')) {
          status.files.untranslated.push(name);
        }
      }
    }
    const pagesDir = join(root, 'content', lang, 'pages');
    for (const name of existsSync(pagesDir) ? readdirSync(pagesDir).filter((f) => f.endsWith('.md')) : []) {
      const front = splitFrontMatter(readFileSync(join(pagesDir, name), 'utf8'))?.front ?? '';
      const state = /^status:\s*(\w+)/m.exec(front)?.[1];
      if (state && state !== 'published') status.pagesUnpublished.push(name.replace(/\.md$/, ''));
    }
    const ids = lessonIds(lang, root);
    status.lessons.missing = [...allIds].filter((id) => !ids.includes(id)).sort();
    for (const id of ids) {
      const { data } = readLesson(lang, id, root);
      const state = typeof data.status === 'string' ? data.status : 'published';
      if (state === 'published') status.lessons.published.push(id);
      else status.lessons.unpublished.push({ id, status: state });
      const from = data.translatedFrom as { lang?: string; rev?: string } | undefined;
      if (!from?.lang || !from.rev) {
        status.lessons.untracked.push(id);
        continue;
      }
      const fresh = translationFreshness(from.lang, id, String(from.rev), root);
      if (fresh === 'outdated') status.lessons.outdated.push({ id, from: from.lang, rev: String(from.rev) });
      if (fresh === 'unknown') {
        history ??= wholeHistory(root);
        const why = !existsSync(join(root, lessonFile(from.lang, id))) ? 'gone' : history ? 'rev' : 'history';
        status.lessons.unknown.push({ id, from: from.lang, rev: String(from.rev), why });
      }
    }
    return status;
  });
}

/** Is the whole git history here (not a shallow clone, and git works)? Only then can a rev be called wrong. */
export function wholeHistory(root = '.'): boolean {
  try {
    const out = execFileSync('git', ['rev-parse', '--is-shallow-repository'], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return out.trim() === 'false';
  } catch {
    return false;
  }
}

/** Translations whose translatedFrom.rev is no commit of their source lesson (the whole history is here). */
export function badRevs(rows: LangStatus[]): string[] {
  return rows.flatMap((r) =>
    r.lessons.unknown
      .filter((l) => l.why === 'rev')
      .map(
        (l) =>
          `content/${r.lang}/lessons/${l.id}: translatedFrom.rev ${l.rev} is not a commit that has content/${l.from}/lessons/${l.id}/index.md (npm run i18n:status -- --mark ${r.lang}/${l.id} sets the source's latest commit)`,
      ),
  );
}

/** The site's default language (site.config.yaml, or SITE_CONFIG): its lessons are the originals. */
function defaultLocale(root = '.'): string | undefined {
  const file = process.env.SITE_CONFIG || join(root, 'site.config.yaml');
  return existsSync(file) ? /^defaultLocale:\s*["']?([\w-]+)/m.exec(readFileSync(file, 'utf8'))?.[1] : undefined;
}

/** The language forks copy from: templateLocale of site.config.yaml (en when it does not say). */
function templateLocale(root = '.'): string {
  const value = readSiteConfig(root).templateLocale;
  return typeof value === 'string' && LOCALE_CODE.test(value) ? value : 'en';
}

/** Published lessons of the template language (the one forks copy) that are behind their source. */
export function outdatedTemplate(rows: LangStatus[], template: string): string[] {
  return rows
    .filter((r) => r.lang === template)
    .flatMap((r) =>
      r.lessons.outdated
        .filter((l) => r.lessons.published.includes(l.id))
        .map(
          (l) =>
            `content/${template}/lessons/${l.id}: content/${l.from}/lessons/${l.id} changed since ${l.rev}. Bring the ${template} text up to date (a fact of one country stays in general words), then npm run i18n:status -- --mark ${template}/${l.id}`,
        ),
    );
}

/** Published lessons of the other languages that do not say what they were translated from. */
export function untrackedTranslations(rows: LangStatus[], defaultLang: string | undefined): string[] {
  return rows
    .filter((r) => r.lang !== defaultLang)
    .flatMap((r) =>
      r.lessons.untracked
        .filter((id) => r.lessons.published.includes(id))
        .map(
          (id) =>
            `content/${r.lang}/lessons/${id}: add translatedFrom: { lang: <its source>, rev: <commit> } (npm run i18n:status -- --mark ${r.lang}/${id} fills rev)`,
        ),
    );
}

/** After updating a translation: translatedFrom.rev = the latest commit of the source lesson's folder (index.md, practice.yaml). */
export function markTranslated(lang: string, id: string, root = '.'): string {
  const file = readLesson(lang, id, root);
  const from = file.data.translatedFrom as { lang?: string } | undefined;
  if (!from?.lang) throw new Error(`${file.path} has no translatedFrom.lang: add "translatedFrom: { lang: en, rev: … }" first`);
  const rev = lastCommit(lessonDir(from.lang, id), root);
  if (!rev) throw new Error(`content/${from.lang}/lessons/${id}/index.md is not committed yet: commit the source first`);
  writeFileSync(file.path, setFrontMatter(file.text, { translatedFrom: { lang: from.lang, rev } }));
  return rev;
}

function table(rows: LangStatus[]): string {
  const head = ['language', 'UI missing', 'UI extra', 'published', 'draft/review', 'missing', 'outdated', 'untracked'];
  const body = rows.map((r) =>
    [
      r.lang,
      r.ui.missing.length,
      r.ui.extra.length,
      r.lessons.published.length,
      r.lessons.unpublished.length,
      r.lessons.missing.length,
      r.lessons.outdated.length + (r.lessons.unknown.length ? ` (+${r.lessons.unknown.length}?)` : ''),
      r.lessons.untracked.length,
    ].map(String),
  );
  const widths = head.map((h, i) => Math.max(h.length, ...body.map((b) => b[i]?.length ?? 0)));
  const line = (cells: string[]) => `| ${cells.map((c, i) => c.padEnd(widths[i] ?? 0)).join(' | ')} |`;
  return [line(head), `|${widths.map((w) => '-'.repeat(w + 2)).join('|')}|`, ...body.map(line)].join('\n');
}

function main() {
  answerHelp(import.meta.url);
  const { values } = parseArgs({
    options: {
      lang: { type: 'string' },
      json: { type: 'boolean', default: false },
      mark: { type: 'string' },
      strict: { type: 'boolean', default: false },
    },
  });
  if (values.mark) {
    const [lang, id] = values.mark.split('/');
    if (!lang || !id) throw new Error('--mark <lang>/<lesson-id>, e.g. --mark es/01-email');
    console.log(`i18n:status: ${lang}/${id} now matches its source at ${markTranslated(lang, id)}`);
    return;
  }
  const template = templateLocale();
  const rows = i18nStatus('.', template).filter((r) => !values.lang || r.lang === values.lang);
  if (!values.json && !values.lang) for (const lang of siteLangs().others) console.log(`skipped: ${notInLocales(lang)}`);
  if (values.strict) {
    const untracked = untrackedTranslations(rows, defaultLocale());
    const wrong = badRevs(rows);
    if (untracked.length) {
      console.error(`i18n:status --strict: published translations without translatedFrom (docs/TRANSLATING.md#check):`);
      for (const p of untracked) console.error(`  ${p}`);
    }
    if (wrong.length) {
      console.error(`i18n:status --strict: translatedFrom.rev that is no commit of the source (docs/TRANSLATING.md#check):`);
      for (const p of wrong) console.error(`  ${p}`);
    }
    const behind = outdatedTemplate(rows, template);
    if (behind.length) {
      console.error(
        `i18n:status --strict: ${template} is the template forks copy, and these lessons are behind their source (docs/TRANSLATING.md#check):`,
      );
      for (const p of behind) console.error(`  ${p}`);
    }
    if (untracked.length || wrong.length || behind.length) process.exit(1);
    const unchecked = rows.flatMap((r) => r.lessons.unknown).filter((l) => l.why === 'history').length;
    console.log(
      `i18n:status --strict: every published translation names its source, ${template} (the template) is up to date (${rows.length} languages)${unchecked ? `; ${unchecked} rev(s) not checked: no whole git history here (shallow clone or no git)` : ''}`,
    );
    return;
  }
  if (values.json) {
    console.log(JSON.stringify(rows, null, 2));
    return;
  }
  console.log(table(rows));
  for (const r of rows) {
    const notes = [
      ...r.ui.missing.map((k) => `UI key missing: ${k}`),
      ...r.ui.extra.map((k) => `UI key not in en.json: ${k}`),
      ...r.lessons.missing.map((id) => `lesson missing: ${id}`),
      ...r.lessons.unpublished.map((l) => `lesson ${l.status}: ${l.id}`),
      ...r.pagesUnpublished.map((p) => `page not published: ${p}`),
      ...r.files.untranslated.map((f) => `not translated yet: content/${r.lang}/${f} (the same as the template's)`),
      ...r.files.missing.map((f) => `file missing: content/${r.lang}/${f} (another language's is used)`),
      ...r.lessons.outdated.map(
        (l) =>
          `lesson outdated: ${l.id} (content/${l.from}/lessons/${l.id} changed since ${l.rev}; after updating: --mark ${r.lang}/${l.id})`,
      ),
      ...r.lessons.unknown.map((l) =>
        l.why === 'gone'
          ? `lesson source gone: ${l.id} (content/${l.from}/lessons/${l.id} is not here)`
          : l.why === 'history'
            ? `lesson source not checked: ${l.id} (commit ${l.rev} of ${l.from}: no whole git history here)`
            : `lesson source wrong: ${l.id} (commit ${l.rev} has no content/${l.from}/lessons/${l.id}/index.md; fix with --mark ${r.lang}/${l.id})`,
      ),
    ];
    if (notes.length) console.log(`\n${r.lang}:\n${notes.map((n) => `  - ${n}`).join('\n')}`);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    main();
  } catch (e) {
    console.error(`i18n:status: ${(e as Error).message}`);
    process.exit(1);
  }
}
