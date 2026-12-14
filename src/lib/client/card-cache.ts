/**
 * Remembers the last printed word code per profile, so reloading or printing again with the
 * same progress does not store a new copy on the server each time.
 */
import { clientSettings } from '../progress';

const key = () => `${clientSettings().siteId}:card:v1`;

function read(): Record<string, { payload: string; code: string }> {
  try {
    return JSON.parse(localStorage.getItem(key()) || '{}');
  } catch {
    return {};
  }
}

export function cachedCardCode(profileId: string, payload: string): string | null {
  const hit = read()[profileId];
  return hit && hit.payload === payload ? hit.code : null;
}

export function rememberCardCode(profileId: string, payload: string, code: string) {
  try {
    const all = read();
    all[profileId] = { payload, code };
    localStorage.setItem(key(), JSON.stringify(all));
  } catch {
    /* storage blocked: a new code next time, that's fine */
  }
}
