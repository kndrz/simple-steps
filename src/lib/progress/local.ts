import { DEFAULT_PICTURE, isOldEmoji, pictureName } from '../pictures';
import { emptyProgress } from './merge';
import { applyMoves, pendingMoves, STEP_MOVES } from './moves';
import type { KeyValueStorage, Profile, ProgressData, ProgressStore } from './types';

interface DeviceState {
  version: 1;
  activeProfileId: string;
  profiles: Profile[];
  progress: Record<string, ProgressData>;
  /** Ids of the step moves (moves.ts) this device's numbers already follow. Older states have none. */
  moves?: string[];
}

/**
 * Renumber every learner's steps by the step moves this device has not applied yet (moves.ts), and
 * note their ids, so a second read never moves them again. True when something changed.
 */
function migrateMoves(state: DeviceState): boolean {
  const applied = Array.isArray(state.moves) ? state.moves : [];
  const pending = pendingMoves(applied);
  if (!pending.length) return false;
  for (const [id, data] of Object.entries(state.progress ?? {})) state.progress[id] = applyMoves(data, applied);
  state.moves = [...applied, ...pending.map((m) => m.id)];
  return true;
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

/** Keep the device picker small and simple (decision: up to 4 learners per device). */
export const MAX_PROFILES = 4;

const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36);

/**
 * Progress in localStorage, one key per site (siteId from the config), so two forks on the
 * same domain don't mix. If storage is blocked (private mode), it keeps working in memory.
 */
export class LocalProgressStore implements ProgressStore {
  private readonly key: string;
  private memory: DeviceState | null = null;

  constructor(
    siteId: string,
    private readonly storage: KeyValueStorage | null,
    // A learner nobody named yet: their picture's name stands for the name (src/lib/pictures.ts).
    private readonly defaultLabel: string = DEFAULT_PICTURE,
    private readonly now = () => new Date().toISOString(),
  ) {
    this.key = `${siteId}:progress:v1`;
  }

  private load(): DeviceState {
    if (this.memory) return this.memory;
    let state: DeviceState | null = null;
    try {
      const raw = this.storage?.getItem(this.key);
      if (raw) state = JSON.parse(raw) as DeviceState;
    } catch {
      state = null;
    }
    if (state?.version !== 1 || !Array.isArray(state.profiles) || state.profiles.length === 0) {
      const first: Profile = { id: newId(), label: this.defaultLabel, createdAt: this.now() };
      // Started on today's step numbers: no move is ever applied to them.
      state = { version: 1, activeProfileId: first.id, profiles: [first], progress: {}, moves: STEP_MOVES.map((m) => m.id) };
    }
    this.memory = state;
    const pictures = migratePictures(state.profiles);
    if (migrateMoves(state) || pictures) this.save(state);
    return state;
  }

  private save(state: DeviceState) {
    this.memory = state;
    try {
      this.storage?.setItem(this.key, JSON.stringify(state));
    } catch {
      /* storage full or blocked: keep the in-memory copy */
    }
  }

  private pid(profileId?: string) {
    return profileId ?? this.activeProfile().id;
  }

  listProfiles() {
    return structuredClone(this.load().profiles);
  }

  createProfile(label: string, emoji?: string): Profile {
    const state = this.load();
    if (state.profiles.length >= MAX_PROFILES) throw new Error(`at most ${MAX_PROFILES} profiles per device`);
    const profile: Profile = { id: newId(), label: label.trim() || this.defaultLabel, createdAt: this.now() };
    if (emoji) profile.emoji = emoji;
    state.profiles.push(profile);
    this.save(state);
    return structuredClone(profile);
  }

  renameProfile(id: string, label: string, emoji?: string) {
    const state = this.load();
    const p = state.profiles.find((x) => x.id === id);
    if (!p) throw new Error('no such profile');
    p.label = label.trim() || p.label;
    if (emoji) p.emoji = emoji;
    this.save(state);
  }

  deleteProfile(id: string) {
    const state = this.load();
    state.profiles = state.profiles.filter((p) => p.id !== id);
    delete state.progress[id];
    if (state.profiles.length === 0) {
      this.memory = null;
      this.storage?.removeItem(this.key);
      return;
    }
    const first = state.profiles[0];
    if (state.activeProfileId === id && first) state.activeProfileId = first.id;
    this.save(state);
  }

  activeProfile(): Profile {
    const state = this.load();
    const active = state.profiles.find((p) => p.id === state.activeProfileId) ?? state.profiles[0];
    if (!active) throw new Error('no learner on this device'); // load() always makes one
    return structuredClone(active);
  }

  setActiveProfile(id: string) {
    const state = this.load();
    if (!state.profiles.some((p) => p.id === id)) throw new Error('no such profile');
    state.activeProfileId = id;
    this.save(state);
  }

  get(profileId?: string): ProgressData {
    return structuredClone(this.load().progress[this.pid(profileId)] ?? emptyProgress(this.now()));
  }

  put(data: ProgressData, profileId?: string) {
    const state = this.load();
    state.progress[this.pid(profileId)] = structuredClone(data);
    this.save(state);
  }

  markStepSeen(lessonId: string, step: number, profileId?: string) {
    const id = this.pid(profileId);
    const data = this.get(id);
    const now = this.now();
    const lesson = data.lessons[lessonId] ?? { seenSteps: [], updatedAt: now };
    if (!lesson.seenSteps.includes(step)) lesson.seenSteps = [...lesson.seenSteps, step].sort((a, b) => a - b);
    lesson.updatedAt = now;
    data.lessons[lessonId] = lesson;
    data.updatedAt = now;
    this.put(data, id);
  }

  setStepDone(lessonId: string, step: number, done: boolean, profileId?: string) {
    const id = this.pid(profileId);
    const data = this.get(id);
    const now = this.now();
    const lesson = data.lessons[lessonId] ?? { seenSteps: [], updatedAt: now };
    const ticked = new Set(lesson.doneSteps ?? []);
    if (done) ticked.add(step);
    else ticked.delete(step);
    lesson.doneSteps = [...ticked].sort((a, b) => a - b);
    lesson.updatedAt = now;
    data.lessons[lessonId] = lesson;
    data.updatedAt = now;
    this.put(data, id);
  }

  markLessonFinished(lessonId: string, profileId?: string) {
    const id = this.pid(profileId);
    const data = this.get(id);
    const now = this.now();
    const lesson = data.lessons[lessonId] ?? { seenSteps: [], updatedAt: now };
    lesson.finishedAt ??= now;
    lesson.updatedAt = now;
    data.lessons[lessonId] = lesson;
    data.updatedAt = now;
    this.put(data, id);
  }

  reset(profileId?: string) {
    const state = this.load();
    delete state.progress[this.pid(profileId)];
    this.save(state);
  }

  exportAll() {
    return JSON.stringify(this.load(), null, 2);
  }
}
