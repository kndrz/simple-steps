/**
 * Progress model (docs/decisions, 001 option B): lessons are always open, progress is kept
 * on the device, with simple named profiles for shared devices. A backend can sync the ticks and
 * finished lessons through a ProgressSyncAdapter (6-digit email code). Nothing here may hold more
 * than a profile label and the steps seen, ticked and finished: no email on the device, no names
 * sent anywhere, the steps only seen never leave it.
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
  /**
   * When each tick last changed (step → ISO time): a step here and not in doneSteps had its tick
   * taken away then. A sync keeps the later change per step (mergeProgress; council 2026-12-20).
   * Ticks saved before it existed have no time.
   */
  tickedAt?: Record<string, string>;
  /** ISO time the learner reached the end of the lesson. */
  finishedAt?: string;
  /**
   * Steps that came into the lesson after the learner reached its end (moves.ts › moveLesson), by
   * today's numbers: a finished lesson stays finished when we rewrite it, whatever it asks for now
   * (state.ts › lessonStatus), and says "Updated" until these steps were opened. On this device
   * only: never sent, and a printed card says it in its own way (card.ts).
   */
  added?: number[];
  /**
   * The quick look backs at this lesson's questions (look-back.ts › dueLookBack): how many were
   * opened (1 to 3) and when the last one was. On this device only: never in the sync payload, on a
   * printed card or under a word code; it does not change `updatedAt`. Older saved progress has none.
   */
  lookBack?: LookBack;
  updatedAt: string;
}

/** How many look backs a lesson had (1 to 3) and when the last one was opened (ISO time). */
export interface LookBack {
  count: number;
  at: string;
}

export interface ProgressData {
  version: 1;
  lessons: Record<string, LessonProgress>;
  updatedAt: string;
}

/**
 * What sync sends (finding 14 of the 2026-12-20 review): explicit completions only, the "I did it"
 * ticks (with the time each changed, a tick taken away too) and the lessons finished (every task
 * done, state.ts). The steps only seen and the end of a lesson with a task skipped stay on the device.
 */
export interface SyncProgress {
  version: 1;
  /** The step numbering of these ticks: STEP_MOVES.length (moves.ts). The server refuses another one (409 "revision"). */
  moves: number;
  lessons: Record<string, { doneSteps: number[]; tickedAt: Record<string, string>; finishedAt?: string }>;
}

/** What the pages use. The local store implements it; sync is layered on top. */
export interface ProgressStore {
  listProfiles(): Profile[];
  createProfile(label: string, emoji?: string): Profile;
  /** New name, and a new picture when one is given. */
  renameProfile(id: string, label: string, emoji?: string): void;
  deleteProfile(id: string): void;
  activeProfile(): Profile;
  /** The active learner's id, with the learner written down first when nothing is stored yet. */
  keepLearner(): string;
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
  /**
   * The learner opened look back number `count` (1 to 3) of a lesson they reached the end of: kept
   * with the time now, unless that one or a later one is stored already (another tab, a second press).
   */
  markLookBack(lessonId: string, count: number, profileId?: string): void;
  reset(profileId?: string): void;
  /**
   * "Download my data": one learner (their label, picture and progress), never the other learners
   * of the device (finding 4 of the 2026-12-20 review).
   */
  exportProfile(profileId?: string): { learner: Profile | null; progress: ProgressData };
  /** False when this browser keeps nothing (its storage switched off or full): never say "saved" then. */
  isKept(): boolean;
  /** Another tab deleted progress, removed a learner or picked another one: this page shows an old state. */
  isStale(): boolean;
  /**
   * This tab last worked for another learner or before progress was deleted (it loaded again by
   * itself, or the browser brought it back): the page records nothing by itself until the learner
   * acts on it (local.ts).
   */
  isHeld(): boolean;
  /** The learner acted on the page (a press, a key): the tab works for the learner of now. */
  adopt(): void;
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
  /**
   * Send the device's ticks and finished lessons (syncPayload: never the steps only seen); the
   * server keeps the later change of each tick and returns the account's ticks and finished lessons.
   */
  push(data: SyncProgress): Promise<ProgressData>;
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
