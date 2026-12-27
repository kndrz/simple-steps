/** The PocketBase adapter against a fake fetch: tokens per profile, error reasons, union push. */
import { describe, expect, it } from 'vitest';
import { STEP_MOVES } from '../../src/lib/progress/moves';
import { PocketBaseSync } from '../../src/lib/progress/pocketbase';
import { SessionStore } from '../../src/lib/progress/session';
import { SyncError, type KeyValueStorage } from '../../src/lib/progress/types';

class MemoryStorage implements KeyValueStorage {
  map = new Map<string, string>();
  getItem = (k: string) => this.map.get(k) ?? null;
  setItem = (k: string, v: string) => void this.map.set(k, v);
  removeItem = (k: string) => void this.map.delete(k);
}

type Call = { url: string; init: RequestInit };

function fakeFetch(routes: Record<string, (body: any, init: RequestInit) => [number, unknown]>) {
  const calls: Call[] = [];
  const fn = async (url: string | URL | Request, init: RequestInit = {}) => {
    calls.push({ url: String(url), init });
    const key = `${init.method} ${new URL(String(url)).pathname}`;
    const route = routes[key];
    if (!route) throw new TypeError('network down');
    const [status, body] = route(init.body ? JSON.parse(String(init.body)) : undefined, init);
    return new Response(status === 204 ? null : JSON.stringify(body), { status });
  };
  return { fn: fn as typeof fetch, calls };
}

function setup(routes: Parameters<typeof fakeFetch>[0]) {
  const storage = new MemoryStorage();
  const sessions = new SessionStore('site', storage);
  let profile = 'p1';
  const f = fakeFetch(routes);
  const sync = new PocketBaseSync('https://api.example.org/', sessions, () => profile, 'lt', f.fn);
  return { sync, sessions, storage, calls: f.calls, setProfile: (p: string) => (profile = p) };
}

describe('PocketBaseSync', () => {
  it('requests a code in the page language, then logs in this profile only', async () => {
    const t = setup({
      'POST /api/ss/code': (b) => [200, { ok: true, echo: b }],
      'POST /api/ss/verify': () => [200, { token: 'tok-1', record: {} }],
    });
    await t.sync.requestCode('mama@example.org');
    expect(JSON.parse(String(t.calls[0]?.init.body))).toEqual({ email: 'mama@example.org', lang: 'lt' });
    expect(t.calls[0]?.url).toBe('https://api.example.org/api/ss/code');
    expect(t.calls[0]?.init.credentials).toBe('omit');
    expect(await t.sync.isSignedIn()).toBe(false);
    await t.sync.verifyCode('mama@example.org', '123456');
    expect(await t.sync.isSignedIn()).toBe(true);
    t.setProfile('p2');
    expect(await t.sync.isSignedIn()).toBe(false);
  });

  it('turns server answers into SyncError reasons', async () => {
    const t = setup({
      'POST /api/ss/verify': () => [400, { reason: 'wrong', left: 3 }],
      'POST /api/ss/code': () => [429, { status: 429, message: 'Too Many Requests.' }],
    });
    await expect(t.sync.verifyCode('a@example.org', '1')).rejects.toMatchObject({ reason: 'wrong', detail: { left: 3 } });
    await expect(t.sync.requestCode('a@example.org')).rejects.toMatchObject({ reason: 'rate', status: 429 });
    await expect(t.sync.pull()).rejects.toMatchObject({ reason: 'auth' });
    const offline = setup({});
    await expect(offline.sync.requestCode('a@example.org')).rejects.toBeInstanceOf(SyncError);
    await expect(offline.sync.requestCode('a@example.org')).rejects.toMatchObject({ reason: 'network' });
  });

  it('reads the account in its own step numbering; a server on another one is "revision", the login key stays', async () => {
    const t = setup({ 'GET /api/ss/progress': () => [409, { reason: 'revision', moves: STEP_MOVES.length + 1 }] });
    t.sessions.set('p1', 'tok');
    await expect(t.sync.pull()).rejects.toMatchObject({ reason: 'revision', status: 409 });
    expect(new URL(t.calls[0]!.url).searchParams.get('moves')).toBe(String(STEP_MOVES.length));
    expect(t.sessions.get('p1')?.token).toBe('tok');
  });

  it('sends the token, and forgets it when the server says it is no longer valid', async () => {
    const t = setup({ 'GET /api/ss/progress': (_, init) => [(init.headers as any).Authorization === 'tok' ? 401 : 200, {}] });
    t.sessions.set('p1', 'tok');
    await expect(t.sync.pull()).rejects.toMatchObject({ reason: 'auth' });
    expect(t.sessions.get('p1')).toBeNull();
  });

  it('push sends ticks and finished lessons and returns the account; delete and sign out remove the login key', async () => {
    const account = {
      version: 1,
      lessons: { x: { seenSteps: [], doneSteps: [2], tickedAt: { 2: 'now' }, updatedAt: 'now' } },
      updatedAt: 'now',
    };
    let sent: unknown;
    const t = setup({
      'PUT /api/ss/progress': (b) => {
        sent = b;
        return [200, account];
      },
      'DELETE /api/ss/account': () => [204, null],
    });
    t.sessions.set('p1', 'tok');
    const payload = { version: 1 as const, moves: STEP_MOVES.length, lessons: { x: { doneSteps: [2], tickedAt: { 2: 'now' } } } };
    expect(await t.sync.push(payload)).toEqual(account);
    expect(sent).toEqual(payload);
    await t.sync.deleteAccount();
    expect(await t.sync.isSignedIn()).toBe(false);
    expect(t.storage.map.size).toBe(0);
  });

  it('cards: save and load by word code (no login needed): the card text, the same as the QR code', async () => {
    const kept: Record<string, unknown> = {};
    const t = setup({
      'POST /api/ss/snapshot': (b) => {
        kept[b.code] = { card: b.card };
        return [201, { code: b.code }];
      },
      'POST /api/ss/snapshot/find': (b) => (kept[b.code] ? [200, kept[b.code]] : [404, { reason: 'unknown' }]),
    });
    await t.sync.saveCard('a-b-c-10', 'v2~0=1-4!');
    expect(JSON.parse(String(t.calls[0]?.init.body))).toEqual({ code: 'a-b-c-10', card: 'v2~0=1-4!' });
    expect(await t.sync.loadCard('a-b-c-10')).toEqual({ card: 'v2~0=1-4!' });
    await expect(t.sync.loadCard('x-y-z-11')).rejects.toMatchObject({ reason: 'unknown' });
    // The code goes in the body, never in the URL (proxy and server logs keep URLs).
    expect(t.calls.every((c) => !c.url.includes('a-b-c-10'))).toBe(true);
  });

  it('log out ends the login key on the server too, and works offline', async () => {
    const t = setup({ 'POST /api/ss/logout': (_, init) => [(init.headers as any).Authorization === 'tok' ? 204 : 401, null] });
    t.sessions.set('p1', 'tok');
    await t.sync.signOut();
    expect(t.calls.map((c) => `${c.init.method} ${new URL(c.url).pathname}`)).toEqual(['POST /api/ss/logout']);
    expect(await t.sync.isSignedIn()).toBe(false);
    const offline = setup({});
    offline.sessions.set('p1', 'tok');
    await offline.sync.signOut();
    expect(await offline.sync.isSignedIn()).toBe(false);
  });
});
