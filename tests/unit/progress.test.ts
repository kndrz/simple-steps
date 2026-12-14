import { describe, expect, it } from 'vitest';
import { LocalProgressStore, MAX_PROFILES } from '../../src/lib/progress/local';
import { emptyProgress, mergeProgress, resumeStep } from '../../src/lib/progress/merge';
import type { KeyValueStorage } from '../../src/lib/progress/types';

class MemoryStorage implements KeyValueStorage {
  map = new Map<string, string>();
  getItem = (k: string) => this.map.get(k) ?? null;
  setItem = (k: string, v: string) => void this.map.set(k, v);
  removeItem = (k: string) => void this.map.delete(k);
}

let tick = 0;
const clock = () => new Date(Date.UTC(2026, 11, 13, 12, 0, tick++)).toISOString();

describe('local progress store', () => {
  it('starts with one profile and remembers seen steps across reloads', () => {
    const storage = new MemoryStorage();
    const a = new LocalProgressStore('site', storage, '🙂', clock);
    expect(a.listProfiles()).toHaveLength(1);
    a.markStepSeen('01-email', 2);
    a.markStepSeen('01-email', 1);
    a.markStepSeen('01-email', 2);
    const b = new LocalProgressStore('site', storage, '🙂', clock);
    expect(b.get().lessons['01-email']?.seenSteps).toEqual([1, 2]);
  });

  it('keeps profiles apart and caps them', () => {
    const s = new LocalProgressStore('site', new MemoryStorage(), '🙂', clock);
    const mum = s.createProfile('Mama', '🌷');
    s.markStepSeen('00-how-to-use', 1);
    s.setActiveProfile(mum.id);
    expect(s.get().lessons).toEqual({});
    s.markLessonFinished('00-how-to-use');
    expect(s.get().lessons['00-how-to-use']?.finishedAt).toBeTruthy();
    while (s.listProfiles().length < MAX_PROFILES) s.createProfile('x');
    expect(() => s.createProfile('one too many')).toThrow();
    s.deleteProfile(mum.id);
    expect(s.listProfiles().some((p) => p.id === mum.id)).toBe(false);
  });

  it('namespaces storage by site id (two forks on one domain)', () => {
    const storage = new MemoryStorage();
    new LocalProgressStore('site-a', storage, '🙂', clock).markStepSeen('x', 1);
    expect(new LocalProgressStore('site-b', storage, '🙂', clock).get().lessons).toEqual({});
  });

  it('works without storage and survives corrupt data', () => {
    const none = new LocalProgressStore('site', null, '🙂', clock);
    none.markStepSeen('x', 1);
    expect(none.get().lessons.x?.seenSteps).toEqual([1]);
    const bad = new MemoryStorage();
    bad.setItem('site:progress:v1', '{not json');
    expect(new LocalProgressStore('site', bad, '🙂', clock).listProfiles()).toHaveLength(1);
  });

  it('remembers the "I did it" tick of a step, and lets it be taken away', () => {
    const storage = new MemoryStorage();
    const s = new LocalProgressStore('site', storage, '🙂', clock);
    s.setStepDone('01-email', 3, true);
    s.setStepDone('01-email', 1, true);
    s.setStepDone('01-email', 3, true);
    expect(new LocalProgressStore('site', storage, '🙂', clock).get().lessons['01-email']?.doneSteps).toEqual([1, 3]);
    s.setStepDone('01-email', 3, false);
    expect(s.get().lessons['01-email']?.doneSteps).toEqual([1]);
  });

  it('renames a profile and changes its picture', () => {
    const s = new LocalProgressStore('site', new MemoryStorage(), '🙂', clock);
    const first = s.activeProfile();
    s.renameProfile(first.id, ' Ona ', '🌷');
    expect(s.activeProfile()).toMatchObject({ label: 'Ona', emoji: '🌷' });
    s.renameProfile(first.id, 'Onute');
    expect(s.activeProfile()).toMatchObject({ label: 'Onute', emoji: '🌷' });
  });

  it('exports everything as JSON', () => {
    const s = new LocalProgressStore('site', new MemoryStorage(), '🙂', clock);
    s.markStepSeen('x', 3);
    expect(JSON.parse(s.exportAll()).version).toBe(1);
  });
});

describe('merge + resume', () => {
  it('merges device and server progress without losing steps', () => {
    const a = emptyProgress('2026-01-01T00:00:00Z');
    a.lessons.x = { seenSteps: [1, 2], doneSteps: [1], updatedAt: '2026-01-02T00:00:00Z' };
    const b = emptyProgress('2026-01-03T00:00:00Z');
    b.lessons.x = { seenSteps: [2, 3], doneSteps: [2], finishedAt: '2026-01-03T00:00:00Z', updatedAt: '2026-01-03T00:00:00Z' };
    b.lessons.y = { seenSteps: [1], updatedAt: '2026-01-03T00:00:00Z' };
    const m = mergeProgress(a, b);
    expect(m.lessons.x?.seenSteps).toEqual([1, 2, 3]);
    expect(m.lessons.x?.doneSteps).toEqual([1, 2]);
    expect(m.lessons.y?.doneSteps).toBeUndefined();
    expect(m.lessons.x?.finishedAt).toBe('2026-01-03T00:00:00Z');
    expect(m.lessons.y?.seenSteps).toEqual([1]);
    expect(m.updatedAt).toBe('2026-01-03T00:00:00Z');
    expect(mergeProgress(b, a)).toEqual(m);
  });

  it('resumes at the first unseen step', () => {
    expect(resumeStep(undefined, 3)).toBe(1);
    expect(resumeStep({ seenSteps: [1, 2], updatedAt: '' }, 3)).toBe(3);
    expect(resumeStep({ seenSteps: [1, 2, 3], updatedAt: '' }, 3)).toBeNull();
  });
});
