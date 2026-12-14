import type { KeyValueStorage } from './types';

export interface Session {
  /** PocketBase auth token (a strictly necessary login key, see the privacy notice). */
  token: string;
  savedAt: string;
}

/**
 * Login keys per device profile, in localStorage (no cookies). Logging out or deleting
 * the account removes the key; the device progress itself stays.
 */
export class SessionStore {
  private readonly key: string;

  constructor(
    siteId: string,
    private readonly storage: KeyValueStorage | null,
  ) {
    this.key = `${siteId}:sessions:v1`;
  }

  private all(): Record<string, Session> {
    try {
      const v = JSON.parse(this.storage?.getItem(this.key) || '{}');
      return v && typeof v === 'object' ? v : {};
    } catch {
      return {};
    }
  }

  get(profileId: string): Session | null {
    const s = this.all()[profileId];
    return s && typeof s.token === 'string' ? s : null;
  }

  set(profileId: string, token: string) {
    const all = this.all();
    all[profileId] = { token, savedAt: new Date().toISOString() };
    this.write(all);
  }

  clear(profileId: string) {
    const all = this.all();
    delete all[profileId];
    this.write(all);
  }

  private write(all: Record<string, Session>) {
    try {
      if (Object.keys(all).length) this.storage?.setItem(this.key, JSON.stringify(all));
      else this.storage?.removeItem(this.key);
    } catch {
      /* storage blocked: the login lasts until the page closes */
    }
  }
}
