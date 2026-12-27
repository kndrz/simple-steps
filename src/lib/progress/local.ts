import { DEFAULT_PICTURE, isOldEmoji, pictureName } from '../pictures';
import { LOOK_BACK_DAYS } from './look-back';
import { emptyProgress, mergeProgress, tickTime } from './merge';
import { applyMoves, noteAdded, pendingMoves, STEP_MOVES } from './moves';
import type { KeyValueStorage, LessonProgress, Profile, ProgressData, ProgressStore } from './types';

interface DeviceState {
  version: 1;
  /**
   * Changes when a learner's history is deleted, a learner is removed or another learner is
   * picked. A tab opened before such a change reloads instead of writing (see LocalProgressStore).
   * Missing in progress saved before it existed: the next write adds one.
   */
  generation?: string;
  activeProfileId: string;
  profiles: Profile[];
  progress: Record<string, ProgressData>;
  /** Ids of the step moves (moves.ts) this device's numbers already follow. Older states have none. */
  moves?: string[];
}

/**
 * Renumber every learner's steps by the step moves this device has not applied yet (moves.ts), and
 * note their ids, so a second read never moves them again. First the moves it applied before devices
 * noted what came into a finished lesson (noteAdded). True when something changed.
 */
function migrateMoves(state: DeviceState): boolean {
  const applied = Array.isArray(state.moves) ? state.moves : [];
  const pending = pendingMoves(applied);
  let changed = pending.length > 0;
  for (const [id, data] of Object.entries(state.progress ?? {})) {
    const noted = noteAdded(data, applied);
    changed ||= noted !== data;
    state.progress[id] = pending.length ? applyMoves(noted, applied) : noted;
  }
  if (pending.length) state.moves = [...applied, ...pending.map((m) => m.id)];
  return changed;
}

/**
 * Learners saved before the pictures were drawings stored an emoji: as the picture (`emoji`), and
 * as the label of a learner without a name (a smiling face for the first one). Both become the
 * picture's name ("flower"), as a learner saved today has them. True when something changed.
 */
export function migratePictures(profiles: Profile[]): boolean {
  let changed = false;
  for (const p of profiles) {
    if (p.emoji && isOldEmoji(p.emoji)) {
      p.emoji = pictureName(p.emoji);
      changed = true;
    }
    if (isOldEmoji(p.label)) {
      p.label = pictureName(p.label);
      p.emoji ??= p.label;
      changed = true;
    }
  }
  return changed;
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/**
 * What was stored, as the pages can trust it, or null when no learner is in it. A learner or a lesson
 * whose record is broken (a write cut off, a hand in the browser's tools) goes alone: one bad field
 * stopped every page's script, "Delete my progress" too, and the learner had no way out of it.
 */
function sound(stored: unknown): DeviceState | null {
  if (!isRecord(stored) || stored.version !== 1 || !Array.isArray(stored.profiles)) return null;
  const profiles = stored.profiles
    .filter((p): p is Profile => isRecord(p) && typeof p.id === 'string' && p.id !== '')
    .map((p) => (typeof p.label === 'string' ? p : { ...p, label: DEFAULT_PICTURE }));
  if (profiles.length === 0) return null;
  const progress: Record<string, ProgressData> = {};
  for (const [id, data] of Object.entries(isRecord(stored.progress) ? stored.progress : {})) {
    if (!isRecord(data) || !isRecord(data.lessons)) continue;
    const lessons = Object.entries(data.lessons).filter(
      ([, l]) =>
        isRecord(l) &&
        Array.isArray(l.seenSteps) &&
        Array.isArray(l.doneSteps ?? []) &&
        Array.isArray(l.added ?? []) &&
        typeof (l.updatedAt ?? '') === 'string',
    );
    progress[id] = { ...data, lessons: Object.fromEntries(lessons) } as ProgressData;
  }
  return { ...(stored as unknown as DeviceState), profiles, progress };
}

/** The storage key of a site's progress (one per site, so two forks on one domain don't mix). */
export const progressKey = (siteId: string) => `${siteId}:progress:v1`;

/**
 * The key of a tab's ticket in its own session storage (one per tab, kept when the page loads
 * again and when the browser brings the tab back after a restart): the generation and the learner
 * this tab last worked for.
 */
export const tabKey = (siteId: string) => `${siteId}:progress:tab`;

/** A tab's ticket: the device's generation it last saw and the learner it works for. */
interface Ticket {
  generation: string;
  learner: string;
}
const ticketText = (t: Ticket) => `${t.generation} ${t.learner}`;
function parseTicket(text: string | null): Ticket | null {
  const m = text?.match(/^(\S*) (\S+)$/);
  return m ? { generation: m[1] ?? '', learner: m[2] ?? '' } : null;
}

/**
 * What a change is. `passive`: written by the page itself when it opens (the visit of a step, the end
 * of a lesson), so dropped while the tab is held. `action`: the learner did it (a tick, a learner
 * picked, progress deleted), so the tab works for what is stored now. `merge`: progress from
 * elsewhere (the account, a card), added to what is stored now.
 */
type ChangeKind = 'passive' | 'action' | 'merge';

/** Keep the device picker small and simple (decision: up to 4 learners per device). */
export const MAX_PROFILES = 4;

const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36);

/**
 * Progress in localStorage, one key per site (siteId from the config), so two forks on the
 * same domain don't mix. If storage is blocked (private mode), it keeps working in memory.
 *
 * Several tabs of the site share the storage, and an old tab must never undo what a newer one
 * did (finding 1 of the 2026-12-20 review: a tick in an old tab erased newer progress, and after
 * "Delete my progress" in another tab it brought the deleted history back). So:
 *  - every read and every change reads the storage again; a change applies only itself to what is
 *    stored now (a tick adds one tick), never a copy kept from earlier;
 *  - deleting progress, removing a learner and picking another learner give the device a new
 *    `generation`. A tab that saw an older one changes nothing: it calls `onStale` (the site
 *    reloads the page, src/lib/progress/index.ts, which also does so on the browser's storage
 *    event), so it shows what is true now;
 *  - a page that loads again that way records nothing by itself (the 2026-12-21 recheck: the end
 *    page of an old tab, loaded again after "Delete my progress", marked the lesson finished again,
 *    and after "Add a learner" gave it to the new learner). Each tab keeps a ticket in its own
 *    session storage: the generation and the learner it last worked for. A tab whose ticket is not
 *    what is stored now is `held`: the visit of a step and the end of a lesson are not written until
 *    the learner acts on the page (`adopt`, on a press or a key, index.ts; a tick does it too). A
 *    browser that brings back an old tab after a restart is held the same way, and so is the tab that
 *    deleted (`hold`): the browser's Back leads from there to the pages of what is gone;
 *  - each tab works for its own learner, the one its ticket names (learnerOf): a learner picked in
 *    another tab never takes over an open tab, so nothing it writes, a press included, goes to
 *    another learner (the second 2026-12-21 recheck). A new tab starts with the device's learner,
 *    the one picked last; a tab whose learner was removed goes on with it too.
 */
export class LocalProgressStore implements ProgressStore {
  private readonly key: string;
  private readonly tabKey: string;
  /** This tab's own copy: used when there is no storage, or after a write to it failed. */
  private memory: DeviceState | null = null;
  /** The first learner, before anything is saved (nothing is written until there is progress). */
  private draft: DeviceState | null = null;
  /** The generation this tab last saw; undefined while it has seen no saved one. */
  private known: string | undefined;
  private started = false;

  constructor(
    siteId: string,
    private readonly storage: KeyValueStorage | null,
    // A learner nobody named yet: their picture's name stands for the name (src/lib/pictures.ts).
    private readonly defaultLabel: string = DEFAULT_PICTURE,
    private readonly now = () => new Date().toISOString(),
    /** Called instead of a change when another tab deleted progress or changed the learner. */
    private readonly onStale: () => void = () => {},
    /** This tab's own storage (sessionStorage) for its ticket; without it no tab is ever held. */
    private readonly tab: KeyValueStorage | null = null,
  ) {
    this.key = progressKey(siteId);
    this.tabKey = tabKey(siteId);
  }

  /** This tab's ticket, or null when it has none yet (a new tab) or no session storage. */
  private ticket(): Ticket | null {
    if (this.memory) return null;
    try {
      return parseTicket(this.tab?.getItem(this.tabKey) ?? null);
    } catch {
      return null;
    }
  }

  /**
   * The tab now works for `learner` with the progress of `state` as it is stored now (null:
   * nothing is stored, the tab starts afresh).
   */
  private keepTicket(state: DeviceState | null, learner?: string) {
    try {
      if (state) this.tab?.setItem(this.tabKey, ticketText({ generation: state.generation ?? '', learner: learner ?? this.pid(state) }));
      else this.tab?.removeItem(this.tabKey);
    } catch {
      /* no session storage: the tab is never held and follows the device's learner */
    }
  }

  /**
   * The learner this tab works for: the one its ticket names while that learner is on the device,
   * else the device's learner (a new tab, or the tab's learner was removed). A learner picked in
   * another tab never takes over this one (the 2026-12-21 recheck: after "Who is learning?" in
   * another tab, a tick in the old tab went to the other learner): picking is for the tab it is
   * done in, and for the tabs opened after it.
   */
  private learnerOf(state: DeviceState): string {
    const mine = this.ticket()?.learner;
    if (mine && state.profiles.some((p) => p.id === mine)) return mine;
    return (state.profiles.find((p) => p.id === state.activeProfileId) ?? state.profiles[0])?.id ?? '';
  }

  /**
   * Held: this tab worked with progress that has since been deleted, or a learner list that has
   * changed (its ticket's generation is not what is stored now). The page loaded without the
   * learner asking for it; it writes nothing by itself until the learner acts (adopt).
   */
  isHeld(): boolean {
    if (this.memory || !this.tab) return false;
    const mine = this.ticket();
    if (mine === null) return false;
    const saved = this.read();
    return !saved || (saved.generation ?? '') !== mine.generation;
  }

  /** The learner acted on this page: from now on the tab works with the progress stored now, for its own learner. */
  adopt() {
    if (this.isHeld()) this.keepTicket(this.read());
  }

  /**
   * This tab just deleted the progress of the learner it works for: held as the other tabs are. The
   * page behind it, which the browser's Back shows next, wrote its lesson again ("Done. Your progress
   * is deleted.", then the lesson just finished stood in the list once more). A press on a page lets
   * it go on (adopt).
   */
  private hold(learner: string) {
    try {
      this.tab?.setItem(this.tabKey, ticketText({ generation: '', learner }));
    } catch {
      /* no session storage: no tab is ever held */
    }
  }

  /** What is saved now (this tab's copy without storage), or null when nothing valid is. */
  private read(): DeviceState | null {
    if (this.memory) return this.memory;
    try {
      return sound(JSON.parse(this.storage?.getItem(this.key) ?? 'null'));
    } catch {
      return null;
    }
  }

  private load(): DeviceState {
    const saved = this.read();
    if (saved) this.draft = null;
    else if (!this.draft) {
      const first: Profile = { id: newId(), label: this.defaultLabel, createdAt: this.now() };
      // Started on today's step numbers: no move is ever applied to them.
      this.draft = { version: 1, activeProfileId: first.id, profiles: [first], progress: {}, moves: STEP_MOVES.map((m) => m.id) };
    }
    const state = saved ?? (this.draft as DeviceState);
    if (!this.started) {
      this.started = true;
      this.known = saved?.generation;
    }
    const pictures = migratePictures(state.profiles);
    // Each read renumbers the stored copy afresh, so a stale tab that must not write never moves twice.
    if ((migrateMoves(state) || pictures) && saved && !this.stale(saved)) this.write(state);
    // A tab that only shows progress keeps its learner too: picking another learner in another tab
    // never turns this page (and its "Delete my progress") into that learner's.
    if (saved && !this.memory && !this.ticket()) this.keepTicket(this.read() ?? state);
    return state;
  }

  /** True when another tab deleted progress, removed a learner or picked another one since this tab looked. */
  private stale(current: DeviceState | null): boolean {
    if (this.memory || this.known === undefined) return false;
    return current?.generation !== this.known;
  }

  /** Another tab changed the device's learner or deleted progress: this page shows an old state. */
  isStale(): boolean {
    if (!this.started) return false;
    return this.stale(this.read());
  }

  /**
   * Does this browser keep what the learner does? Not with its storage switched off or full: a page
   * then works with its own copy, and the next page starts without it. A full one still reads, so
   * only a write tells.
   */
  isKept(): boolean {
    if (this.memory || !this.storage) return false;
    const probe = `${this.key}:probe`;
    try {
      this.storage.setItem(probe, '1');
      this.storage.removeItem(probe);
      return true;
    } catch {
      return false;
    }
  }

  private write(state: DeviceState) {
    state.generation ??= newId();
    this.known = state.generation;
    if (this.memory || !this.storage) {
      this.memory = state;
      return;
    }
    try {
      this.storage.setItem(this.key, JSON.stringify(state));
    } catch {
      this.memory = state; // storage full or blocked: this tab goes on with its own copy
    }
  }

  /**
   * One change, applied to what is stored now. `renew`: the change deletes or switches learners,
   * so other tabs must reload. Nothing is changed when this tab is stale (onStale is called), and
   * nothing the page writes by itself while the tab is held (ChangeKind).
   */
  private change<T>(apply: (state: DeviceState) => T, kind: ChangeKind, renew = false, learner?: string): T | undefined {
    const state = this.load();
    if (this.isStale()) {
      this.onStale();
      return undefined;
    }
    const held = this.isHeld();
    if (held && kind === 'passive') return undefined;
    // The tab's learner before the change (a learner it removes is not on the list after it).
    const mine = learner ?? this.learnerOf(state);
    const result = apply(state);
    if (renew) state.generation = newId();
    this.write(state);
    // The tab works for what it just wrote; a held tab only once the learner acts.
    if (!held || kind === 'action') this.keepTicket(state, state.profiles.some((p) => p.id === mine) ? mine : undefined);
    return result;
  }

  /** The learner a change or a read is for: the one named, else this tab's learner (learnerOf). */
  private pid(state: DeviceState, profileId?: string) {
    return profileId ?? this.learnerOf(state);
  }

  listProfiles() {
    return structuredClone(this.load().profiles);
  }

  createProfile(label: string, emoji?: string): Profile {
    if (this.load().profiles.length >= MAX_PROFILES) throw new Error(`at most ${MAX_PROFILES} profiles per device`);
    const profile: Profile = { id: newId(), label: label.trim() || this.defaultLabel, createdAt: this.now() };
    if (emoji) profile.emoji = emoji;
    this.change((state) => {
      state.profiles.push(profile);
    }, 'action');
    return structuredClone(profile);
  }

  renameProfile(id: string, label: string, emoji?: string) {
    if (!this.load().profiles.some((x) => x.id === id)) throw new Error('no such profile');
    this.change((state) => {
      const p = state.profiles.find((x) => x.id === id);
      if (!p) return;
      p.label = label.trim() || p.label;
      if (emoji) p.emoji = emoji;
    }, 'action');
  }

  deleteProfile(id: string) {
    const own = this.learnerOf(this.load()) === id;
    const last = this.change(
      (state) => {
        state.profiles = state.profiles.filter((p) => p.id !== id);
        delete state.progress[id];
        const first = state.profiles[0];
        if (state.activeProfileId === id && first) state.activeProfileId = first.id;
        return state.profiles.length === 0;
      },
      'action',
      true,
    );
    if (last === undefined) return; // an old tab: nothing changed
    if (last) {
      // The last learner is gone: nothing of them stays in the storage.
      this.memory = null;
      this.draft = null;
      this.known = undefined;
      this.storage?.removeItem(this.key);
    }
    if (own) this.hold(id);
  }

  /** The learner of this tab (learnerOf): the device's learner, unless this tab works for another one. */
  activeProfile(): Profile {
    const state = this.load();
    const id = this.learnerOf(state);
    const active = state.profiles.find((p) => p.id === id) ?? state.profiles[0];
    if (!active) throw new Error('no learner on this device'); // load() always makes one
    return structuredClone(active);
  }

  /**
   * The learner this tab works for, written down first when nothing is stored yet: a value kept
   * beside the progress for that learner (the device they said they have, my-device.ts) then
   * points at a learner who stays, not at one made up afresh on every page.
   */
  keepLearner(): string {
    if (!this.read()) this.change(() => {}, 'action');
    return this.activeProfile().id;
  }

  /** This tab works for `id` from now on, and so does every tab opened after it. */
  setActiveProfile(id: string) {
    const state = this.load();
    if (!state.profiles.some((p) => p.id === id)) throw new Error('no such profile');
    if (state.activeProfileId === id && this.learnerOf(state) === id) return this.keepTicket(state, id);
    this.change(
      (s) => {
        s.activeProfileId = id;
      },
      'action',
      state.activeProfileId !== id,
      id,
    );
  }

  get(profileId?: string): ProgressData {
    const state = this.load();
    return structuredClone(state.progress[this.pid(state, profileId)] ?? emptyProgress(this.now()));
  }

  mergeIn(data: ProgressData, profileId?: string) {
    this.change((state) => {
      const id = this.pid(state, profileId);
      if (!state.profiles.some((p) => p.id === id)) return; // removed meanwhile: nothing to add to
      const before = state.progress[id];
      state.progress[id] = before ? mergeProgress(before, data) : structuredClone(data);
    }, 'merge');
  }

  /** Change one lesson of one learner, as it is stored now. */
  private lesson(lessonId: string, profileId: string | undefined, kind: ChangeKind, apply: (lesson: LessonProgress, now: string) => void) {
    this.change((state) => {
      const id = this.pid(state, profileId);
      if (!state.profiles.some((p) => p.id === id)) return;
      const now = this.now();
      const data = state.progress[id] ?? emptyProgress(now);
      const lesson = data.lessons[lessonId] ?? { seenSteps: [], updatedAt: now };
      apply(lesson, now);
      lesson.updatedAt = now;
      data.lessons[lessonId] = lesson;
      data.updatedAt = now;
      state.progress[id] = data;
    }, kind);
  }

  markStepSeen(lessonId: string, step: number, profileId?: string) {
    this.lesson(lessonId, profileId, 'passive', (lesson) => {
      if (!lesson.seenSteps.includes(step)) lesson.seenSteps = [...lesson.seenSteps, step].sort((a, b) => a - b);
    });
  }

  setStepDone(lessonId: string, step: number, done: boolean, profileId?: string) {
    this.lesson(lessonId, profileId, 'action', (lesson, now) => {
      const ticked = new Set(lesson.doneSteps ?? []);
      if (ticked.has(step) === done) return;
      if (done) ticked.add(step);
      else ticked.delete(step);
      lesson.doneSteps = [...ticked].sort((a, b) => a - b);
      // When it changed, so a sync keeps the later change of this tick (src/lib/progress/merge.ts).
      lesson.tickedAt = { ...lesson.tickedAt, [step]: tickTime(now, lesson.tickedAt?.[step]) };
    });
  }

  markLessonFinished(lessonId: string, profileId?: string) {
    this.lesson(lessonId, profileId, 'passive', (lesson, now) => {
      lesson.finishedAt ??= now;
    });
  }

  /**
   * Look back `count` at a lesson was opened (look-back.ts). The learner pressed the link, so it is
   * written in a held tab too. Only a higher count than the one stored is kept: a second press, or an
   * old tab that still showed the link, changes nothing. `updatedAt` stays: a look back is no change to
   * the lesson (it must not become the lesson to continue, nor give an old tick a newer time in sync).
   */
  markLookBack(lessonId: string, count: number, profileId?: string) {
    if (!Number.isInteger(count) || count < 1 || count > LOOK_BACK_DAYS.length) return;
    this.change((state) => {
      const lesson = state.progress[this.pid(state, profileId)]?.lessons[lessonId];
      if (!lesson?.finishedAt || (lesson.lookBack?.count ?? 0) >= count) return;
      lesson.lookBack = { count, at: this.now() };
    }, 'action');
  }

  reset(profileId?: string) {
    const own = this.learnerOf(this.load());
    const id = profileId ?? own;
    const done = this.change((state) => delete state.progress[id], 'action', true);
    if (done && id === own) this.hold(id);
  }

  exportProfile(profileId?: string) {
    const state = this.load();
    const id = this.pid(state, profileId);
    const learner = state.profiles.find((p) => p.id === id);
    return structuredClone({ learner: learner ?? null, progress: state.progress[id] ?? emptyProgress(this.now()) });
  }
}
