/**
 * Load a visitor or one learner can put on the server (review O-18, O-19), against the real
 * PocketBase with our hooks. Runs after the other files (one worker, files in order) and before the
 * rate limit test: the per-IP limits count every request here, so there are few.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { expect, test } from '@playwright/test';
import { STEP_MOVES } from '../../src/lib/progress/moves';
import { backend, codeFor, newEmail } from './helpers';

const MAX_ROWS = 12000; // server/pb_hooks/lib/core.js
const pid = Number(process.env.SYNC_PB_PID);
const data = process.env.SYNC_PB_DATA ?? '';

const post = (path: string, body: unknown, headers: Record<string, string> = {}) =>
  fetch(`${backend}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });

/** A learner's login key, made the way a learner makes one: the code from the email. */
async function loginKey(tag: string): Promise<string> {
  const email = newEmail(tag);
  expect((await post('/api/ss/code', { email, lang: 'en' })).status).toBe(200);
  const { code } = await codeFor(email);
  const r = await post('/api/ss/verify', { email, code });
  expect(r.status).toBe(200);
  return ((await r.json()) as { token: string }).token;
}

let key = '';
const put = (body: unknown, as = key) =>
  fetch(`${backend}/api/ss/progress`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: as },
    body: JSON.stringify(body),
  });
const get = (moves?: number, as = key) =>
  fetch(`${backend}/api/ss/progress${moves === undefined ? '' : `?moves=${moves}`}`, { headers: { Authorization: as } });

test.beforeAll(async () => {
  key = await loginKey('load');
});

test("O-19: a sync in another step numbering is refused and stores nothing; the site's own is stored", async () => {
  const lessons = { '00-how-to-use': { doneSteps: [2], tickedAt: {} } };
  for (const moves of [undefined, STEP_MOVES.length + 1]) {
    const r = await put({ version: 1, moves, lessons });
    expect(r.status, String(moves)).toBe(409);
    expect(await r.json()).toMatchObject({ reason: 'revision', moves: STEP_MOVES.length });
  }
  expect((await get()).status).toBe(409);
  const before = await get(STEP_MOVES.length);
  expect(before.status).toBe(200);
  expect(((await before.json()) as { lessons: object }).lessons).toEqual({}); // nothing was stored
  const ok = await put({ version: 1, moves: STEP_MOVES.length, lessons });
  expect(ok.status).toBe(200);
  expect(Object.keys(((await ok.json()) as { lessons: object }).lessons)).toEqual(['00-how-to-use']);
});

test("O-18: refused requests leave no row in the log; the server's own messages do", async () => {
  test.skip(!existsSync(join(data, 'auxiliary.db')), 'no server data folder given (SYNC_PB_DATA)');
  const db = () => new DatabaseSync(join(data, 'auxiliary.db'), { readOnly: true });
  const count = (where: string) => {
    const d = db();
    try {
      return Number((d.prepare(`SELECT COUNT(*) AS n FROM _logs WHERE ${where}`).get() as { n: number }).n);
    } finally {
      d.close();
    }
  };
  const theirs = count('level < 12');
  // Long addresses and headers, as a visitor who wants big rows sends them (pages outside /api/: no per-IP limit).
  const long = 'x'.repeat(1500);
  const sent = await Promise.all(
    Array.from({ length: 30 }, (_, i) =>
      fetch(`${backend}/no-such-page-${i}?${long}`, { headers: { Referer: `https://a.example/${long}`, 'User-Agent': long } }).then(
        (r) => r.status,
      ),
    ),
  );
  expect(sent.every((s) => s === 404)).toBe(true);
  // PocketBase writes its log in batches: give it time to write what it would.
  await new Promise((done) => setTimeout(done, 4000));
  expect(count('level < 12')).toBe(theirs);
  expect(count("level = 12 AND message LIKE 'simple-steps: started%'")).toBeGreaterThan(0);
});

test('O-18: nine parallel reads of one full account: all answered, and the server stays far under its 512 MB', async () => {
  test.setTimeout(120_000);
  // A learner of their own, with 24 lessons of 500 ticks: the most an account may hold (core.js › MAX_ROWS).
  const full = await loginKey('load-full');
  const doneSteps = Array.from({ length: 500 }, (_, i) => i + 1);
  const lessons = Object.fromEntries(Array.from({ length: MAX_ROWS / 500 }, (_, i) => [`load-${i}`, { doneSteps, tickedAt: {} }]));
  expect((await put({ version: 1, moves: STEP_MOVES.length, lessons }, full)).status).toBe(200);
  const linux = pid > 0 && existsSync(`/proc/${pid}/status`);
  const kb = (field: string) => Number(readFileSync(`/proc/${pid}/status`, 'utf8').match(new RegExp(`^${field}:\\s+(\\d+) kB`, 'm'))?.[1]);
  let peakReset = false;
  if (linux) {
    try {
      writeFileSync(`/proc/${pid}/clear_refs`, '5'); // the peak (VmHWM) starts again from now
      peakReset = true;
    } catch {
      /* not allowed here: the answers are still checked */
    }
  }
  const before = linux ? kb('VmRSS') : 0;
  const answers = await Promise.all(
    Array.from({ length: 9 }, () => get(STEP_MOVES.length, full).then(async (r) => [r.status, (await r.text()).length])),
  );
  for (const [status, size] of answers) {
    expect(status).toBe(200);
    expect(size).toBeGreaterThan(100_000);
  }
  expect((await fetch(`${backend}/api/health`)).status).toBe(200);
  if (peakReset) {
    const grew = (kb('VmHWM') - before) / 1024;
    test.info().annotations.push({ type: 'memory', description: `peak ${Math.round(grew)} MB above ${Math.round(before / 1024)} MB` });
    console.log(`y-load: nine parallel reads of a full account: peak ${Math.round(grew)} MB above ${Math.round(before / 1024)} MB`);
    // Read as records, the same reads took more than the 512 MB the container gives the server (the
    // review's measurement); as plain rows about 150 MB here. 250 leaves room for another machine.
    expect(grew, 'MB the nine reads added at their peak').toBeLessThan(250);
  }
});
