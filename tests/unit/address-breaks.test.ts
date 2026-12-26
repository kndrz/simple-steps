import { describe, expect, it } from 'vitest';
import { addressPieces, keyPieces } from '../../src/lib/address-breaks';

describe('a web address in pieces that may each end a line', () => {
  it.each([
    ['accounts.google.com', ['accounts.', 'google.', 'com']],
    ['gmail.com', ['gmail.', 'com']],
    ['https://www.example.org/a/b.html', ['https:/', '/', 'www.', 'example.', 'org/', 'a/', 'b.', 'html']],
    ['example.org/', ['example.', 'org/']],
    ['a..b', ['a.', '.', 'b']],
    ['/start', ['/', 'start']],
    ['paieška.lt/ąčę', ['paieška.', 'lt/', 'ąčę']],
    ['localhost', ['localhost']],
    ['', ['']],
  ])('%s', (address, pieces) => {
    expect(addressPieces(address)).toEqual(pieces);
    expect(addressPieces(address).join('')).toBe(address);
  });

  it('breaks where the lookbehind it replaced broke', () => {
    // The expression before 2026-12-26, which Safari and iOS before 16.4 cannot read. Only Node reads this file.
    const before = /(?<=[./])(?=.)/u;
    const letters = ['a', 'b', '.', '/', '-', 'ž', '1'];
    let seed = 7;
    const next = () => {
      seed = (seed * 48271) % 2147483647;
      return seed;
    };
    for (let i = 0; i < 2000; i++) {
      const address = Array.from({ length: next() % 12 }, () => letters[next() % letters.length]).join('');
      expect(addressPieces(address), address).toEqual(address.split(before));
    }
  });
});

describe('a key keeps a short ending on its piece (the 320 × 568 walk: "myaccount.google. / com")', () => {
  it('never starts a line with a short ending alone', () => {
    expect(keyPieces('myaccount.google.com')).toEqual(['myaccount.', 'google.com']);
    expect(keyPieces('support.google.com/mail')).toEqual(['support.', 'google.com/', 'mail']);
    expect(keyPieces('gov.lt')).toEqual(['gov.lt']);
    expect(keyPieces('chatgpt.com')).toEqual(['chatgpt.com']);
  });
});
