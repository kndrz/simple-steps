#!/usr/bin/env node
/**
 * Add a language by copying an existing one (English is the template forks start from):
 *
 *   npm run new-locale -- es --from en
 *   npm run new-locale -- es --from en --quotes «» --letters aábcdeéfghiíjklmnñoópqrstuúüvwxyz \
 *     --position-words "arriba, abajo, …" --control-words … --address-words … --type-words … \
 *     --app-words … --go-words … --same-words "sms"
 *
 * - locales/es.json from locales/en.json, with meta.langName ("Español") and meta.dir filled in,
 *   and meta.quotes and meta.letters as given by --quotes (the language's quotation marks, opening
 *   then closing) and --letters (its alphabet in small letters), and the word lists the lesson
 *   rules read (meta.positionWords, controlWords, addressWords, typeWords, appWords, goWords:
 *   --position-words …, docs/TRANSLATING.md "The site's own words"; --same-words: the words of those
 *   lists the language shares with English on purpose, meta.sameWords), or left empty: the translator
 *   writes the language's own (lessons:check fails until then; copied, the checks would hold Spanish
 *   to English marks, and English words never match a Spanish lesson, so their rules say nothing);
 * - content/es/ from content/en/: every lesson becomes `status: draft` with
 *   `translatedFrom: { lang: en, source: <blob id>, practice: <blob id> }` (the English text it starts
 *   from, i18n:status) and no `countryChecked:` (the translator checks
 *   each country place of the source), its picture paths point at media/es/ and
 *   third-party/es/; every page (privacy, terms …) becomes `status: draft` too; other files are
 *   copied as they are: groups.yaml (the tracks), levels.yaml (the levels and the AI ladder),
 *   skills.yaml (the skill names), words.txt and the emails; translate their words, keep the ids;
 * - public/media/en/ and public/third-party/en/ (with their .license files) copied to …/es/, so
 *   every picture works until it is re-captured in Spanish (npm run capture -- --lang es).
 *
 * Changes nothing in src/ or site.config.yaml (that is `npm run setup`). Drafts are not
 * published: until a lesson or page is translated and set to `status: published`, learners see
 * the default language's version (or another published language's), marked "not translated yet".
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { HINT_WORDS, localeMetaProblems, META_WORDS, type MetaWordList, metaWordList, SAME_WORDS } from '../src/lib/lesson-check.ts';
import { lessonIds, localeCodeProblem, NAME_FILES, readLesson, setFrontMatter, stampOf } from './lib/lessons.ts';
import { answerHelp } from './lib/cli.ts';

/** "Español", "Português (Brasil)", "Lietuvių": the language's name in itself, first letter big. */
export function nativeName(lang: string): string {
  try {
    const name = new Intl.DisplayNames([lang], { type: 'language' }).of(lang) ?? lang;
    return name.charAt(0).toLocaleUpperCase(lang) + name.slice(1);
  } catch {
    return lang;
  }
}

/** Writing direction of a language ("rtl" for Arabic, Hebrew, …). */
export function direction(lang: string): 'ltr' | 'rtl' {
  try {
    const locale = new Intl.Locale(lang) as Intl.Locale & { getTextInfo?: () => { direction: string }; textInfo?: { direction: string } };
    const info = locale.getTextInfo?.() ?? locale.textInfo;
    return info?.direction === 'rtl' ? 'rtl' : 'ltr';
  } catch {
    return 'ltr';
  }
}

/** Open Graph locale of a language ("es" → "es_ES"): its likeliest country; a fork in another country edits it. */
export function ogLocaleOf(lang: string): string {
  try {
    const m = new Intl.Locale(lang).maximize();
    return m.region ? `${m.language}_${m.region}` : m.language;
  } catch {
    return lang.replace('-', '_');
  }
}

/** Set a "meta" string in a locale file's text, keeping its formatting (and   escapes) as written. */
export function setMetaString(json: string, key: string, value: string): string {
  const re = new RegExp(`("meta"\\s*:\\s*\\{[^}]*?"${key}"\\s*:\\s*)"(?:[^"\\\\]|\\\\.)*"`);
  if (!re.test(json)) throw new Error(`locale file has no meta.${key}`);
  return json.replace(re, (_, head: string) => `${head}${JSON.stringify(value)}`);
}

/** Lesson text with its own media paths moved to the new language's folders. */
export function retargetMedia(text: string, from: string, to: string): string {
  return text.replace(new RegExp(`\\b(media|third-party)/${from}/`, 'g'), `$1/${to}/`);
}

const NAME_NOTES: Record<string, string> = {
  'groups.yaml': 'the tracks of the lessons list',
  'levels.yaml': 'the levels, the AI ladder and "Where do I start?"',
  'skills.yaml': 'the names of the skills',
};

export interface NewLocaleResult {
  lessons: string[];
  pages: string[];
  /** Which of NAME_FILES were copied. */
  names: string[];
  copiedMedia: string[];
}

/** The language's own quotation marks, alphabet and word lists (meta.quotes, meta.letters, META_WORDS); empty when not given. */
export interface LocaleMeta extends Partial<Record<MetaWordList, string>> {
  quotes?: string;
  letters?: string;
  /** meta.sameWords: words the language shares with the template's lists on purpose ("sms"). */
  sameWords?: string;
}

/** The word lists as command-line flags: positionWords ↔ --position-words. */
export const WORD_FLAGS = Object.fromEntries(
  Object.keys(META_WORDS).map((key) => [key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`), key]),
) as Record<string, MetaWordList>;

export function newLocale(lang: string, from = 'en', root = '.', meta: LocaleMeta = {}): NewLocaleResult {
  const langProblem = localeCodeProblem(lang);
  if (langProblem) throw new Error(langProblem);
  if (lang === from) throw new Error('the new language and --from are the same');
  // A value given must be right (the same rule as lessons:check); one left out stays empty.
  const flagOf = (key: string) => key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
  const given = localeMetaProblems({ quotes: meta.quotes ?? '«»', letters: meta.letters ?? 'a' }).filter((p) =>
    /^meta\.(quotes|letters) /.test(p),
  );
  for (const key of Object.keys(META_WORDS) as MetaWordList[]) {
    if (meta[key] !== undefined && !metaWordList(meta[key]).length) given.push(`meta.${key} is empty: give the words, comma-separated`);
  }
  if (given.length)
    throw new Error(`${given.map((p) => p.replace(/^meta\.(\w+)/, (_, k: string) => `--${flagOf(k)}`)).join('; ')}: nothing changed`);
  const at = (...p: string[]) => join(root, ...p);
  if (!existsSync(at('locales', `${from}.json`)) || !existsSync(at('content', from))) {
    throw new Error(`no locales/${from}.json or content/${from}/ to copy from`);
  }
  for (const target of [at('locales', `${lang}.json`), at('content', lang)]) {
    if (existsSync(target)) throw new Error(`${target} exists already: nothing changed`);
  }

  // UI strings
  let ui = readFileSync(at('locales', `${from}.json`), 'utf8');
  ui = setMetaString(ui, 'langName', nativeName(lang));
  ui = setMetaString(ui, 'dir', direction(lang));
  // Shared links name the page's language (og:locale), never the source's.
  ui = setMetaString(ui, 'ogLocale', ogLocaleOf(lang));
  // Quotation marks and alphabet: the translator's, never the source's (see the top).
  ui = setMetaString(ui, 'quotes', meta.quotes ?? '');
  ui = setMetaString(ui, 'letters', meta.letters ?? '');
  // The words the lesson rules look for: the translator's too (an English list never matches Spanish).
  for (const key of Object.keys(META_WORDS) as MetaWordList[]) ui = setMetaString(ui, key, meta[key] ?? '');
  // Words shared with the source's lists on purpose: the translator's alone (lessons:check reads them).
  ui = setMetaString(ui, SAME_WORDS, meta.sameWords ?? '');
  // Optional lists of hints (phone-only actions, words beginners misread): the translator's, later.
  // Not cookieWindows: the copied lessons name exactly the source's cookie keys, and rule label
  // skips them by that list. Rule first-visit asks for the language's own once a lesson is translated.
  for (const key of HINT_WORDS) if (key !== 'cookieWindows') ui = setMetaString(ui, key, '');
  // The letter budget is counted in the source's letters: a hint until the translator sets the
  // language's own (meta.textBudget, docs/TRANSLATING.md), then "true" makes it an error again.
  ui = setMetaString(ui, 'textBudgetStrict', 'false');
  writeFileSync(at('locales', `${lang}.json`), ui);

  // Content: everything, then lessons become drafts that remember their source.
  cpSync(at('content', from), at('content', lang), { recursive: true });
  const result: NewLocaleResult = {
    lessons: [],
    pages: [],
    names: NAME_FILES.filter((f) => existsSync(at('content', lang, f))),
    copiedMedia: [],
  };
  for (const id of lessonIds(lang, root)) {
    const file = readLesson(lang, id, root);
    // The text it starts from: the source's index.md and practice.yaml as they are (committed or
    // not). It replaces the source's own stamp (the English template says it came from Lithuanian).
    const fields = { status: 'draft', translatedFrom: stampOf(from, id, root) };
    let text = setFrontMatter(file.text, fields, 'status');
    // The source's country places are facts of the source's country until the translator checks
    // each one (lessons:check lists them): the copy keeps none of the source's own checks.
    text = text.replace(/^countryChecked:.*\n(?:[ \t]+.*\n)*/m, '');
    writeFileSync(file.path, retargetMedia(text, from, lang));
    result.lessons.push(id);
  }

  const pagesDir = at('content', lang, 'pages');
  for (const name of existsSync(pagesDir) ? readdirSync(pagesDir).filter((f) => f.endsWith('.md')) : []) {
    const path = join(pagesDir, name);
    writeFileSync(path, setFrontMatter(readFileSync(path, 'utf8'), { status: 'draft' }, 'title'));
    result.pages.push(name.replace(/\.md$/, ''));
  }

  // Media: copies to start from (captions and screenshots still need the new language).
  for (const folder of ['media', 'third-party']) {
    const src = at('public', folder, from);
    const dest = at('public', folder, lang);
    if (!existsSync(src)) continue;
    if (existsSync(dest)) continue; // someone already made pictures for this language: keep them
    mkdirSync(dest, { recursive: true });
    cpSync(src, dest, { recursive: true });
    result.copiedMedia.push(`public/${folder}/${lang}/ (${readdirSync(dest, { recursive: true }).length} files)`);
  }
  return result;
}

function main() {
  answerHelp(import.meta.url);
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      from: { type: 'string', default: 'en' },
      quotes: { type: 'string' },
      letters: { type: 'string' },
      ...Object.fromEntries(Object.keys(WORD_FLAGS).map((flag) => [flag, { type: 'string' as const }])),
      'same-words': { type: 'string' },
    },
  });
  const lang = positionals[0];
  if (!lang) {
    throw new Error(
      `usage: npm run new-locale -- <lang> [--from en] [--quotes «»] [--letters abc…] ${Object.keys(WORD_FLAGS)
        .map((f) => `[--${f} "a, b*"]`)
        .join(' ')} [--same-words "sms"]`,
    );
  }
  const words = Object.fromEntries(
    Object.entries(WORD_FLAGS).map(([flag, key]) => [key, (values as Record<string, string | undefined>)[flag]]),
  ) as Partial<Record<MetaWordList, string>>;
  const r = newLocale(lang, values.from, '.', {
    quotes: values.quotes,
    letters: values.letters,
    sameWords: values['same-words'],
    ...words,
  });
  const missing = Object.entries(WORD_FLAGS).filter(([, key]) => !words[key]);
  const lines = [
    `new-locale: ${lang} from ${values.from}`,
    `  locales/${lang}.json           translate the values, keep the keys and {placeholders} (docs/TRANSLATING.md);`,
    values.quotes
      ? `                                 meta.quotes: ${values.quotes} (lessons:check holds lessons to them);`
      : `                                 meta.quotes (empty): your language's quotation marks, opening then closing (lessons:check holds lessons to them);`,
    values.letters
      ? `                                 meta.letters: ${values.letters}`
      : `                                 meta.letters (empty): its alphabet in small letters. lessons:check fails until both are filled`,
    missing.length
      ? `                                 meta.${missing.map(([, k]) => k).join(', meta.')} (empty): your language's words the lesson rules look for (docs/TRANSLATING.md#the-sites-own-words); lessons:check fails until each is filled`
      : `                                 meta word lists: ${Object.values(WORD_FLAGS).join(', ')} as given`,
    `  content/${lang}/lessons/       ${r.lessons.length} lessons as status: draft (learners see ${values.from} or the default language until you publish each)`,
    `  content/${lang}/pages/         ${r.pages.length} pages as status: draft: translate AND adapt to your country (docs/LEGAL-CHECKLIST.md)`,
    ...r.names.map((f) => `  content/${lang}/${f.padEnd(15)}${NAME_NOTES[f] ?? ''}: translate the words, keep every id`),
    ...r.copiedMedia.map((m) => `  ${m}  copies: re-capture them in ${lang} (npm run capture -- --lang ${lang})`),
    `Next: npm run setup (add "${lang}" to the languages), npm run dev, npm run i18n:status`,
  ];
  console.log(lines.join('\n'));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    main();
  } catch (e) {
    console.error(`new-locale: ${(e as Error).message}`);
    process.exit(1);
  }
}
