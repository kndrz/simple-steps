import { describe, expect, it } from 'vitest';
import { addressPieces, keyPieces } from '../../src/lib/address-breaks';

describe('address pieces', () => {
  it('ends a line after every dot or slash', () => {
    expect(addressPieces('accounts.google.com')).toEqual(['accounts.', 'google.', 'com']);
  });
  it('keeps a short ending on its piece in a key (the 320 × 568 walk: "myaccount.google. / com")', () => {
    expect(keyPieces('myaccount.google.com')).toEqual(['myaccount.', 'google.com']);
    expect(keyPieces('support.google.com/mail')).toEqual(['support.', 'google.com/', 'mail']);
    expect(keyPieces('gov.lt')).toEqual(['gov.lt']);
    expect(keyPieces('chatgpt.com')).toEqual(['chatgpt.com']);
  });
});
