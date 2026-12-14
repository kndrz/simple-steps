import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import {
  decodeProgress,
  displayWordCode,
  encodeProgress,
  MAX_CARD_TEXT,
  makeWordCode,
  normalizeWordCode,
  onlyKnownLessons,
  qrPath,
} from '../../src/lib/progress/card';
import type { ProgressData } from '../../src/lib/progress/types';

const server = createRequire(import.meta.url)('../../server/pb_hooks/lib/core.js');

const progress: ProgressData = {
  version: 1,
  updatedAt: '2026-12-13T10:00:00.000Z',
  lessons: {
    '01-email': { seenSteps: [1, 2, 3, 5, 7, 8], updatedAt: '2026-12-13T10:00:00.000Z' },
    '00-how-to-use': { seenSteps: [1, 2, 3, 4], finishedAt: '2026-12-13T10:00:00.000Z', updatedAt: '2026-12-13T10:00:00.000Z' },
    '02-empty': { seenSteps: [], updatedAt: '2026-12-13T10:00:00.000Z' },
  },
};

describe('progress card QR payload', () => {
  it('is short: ranges, finished marker, no times or names', () => {
    expect(encodeProgress(progress)).toBe('v1~00-how-to-use=1-4!~01-email=1-3,5,7-8');
  });

  it('round-trips (times become "now")', () => {
    const back = decodeProgress(encodeProgress(progress), '2027-01-01T00:00:00.000Z')!;
    expect(back.lessons['00-how-to-use']).toEqual({
      seenSteps: [1, 2, 3, 4],
      finishedAt: '2027-01-01T00:00:00.000Z',
      updatedAt: '2027-01-01T00:00:00.000Z',
    });
    expect(back.lessons['01-email']?.seenSteps).toEqual([1, 2, 3, 5, 7, 8]);
    expect(back.lessons['02-empty']).toBeUndefined();
  });

  it('survives URL encoding and rejects junk', () => {
    expect(decodeProgress(encodeURIComponent('v1~x=1-2!'))!.lessons.x?.seenSteps).toEqual([1, 2]);
    for (const bad of ['', 'v2~x=1', 'v1~X=1', 'v1~x=0', 'v1~x=3-1', 'v1~x=1-9999', 'v1~x', 'v1~x=a']) {
      expect(decodeProgress(bad), bad).toBeNull();
    }
  });

  it('refuses broken escapes and links longer than any QR code', () => {
    expect(decodeProgress('v1%')).toBeNull();
    expect(decodeProgress('v1%25')).toBeNull();
    expect(decodeProgress(`v1~x=${'1,'.repeat(MAX_CARD_TEXT)}1`)).toBeNull();
  });

  it('keeps only lessons and steps this site has', () => {
    const card = decodeProgress('v1~a=1-3,90!~b=1~zz=1-500')!;
    const kept = onlyKnownLessons(card, { a: 4, b: 0, constructor: 1 } as Record<string, number>);
    expect(Object.keys(kept.lessons)).toEqual(['a']);
    expect(kept.lessons.a?.seenSteps).toEqual([1, 2, 3]);
    expect(kept.lessons.a?.finishedAt).toBeTruthy();
  });
});

describe('word codes', () => {
  const words = ['obuolys', 'katė', 'saulė', 'žuvis'];

  it('three words and a number', () => {
    let i = 0;
    const code = makeWordCode(words, (n) => (n === 90 ? 32 : i++ % n));
    expect(code).toBe('obuolys-katė-saulė-42');
    expect(normalizeWordCode(code)).toBe('obuolys-kate-saule-42');
  });

  it('typed back loosely: case, spaces, no accents', () => {
    expect(normalizeWordCode('  OBUOLYS kate,  Saulė 42')).toBe('obuolys-kate-saule-42');
  });

  it('client and server fold the same way', () => {
    for (const s of ['Obuolys Katė Saulė 42', 'ŽUVIS ąžuolas čia 10', 'niño año 12', 'x', 'a b']) {
      expect(normalizeWordCode(s), s).toBe(server.normalizeWordCode(s));
    }
  });

  it('shows the words with their own letters again', () => {
    expect(displayWordCode('obuolys-kate-saule-42', words)).toBe('obuolys katė saulė 42');
  });

  it('uses real randomness by default', () => {
    const codes = new Set(Array.from({ length: 20 }, () => makeWordCode(words)));
    expect(codes.size).toBeGreaterThan(1);
  });
});

describe('QR code', () => {
  it('is one path of unit squares on a square grid (the page builds the SVG without HTML strings)', () => {
    const { size, d } = qrPath('https://example.org/en/restore/#p=v1~x=1-2');
    expect(size).toBeGreaterThanOrEqual(21);
    expect(d).toMatch(/^(M\d+ \d+h1v1h-1z)+$/);
  });
});
