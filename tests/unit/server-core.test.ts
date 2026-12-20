/** Pure parts of the PocketBase hooks (server/pb_hooks/lib/core.js). */
import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import { CARD_MAX, encodeProgress } from '../../src/lib/progress/card';
import type { ProgressData } from '../../src/lib/progress/types';

const require = createRequire(import.meta.url);
const core = require('../../server/pb_hooks/lib/core.js');

const NOW = Date.parse('2026-12-13T12:00:00.000Z');

describe('server input checks', () => {
  it('normalizes emails and rejects junk', () => {
    expect(core.normalizeEmail('  Mama@Example.ORG ')).toBe('mama@example.org');
    for (const bad of ['', 'mama', 'mama@', '@example.org', 'a b@example.org', 'mama@example', 42, null]) {
      expect(core.normalizeEmail(bad), String(bad)).toBeNull();
    }
  });

  it('accepts codes typed with spaces or dashes, only 6 digits', () => {
    expect(core.normalizeCode('123 456')).toBe('123456');
    expect(core.normalizeCode('123-456')).toBe('123456');
    expect(core.normalizeCode('12345')).toBeNull();
    expect(core.normalizeCode('1234567')).toBeNull();
  });

  it('folds word codes: case, accents, separators', () => {
    expect(core.normalizeWordCode(' Obuolys  Katė-saulė 42 ')).toBe('obuolys-kate-saule-42');
    expect(core.normalizeWordCode('ŽUVIS ąžuolas čia')).toBe('zuvis-azuolas-cia');
    expect(core.normalizeWordCode('niño')).toBeNull(); // one word only
    expect(core.normalizeWordCode('a')).toBeNull();
  });
});

describe('progress on the server', () => {
  const sample = {
    version: 1,
    updatedAt: '2026-12-13T10:00:00.000Z',
    lessons: {
      '00-how-to-use': { seenSteps: [3, 1, 2, 2], finishedAt: '2026-12-13T10:00:00.000Z', updatedAt: '2026-12-13T10:00:00.000Z' },
      '01-email': { seenSteps: [1], updatedAt: '2099-01-01T00:00:00.000Z' },
    },
  };

  it('cleans input: dedupes steps, clamps future times', () => {
    const c = core.cleanProgress(sample, NOW);
    expect(c.lessons['00-how-to-use'].seenSteps).toEqual([1, 2, 3]);
    expect(c.lessons['01-email'].updatedAt).toBe(new Date(NOW).toISOString());
  });

  it('rejects bad shapes', () => {
    const bad = [
      null,
      {},
      { version: 2, lessons: {} },
      { version: 1, lessons: { 'Bad Id': { seenSteps: [1] } } },
      { version: 1, lessons: { x: { seenSteps: [0] } } },
      { version: 1, lessons: { x: { seenSteps: [1.5] } } },
      { version: 1, lessons: { x: { seenSteps: [9999] } } },
      { version: 1, lessons: { x: { seenSteps: 'all' } } },
    ];
    for (const b of bad) expect(() => core.cleanProgress(b, NOW), JSON.stringify(b)).toThrow();
  });

  it('round-trips through rows (step 0 = finished)', () => {
    const c = core.cleanProgress(sample, NOW);
    const rows = core.progressToRows(c);
    expect(rows.filter((r: { step: number }) => r.step === 0)).toHaveLength(1);
    const back = core.rowsToProgress(rows);
    expect(back.lessons['00-how-to-use'].seenSteps).toEqual([1, 2, 3]);
    expect(back.lessons['00-how-to-use'].finishedAt).toBe('2026-12-13T10:00:00.000Z');
    expect(back.lessons['01-email'].finishedAt).toBeUndefined();
  });

  it('merge is a union: inserts new rows, keeps the earliest finish, never deletes', () => {
    const existing = [
      { id: 'a', lesson: 'x', step: 1, done_at: '2026-12-01 10:00:00.000Z' },
      { id: 'b', lesson: 'x', step: 0, done_at: '2026-12-05 10:00:00.000Z' },
    ];
    const incoming = [
      { lesson: 'x', step: 1, done_at: '2026-12-10T10:00:00.000Z' },
      { lesson: 'x', step: 2, done_at: '2026-12-10T10:00:00.000Z' },
      { lesson: 'x', step: 0, done_at: '2026-12-02T10:00:00.000Z' },
    ];
    const plan = core.planMerge(existing, incoming);
    expect(plan.insert).toEqual([{ lesson: 'x', step: 2, done_at: '2026-12-10T10:00:00.000Z' }]);
    expect(plan.update).toEqual([{ id: 'b', done_at: '2026-12-02T10:00:00.000Z' }]);
    expect(plan.total).toBe(3);
    expect(core.planMerge(existing, []).insert).toEqual([]);
  });
});

describe('emails and retention', () => {
  it('fills runtime placeholders only', () => {
    expect(core.fillEmail('{CODE} / {MINUTES} / {OTHER}', { CODE: '123456', MINUTES: 10 })).toBe('123456 / 10 / {OTHER}');
    expect(core.spacedCode('123456')).toBe('123 456');
  });

  it('picks the email language or falls back to the default', () => {
    const emails = { defaultLocale: 'lt', locales: { lt: {}, en: {} } };
    expect(core.pickLang('en', emails)).toBe('en');
    expect(core.pickLang('es', emails)).toBe('lt');
    expect(core.pickLang(undefined, emails)).toBe('lt');
    // Built-in object keys are not languages (audit BE-13).
    expect(core.pickLang('constructor', emails)).toBe('lt');
    expect(core.pickLang('__proto__', emails)).toBe('lt');
    // Never a fixed language: without a default, the site's first language; without site.json, none.
    expect(core.pickLang('en', { locales: { es: {} } })).toBe('es');
    expect(core.pickLang('en', null)).toBe('');
  });

  it('purge cutoffs: warn 30 days before deleting, configurable months', () => {
    const c = core.purgeCutoffs(NOW, '24');
    const day = 86400000;
    expect(c.months).toBe(24);
    expect(Math.round((NOW - c.deleteBefore) / day)).toBe(731);
    expect((c.warnBefore - c.deleteBefore) / day).toBe(30);
    expect(core.purgeCutoffs(NOW, 'nonsense').months).toBe(24);
    expect(core.purgeCutoffs(NOW, '6').months).toBe(6);
  });

  it('login code rules match the brief', () => {
    expect(core.CODE_LENGTH).toBe(6);
    expect(core.CODE_TTL_MINUTES).toBe(10);
    expect(core.MAX_TRIES).toBe(5);
  });
});

describe('abuse limits (security audit BE-1 … BE-9)', () => {
  it('BE-1: oversized step lists are refused before any work, and checking stays fast', () => {
    const many = { version: 1, lessons: { x: { seenSteps: Array.from({ length: 501 }, (_, i) => (i % 500) + 1) } } };
    expect(() => core.cleanProgress(many, NOW)).toThrow('too many steps');
    // 200 lessons × 500 steps = 100 000 rows: refused (row cap), in well under a second.
    const lessons: Record<string, { seenSteps: number[] }> = {};
    for (let i = 0; i < 200; i++) lessons[`l${i}`] = { seenSteps: Array.from({ length: 500 }, (_, n) => n + 1) };
    const t0 = performance.now();
    expect(() => core.cleanProgress({ version: 1, lessons }, NOW)).toThrow('too much progress');
    expect(performance.now() - t0).toBeLessThan(500);
    // Room for a big site (a thousand lessons of about ten steps), and not much more.
    const site = (n: number) =>
      Object.fromEntries(Array.from({ length: n }, (_, i) => [`l${i}`, { seenSteps: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }]));
    expect(() => core.cleanProgress({ version: 1, lessons: site(1000) }, NOW)).not.toThrow();
    expect(() => core.cleanProgress({ version: 1, lessons: site(1001) }, NOW)).toThrow('too many lessons');
    expect(core.MAX_ROWS).toBeLessThanOrEqual(12000);
    expect(core.BODY_LIMITS.small).toBeLessThanOrEqual(4096);
    expect(core.BODY_LIMITS.snapshot).toBeLessThanOrEqual(4096);
    expect(core.BODY_LIMITS.progress).toBeLessThanOrEqual(262144);
  });

  it('BE-3: every route that takes a secret has its own exact POST limit', () => {
    const labels = core.RATE_LIMITS.map((r: { label: string }) => r.label);
    for (const route of ['/api/ss/code', '/api/ss/verify', '/api/ss/snapshot', '/api/ss/snapshot/find']) {
      expect(labels).toContain(`POST ${route}`);
    }
    // No rule names GET/HEAD for a secret route (HEAD would slip past a GET label).
    expect(labels.filter((l: string) => /^(GET|HEAD) /.test(l))).toEqual([]);
  });

  it('BE-5: too many wrong tries for one email in a day block new codes; site cap from env', () => {
    const tries = (...t: number[]) => t.map((n) => ({ tries: n }));
    expect(core.failedTriesBlock(tries(5, 5, 4))).toBe(false);
    expect(core.failedTriesBlock(tries(5, 5, 5))).toBe(true);
    expect(core.MAX_FAILED_TRIES_PER_DAY).toBeLessThanOrEqual(25);
    expect(core.siteCodeCap('')).toBe(core.SITE_MAX_CODES_PER_HOUR);
    expect(core.siteCodeCap('50')).toBe(50);
    expect(core.siteCodeCap('-3')).toBe(core.SITE_MAX_CODES_PER_HOUR);
    expect(core.siteCodeCap('1.5')).toBe(core.SITE_MAX_CODES_PER_HOUR);
  });

  it('BE-7: only the site routes are public; the operator comes through a tunnel without proxy headers', () => {
    expect(core.isPublicPath('/api/ss/code')).toBe(true);
    expect(core.isPublicPath('/api/health')).toBe(true);
    for (const p of ['/_/', '/api/collections/users/request-verification', '/api/realtime', '/api/ss', '/']) {
      expect(core.isPublicPath(p), p).toBe(false);
    }
    expect(core.isOperatorRequest('127.0.0.1:50000', [])).toBe(true);
    expect(core.isOperatorRequest('[::1]:50000', ['', ''])).toBe(true);
    expect(core.isOperatorRequest('172.17.0.1:50000', [])).toBe(true); // Docker port forward from the host
    expect(core.isOperatorRequest('127.0.0.1:50000', ['203.0.113.9'])).toBe(false); // came through the proxy
    expect(core.isOperatorRequest('203.0.113.9:50000', [])).toBe(false);
    expect(core.isOperatorRequest('[2001:db8::1]:443', [])).toBe(false);
    expect(core.isOperatorRequest('172.32.0.1:1', [])).toBe(false);
  });

  it('BE-9: cards only take codes the site makes', () => {
    expect(core.isNewWordCode('obuolys-kate-saule-42')).toBe(true);
    for (const bad of ['a-b-c', 'obuolys-kate-42', 'obuolys-kate-saule-05', 'obuolys-kate-saule-100', 'x-kate-saule-42']) {
      expect(core.isNewWordCode(bad), bad).toBe(false);
    }
  });
});

describe('word codes keep the card text, the same as the QR code', () => {
  /** `n` lessons of `steps` steps each, started (or finished) by a learner. */
  const site = (n: number, steps: number, finished = false): ProgressData => ({
    version: 1,
    updatedAt: '2026-12-13T10:00:00.000Z',
    lessons: Object.fromEntries(
      Array.from({ length: n }, (_, i) => [
        `${100 + i}-lesson`,
        {
          seenSteps: Array.from({ length: steps }, (_, s) => s + 1),
          updatedAt: '2026-12-13T10:00:00.000Z',
          ...(finished ? { finishedAt: '2026-12-13T10:00:00.000Z' } : {}),
        },
      ]),
    ),
  });

  it('the server and the card agree on the longest text', () => {
    expect(core.CARD_MAX).toBe(CARD_MAX);
    // The body of a card (a code of at most 80 characters and the text) fits the route's limit.
    expect(JSON.stringify({ code: 'x'.repeat(80), card: 'v'.repeat(CARD_MAX) }).length).toBeLessThan(core.BODY_LIMITS.snapshot);
  });

  it('takes every card the site makes, however many lessons: 70 of 8 steps, 1000 finished, 1000 started', () => {
    for (const p of [site(70, 8), site(70, 8, true), site(1000, 10, true), site(1000, 10), site(3, 500)]) {
      const text = encodeProgress(p);
      expect(text.length).toBeLessThanOrEqual(CARD_MAX);
      expect(core.cleanCardText(text), text.slice(0, 40)).toBe(text);
    }
    expect(core.cleanCardText('v2~f=0-21,30~5=1-3,7!~12=1-4~13=!')).toBe('v2~f=0-21,30~5=1-3,7!~12=1-4~13=!');
    // Ticks after ".": a lesson only ticked (sync brings ticks, not visits) is on the card too.
    const ticks = 'v3~f=0-21~5=1-3,7.2,7!~12=1-4.3~14=.2-3';
    expect(core.cleanCardText(ticks)).toBe(ticks);
  });

  it('refuses anything else: other types, versions, characters, numbers out of range, too long', () => {
    const hostile: unknown[] = [
      undefined,
      null,
      42,
      ['v2~1=1'],
      { card: 'v2~1=1' },
      { version: 1, lessons: { x: { seenSteps: [1] } } },
      '',
      'v2',
      'v2~',
      'v2~~1=1',
      'v2~1=1~',
      'V2~1=1',
      'v1~00-how-to-use=1-4!',
      'v4~1=1',
      'v2~1=1.2',
      'v3~1=1.',
      'v3~1=.',
      'v3~1=1.0',
      'v3~1=1.501',
      'v3~1=1.2.3',
      'v3~1=1!.2',
      'v3~f=1.2',
      ' v2~1=1',
      'v2~1=1 ',
      'v2~1=1\n',
      'v2~1=1\u0000',
      'v2~1=',
      'v2~1=0',
      'v2~1=501',
      'v2~1=3-2',
      'v2~1=1-2-3',
      'v2~1=1,,2',
      'v2~1=-1',
      'v2~1=1!!',
      'v2~1=1!2',
      'v2~10000=1',
      'v2~12345=1',
      'v2~x=1',
      'v2~f=',
      'v2~f=a',
      'v2~f=0-10000',
      'v2~f=1!',
      'v2~1=f',
      'v2~<script>',
      'v2~1=1"}',
      'v2~1=١',
      `v2~1=${'1,'.repeat(CARD_MAX)}1`,
      `v2~${'1=1~'.repeat(CARD_MAX / 4)}1=1`,
    ];
    for (const bad of hostile) expect(core.cleanCardText(bad), JSON.stringify(bad)?.slice(0, 60)).toBeNull();
    // A sound card of exactly the longest length is taken; one character more is not.
    const longest = `v2~1=1${',1'.repeat((CARD_MAX - 6) / 2)}`;
    expect(longest.length).toBe(CARD_MAX);
    expect(core.cleanCardText(longest)).toBe(longest);
    expect(core.cleanCardText(longest.replace('v2~1=1', 'v2~1=11'))).toBeNull();
  });

  it('checks a long hostile text quickly', () => {
    const t0 = performance.now();
    for (let i = 0; i < 200; i++) core.cleanCardText(`v2~${'1=1-2,'.repeat(299)}1=!x`.slice(0, CARD_MAX));
    expect(performance.now() - t0).toBeLessThan(500);
  });
});
