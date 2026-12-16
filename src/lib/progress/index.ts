/**
 * Entry point for pages. Reads the small JSON blob the layout writes into the page
 * (site id + feature flags), so the client bundle never contains config strings.
 */
import { LocalProgressStore } from './local';
import { mergeProgress } from './merge';
import { PocketBaseSync } from './pocketbase';
import { SessionStore } from './session';
import type { ProgressData, ProgressStore, ProgressSyncAdapter } from './types';

export type { ProgressData, ProgressStore, ProgressSyncAdapter } from './types';
export { SyncError } from './types';
export { mergeProgress, resumeStep } from './merge';

export interface ClientSettings {
  siteId: string;
  /** The site's default language: what the backend uses when the page says none. */
  defaultLocale: string;
  progressSync: boolean;
  backendUrl: string;
}

export function clientSettings(): ClientSettings {
  const el = document.getElementById('site-settings');
  return JSON.parse(el?.textContent || '{}') as ClientSettings;
}

function safeLocalStorage(): Storage | null {
  try {
    const s = window.localStorage;
    const probe = '__probe__';
    s.setItem(probe, probe);
    s.removeItem(probe);
    return s;
  } catch {
    return null;
  }
}

let store: ProgressStore | null = null;
// A page the browser shows again from its back/forward memory reads the progress again: another
// page may have changed it meanwhile (an old copy would also write stale progress back).
if (typeof window !== 'undefined') {
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) store = null;
  });
}

/** The progress on this device (read from storage once per page view). */
export function progressStore(): ProgressStore {
  store ??= new LocalProgressStore(clientSettings().siteId, safeLocalStorage());
  return store;
}

let adapter: ProgressSyncAdapter | null | undefined;

/**
 * The sync backend, or null when features.progressSync is off (the default: fully static).
 * Reference backend: server/ (PocketBase). A fork with another backend swaps the class here.
 */
export function syncAdapter(): ProgressSyncAdapter | null {
  if (adapter !== undefined) return adapter;
  const s = clientSettings();
  adapter =
    s.progressSync && s.backendUrl
      ? new PocketBaseSync(
          s.backendUrl,
          new SessionStore(s.siteId, safeLocalStorage()),
          () => progressStore().activeProfile().id,
          document.documentElement.lang || s.defaultLocale,
        )
      : null;
  return adapter;
}

/** Union of device and account progress, saved on both sides. */
export async function syncNow(): Promise<ProgressData | null> {
  const sync = syncAdapter();
  if (!sync || !(await sync.isSignedIn())) return null;
  const store = progressStore();
  const profileId = store.activeProfile().id;
  const server = await sync.push(store.get(profileId));
  const merged = mergeProgress(store.get(profileId), server);
  store.put(merged, profileId);
  return merged;
}

/** Fire-and-forget sync for lesson pages: never blocks or breaks the lesson. */
export function syncInBackground(onDone?: (p: ProgressData) => void) {
  syncNow()
    .then((p) => p && onDone?.(p))
    .catch(() => {
      /* offline or logged out: the device keeps the progress, next visit retries */
    });
}
