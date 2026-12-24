/**
 * Where a web address may end a line (src/lib/address-breaks.ts): after a dot or a slash, but the
 * host's last name ("com") never stands alone on the next line (walkthrough round 10: an Open key
 * on a phone read "chatgpt." over "com").
 */
import { describe, expect, it } from 'vitest';
import { addressPieces } from '../../src/lib/address-breaks';

const keep = { keepEnd: true };

describe('addressPieces', () => {
  it('breaks after every dot and slash by default (a drawn address bar is narrow)', () => {
    expect(addressPieces('search.example')).toEqual(['search.', 'example']);
  });
  it('keeps a short address whole', () => {
    expect(addressPieces('chatgpt.com', keep)).toEqual(['chatgpt.com']);
    expect(addressPieces('lt.wikipedia.org', keep)).toEqual(['lt.', 'wikipedia.org']);
  });
  it('breaks after the other dots and the slashes', () => {
    expect(addressPieces('accounts.google.com/signup', keep)).toEqual(['accounts.', 'google.com/', 'signup']);
    expect(addressPieces('www.epolicija.lt/a.b', keep)).toEqual(['www.', 'epolicija.lt/', 'a.', 'b']);
  });
  it('leaves a word with no dot alone', () => {
    expect(addressPieces('localhost', keep)).toEqual(['localhost']);
  });
});
