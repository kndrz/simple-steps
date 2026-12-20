/**
 * Remembers the last word code per learner, so reloading or printing again with the same
 * progress does not store a new copy on the server each time. Removing a learner or deleting
 * their progress forgets it (src/lib/progress/index.ts).
 */
import type { KeyValueStorage } from './types';

type Codes = Record<string, { payload: string; code: string }>;

export class CardCodeCache {
  private readonly key: string;

  constructor(
    siteId: string,
    private readonly storage: KeyValueStorage | null,
  ) {
    this.key = `${siteId}:card:v1`;
  }

  private read(): Codes {
    try {
      const v = JSON.parse(this.storage?.getItem(this.key) || '{}');
      return v && typeof v === 'object' ? v : {};
    } catch {
      return {};
    }
  }

  private write(all: Codes) {
    try {
      if (Object.keys(all).length) this.storage?.setItem(this.key, JSON.stringify(all));
      else this.storage?.removeItem(this.key);
    } catch {
      /* storage blocked: a new code next time, that's fine */
    }
  }

  /** The code made for exactly this card text, or null. */
  get(profileId: string, payload: string): string | null {
    const hit = this.read()[profileId];
    return hit && hit.payload === payload ? hit.code : null;
  }

  /** The learner's last code, whatever its text (for "Download my data"). */
  last(profileId: string): string | null {
    return this.read()[profileId]?.code ?? null;
  }

  remember(profileId: string, payload: string, code: string) {
    const all = this.read();
    all[profileId] = { payload, code };
    this.write(all);
  }

  forget(profileId: string) {
    const all = this.read();
    if (!(profileId in all)) return;
    delete all[profileId];
    this.write(all);
  }
}
