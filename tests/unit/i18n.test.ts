import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { deviceList, flatKeys, localeFiles, makeT } from '../../src/lib/i18n';
import type { SiteConfig } from '../../src/lib/config';
import { HINT_WORDS } from '../../src/lib/lesson-check';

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
