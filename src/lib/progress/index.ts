/**
 * Entry point for pages. Reads the small JSON blob the layout writes into the page
 * (site id + feature flags), so the client bundle never contains config strings.
 */
import { CardCodeCache } from './card-cache';
import { LocalProgressStore, progressKey } from './local';
import { MyDeviceStore, saidDevice } from './my-device';
import { fromAccount, syncPayload } from './merge';
import { PocketBaseSync } from './pocketbase';
import { SessionStore } from './session';
import { factsById, isFinished, useSaidDevice } from './state';
import type { LessonProgress, ProgressData, ProgressStore, ProgressSyncAdapter } from './types';

export type { ProgressData, ProgressStore, ProgressSyncAdapter } from './types';
export { SyncError } from './types';
export { mergeProgress, resumeStep } from './merge';

export interface ClientSettings {
  siteId: string;
  /** The site's default language: what the backend uses when the page says none. */
  defaultLocale: string;
  progressSync: boolean;
  backendUrl: string;
  /** With progressSync: the site's lessons with their steps and tasks (content.ts › walkFor, a JSON text). */
  lessons?: string;
}

export function clientSettings(): ClientSettings {
  const el = document.getElementById('site-settings');
  return JSON.parse(el?.textContent || '{}') as ClientSettings;
}

/**
 * The browser's storage, or null when it is switched off for this site (asking for it throws). A full
 * one is not null: what was saved before is read from it, only a write fails, which each store minds.
 */
function safeStorage(kind: 'localStorage' | 'sessionStorage'): Storage | null {
  try {
    return window[kind];
  } catch {
    return null;
  }
}
const safeLocalStorage = () => safeStorage('localStorage');

let store: ProgressStore | null = null;
const repaints: (() => void)[] = [];

/**
 * Another tab deleted progress, removed a learner or picked another one: this page shows an old
 * state, so it loads again (src/lib/progress/local.ts). Otherwise the page draws itself again
 * with what is stored now (the pages that show progress register how, `onProgressChange`).
 */
function refresh() {
  if (store?.isStale()) location.reload();
  else for (const repaint of repaints) repaint();
}

if (typeof window !== 'undefined') {
  // Another tab of this site changed the storage (the browser tells every other tab).
  window.addEventListener('storage', (event) => {
    if (event.key === null || event.key === progressKey(clientSettings().siteId)) refresh();
  });
  // A page the browser shows again from its back/forward memory: another page may have changed
  // the progress meanwhile.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) refresh();
  });
  // The learner acts on the page: a tab that loaded again by itself records from now on, for its
  // own learner (local.ts › adopt; before it, the visit of a step and the end of a lesson are not
  // written; a learner picked in another tab never takes over this one, local.ts › learnerOf).
  // A screen reader may press with a click alone.
  for (const type of ['pointerdown', 'keydown', 'click'] as const)
    window.addEventListener(type, () => store?.adopt(), { capture: true, passive: true });
}

/** The progress on this device. Every read and change goes to the storage, so other tabs count. */
export function progressStore(): ProgressStore {
  store ??= new LocalProgressStore(
    clientSettings().siteId,
    safeLocalStorage(),
    undefined,
    undefined,
    () => location.reload(),
    safeStorage('sessionStorage'),
  );
  return store;
}

/**
 * Draw again when the progress changed in another tab, or when the browser shows this page again
 * from its back/forward memory.
 */
export function onProgressChange(repaint: () => void) {
  repaints.push(repaint);
}

/** The last word code of each learner (the card page). */
export function cardCodes(): CardCodeCache {
  return new CardCodeCache(clientSettings().siteId, safeLocalStorage());
}

/** The device each learner said they have (src/lib/progress/my-device.ts). */
export function myDevices(): MyDeviceStore {
  return new MyDeviceStore(clientSettings().siteId, safeLocalStorage());
}

// Every screen counts the device the learner said they have (state.ts › useSaidDevice); only in a browser.
// Read once per task: My progress asks for ~350 lessons in one render, and each read parses the whole
// saved progress. A change of device or learner comes in an event of its own, so no render sees an old one.
let said: { hint: ReturnType<typeof saidDevice> } | undefined;
if (typeof navigator !== 'undefined' && typeof document !== 'undefined')
  useSaidDevice(() => {
    if (!said) {
      said = { hint: saidDevice(myDevices().get(progressStore().activeProfile().id)) };
      queueMicrotask(() => {
        said = undefined;
      });
    }
    return said.hint;
  });

const sessions = () => new SessionStore(clientSettings().siteId, safeLocalStorage());

/**
 * What this device keeps about a learner besides their progress: the device they said they have,
 * their login key (sync) and their last word code. All go when the learner's progress or the learner is deleted: a login left
 * behind would bring the deleted progress back with the next sync.
 */
function forgetOnDevice(profileId: string) {
  myDevices().forget(profileId);
  cardCodes().forget(profileId);
  const sync = syncAdapter();
  // Ends the login key on the server too, best effort (it reads the key before this returns).
  if (sync && profileId === progressStore().activeProfile().id) void sync.signOut().catch(() => {});
  sessions().clear(profileId);
}

/**
 * "Delete my progress on this device" (My progress): the active learner's progress, login key and
 * word code. True when they were logged in: the account keeps its copy (the page says so).
 */
export function deleteProgress(): boolean {
  const store = progressStore();
  const id = store.activeProfile().id;
  const wasIn = syncAdapter() !== null && sessions().get(id) !== null;
  store.reset(id);
  forgetOnDevice(id);
  return wasIn;
}

/** Remove a learner ("Who is learning?"): their name, picture, progress, login key and word code. */
export function deleteLearner(profileId: string) {
  forgetOnDevice(profileId);
  progressStore().deleteProfile(profileId);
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
          sessions(),
          () => progressStore().activeProfile().id,
          document.documentElement.lang || s.defaultLocale,
        )
      : null;
  return adapter;
}

/**
 * Sends the device's ticks and finished lessons; what the account has comes back and joins the
 * device's progress (mergeProgress: each tick keeps its later change).
 */
export async function syncNow(): Promise<ProgressData | null> {
  const sync = syncAdapter();
  if (!sync || !(await sync.isSignedIn())) return null;
  const store = progressStore();
  const profileId = store.activeProfile().id;
  // Ticks and finished lessons only (finished by the one rule, state.ts): the steps only seen and
  // the end of a lesson with a task skipped stay on this device.
  const facts = factsById(clientSettings().lessons);
  const finished = (id: string, lesson: LessonProgress) => isFinished(facts, id, lesson);
  const server = await sync.push(syncPayload(store.get(profileId), finished));
  // Added to what is stored now (another tab may have changed it while the request ran).
  store.mergeIn(
    fromAccount(server, finished, (id) => facts.get(id)?.ticks ?? []),
    profileId,
  );
  return store.get(profileId);
}

/** Fire-and-forget sync for lesson pages: never blocks or breaks the lesson. */
export function syncInBackground(onDone?: (p: ProgressData) => void) {
  syncNow()
    .then((p) => p && onDone?.(p))
    .catch(() => {
      /* offline or logged out: the device keeps the progress, next visit retries */
    });
}
