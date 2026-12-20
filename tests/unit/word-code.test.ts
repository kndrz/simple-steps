/**
 * The card's word code in any alphabet (finding 16 of the 2026-12-20 review: a Greek code came out
 * as nothing). The site makes and folds a code (src/lib/progress/card.ts), the server folds and
 * checks it again (server/pb_hooks/lib/core.js); both must give the same code for the same words.
 */
import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import { displayWordCode, foldWord, makeWordCode, normalizeWordCode } from '../../src/lib/progress/card';

const server = createRequire(import.meta.url)('../../server/pb_hooks/lib/core.js') as {
  normalizeWordCode(input: unknown): string | null;
  isNewWordCode(code: unknown): boolean;
};

/** A few everyday words per alphabet, as a words.txt of that language would have them. */
const LISTS: Record<string, string[]> = {
  lt: ['obuolys', 'katė', 'saulė', 'žuvis'],
  el: ['μήλο', 'γάτα', 'ήλιος', 'ψάρι'],
  ru: ['яблоко', 'кот', 'солнце', 'ёж'],
  uk: ['яблуко', 'кіт', 'сонце', 'їжак'],
  ko: ['사과', '고양이', '해', '물고기'],
  hi: ['सेब', 'बिल्ली', 'सूरज', 'मछली'],
  he: ['תפוח', 'חתול', 'שמש', 'דג'],
  zh: ['苹果', '猫', '太阳', '鱼'],
};

/** Picks the first three words, then 42 (makeWordCode's number is 10 + random(90)). */
const firstThree = () => {
  let i = 0;
  return (n: number) => (n === 90 ? 32 : i++ % n);
};

describe('word codes in any alphabet', () => {
  it.each(Object.entries(LISTS))('%s: made on the site, kept by the server, shown with its own letters', (_lang, words) => {
    const made = makeWordCode(words, firstThree());
    const code = normalizeWordCode(made);
    expect(code, made).not.toBeNull();
    expect(server.normalizeWordCode(made)).toBe(code);
    expect(server.isNewWordCode(code), String(code)).toBe(true);
    expect(displayWordCode(code ?? '', words)).toBe(`${words.slice(0, 3).join(' ')} 42`);
  });

  it('typed in capitals, without accents or with other gaps: the same code on both ends', () => {
    const typed: Array<[string, string]> = [
      ['ΜΗΛΟ ΓΑΤΑ ΗΛΙΟΣ 42', 'μηλο-γατα-ηλιοσ-42'],
      ['μήλο,  γάτα - ήλιος 42', 'μηλο-γατα-ηλιοσ-42'],
      ['Яблоко Кот Солнце 42', 'яблоко-кот-солнце-42'],
      ['ЁЖ кот сонце 42', 'еж-кот-сонце-42'],
      [' Obuolys  Katė-saulė 42 ', 'obuolys-kate-saule-42'],
      ['사과 고양이 해 42', '사과-고양이-해-42'],
    ];
    for (const [input, code] of typed) {
      expect(normalizeWordCode(input), input).toBe(code);
      expect(server.normalizeWordCode(input), input).toBe(code);
    }
  });

  it('a word list folds the way codes do: words that differ only by accents or a final ς would clash', () => {
    expect(foldWord('ήλιος')).toBe(foldWord('ΗΛΙΟΣ'));
    expect(foldWord('Katė')).toBe('kate');
  });

  it('the server still refuses what the site never makes', () => {
    for (const bad of ['μηλο-γατα-42', 'μηλο-γατα-ηλιοσ-7', 'μηλο-γατα-ηλιοσ-100', 'μηλο γατα ηλιοσ 42', 'a-b-c-d-42']) {
      expect(server.isNewWordCode(bad), bad).toBe(false);
    }
  });
});
