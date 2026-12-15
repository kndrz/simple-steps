/**
 * Abuse cases from the security audit (docs/review/security-audit.md, BE-1 … BE-7), against the
 * real PocketBase with our hooks. Few requests on purpose: the per-IP limits count every one.
 */
import { expect, test } from '@playwright/test';
import { backend, codeFor, newEmail } from './helpers';

const post = (path: string, body: unknown, headers: Record<string, string> = {}) =>
  fetch(`${backend}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

test('BE-1: oversized bodies are refused before they are read', async () => {
  const junk = 'x'.repeat(20_000);
  expect((await post('/api/ss/code', { email: 'a@example.org', junk })).status).toBe(413);
  expect((await post('/api/ss/snapshot', { code: 'a-b-c-10', junk })).status).toBe(413);
  // A word code keeps only a card's QR text: progress as JSON, a step out of range or a text
  // longer than any card are a quick 400, and nothing is stored.
  const steps = Array.from({ length: 501 }, (_, i) => (i % 500) + 1);
  for (const body of [
    { code: 'obuolys-kate-saule-42', data: { version: 1, lessons: { x: { seenSteps: steps } } } },
    { code: 'obuolys-kate-saule-42', card: 'v2~1=1-501' },
    { code: 'obuolys-kate-saule-42', card: `v2~1=1${',1'.repeat(900)}` },
  ]) {
    expect((await post('/api/ss/snapshot', body)).status, JSON.stringify(body).slice(0, 60)).toBe(400);
  }
  expect((await post('/api/ss/snapshot/find', { code: 'obuolys-kate-saule-42' })).status).toBe(404);
});

test('BE-2: parallel wrong guesses never get more than 5 tries at one code', async () => {
  const email = newEmail('race');
  expect((await post('/api/ss/code', { email, lang: 'en' })).status).toBe(200);
  const { code } = await codeFor(email);
  const wrong = code === '000000' ? '111111' : '000000';
  const answers = await Promise.all(Array.from({ length: 10 }, () => post('/api/ss/verify', { email, code: wrong }).then((r) => r.json())));
  const checked = answers.filter((a) => a.reason === 'wrong' || a.reason === 'tries');
  expect(checked).toHaveLength(5);
  expect(answers.filter((a) => a.reason === 'expired')).toHaveLength(5);
});

test('BE-3/BE-6: card lookups only by POST (the code never sits in a URL)', async () => {
  for (const method of ['GET', 'HEAD']) {
    const r = await fetch(`${backend}/api/ss/snapshot/obuolys-kate-saule-42`, { method });
    expect(r.status, method).toBe(404);
  }
  expect((await post('/api/ss/snapshot/find', { code: 'nothing here at all 11' })).status).toBe(404);
});

test('BE-7: through the proxy only /api/ss/* and /api/health answer', async () => {
  const proxied = { 'X-Forwarded-For': '203.0.113.9' };
  expect((await fetch(`${backend}/api/health`, { headers: proxied })).status).toBe(200);
  expect((await fetch(`${backend}/_/`, { headers: proxied })).status).toBe(404);
  expect((await fetch(`${backend}/api/collections/users/records`, { headers: proxied })).status).toBe(404);
  const ask = (headers: Record<string, string>, email: string) =>
    post('/api/collections/users/request-verification', { email }, headers).then((r) => r.status);
  expect(await ask(proxied, 'someone@example.org')).toBe(404);

  // Even from the operator's machine (no proxy header), an existing and an unknown address get
  // the same answer, so the route cannot tell who has an account.
  const email = newEmail('enum');
  expect((await post('/api/ss/code', { email, lang: 'en' })).status).toBe(200);
  expect(await ask({}, email)).toBe(204);
  expect(await ask({}, newEmail('nobody'))).toBe(204);
});
