/** Pure parts of the PocketBase hooks (server/pb_hooks/lib/core.js). */
import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import { CARD_MAX, encodeProgress } from '../../src/lib/progress/card';
import { fromAccount, mergeProgress, syncPayload } from '../../src/lib/progress/merge';
import { STEP_MOVES } from '../../src/lib/progress/moves';
import { factsById, isFinished } from '../../src/lib/progress/state';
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

describe('the server log keeps no email address (review O-18)', () => {
  it('takes the addresses out of a mail error', () => {
    expect(core.withoutAddresses(new Error('550 5.1.1 <ona.k@example.lt>: Recipient address rejected'))).toBe(
      'Error: 550 5.1.1 <‹address›>: Recipient address rejected',
    );
    expect(core.withoutAddresses('dial tcp 127.0.0.1:25: connection refused')).toBe('dial tcp 127.0.0.1:25: connection refused');
    expect(core.withoutAddresses('to a@b.lt, c.d+e@f.example (2)')).toBe('to ‹address›, ‹address› (2)');
  });
});

describe('site and server name their step numbering (review O-19)', () => {
  it('the server is on the numbering of the moves in its own tree, and the site sends that number', () => {
    // A new row in STEP_MOVES needs a new server build: this fails until core.js says the same.
    expect(core.STEP_REVISION).toBe(STEP_MOVES.length);
    expect(syncPayload({ version: 1, lessons: {}, updatedAt: '' }, () => true).moves).toBe(STEP_MOVES.length);
    expect(core.sameRevision(STEP_MOVES.length)).toBe(true);
    for (const other of [undefined, null, STEP_MOVES.length - 1, STEP_MOVES.length + 1, String(STEP_MOVES.length), Number.NaN]) {
      expect(core.sameRevision(other), String(other)).toBe(false);
    }
  });
});

describe('progress on the server: ticks and finished lessons only (finding 14 of the 2026-12-20 review)', () => {
  const sample = {
    version: 1,
    lessons: {
      '00-how-to-use': {
        doneSteps: [3, 1],
        tickedAt: { 1: '2026-12-13T09:00:00.000Z', 2: '2026-12-13T09:30:00.000Z', 3: '2099-01-01T00:00:00.000Z' },
        finishedAt: '2026-12-13T10:00:00.000Z',
      },
      '01-email': { doneSteps: [2] }, // a tick without a time: now
    },
  };

  it('cleans input: ticks with their times, a tick taken away, future times clamped', () => {
    const c = core.cleanProgress(sample, NOW);
    expect(c.lessons['00-how-to-use'].ticks).toEqual({
      1: { done: true, at: '2026-12-13T09:00:00.000Z' },
      2: { done: false, at: '2026-12-13T09:30:00.000Z' },
      3: { done: true, at: new Date(NOW).toISOString() },
    });
    expect(c.lessons['00-how-to-use'].finishedAt).toBe('2026-12-13T10:00:00.000Z');
    expect(c.lessons['01-email'].ticks).toEqual({ 2: { done: true, at: new Date(NOW).toISOString() } });
  });

  it('never keeps steps only seen: a site from before sends them, nothing of them is stored', () => {
    const old = {
      version: 1,
      updatedAt: '2026-12-13T10:00:00.000Z',
      lessons: {
        '00-how-to-use': { seenSteps: [1, 2, 3], finishedAt: '2026-12-13T10:00:00.000Z', updatedAt: '2026-12-13T10:00:00.000Z' },
        '01-email': { seenSteps: [1], updatedAt: '2026-12-13T10:00:00.000Z' },
      },
    };
    const rows = core.progressToRows(core.cleanProgress(old, NOW));
    expect(rows).toEqual([{ lesson: '00-how-to-use', step: 0, done_at: '2026-12-13T10:00:00.000Z', undone: false }]);
    // What the site sends today has no steps seen at all.
    const device: ProgressData = {
      version: 1,
      updatedAt: '',
      lessons: { x: { seenSteps: [1, 2, 3], doneSteps: [2], updatedAt: '2026-12-13T10:00:00.000Z' } },
    };
    expect(JSON.stringify(syncPayload(device, () => false))).not.toContain('seenSteps');
    expect(syncPayload(device, () => false).lessons.x).toEqual({ doneSteps: [2], tickedAt: { 2: '2026-12-13T10:00:00.000Z' } });
  });

  /**
   * The 2026-12-21 recheck: lesson 5 with all five tasks skipped reached the server as finished
   * (a step 0 row) while My progress said 0 of 5. Sync asks the one rule of done (state.ts).
   */
  it('an end with every task skipped is not sent as finished; an end with every task done is', () => {
    const at = '2026-12-13T10:00:00.000Z';
    const facts = factsById(
      JSON.stringify([
        { id: '05-first-ai-question', steps: 7, ticks: [2, 4, 5, 6, 7] },
        { id: '13-what-is-ai', steps: 4, ticks: [] },
      ]),
    );
    const device: ProgressData = {
      version: 1,
      updatedAt: at,
      lessons: {
        '05-first-ai-question': { seenSteps: [1, 2, 3, 4, 5, 6, 7], finishedAt: at, updatedAt: at }, // 0 of 5
        '13-what-is-ai': { seenSteps: [1, 2, 3, 4], finishedAt: at, updatedAt: at }, // no task: the end is enough
        '99-gone': { seenSteps: [1], doneSteps: [1], finishedAt: at, updatedAt: at }, // not on this site
      },
    };
    const rule = (id: string, l: ProgressData['lessons'][string]) => isFinished(facts, id, l);
    const sent = syncPayload(device, rule);
    expect(sent.lessons['05-first-ai-question']).toBeUndefined();
    expect(sent.lessons['13-what-is-ai']).toEqual({ doneSteps: [], tickedAt: {}, finishedAt: at });
    expect(sent.lessons['99-gone']).toEqual({ doneSteps: [1], tickedAt: { 1: at } });
    // The server keeps what it gets: no step 0 row for the lesson with its tasks skipped.
    const rows = core.progressToRows(core.cleanProgress(sent, NOW));
    expect(rows.filter((r: { lesson: string }) => r.lesson === '05-first-ai-question')).toEqual([]);
    // Every task ticked: finished, its end goes too.
    device.lessons['05-first-ai-question']!.doneSteps = [2, 4, 5, 6, 7];
    const done = syncPayload(device, rule).lessons['05-first-ai-question'];
    expect(done?.finishedAt).toBe(at);
    expect(core.progressToRows(core.cleanProgress(syncPayload(device, rule), NOW))).toContainEqual({
      lesson: '05-first-ai-question',
      step: 0,
      done_at: at,
      undone: false,
    });
  });

  /**
   * Decision 012 on a second device: the account keeps when the lesson was finished, a migration takes
   * its old ticks out with the old steps, and the new steps have none. What it answers is finished all the same.
   */
  it('a lesson finished in the account stays finished on another device after it was rewritten', () => {
    const at = '2026-12-13T10:00:00.000Z';
    const id = '05-first-ai-question';
    const before = factsById(JSON.stringify([{ id, steps: 5, ticks: [2, 3, 4] }]));
    const today = factsById(
      JSON.stringify([
        { id, steps: 4, ticks: [2, 3] },
        { id: '02-search', steps: 3, ticks: [3] },
      ]),
    );
    const device: ProgressData = {
      version: 1,
      updatedAt: at,
      lessons: { [id]: { seenSteps: [1, 2, 3, 4, 5], doneSteps: [2, 3, 4], finishedAt: at, updatedAt: at } },
    };
    const sent = syncPayload(device, (lesson, l) => isFinished(before, lesson, l));
    const kept = core.progressToRows(core.cleanProgress(sent, NOW)).filter((r: { step: number }) => r.step === 0);
    const tick = { lesson: '02-search', step: 1, done_at: at, undone: false };
    const rule = (lesson: string, l: ProgressData['lessons'][string]) => isFinished(today, lesson, l);
    const answer = fromAccount(core.rowsToProgress([...kept, tick]), rule, (lesson) => today.get(lesson)?.ticks ?? []);
    expect(answer.lessons[id]).toMatchObject({ finishedAt: at, added: [2, 3] });
    const other = mergeProgress({ version: 1, lessons: {}, updatedAt: at }, answer);
    expect(isFinished(today, id, other.lessons[id])).toBe(true);
    // It goes back as finished, and a lesson under way there stays as it was.
    expect(syncPayload(other, rule).lessons[id]?.finishedAt).toBe(at);
    expect(answer.lessons['02-search']).toEqual({ seenSteps: [], doneSteps: [1], tickedAt: { 1: at }, updatedAt: at });
    // Finished with today's tasks: nothing to note.
    const all = { lesson: id, done_at: at, undone: false };
    const full = core.rowsToProgress([...kept, { ...all, step: 2 }, { ...all, step: 3 }]);
    expect(fromAccount(full, rule, (lesson) => today.get(lesson)?.ticks ?? [])).toEqual(full);
  });

  it('rejects bad shapes', () => {
    const bad = [
      null,
      {},
      { version: 2, lessons: {} },
      { version: 1, lessons: { 'Bad Id': { doneSteps: [1] } } },
      { version: 1, lessons: { x: { doneSteps: [0] } } },
      { version: 1, lessons: { x: { doneSteps: [1.5] } } },
      { version: 1, lessons: { x: { doneSteps: [9999] } } },
      { version: 1, lessons: { x: { doneSteps: 'all' } } },
      { version: 1, lessons: { x: { tickedAt: [] } } },
      { version: 1, lessons: { x: { tickedAt: { 0: '2026-12-13T10:00:00.000Z' } } } },
      { version: 1, lessons: { x: { tickedAt: { a: '2026-12-13T10:00:00.000Z' } } } },
      { version: 1, lessons: { x: { tickedAt: { 501: '2026-12-13T10:00:00.000Z' } } } },
      { version: 1, lessons: { x: null } },
    ];
    for (const b of bad) expect(() => core.cleanProgress(b, NOW), JSON.stringify(b)).toThrow();
  });

  it('round-trips through rows: step 0 = end reached, other steps = ticks, undone = taken away', () => {
    const rows = core.progressToRows(core.cleanProgress(sample, NOW));
    expect(rows.filter((r: { step: number }) => r.step === 0)).toHaveLength(1);
    const back = core.rowsToProgress(rows);
    expect(back.lessons['00-how-to-use']).toMatchObject({
      seenSteps: [],
      doneSteps: [1, 3],
      tickedAt: { 1: '2026-12-13T09:00:00.000Z', 2: '2026-12-13T09:30:00.000Z' },
      finishedAt: '2026-12-13T10:00:00.000Z',
    });
  });

  it('merge never deletes: the earliest end stays, a tick keeps its later change', () => {
    const existing = [
      { id: 'a', lesson: 'x', step: 1, done_at: '2026-12-01 10:00:00.000Z', undone: false },
      { id: 'b', lesson: 'x', step: 0, done_at: '2026-12-05 10:00:00.000Z', undone: false },
      { id: 'c', lesson: 'y', step: 1, done_at: '2026-12-01 10:00:00.000Z', undone: false },
    ];
    const incoming = [
      { lesson: 'y', step: 1, done_at: '2026-12-10T10:00:00.000Z', undone: true },
      { lesson: 'x', step: 2, done_at: '2026-12-10T10:00:00.000Z', undone: false },
      { lesson: 'x', step: 0, done_at: '2026-12-02T10:00:00.000Z', undone: false },
    ];
    const plan = core.planMerge(existing, incoming);
    expect(plan.insert).toEqual([{ lesson: 'x', step: 2, done_at: '2026-12-10T10:00:00.000Z', undone: false }]);
    expect(plan.update).toEqual([
      { id: 'c', done_at: '2026-12-10T10:00:00.000Z', undone: true },
      { id: 'b', done_at: '2026-12-02T10:00:00.000Z', undone: false },
    ]);
    expect(plan.total).toBe(4);
    expect(core.planMerge(existing, []).insert).toEqual([]);
  });

  /**
   * The second 2026-12-21 recheck: the server kept a lesson finished after its ticks were taken
   * away, and took an end that came with a tick taken away. The end holds only while no tick of the
   * lesson is taken away; the site sends it again once every task is ticked.
   */
  it('a tick taken away withdraws the lesson finished; an end with a tick taken away is not stored; finished again holds', () => {
    const at = (d: string) => `2026-12-${d}T10:00:00.000Z`;
    const existing = [
      { id: 't1', lesson: 'x', step: 1, done_at: at('01'), undone: false },
      { id: 't2', lesson: 'x', step: 2, done_at: at('01'), undone: false },
      { id: 'end', lesson: 'x', step: 0, done_at: at('02'), undone: false },
    ];
    // Every tick taken away on another device (it sends no end: the lesson is not finished there).
    const away = core.planMerge(existing, [
      { lesson: 'x', step: 1, done_at: at('05'), undone: true },
      { lesson: 'x', step: 2, done_at: at('06'), undone: true },
    ]);
    expect(away.update).toContainEqual({ id: 'end', done_at: at('06'), undone: true });
    const stored = [
      { id: 't1', lesson: 'x', step: 1, done_at: at('05'), undone: true },
      { id: 't2', lesson: 'x', step: 2, done_at: at('06'), undone: true },
      { id: 'end', lesson: 'x', step: 0, done_at: at('06'), undone: true },
    ];
    expect(core.rowsToProgress(stored).lessons.x.finishedAt).toBeUndefined();
    // An old device still sends the end with its ticks older than the removal: it does not come back.
    const old = core.planMerge(stored, [
      { lesson: 'x', step: 1, done_at: at('01'), undone: false },
      { lesson: 'x', step: 0, done_at: at('02'), undone: false },
    ]);
    expect(old.update).toEqual([]);
    expect(old.insert).toEqual([]);
    // A new lesson's end that comes with a tick taken away: not stored.
    const fresh = core.planMerge(
      [],
      [
        { lesson: 'y', step: 1, done_at: at('03'), undone: true },
        { lesson: 'y', step: 0, done_at: at('03'), undone: false },
      ],
    );
    expect(fresh.insert).toEqual([{ lesson: 'y', step: 1, done_at: at('03'), undone: true }]);
    // Every task ticked again, and the site sends the end: it holds again, with that time.
    const again = core.planMerge(stored, [
      { lesson: 'x', step: 1, done_at: at('08'), undone: false },
      { lesson: 'x', step: 2, done_at: at('08'), undone: false },
      { lesson: 'x', step: 0, done_at: at('08'), undone: false },
    ]);
    expect(again.update).toContainEqual({ id: 'end', done_at: at('08'), undone: false });
    // The server's answer, merged on the device, agrees with the device's one rule.
    const after = [
      { id: 't1', lesson: 'x', step: 1, done_at: at('08'), undone: false },
      { id: 't2', lesson: 'x', step: 2, done_at: at('08'), undone: false },
      { id: 'end', lesson: 'x', step: 0, done_at: at('08'), undone: false },
    ];
    expect(core.rowsToProgress(after).lessons.x).toMatchObject({ doneSteps: [1, 2], finishedAt: at('08') });
  });
});

/**
 * One table of cases for both merges (council 2026-12-20: the browser's mergeProgress and the
 * server's planMerge must not drift apart). Each case: one step's tick on the device and on the
 * server (done, time; a tick without a time counts at its lesson's time), and what both keep.
 */
describe('the browser and the server keep the same tick', () => {
  const at = (h: number) => `2026-12-10T${String(h).padStart(2, '0')}:00:00.000Z`;
  type Side = { done: boolean; at?: string } | null;
  const cases: { name: string; device: Side; server: Side; lessonAt?: string; keep: { done: boolean; at: string } }[] = [
    { name: 'only on the device', device: { done: true, at: at(1) }, server: null, keep: { done: true, at: at(1) } },
    { name: 'only on the server', device: null, server: { done: true, at: at(1) }, keep: { done: true, at: at(1) } },
    {
      name: 'ticked later than taken away',
      device: { done: true, at: at(2) },
      server: { done: false, at: at(1) },
      keep: { done: true, at: at(2) },
    },
    {
      name: 'taken away later than ticked',
      device: { done: false, at: at(2) },
      server: { done: true, at: at(1) },
      keep: { done: false, at: at(2) },
    },
    {
      name: 'taken away on the server later',
      device: { done: true, at: at(1) },
      server: { done: false, at: at(2) },
      keep: { done: false, at: at(2) },
    },
    {
      name: 'the same time: the tick wins',
      device: { done: false, at: at(1) },
      server: { done: true, at: at(1) },
      keep: { done: true, at: at(1) },
    },
    {
      name: 'both ticked: the earlier time stays (a clock ahead)',
      device: { done: true, at: at(9) },
      server: { done: true, at: at(1) },
      keep: { done: true, at: at(1) },
    },
    {
      name: 'both taken away: the earlier time stays',
      device: { done: false, at: at(1) },
      server: { done: false, at: at(3) },
      keep: { done: false, at: at(1) },
    },
    {
      name: 'a tick from before times were kept counts at its lesson time',
      device: { done: true },
      lessonAt: at(5),
      server: { done: false, at: at(2) },
      keep: { done: true, at: at(5) },
    },
  ];
  const lessonAt = (c: (typeof cases)[number]) => c.lessonAt ?? at(10);
  const deviceProgress = (c: (typeof cases)[number]): ProgressData => ({
    version: 1,
    updatedAt: lessonAt(c),
    lessons: {
      x: {
        seenSteps: [1, 2, 3],
        updatedAt: lessonAt(c),
        ...(c.device?.done ? { doneSteps: [3] } : {}),
        ...(c.device?.at ? { tickedAt: { 3: c.device.at } } : {}),
      },
    },
  });
  const serverRows = (c: (typeof cases)[number]) =>
    c.server ? [{ id: 'r1', lesson: 'x', step: 3, done_at: c.server.at!.replace('T', ' '), undone: !c.server.done }] : [];

  for (const c of cases) {
    it(c.name, () => {
      // The server: what the device sends joins the stored rows.
      const existing = serverRows(c);
      const plan = core.planMerge(
        existing,
        core.progressToRows(
          core.cleanProgress(
            syncPayload(deviceProgress(c), () => true),
            NOW,
          ),
        ),
      );
      const rows = [...existing.map((r) => ({ ...r })), ...plan.insert];
      for (const u of plan.update) Object.assign(rows.find((r) => r.id === u.id)!, { done_at: u.done_at, undone: u.undone });
      const kept = core.rowsToProgress(rows).lessons.x;
      expect({ done: !!kept.doneSteps?.includes(3), at: kept.tickedAt[3] }, 'server').toEqual(c.keep);
      // The browser: what the server had joins the device (before the push answer).
      const fromServer = core.rowsToProgress(existing);
      const merged = mergeProgress(deviceProgress(c), fromServer).lessons.x!;
      expect({ done: !!merged.doneSteps?.includes(3), at: merged.tickedAt?.[3] ?? lessonAt(c) }, 'browser').toEqual(c.keep);
      // And the device after the answer agrees with the server.
      const after = mergeProgress(deviceProgress(c), core.rowsToProgress(rows)).lessons.x!;
      expect({ done: !!after.doneSteps?.includes(3), at: after.tickedAt?.[3] }, 'after').toEqual(c.keep);
    });
  }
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
    const many = { version: 1, lessons: { x: { doneSteps: Array.from({ length: 501 }, (_, i) => (i % 500) + 1) } } };
    expect(() => core.cleanProgress(many, NOW)).toThrow('too many steps');
    // 200 lessons × 500 ticks = 100 000 rows: refused (row cap), in well under a second.
    const lessons: Record<string, { doneSteps: number[] }> = {};
    for (let i = 0; i < 200; i++) lessons[`l${i}`] = { doneSteps: Array.from({ length: 500 }, (_, n) => n + 1) };
    const t0 = performance.now();
    expect(() => core.cleanProgress({ version: 1, lessons }, NOW)).toThrow('too much progress');
    expect(performance.now() - t0).toBeLessThan(500);
    // Room for a big site (a thousand lessons of about ten tasks), and not much more.
    const site = (n: number) =>
      Object.fromEntries(Array.from({ length: n }, (_, i) => [`l${i}`, { doneSteps: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }]));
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

  it('keeps the ticks and finished lessons of a card, never the steps only opened', () => {
    expect(core.cardWithoutVisits(core.cleanCardText('v4~m8~5=1-3.2!~7=1-4~9=!'))).toBe('v4~m8~5=.2!~9=!');
    expect(core.cardWithoutVisits(core.cleanCardText('v3~f=0-3~5=1.2~6=1-2'))).toBe('v3~f=0-3~5=.2');
    expect(core.cardWithoutVisits(core.cleanCardText('v2~5=1-3!~7=1'))).toBe('v2~5=!');
    // Only steps opened: nothing to keep.
    for (const t of ['v2~1=1', 'v4~m8~1=1-4~2=3']) expect(core.cardWithoutVisits(core.cleanCardText(t)), t).toBeNull();
    expect(core.cardWithoutVisits(null)).toBeNull();
  });

  it('checks a long hostile text quickly', () => {
    const t0 = performance.now();
    for (let i = 0; i < 200; i++) core.cleanCardText(`v2~${'1=1-2,'.repeat(299)}1=!x`.slice(0, CARD_MAX));
    expect(performance.now() - t0).toBeLessThan(500);
  });
});
