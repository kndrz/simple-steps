/**
 * ProgressSyncAdapter for the reference backend (server/: PocketBase + /api/ss/* routes).
 * Plain fetch, no SDK. The login key is kept per device profile (SessionStore).
 */
import { STEP_MOVES } from './moves';
import type { SessionStore } from './session';
import { SyncError, type ProgressData, type ProgressSyncAdapter, type SyncProgress } from './types';

type Fetch = typeof fetch;

export class PocketBaseSync implements ProgressSyncAdapter {
  readonly kind = 'pocketbase';
  private readonly base: string;

  constructor(
    baseUrl: string,
    private readonly sessions: SessionStore,
    private readonly profileId: () => string,
    private readonly lang: string,
    private readonly fetchFn: Fetch = (...a) => fetch(...a),
  ) {
    this.base = baseUrl.replace(/\/+$/, '');
  }

  private token(): string | null {
    return this.sessions.get(this.profileId())?.token ?? null;
  }

  private async call<T>(method: string, path: string, body?: unknown, auth = false): Promise<T> {
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (auth) {
      const token = this.token();
      if (!token) throw new SyncError('auth', 401);
      headers.Authorization = token;
    }
    let res: Response;
    try {
      res = await this.fetchFn(`${this.base}${path}`, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        credentials: 'omit',
        cache: 'no-store',
        referrerPolicy: 'no-referrer',
      });
    } catch {
      throw new SyncError('network');
    }
    if (res.status === 204) return undefined as T;
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (res.ok) return data as T;
    if (res.status === 401 && auth) this.sessions.clear(this.profileId());
    const reason = typeof data.reason === 'string' ? data.reason : res.status === 401 ? 'auth' : res.status === 429 ? 'rate' : 'server';
    throw new SyncError(reason, res.status, data);
  }

  async isSignedIn() {
    return this.token() !== null;
  }

  async requestCode(email: string) {
    await this.call('POST', '/api/ss/code', { email, lang: this.lang });
  }

  async verifyCode(email: string, code: string) {
    const r = await this.call<{ token: string }>('POST', '/api/ss/verify', { email, code });
    this.sessions.set(this.profileId(), r.token);
  }

  async refresh() {
    const r = await this.call<{ token: string }>('POST', '/api/ss/refresh', undefined, true);
    this.sessions.set(this.profileId(), r.token);
  }

  async pull() {
    // The step numbering this site reads ticks in: a server on another one answers 409 "revision".
    return this.call<ProgressData>('GET', `/api/ss/progress?moves=${STEP_MOVES.length}`, undefined, true);
  }

  async push(data: SyncProgress) {
    // Renew the login key about once a week, so regular learners never get logged out.
    const savedAt = Date.parse(this.sessions.get(this.profileId())?.savedAt ?? '');
    if (Date.now() - savedAt > 7 * 24 * 3600 * 1000) await this.refresh().catch(() => {});
    return this.call<ProgressData>('PUT', '/api/ss/progress', data, true);
  }

  async signOut() {
    // Ends the login key on the server too (best effort: offline, the device forgets it anyway).
    if (this.token()) await this.call('POST', '/api/ss/logout', undefined, true).catch(() => {});
    this.sessions.clear(this.profileId());
  }

  async deleteAccount() {
    await this.call('DELETE', '/api/ss/account', undefined, true);
    this.sessions.clear(this.profileId());
  }

  async exportAccount() {
    return this.call<unknown>('GET', `/api/ss/export?lang=${encodeURIComponent(this.lang)}`, undefined, true);
  }

  async saveCard(code: string, card: string) {
    // A backend from before word codes kept the card's text answers 400 ("progress"): the card
    // page then says the words could not be made, and the square code works anyway.
    await this.call('POST', '/api/ss/snapshot', { code, card });
  }

  async loadCard(code: string) {
    // POST, so the code never sits in a URL (proxy and server logs keep URLs).
    return this.call<unknown>('POST', '/api/ss/snapshot/find', { code });
  }
}
