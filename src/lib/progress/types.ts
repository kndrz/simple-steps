/**
 * Progress model (docs/decisions, 001 option B): lessons are always open, progress is kept
 * on the device, with simple named profiles for shared devices. A backend can later sync it
 * through a ProgressSyncAdapter (6-digit email code). Nothing here may hold more than
 * a profile label and finished steps: no email on the device, no names sent anywhere.
 */

export interface Profile {
  id: string;
  /** What the learner typed ("Mama", "Jonas"). Stays on this device. */
  label: string;
  emoji?: string;
  createdAt: string;
}

export interface LessonProgress {
  /** 1-based step numbers the learner has seen. */
  seenSteps: number[];
  /** Steps the learner ticked "I did it" on. Optional: older saved progress has none. */
  doneSteps?: number[];
  /** ISO time the learner reached the end of the lesson. */
  finishedAt?: string;
  updatedAt: string;
}

export interface ProgressData {
  version: 1;
  lessons: Record<string, LessonProgress>;
  updatedAt: string;
}

/** What the pages use. The local store implements it; sync is layered on top. */
export interface ProgressStore {
  listProfiles(): Profile[];
  createProfile(label: string, emoji?: string): Profile;
  /** New name, and a new picture when one is given. */
  renameProfile(id: string, label: string, emoji?: string): void;
  deleteProfile(id: string): void;
  activeProfile(): Profile;
  setActiveProfile(id: string): void;
  get(profileId?: string): ProgressData;
  /**
   * Add progress from elsewhere (the account after a sync, a progress card) to what is stored now:
   * mergeProgress, so nothing already on the device is lost.
   */
  mergeIn(data: ProgressData, profileId?: string): void;
  markStepSeen(lessonId: string, step: number, profileId?: string): void;
  /** The "I did it" tick of one step (false takes the tick away). */
  setStepDone(lessonId: string, step: number, done: boolean, profileId?: string): void;
  markLessonFinished(lessonId: string, profileId?: string): void;
  reset(profileId?: string): void;
  /**
   * "Download my data": one learner (their label, picture and progress), never the other learners
   * of the device (finding 4 of the 2026-12-20 review).
   */
  exportProfile(profileId?: string): { learner: Profile | null; progress: ProgressData };
  /** Another tab deleted progress, removed a learner or picked another one: this page shows an old state. */
  isStale(): boolean;
}

/**
 * Optional backend (features.progressSync). The reference one is a self-hosted PocketBase
 * (server/, pocketbase.ts) with 6-digit email codes. A fork can write its own.
 * A login belongs to one device profile: on a shared computer, Mum's account only ever
 * receives Mum's steps.
 */
export interface ProgressSyncAdapter {
  readonly kind: string;
  isSignedIn(): Promise<boolean>;
  /** Send a 6-digit code to this email (the account is made on first use). */
  requestCode(email: string): Promise<void>;
  /** Check the code; afterwards pull/push work. */
  verifyCode(email: string, code: string): Promise<void>;
  /** Keep the session alive (called on visits). */
  refresh(): Promise<void>;
  pull(): Promise<ProgressData | null>;
  /** Send device progress; the server keeps the union and returns it. */
  push(data: ProgressData): Promise<ProgressData>;
  signOut(): Promise<void>;
  /** GDPR: erase the account and its progress on the server. */
  deleteAccount(): Promise<void>;
  /** GDPR: everything the server holds about this learner. */
  exportAccount(): Promise<unknown>;
  /**
   * Printable card: keep the card's QR text (src/lib/progress/card.ts encodeProgress) under a
   * word code (no account needed).
   */
  saveCard(code: string, card: string): Promise<void>;
  /** What is kept for a word code; card.ts cardFromStore turns it into progress. */
  loadCard(code: string): Promise<unknown>;
}

/**
 * What can go wrong talking to the backend. `reason` is one of the server's reasons
 * (email, format, wrong, tries, expired, wait, too-many, mail-off, send, taken, unknown,
 * progress, too-much) or a client one (network, rate, auth, server).
 */
export class SyncError extends Error {
  constructor(
    readonly reason: string,
    readonly status = 0,
    readonly detail: Record<string, unknown> = {},
  ) {
    super(`sync: ${reason}`);
  }
}

/** Minimal Storage subset, so tests can pass a Map-backed fake. */
export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}
