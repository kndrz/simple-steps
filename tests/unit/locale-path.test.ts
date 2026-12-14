/** The default language lives at the site root, every other language under its code. */
import { describe, expect, it } from 'vitest';
import { localePath, localeSegment, splitLocalePath } from '../../src/lib/locale-path';

const root = { basePath: '/', defaultLocale: 'lt', locales: ['lt', 'en'] };
const sub = { basePath: '/pasos/', defaultLocale: 'es', locales: ['es', 'en', 'pt-BR'] };

describe('locale paths', () => {
  it('default language at the root, others under their code', () => {
    expect(localePath(root, 'lt')).toBe('/');
    expect(localePath(root, 'lt', 'lessons', '01-email', 3)).toBe('/lessons/01-email/3/');
    expect(localePath(root, 'en')).toBe('/en/');
    expect(localePath(root, 'en', 'privacy')).toBe('/en/privacy/');
    expect(localeSegment(root, 'lt')).toBeUndefined();
    expect(localeSegment(root, 'en')).toBe('en');
  });

  it('keeps the base path', () => {
    expect(localePath(sub, 'es')).toBe('/pasos/');
    expect(localePath(sub, 'es', 'lessons')).toBe('/pasos/lessons/');
    expect(localePath(sub, 'pt-BR', '/start/')).toBe('/pasos/pt-BR/start/');
  });

  it('finds the language and the rest of a path (language switch)', () => {
    expect(splitLocalePath(root, '/')).toEqual({ lang: 'lt', rest: '' });
    expect(splitLocalePath(root, '/lessons/01-email/')).toEqual({ lang: 'lt', rest: 'lessons/01-email/' });
    expect(splitLocalePath(root, '/en/lessons/01-email/')).toEqual({ lang: 'en', rest: 'lessons/01-email/' });
    expect(splitLocalePath(root, '/en/')).toEqual({ lang: 'en', rest: '' });
    expect(splitLocalePath(sub, '/pasos/en/who/')).toEqual({ lang: 'en', rest: 'who/' });
    expect(splitLocalePath(sub, '/pasos/who/')).toEqual({ lang: 'es', rest: 'who/' });
    expect(splitLocalePath(sub, '/elsewhere/')).toBeUndefined();
    // A page whose name starts like a language code is still the default language.
    expect(splitLocalePath(root, '/entry/')).toEqual({ lang: 'lt', rest: 'entry/' });
  });
});
