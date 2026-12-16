import { describe, expect, it } from 'vitest';
import { deviceList, flatKeys, localeFiles, makeT } from '../../src/lib/i18n';
import type { SiteConfig } from '../../src/lib/config';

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
    for (const [lang, strings] of Object.entries(localeFiles)) {
      for (const key of flatKeys(strings)) expect(makeT(lang, fake(lang))(key).trim(), `${lang}:${key}`).not.toBe('');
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
