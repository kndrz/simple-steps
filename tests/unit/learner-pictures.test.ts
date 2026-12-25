/**
 * Learners saved before the pictures were drawings (src/lib/pictures.ts) kept an emoji in the
 * browser's storage: as their picture, and as the "name" of a learner nobody named. Reading the
 * storage turns both into the picture's name once, and writes it back (src/lib/progress/local.ts).
 */
import { describe, expect, it } from 'vitest';
import { LEARNER_PICTURES } from '../../src/lib/pictures';
import { LocalProgressStore, migratePictures } from '../../src/lib/progress/local';
import type { KeyValueStorage, Profile } from '../../src/lib/progress/types';

class MemoryStorage implements KeyValueStorage {
  map = new Map<string, string>();
  getItem = (k: string) => this.map.get(k) ?? null;
  setItem = (k: string, v: string) => void this.map.set(k, v);
  removeItem = (k: string) => void this.map.delete(k);
}

const KEY = 'site:progress:v1';
const at = '2026-12-01T10:00:00.000Z';
/** A pictograph: what an emoji is made of. */
const EMOJI = /\p{Extended_Pictographic}/u;

describe('learner pictures saved as emoji', () => {
  it('become the names of the drawings, and are written back that way', () => {
    const storage = new MemoryStorage();
    storage.setItem(
      KEY,
      JSON.stringify({
        version: 1,
        activeProfileId: 'a',
        profiles: [
          { id: 'a', label: '\u{1F642}', createdAt: at }, // the first learner, never named
          { id: 'b', label: 'Ona', emoji: '\u{1F337}', createdAt: at },
          { id: 'c', label: '\u{1F408}', emoji: '\u{1F408}', createdAt: at }, // no name: the picture stood in
        ],
        progress: { a: { version: 1, lessons: { '02-save-progress': { seenSteps: [1], updatedAt: at } }, updatedAt: at } },
      }),
    );
    const store = new LocalProgressStore('site', storage);
    expect(store.listProfiles().map(({ id, label, emoji }) => ({ id, label, emoji }))).toEqual([
      { id: 'a', label: 'smile', emoji: 'smile' },
      { id: 'b', label: 'Ona', emoji: 'flower' },
      { id: 'c', label: 'cat', emoji: 'cat' },
    ]);
    const saved = storage.getItem(KEY) ?? '';
    expect(saved).not.toMatch(EMOJI);
    // Progress stays where it was.
    expect(JSON.parse(saved).progress.a.lessons['02-save-progress'].seenSteps).toEqual([1]);
  });

  it('a new device stores no emoji either', () => {
    const storage = new MemoryStorage();
    const store = new LocalProgressStore('site', storage);
    store.markStepSeen('01-email', 1);
    store.createProfile('', LEARNER_PICTURES[0]);
    expect(storage.getItem(KEY) ?? '').not.toMatch(EMOJI);
  });

  it('changes nothing in profiles saved today', () => {
    const today: Profile[] = [{ id: 'x', label: 'Jonas', emoji: 'wrench', createdAt: at }];
    expect(migratePictures(today)).toBe(false);
    expect(today[0]).toEqual({ id: 'x', label: 'Jonas', emoji: 'wrench', createdAt: at });
  });
});
