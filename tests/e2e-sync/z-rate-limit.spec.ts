/** Per-IP limits (runs last: afterwards this IP is blocked for a while). */
import { expect, test } from '@playwright/test';
import { backend } from './helpers';

test('too many code checks from one IP get "429 Too Many Requests"', async () => {
  const statuses: number[] = [];
  for (let i = 0; i < 40; i++) {
    const r = await fetch(`${backend}/api/ss/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'nobody@example.org', code: '123456' }),
    });
    statuses.push(r.status);
  }
  expect(statuses).toContain(429);
  expect(statuses.indexOf(429)).toBeLessThanOrEqual(31);
});

test('CORS: only the site may call the backend from a browser', async () => {
  const preflight = (origin: string) =>
    fetch(`${backend}/api/ss/progress`, {
      method: 'OPTIONS',
      headers: { Origin: origin, 'Access-Control-Request-Method': 'PUT' },
    }).then((r) => r.headers.get('access-control-allow-origin'));
  expect(await preflight('https://evil.example')).toBeNull();
  const site = `http://127.0.0.1:${process.env.SYNC_SITE_PORT}`;
  expect(await preflight(site)).toBe(site);
});
