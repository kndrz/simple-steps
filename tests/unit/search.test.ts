import { describe, expect, it } from 'vitest';
import { fold, haystack, matching, searchWords } from '../../src/lib/search';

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
});
