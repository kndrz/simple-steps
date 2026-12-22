#!/usr/bin/env node
/**
 * What is translated, per language:
 *
 *   npm run i18n:status                       table + details
 *   npm run i18n:status -- --lang es          one language
 *   npm run i18n:status -- --json             for scripts
 *   npm run i18n:status -- --mark es/01-email after updating a translation: its translatedFrom names
 *                                             the source's text as it is now (git blob ids)
 *   npm run i18n:status -- --strict           the gate: fails when a published lesson of a language
 *                                             other than the default one has no translatedFrom,
 *                                             when a stamp names no version of the source, when a
 *                                             stamp cannot be checked (no whole git history here;
 *                                             --allow-shallow lets that pass), or when a published
 *                                             lesson of the template language (templateLocale, the
 *                                             one forks copy) is outdated
 *   npm run i18n:status -- --strict --history HEAD^1   only versions in that commit's history count
 *                                             (CI on a pull request: a squash merge drops the
 *                                             versions a branch had in between)
 *
 * UI keys are compared with locales/<templateLocale>.json (site.config.yaml, default en). A lesson is "missing" in a language
 * when another language has it; "outdated" when its source text changed since the version its stamp
 * names (translatedFrom: { lang, source, practice }, git blob ids of the source's index.md and
 * practice.yaml: content addresses, so a rebase never makes them stale); "untracked" when it has no
 * translatedFrom (written there first, or translated before the field existed). The tracks, levels
 * and skill names (groups.yaml, levels.yaml, skills.yaml) are listed while missing or still the same
 * as the template's. A to-do list, not a gate; only --strict fails, on four things: a published
 * translation nobody can follow (untracked in a language other than the site's default), a stamp
 * that names no version of the source in this branch's history (made up, mistyped, from another
 * repository, or a text that was never committed), a stamp that cannot be checked here (no whole
 * history: CI fetches it; --allow-shallow for a shallow clone), and an outdated published lesson of
 * the template language (forks copy it: it must say what its source says). Elsewhere outdated is
 * work, not a failure. A source language a fork deleted is no failure. Only the languages of
 * `locales` in site.config.yaml are listed; a content folder of another language (a fork keeps
 * upstream's) gets one line. The old stamp `rev:` (a commit id) is still read until 0.3.0, with a
 * hint: `npm run migrate -- stamps`.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { flatKeys, type Strings } from '../src/lib/strings.ts';
import {
  contentLangs,
  lessonIds,
  isLocaleCode,
  NAME_FILES,
  notInLocales,
  readLesson,
  readSiteConfig,
  setFrontMatter,
  siteLangs,
  type Stamp,
  stampLabel,
  stampOf,
  splitFrontMatter,
  translationFreshness,
  type Unchecked,
  wholeHistory,
} from './lib/lessons.ts';
import { answerHelp } from './lib/cli.ts';

export interface LangStatus {
  lang: string;
  ui: { missing: string[]; extra: string[] };
  lessons: {
    published: string[];
    unpublished: { id: string; status: string }[];
    missing: string[];
    /** `stamp`: what its translatedFrom names ("source 1a2b3c4d5e6f", or "rev 1a2b3c4" in the old form). */
    outdated: { id: string; from: string; stamp: string }[];
    /** The source's text at the stamp could not be read (Unchecked says why). */
    unknown: { id: string; from: string; stamp: string; why: Unchecked }[];
    untracked: string[];
    /** Lessons whose stamp is still the old `rev:` (a commit id): `npm run migrate -- stamps`. */
    oldStamps: string[];
  };
  /** Pages (privacy, terms …) that are not published yet. */
  pagesUnpublished: string[];
  /**
   * The tracks, levels and skill names (NAME_FILES): missing (the language uses another's), or
   * still the same as the template language's (copied, not translated yet).
   */
  files: { missing: string[]; untranslated: string[] };
}

export function i18nStatus(root = '.', template = 'en', tip = 'HEAD'): LangStatus[] {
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
  const langs = [...new Set([...uiLangs, ...contentLangs(root)])].filter((l) => isLocaleCode(l) && shown(l)).sort();
  const allIds = new Set(siteLangs(root).langs.flatMap((l) => lessonIds(l, root)));
  let history: boolean | undefined;
  const whole = () => (history ??= wholeHistory(root));

  return langs.map((lang) => {
    const keys = uiLangs.includes(lang) ? flatKeys(read(lang)) : [];
    const status: LangStatus = {
      lang,
      ui: { missing: reference.filter((k) => !keys.includes(k)), extra: keys.filter((k) => !reference.includes(k)) },
      lessons: { published: [], unpublished: [], missing: [], outdated: [], unknown: [], untracked: [], oldStamps: [] },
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
      const stamp = readStamp(data.translatedFrom);
      if (!stamp) {
        status.lessons.untracked.push(id);
        continue;
      }
      if (!stamp.source) status.lessons.oldStamps.push(id);
      const fresh = translationFreshness(stamp, id, root, whole, tip);
      const row = { id, from: stamp.lang, stamp: stampLabel(stamp) };
      if (fresh.state === 'outdated') status.lessons.outdated.push(row);
      if (fresh.state === 'unknown') status.lessons.unknown.push({ ...row, why: fresh.why ?? 'wrong' });
    }
    return status;
  });
}

/** A lesson's translatedFrom as written, when it names a language and a version (a blob id, or the old commit id). */
export function readStamp(value: unknown): Stamp | undefined {
  const v = value as Record<string, unknown> | undefined;
  if (!v || typeof v !== 'object' || typeof v.lang !== 'string' || !v.lang) return undefined;
  const hex = (x: unknown) => (x === undefined || x === null ? undefined : String(x));
  const stamp: Stamp = { lang: v.lang, source: hex(v.source), practice: hex(v.practice), rev: hex(v.rev) };
  return stamp.source || stamp.rev ? stamp : undefined;
}

/** Translations whose stamp names no version of their source (the whole history is here). */
export function badStamps(rows: LangStatus[]): string[] {
  return rows.flatMap((r) =>
    r.lessons.unknown
      .filter((l) => l.why === 'wrong')
      .map((l) =>
        l.stamp.startsWith('rev ')
          ? `content/${r.lang}/lessons/${l.id}: translatedFrom.rev ${l.stamp.slice(4)} is not a commit of this branch that has content/${l.from}/lessons/${l.id}/index.md (a rebase rewrites commit ids). Check the translation against its source, then npm run i18n:status -- --mark ${r.lang}/${l.id}`
          : `content/${r.lang}/lessons/${l.id}: translatedFrom ${l.stamp} is no version of content/${l.from}/lessons/${l.id}/ in this branch's history (made up, from another repository, a text that was never committed, or a version only a pull request had: a squash merge drops it). Check the translation against its source, then npm run i18n:status -- --mark ${r.lang}/${l.id}`,
      ),
  );
}

/** Stamps that cannot be checked here: no whole git history (a shallow clone, or no git). */
export function uncheckedStamps(rows: LangStatus[]): string[] {
  return rows.flatMap((r) =>
    r.lessons.unknown.filter((l) => l.why === 'history').map((l) => `content/${r.lang}/lessons/${l.id} (translatedFrom ${l.stamp})`),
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
  return typeof value === 'string' && isLocaleCode(value) ? value : 'en';
}

/** How to see what changed in the source since a stamp (a blob id can be compared with the committed source). */
const whatChanged = (l: { from: string; id: string; stamp: string }) =>
  l.stamp.startsWith('source ') ? `; what changed: git diff ${l.stamp.slice(7)} HEAD:content/${l.from}/lessons/${l.id}/index.md` : '';

/** Lessons of the template language (the one forks copy) that still have the old stamp, a commit id. */
export function oldTemplateStamps(rows: LangStatus[], template: string): string[] {
  return rows
    .filter((r) => r.lang === template)
    .flatMap((r) =>
      r.lessons.oldStamps.map(
        (id) =>
          `content/${template}/lessons/${id}: translatedFrom.rev is the old stamp (a commit id, which a rebase rewrites): npm run migrate -- stamps`,
      ),
    );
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
            `content/${template}/lessons/${l.id}: content/${l.from}/lessons/${l.id} changed since the text it was translated from (${l.stamp}${whatChanged(l)}). Bring the ${template} text up to date (a fact of one country stays in general words), then npm run i18n:status -- --mark ${template}/${l.id}`,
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
            `content/${r.lang}/lessons/${id}: add translatedFrom: { lang: <its source> }, then npm run i18n:status -- --mark ${r.lang}/${id} (it names the source's text)`,
        ),
    );
}

/**
 * After updating a translation: its translatedFrom names the source's text as it is now (the blob
 * ids of its index.md and practice.yaml; the source need not be committed yet). Replaces an old `rev:`.
 */
export function markTranslated(lang: string, id: string, root = '.'): Stamp {
  const file = readLesson(lang, id, root);
  const from = file.data.translatedFrom as { lang?: string } | undefined;
  if (!from?.lang) throw new Error(`${file.path} has no translatedFrom.lang: add "translatedFrom: {lang: en}" (its source language) first`);
  const stamp = stampOf(from.lang, id, root);
  writeFileSync(file.path, setFrontMatter(file.text, { translatedFrom: stamp }));
  return stamp;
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
      history: { type: 'string', default: 'HEAD' },
      'allow-shallow': { type: 'boolean', default: false },
    },
  });
  if (values.mark) {
    const [lang, id] = values.mark.split('/');
    if (!lang || !id) throw new Error('--mark <lang>/<lesson-id>, e.g. --mark es/01-email');
    const stamp = markTranslated(lang, id);
    console.log(`i18n:status: ${lang}/${id} now matches content/${stamp.lang}/lessons/${id} as it is now (${stampLabel(stamp)})`);
    return;
  }
  const template = templateLocale();
  const rows = i18nStatus('.', template, values.history).filter((r) => !values.lang || r.lang === values.lang);
  if (!values.json && !values.lang) for (const lang of siteLangs().others) console.log(`skipped: ${notInLocales(lang)}`);
  const old = rows.flatMap((r) => r.lessons.oldStamps.map((id) => `${r.lang}/${id}`));
  if (old.length && !values.json) {
    console.log(
      `i18n:status: ${old.length} translations still name a commit (translatedFrom.rev), which a rebase rewrites: npm run migrate -- stamps (rev: is read until 0.3.0; docs/TRANSLATING.md#check)`,
    );
  }
  if (values.strict) {
    const untracked = untrackedTranslations(rows, defaultLocale());
    const wrong = badStamps(rows);
    const unchecked = uncheckedStamps(rows);
    if (untracked.length) {
      console.error(`i18n:status --strict: published translations without translatedFrom (docs/TRANSLATING.md#check):`);
      for (const p of untracked) console.error(`  ${p}`);
    }
    if (wrong.length) {
      console.error(`i18n:status --strict: translatedFrom that names no version of the source (docs/TRANSLATING.md#check):`);
      for (const p of wrong) console.error(`  ${p}`);
    }
    if (unchecked.length && !values['allow-shallow']) {
      console.error(
        `i18n:status --strict: ${unchecked.length} stamps cannot be checked: no whole git history here (a shallow clone, or git does not work here). Fetch it (git fetch --unshallow), or pass --allow-shallow to let them through (docs/TRANSLATING.md#check):`,
      );
      for (const p of unchecked) console.error(`  ${p}`);
    }
    const behind = [...outdatedTemplate(rows, template), ...oldTemplateStamps(rows, template)];
    if (behind.length) {
      console.error(
        `i18n:status --strict: ${template} is the template forks copy, and these lessons are behind their source or name it the old way (docs/TRANSLATING.md#check):`,
      );
      for (const p of behind) console.error(`  ${p}`);
    }
    if (untracked.length || wrong.length || (unchecked.length && !values['allow-shallow']) || behind.length) process.exit(1);
    console.log(
      `i18n:status --strict: every published translation names its source, ${template} (the template) is up to date (${rows.length} languages)${unchecked.length ? `; ${unchecked.length} stamps not checked (--allow-shallow: no whole git history here)` : ''}`,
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
          `lesson outdated: ${l.id} (content/${l.from}/lessons/${l.id} changed since ${l.stamp}${whatChanged(l)}; after updating: --mark ${r.lang}/${l.id})`,
      ),
      ...r.lessons.unknown.map((l) =>
        l.why === 'gone'
          ? `lesson source gone: ${l.id} (content/${l.from}/lessons/${l.id} is not here)`
          : l.why === 'history'
            ? `lesson source not checked: ${l.id} (${l.stamp} of ${l.from}: no whole git history here)`
            : `lesson source wrong: ${l.id} (${l.stamp} is no version of content/${l.from}/lessons/${l.id}/ in this branch; check it, then --mark ${r.lang}/${l.id})`,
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
