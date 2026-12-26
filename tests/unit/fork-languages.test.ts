/**
 * A fork in any language (finding 16 of the 2026-12-20 review): language codes with a script or a
 * region (zh-Hant, es-419) were refused by the tools, and a Greek card word code came out as
 * nothing. One rule for codes (src/lib/locale-code.ts) everywhere, and a Greek fork from the
 * English template, on a scratch copy: new-locale, the lesson checks, i18n:status, the config,
 * setup's names and the card's word codes.
 */
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { stringify, parse } from 'yaml';
import { parseConfig } from '../../src/lib/config';
import { isLocaleCode, localeCodeProblem } from '../../src/lib/locale-code';
import { displayWordCode, foldWord, makeWordCode, normalizeWordCode } from '../../src/lib/progress/card';
import { translatedFromSchema } from '../../src/lib/schema';
import { i18nStatus } from '../../scripts/i18n-status';
import { checkContent } from '../../scripts/lessons-check';
import { contentLangs, lessonIds, readLesson } from '../../scripts/lib/lessons';
import { newLocale } from '../../scripts/new-locale';
import { takeLocalizedNames } from '../../scripts/setup';

describe('language codes: one rule', () => {
  it('takes a language with a script, a region or variants, written the standard way (RFC 5646)', () => {
    const codes = [
      'lt',
      'en',
      'el',
      'fil',
      'pt-BR',
      'es-419',
      'zh-Hant',
      'sr-Latn',
      'zh-Hant-TW',
      'de-CH-1996',
      'ca-ES-valencia',
      'sl-rozaj',
      'sl-biske-rozaj',
    ];
    for (const code of codes) expect(isLocaleCode(code), code).toBe(true);
    for (const code of ['', 'e', 'english', 'en_GB', 'x-pirate', 'en-u-ca-gregory', 'de-CH-x-phonebk', 'de-CH-19'])
      expect(isLocaleCode(code), code).toBe(false);
  });

  it('names the standard form of a code written another way', () => {
    expect(localeCodeProblem('pt-br')).toBe('"pt-br" is written "pt-BR"');
    expect(localeCodeProblem('zh-hant')).toBe('"zh-hant" is written "zh-Hant"');
    expect(localeCodeProblem('iw')).toBe('"iw" is written "he"');
    expect(localeCodeProblem('es-419')).toBeUndefined();
    expect(localeCodeProblem('de-ch-1996')).toBe('"de-ch-1996" is written "de-CH-1996"');
    expect(localeCodeProblem('sl-rozaj-biske')).toBe('"sl-rozaj-biske" is written "sl-biske-rozaj"');
  });

  it('the config, the lesson stamps and setup use it', () => {
    const base = parse(readFileSync('site.config.yaml', 'utf8'));
    const withLocales = (locales: string[]) =>
      stringify({ ...base, defaultLocale: locales[0], locales, siteName: Object.fromEntries(locales.map((l) => [l, 'Site'])) });
    expect(parseConfig(withLocales(['es-419', 'zh-Hant', 'el', 'de-CH-1996', 'en'])).locales).toEqual([
      'es-419',
      'zh-Hant',
      'el',
      'de-CH-1996',
      'en',
    ]);
    expect(() => parseConfig(withLocales(['pt-br', 'en']))).toThrow(/"pt-br" is written "pt-BR"/);
    expect(translatedFromSchema.safeParse({ lang: 'zh-Hant', source: 'abcdef1' }).success).toBe(true);
    expect(translatedFromSchema.safeParse({ lang: 'zh_TW', source: 'abcdef1' }).success).toBe(false);
    expect(takeLocalizedNames(['--name-es-419', 'Pasos', '--name-zh-Hant=簡單步驟']).names).toEqual({
      'es-419': 'Pasos',
      'zh-Hant': '簡單步驟',
    });
  });
});

describe('a fork in Greek, and in Latin American Spanish', () => {
  let root: string;
  beforeAll(() => {
    root = mkdtempSync(join(tmpdir(), 'fork-languages-'));
    for (const p of ['content/en', 'content/skills.yaml', 'locales/en.json', 'public/media/en', 'public/media/placeholder.svg']) {
      cpSync(p, join(root, p), { recursive: true });
    }
    // new-locale names each lesson's source by git blob id: a fork is a git clone.
    const git = (...args: string[]) =>
      execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...args], { cwd: root, stdio: 'ignore' });
    git('init', '-q');
    git('add', '-A');
    git('commit', '-qm', 'template');
  });
  afterAll(() => rmSync(root, { recursive: true, force: true }));

  /** Greek: its own quotation marks, alphabet and the words the lesson checks look for. */
  const greek = {
    quotes: '«»',
    letters: 'αάβγδεέζηήθιίϊΐκλμνξοόπρσςτυύϋΰφχψωώ',
    positionWords: 'πάνω, κάτω, αριστερά, δεξιά',
    controlWords: 'γραμμή διευθύνσεων, καρτέλ*, **πίσω**',
    addressWords: 'γραμμή διευθύνσεων, διεύθυνση ιστού',
    typeWords: 'πληκτρολογ*, πατήστε, πάτησε',
    appWords: 'sms, μήνυμα κειμένου, ειδοποίησ*',
    goWords: 'ανοίξτε, μεταβείτε, επισκεφθείτε',
    sameWords: 'sms',
  };

  it('new-locale el: the copy passes the lesson checks with Greek marks and words', () => {
    const made = newLocale('el', 'en', root, greek);
    expect(made.lessons).toEqual(lessonIds('en', root));
    expect(JSON.parse(readFileSync(join(root, 'locales/el.json'), 'utf8')).meta).toMatchObject({
      langName: 'Ελληνικά',
      dir: 'ltr',
      ogLocale: 'el_GR',
    });
    const errors = checkContent(root).files.filter((f) => f.lang === 'el' && f.issue.level === 'error');
    expect(errors.map((f) => `${f.issue.where}: ${f.issue.message}`)).toEqual([]);
    expect(readLesson('el', lessonIds('el', root)[0] ?? '', root).data.translatedFrom).toMatchObject({ lang: 'en' });
  });

  it('new-locale es-419 and zh-Hant: their folders, found by every tool', () => {
    newLocale('es-419', 'en', root);
    newLocale('zh-Hant', 'en', root);
    for (const code of ['es-419', 'zh-Hant']) {
      expect(existsSync(join(root, `content/${code}/lessons`)), code).toBe(true);
      expect(existsSync(join(root, `locales/${code}.json`)), code).toBe(true);
      expect(existsSync(join(root, `public/media/${code}`)), code).toBe(true);
    }
    expect(contentLangs(root)).toEqual(expect.arrayContaining(['el', 'en', 'es-419', 'zh-Hant']));
    expect(i18nStatus(root).map((s) => s.lang)).toEqual(expect.arrayContaining(['el', 'es-419', 'zh-Hant']));
    expect(() => newLocale('pt-br', 'en', root)).toThrow(/"pt-br" is written "pt-BR"/);
  });

  it("the card's word code: Greek words made, folded, kept and shown with their accents", () => {
    const words = ['μήλο', 'γάτα', 'ήλιος', 'ψάρι', 'σπίτι', 'νερό'];
    writeFileSync(join(root, 'content/el/words.txt'), `${words.join('\n')}\n`);
    let i = 0;
    const code = normalizeWordCode(makeWordCode(words, (n) => (n === 90 ? 32 : i++ % n)));
    expect(code).toBe('μηλο-γατα-ηλιοσ-42');
    expect(normalizeWordCode('ΜΉΛΟ γάτα ΗΛΙΟΣ 42')).toBe(code);
    expect(displayWordCode(code ?? '', words)).toBe('μήλο γάτα ήλιος 42');
    expect(new Set(words.map(foldWord)).size).toBe(words.length);
  });
});
