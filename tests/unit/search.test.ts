import { describe, expect, it } from 'vitest';
import { fold, haystack, holds, holdsNear, matching, oneLetterOff, ranked, sameWords, searchWords } from '../../src/lib/search';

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

  it('ranks the best match first, a word in the title counting twice (design council 2026-12-30)', () => {
    const titles = ['How far to trust AI', 'Stuck on a screen?', 'Safe passwords'];
    const bodies = [
      'How far to trust AI: never give it a password',
      'Stuck? Your password may be wrong',
      'Safe passwords: long and your own',
    ];
    const cards = bodies.map(haystack);
    expect(matching(cards, 'password')).toEqual([0, 1, 2]);
    expect(ranked(cards, 'password', [], titles.map(haystack))).toEqual([2, 0, 1]);
    expect(ranked(cards, '', [], titles.map(haystack))).toEqual([0, 1, 2]);
  });

  it('a long word with one letter wrong still finds its lesson, only when nothing matches as typed', () => {
    expect(oneLetterOff('passwr', 'passwo')).toBe(true);
    expect(oneLetterOff('paswo', 'passwo')).toBe(true);
    expect(oneLetterOff('abcd', 'abdc')).toBe(true);
    expect(oneLetterOff('abcd', 'axyd')).toBe(false);
    expect(holdsNear(haystack('Safe passwords'), 'passwr')).toBe(true);
    const cards = [haystack('Safe passwords'), haystack('Set an alarm')];
    expect(matching(cards, 'passwrod')).toEqual([0]);
    expect(matching(cards, 'pasword')).toEqual([0]);
    // Short words must be right: "alrm" is not "alarm".
    expect(matching(cards, 'alrm')).toEqual([]);
    // A match as typed wins: no near ones are added.
    expect(matching([haystack('Print a page'), haystack('Paint a picture')], 'print')).toEqual([0]);
  });

  it("everyday words find the lesson's own word (locales › lessons.searchSame)", () => {
    const same = sameWords('baterija akumuliatorius; printeris spausdintuvas');
    const cards = [haystack('Įkraukite telefono akumuliatorių'), haystack('Spausdinkite su spausdintuvu')];
    expect(matching(cards, 'baterija', same)).toEqual([0]);
    expect(matching(cards, 'printeris', same)).toEqual([1]);
  });
});
