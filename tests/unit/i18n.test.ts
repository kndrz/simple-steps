import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { cookieWindow, deviceList, flatKeys, localeFiles, makeT } from '../../src/lib/i18n';
import type { SiteConfig } from '../../src/lib/config';
import { HINT_WORDS } from '../../src/lib/lesson-check';
import { formatMessage, messageArgs, pluralFormsFor, pluralParts } from '../../src/lib/strings';

const fake = (defaultLocale: string) => ({ defaultLocale }) as SiteConfig;

describe('UI strings', () => {
  it('en.json is the template: every locale has exactly its keys', () => {
    const reference = flatKeys(localeFiles.en!).sort();
    for (const [lang, strings] of Object.entries(localeFiles)) {
      const keys = flatKeys(strings).sort();
      expect({ lang, missing: reference.filter((k) => !keys.includes(k)) }).toEqual({ lang, missing: [] });
      expect({ lang, extra: keys.filter((k) => !reference.includes(k)) }).toEqual({ lang, extra: [] });
    }
  });

  it('no empty strings', () => {
    // The optional word lists of lessons:check may stay empty: that turns their check off (docs/TRANSLATING.md).
    const optional = new Set<string>(HINT_WORDS.map((k) => `meta.${k}`));
    for (const [lang, strings] of Object.entries(localeFiles)) {
      for (const key of flatKeys(strings).filter((k) => !optional.has(k)))
        expect(makeT(lang, fake(lang))(key).trim(), `${lang}:${key}`).not.toBe('');
    }
  });

  it('fills {vars}', () => {
    // The spaces around the numbers are non-breaking, so "Step 2" never splits over two lines.
    expect(makeT('en', fake('en'))('player.stepOf', { n: 2, total: 5 })).toBe('Step\u00a02 of\u00a05');
  });

  it('names devices as one list, the way each language says "this or that"', () => {
    expect(deviceList('en', ['windows', 'mac', 'chromebook'], fake('en'))).toBe('Windows, Mac, or Chromebook');
    // Every language names each device and joins them its own way ("ar", "o", "oder").
    for (const lang of Object.keys(localeFiles)) {
      const list = deviceList(lang, ['windows', 'mac', 'chromebook'], fake(lang));
      const names = ['windows', 'mac', 'chromebook'].map((p) => makeT(lang, fake(lang))(`platforms.${p}.name`));
      for (const name of names) expect(list, lang).toContain(name);
      expect(list.indexOf(names[0] ?? ''), lang).toBeLessThan(list.indexOf(names[2] ?? ''));
    }
    expect(deviceList('en', ['iphone'], fake('en'))).toBe('iPhone');
    // Every device of the schema has a short and a long name in every language.
    for (const strings of Object.values(localeFiles)) {
      for (const id of ['android', 'iphone', 'windows', 'mac', 'chromebook']) {
        expect(flatKeys(strings)).toEqual(expect.arrayContaining([`platforms.${id}.name`, `platforms.${id}.long`]));
      }
    }
  });

  it('picks the plural form of the language (Intl.PluralRules), the same on the server and in the browser', () => {
    const tries = '{left, plural, one {# kartą} few {# kartus} other {# kartų}}';
    expect([1, 2, 9, 10, 11, 21, 22, 30].map((n) => formatMessage('lt', tries, { left: n }))).toEqual([
      '1 kartą',
      '2 kartus',
      '9 kartus',
      '10 kartų',
      '11 kartų',
      '21 kartą',
      '22 kartus',
      '30 kartų',
    ]);
    const times = 'Try {left, plural, =0 {no more} one {# more time} other {# more times}}, {name}.';
    expect(formatMessage('en', times, { left: 1, name: 'Ana' })).toBe('Try 1 more time, Ana.');
    expect(formatMessage('en', times, { left: 3, name: 'Ana' })).toBe('Try 3 more times, Ana.');
    expect(formatMessage('en', times, { left: 0, name: 'Ana' })).toBe('Try no more, Ana.');
    // A value not given leaves the slot as written; a language without the form falls back to other.
    expect(formatMessage('en', times, {})).toBe(times);
    expect(formatMessage('pl', '{n, plural, one {# plik} other {# plików}}', { n: 3 })).toBe('3 plików');
    expect(makeT('en', fake('en'))('save.err.wrong', { left: 1 })).toBe('This code is not right. You can try 1 more time.');
    // A fork may drop lt.json (npm run fork-test does).
    if (localeFiles.lt)
      expect(makeT('lt', fake('lt'))('save.err.wrong', { left: 2 })).toBe('Kodas neteisingas. Dar galite bandyti 2 kartus.');
    expect(messageArgs(times)).toEqual(['left', 'name']);
    expect(pluralFormsFor('lt')).toEqual(expect.arrayContaining(['one', 'few', 'other']));
    expect(pluralFormsFor('lt')).not.toContain('many'); // fractions only
    // ICU needs `other`; Polish and Russian put only fractions in it, so it is added, not scanned.
    expect(pluralFormsFor('pl')).toEqual(expect.arrayContaining(['one', 'few', 'many', 'other']));
    expect(pluralFormsFor('ru')).toContain('other');
    expect(pluralFormsFor('en').sort()).toEqual(['one', 'other']);
    // `#` is written as the language writes numbers.
    expect(formatMessage('en', '{n, plural, one {# day} other {# days}}', { n: 1000 })).toBe('1,000 days');
  });

  it('every language uses the slots of en.json, and writes every plural form its language needs', () => {
    const raw = (strings: Record<string, unknown>, key: string) =>
      key.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], strings) as string;
    for (const [lang, strings] of Object.entries(localeFiles)) {
      const needed = pluralFormsFor(lang);
      for (const key of flatKeys(strings)) {
        if (key.startsWith('meta.')) continue;
        const text = raw(strings, key);
        const enText = raw(localeFiles.en!, key);
        if (enText !== undefined) expect([...messageArgs(text)].sort(), `${lang}:${key}`).toEqual([...messageArgs(enText)].sort());
        for (const part of pluralParts(text)) {
          const missing = needed.filter((form) => !part.forms.includes(form));
          expect(missing, `${lang}:${key} › {${part.name}, plural}: write the forms ${needed.join(', ')} (docs/TRANSLATING.md)`).toEqual(
            [],
          );
        }
      }
    }
  });

  it('falls back to the default locale, then fails loudly', () => {
    expect(makeT('xx', fake('en'))('nav.home')).toBe('Home');
    expect(() => makeT('xx', fake('en'))('nav.nope')).toThrow(/missing/);
  });
});

describe('docs/TRANSLATING.md › "The site\'s own words"', () => {
  const section = (() => {
    const doc = readFileSync('docs/TRANSLATING.md', 'utf8');
    const start = doc.indexOf("## The site's own words");
    return doc.slice(start, doc.indexOf('\n## ', start + 1));
  })();
  const template = localeFiles.en as Record<string, unknown>;

  it('names every group of locales/en.json, so a translator knows where its words show', () => {
    expect(section.length).toBeGreaterThan(0);
    const missing = Object.keys(template).filter((group) => !section.includes(`\`${group}\``));
    expect(missing, 'add a row to the table "Every group, and where it shows"').toEqual([]);
  });

  it('names every placeholder of the way between the tabs and the words that must line up', () => {
    for (const word of ['{address}', '{site}', '{icon}', 'wayBack.how', 'email.hint', 'email.copy', 'player.tabTitle', 'home.featured']) {
      expect(section, word).toContain(word);
    }
  });
});

describe('cookieWindow (meta.cookieWindows)', () => {
  it('gives the key to press and the keys on the way to it, each as the window says it', () => {
    const lists = (localeFiles.en as { meta: { cookieWindows: string } }).meta.cookieWindows;
    expect(lists).toContain('gemini.google.com = Reject all + Read more');
    expect(cookieWindow('en', 'https://gemini.google.com/app')).toEqual({
      host: 'gemini.google.com',
      key: 'Reject all',
      via: ['Read more'],
    });
    expect(cookieWindow('en', 'https://www.google.com/')).toEqual({ host: 'google.com', key: 'Reject all', via: [] });
    expect(cookieWindow('en', 'https://example.com/')).toBeUndefined();
  });

  it('every language says both keys in its sentence for a window with a key on the way', () => {
    for (const lang of Object.keys(localeFiles)) {
      const said = makeT(lang)('open.cookiesVia', { key: 'KEY', via: 'VIA' });
      expect(said, lang).toContain('KEY');
      expect(said, lang).toContain('VIA');
    }
  });
});
