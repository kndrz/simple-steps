import { describe, expect, it } from 'vitest';
import { fold, haystack, holds, matching, sameWords, searchWords } from '../../src/lib/search';

describe('lesson search (src/lib/search.ts)', () => {
  it('drops accents and case, so a keyboard without ą, č, š still finds a word', () => {
    expect(fold('Žadintuvą ČIA')).toBe('zadintuva cia');
    expect(matching([haystack('Nustatykite žadintuvą telefone')], 'zadintuvas')).toEqual([0]);
  });
  it('cuts long words to a stem, so another ending still matches', () => {
    expect(searchWords('passwords Užblokuoti')).toEqual(['passwor', 'uzblokuo']);
    expect(matching([haystack('Safe passwords')], 'password')).toEqual([0]);
    expect(matching([haystack('Užblokuokite įkyrų numerį')], 'užblokuoti numerį')).toEqual([0]);
  });
  it('a short word must start a word; a longer one may sit inside one', () => {
    expect(holds(haystack('Start here'), 'art')).toBe(false);
    expect(holds(haystack('A happy app'), 'app')).toBe(true);
    expect(matching([haystack('Start here'), haystack('Art online')], 'art')).toEqual([1]);
    expect(matching([haystack('During a call'), haystack('Ring tones')], 'ring')).toEqual([1]);
    expect(holds(haystack('Užblokuokite numerį'), searchWords('blokuoti')[0]!)).toBe(true);
  });
  it('finds a word written together or apart ("wifi", "Wi-Fi")', () => {
    expect(matching([haystack('Prisijunkite prie „Wi-\u2060Fi“')], 'wifi')).toEqual([0]);
  });
  it('weighs each word by how rare it is: the rare words of a question decide', () => {
    const cards = ['Block an unwanted number', 'Set an alarm', 'Make a video call'].map(haystack);
    expect(matching(cards, 'block number')).toEqual([0]);
    expect(matching(cards, 'how do I block an unwanted caller')).toEqual([0]);
    expect(matching(cards, 'how do I block a caller')).toEqual([0, 2]);
    // A word on most cards weighs little: the rare word decides.
    const lt = [
      'Kaip veikia ši svetainė',
      'Kaip atpažinti sukčius',
      'Kaip tęsti kitame telefone',
      'Nusiųskite dokumentą',
      'Nufotografuokite ir nusiųskite',
    ].map(haystack);
    expect(matching(lt, 'kaip nusiųsti')).toEqual([3, 4]);
    expect(matching(cards, 'zzzz')).toEqual([]);
    expect(matching([haystack('Scan a QR code'), haystack('Set an alarm')], 'qr')).toEqual([0]);
    expect(matching(cards, '  ')).toEqual([0, 1, 2]);
  });

  it('a word of two letters is a whole word; words that mean the same find each other (live review 2026-12-28, finding 4)', () => {
    const same = sameWords('di ai dirbtinis intelektas');
    const cards = [haystack('Pirmasis klausimas DI'), haystack('Aiškiai ir didelėmis raidėmis'), haystack('Ką moka dirbtinis intelektas')];
    expect(matching(cards, 'AI')).toEqual([]);
    expect(matching(cards, 'AI', same)).toEqual([0, 2]);
    expect(matching(cards, 'DI', same)).toEqual([0, 2]);
    expect(matching(cards, 'dirbtinio intelekto', same)).toEqual([0, 2]);
    expect(matching(cards, 'di')).toEqual([0]);
  });
});
