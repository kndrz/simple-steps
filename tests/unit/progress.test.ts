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
    const mum = s.createProfile('Mama', 'flower');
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

  it('a broken record goes alone: the rest of the progress stays, and the learner can delete it', () => {
    const good = { seenSteps: [1, 2], doneSteps: [1], updatedAt: '2026-12-01T00:00:00Z' };
    const lessons = {
      good,
      'no-steps': {},
      nothing: null,
      'steps-a-word': { ...good, seenSteps: 'x' },
      'ticks-a-number': { ...good, doneSteps: 4 },
      'time-a-number': { ...good, updatedAt: 5 },
      'added-a-word': { ...good, added: 'x' },
    };
    const state = {
      version: 1,
      generation: 'g',
      activeProfileId: 'p1',
      profiles: [null, { label: 'nobody' }, { id: 'p1', label: 7, createdAt: '' }, { id: 'p2', label: 'Ben', createdAt: '' }],
      progress: { p1: { version: 1, lessons, updatedAt: '' }, p2: 'gone' },
    };
    const storage = new MemoryStorage();
    storage.setItem('site:progress:v1', JSON.stringify(state));
    const s = new LocalProgressStore('site', storage, '🙂', clock);
    expect(s.listProfiles().map((p) => p.label)).toEqual(['smile', 'Ben']);
    expect(s.get().lessons).toEqual({ good });
    expect(s.get('p2').lessons).toEqual({});
    s.markStepSeen('good', 3);
    expect(s.get().lessons.good?.seenSteps).toEqual([1, 2, 3]);
    s.reset();
    expect(s.get().lessons).toEqual({});
    // No learner left in it, or nothing of the shape: as an empty storage.
    for (const text of ['null', '[]', '{"version":1,"profiles":[7]}', '{"version":1,"profiles":{}}']) {
      storage.setItem('site:progress:v1', text);
      expect(new LocalProgressStore('site', storage, '🙂', clock).get().lessons, text).toEqual({});
    }
  });

  it('says whether this browser keeps the progress: not with its storage off, nor when it is full', () => {
    expect(new LocalProgressStore('site', null, '🙂', clock).isKept()).toBe(false);
    const storage = new MemoryStorage();
    const s = new LocalProgressStore('site', storage, '🙂', clock);
    expect(s.isKept()).toBe(true);
    expect(storage.map.size).toBe(0); // asking leaves nothing behind
    s.markStepSeen('x', 1);
    storage.setItem = () => {
      throw new Error('quota');
    };
    const full = new LocalProgressStore('site', storage, '🙂', clock);
    expect(full.get().lessons.x?.seenSteps).toEqual([1]); // what was saved before is still read
    expect(full.isKept()).toBe(false);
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

  it('notes when each tick changed, a tick taken away too, later than any time it knew for that step', () => {
    let now = '2026-12-20T10:00:00.000Z';
    const s = new LocalProgressStore('site', new MemoryStorage(), '🙂', () => now);
    s.setStepDone('05-ai', 2, true);
    expect(s.get().lessons['05-ai']).toMatchObject({ doneSteps: [2], tickedAt: { 2: now } });
    now = '2026-12-20T11:00:00.000Z';
    s.setStepDone('05-ai', 2, false);
    expect(s.get().lessons['05-ai']).toMatchObject({ doneSteps: [], tickedAt: { 2: now } });
    // Another device's change, synced in, is later than this device's clock (a flat clock battery).
    const synced = emptyProgress(now);
    synced.lessons['05-ai'] = { seenSteps: [], doneSteps: [2], tickedAt: { 2: '2026-12-21T09:00:00.000Z' }, updatedAt: now };
    s.mergeIn(synced);
    s.setStepDone('05-ai', 2, false); // taken away now: it must count as the later change
    expect(s.get().lessons['05-ai']?.tickedAt?.[2]).toBe('2026-12-21T09:00:00.001Z');
    expect(mergeProgress(s.get(), synced).lessons['05-ai']?.doneSteps ?? []).toEqual([]);
  });

  it('renames a profile and changes its picture', () => {
    const s = new LocalProgressStore('site', new MemoryStorage(), '🙂', clock);
    const first = s.activeProfile();
    s.renameProfile(first.id, ' Ona ', 'flower');
    expect(s.activeProfile()).toMatchObject({ label: 'Ona', emoji: 'flower' });
    s.renameProfile(first.id, 'Onute');
    expect(s.activeProfile()).toMatchObject({ label: 'Onute', emoji: 'flower' });
  });

  it('exports only the active learner, never the others on the device', () => {
    const s = new LocalProgressStore('site', new MemoryStorage(), '🙂', clock);
    s.markStepSeen('x', 3);
    const ona = s.createProfile('Ona', 'flower');
    s.setActiveProfile(ona.id);
    s.setStepDone('y', 2, true);
    const out = s.exportProfile();
    expect(out.learner).toMatchObject({ id: ona.id, label: 'Ona' });
    expect(Object.keys(out.progress.lessons)).toEqual(['y']);
    expect(JSON.stringify(out)).not.toContain('🙂');
    expect(Object.keys(s.exportProfile(s.listProfiles()[0]?.id).progress.lessons)).toEqual(['x']);
  });
});

/**
 * Finding 1 of the 2026-12-20 review: two tabs share the storage. An old tab must never write its
 * old copy back over newer progress, nor bring back progress another tab deleted.
 */
describe('two tabs on one device', () => {
  const tabs = () => {
    const storage = new MemoryStorage();
    const stale = { a: 0, b: 0 };
    const a = new LocalProgressStore('site', storage, '🙂', clock, () => stale.a++);
    a.markStepSeen('05-ai', 1); // tab A opens the lesson first
    const b = new LocalProgressStore('site', storage, '🙂', clock, () => stale.b++);
    return { storage, a, b, stale, again: () => new LocalProgressStore('site', storage, '🙂', clock) };
  };

  it('picking the active learner in a fresh tab keeps that learner without invalidating other tabs', () => {
    const storage = new MemoryStorage();
    const other = new LocalProgressStore('site', storage, '🙂', clock);
    const ben = other.createProfile('Ben');
    const ana = other.activeProfile();
    const session = new MemoryStorage();
    const fresh = () => new LocalProgressStore('site', storage, '🙂', clock, () => {}, session);
    fresh().setActiveProfile(ana.id);
    expect(other.isStale()).toBe(false);
    other.setActiveProfile(ben.id);
    const page = fresh();
    page.adopt();
    page.markStepSeen('05-ai', 1);
    expect(other.get(ana.id).lessons['05-ai']?.seenSteps).toEqual([1]);
    expect(other.get(ben.id).lessons).toEqual({});
  });

  it('a tick in an old tab keeps what a newer tab saved', () => {
    const { a, b, again } = tabs();
    b.markStepSeen('01-email', 4);
    b.setStepDone('01-email', 4, true);
    b.markLessonFinished('02-search');
    a.setStepDone('05-ai', 1, true); // the old tab never read those
    const now = again().get().lessons;
    expect(now['01-email']).toMatchObject({ seenSteps: [4], doneSteps: [4] });
    expect(now['02-search']?.finishedAt).toBeTruthy();
    expect(now['05-ai']).toMatchObject({ seenSteps: [1], doneSteps: [1] });
  });

  it('after "Delete my progress" in another tab, the old tab changes nothing and reloads', () => {
    const { a, b, stale, again } = tabs();
    a.markStepSeen('05-ai', 2);
    a.setStepDone('05-ai', 2, true);
    b.reset();
    a.setStepDone('05-ai', 3, true);
    a.markStepSeen('05-ai', 3);
    a.markLessonFinished('05-ai');
    expect(stale.a).toBe(3);
    expect(a.isStale()).toBe(true);
    expect(again().get().lessons).toEqual({});
    // A tab opened after the deletion works as usual.
    const fresh = again();
    fresh.setStepDone('05-ai', 3, true);
    expect(again().get().lessons['05-ai']?.doneSteps).toEqual([3]);
    expect(stale.b).toBe(0);
  });

  it('removing a learner or picking another one makes the old tab reload too', () => {
    const { a, b, stale, again } = tabs();
    const ona = b.createProfile('Ona');
    expect(a.isStale()).toBe(false); // a new learner changes nobody's progress
    b.setActiveProfile(ona.id);
    a.setStepDone('05-ai', 1, true); // would land on Ona's progress
    expect(stale.a).toBe(1);
    expect(again().get().lessons).toEqual({});
    b.setActiveProfile(ona.id); // the same learner again: nothing changes
    const c = again();
    c.deleteProfile(ona.id);
    expect(b.isStale()).toBe(true);
  });

  it('removing the last learner leaves nothing in storage, and an old tab does not write it back', () => {
    const { storage, a, b, stale } = tabs();
    b.deleteProfile(b.activeProfile().id);
    expect(storage.map.size).toBe(0);
    a.markStepSeen('05-ai', 2);
    expect(stale.a).toBe(1);
    expect(storage.map.size).toBe(0);
    b.markStepSeen('01-email', 1); // the tab that removed it starts over
    expect(storage.map.size).toBe(1);
  });

  /**
   * The 2026-12-21 recheck: an end page left open loaded again after "Delete my progress" in another
   * tab and marked its lesson finished again; after "Add a learner" it gave the lesson to the new
   * learner. A page that loads again by itself is held: it writes nothing until the learner acts.
   */
  it('a page that loads again after a deletion or a new learner writes nothing by itself until the learner acts', () => {
    const storage = new MemoryStorage();
    const session = { a: new MemoryStorage(), b: new MemoryStorage() };
    const tabA = () => new LocalProgressStore('site', storage, '🙂', clock, () => {}, session.a);
    const tabB = () => new LocalProgressStore('site', storage, '🙂', clock, () => {}, session.b);
    const a = tabA();
    a.markStepSeen('14-ai', 1);
    a.markLessonFinished('14-ai'); // the end page, left open
    expect(a.isHeld()).toBe(false);
    const b = tabB();
    b.reset(); // "Delete my progress" in the other tab
    const reloaded = tabA(); // the old tab loads again by itself
    expect(reloaded.isHeld()).toBe(true);
    reloaded.markLessonFinished('14-ai');
    reloaded.markStepSeen('14-ai', 3);
    expect(tabB().get().lessons).toEqual({});
    // A learner added and picked in the other tab: the old tab, loaded again, gives them nothing.
    const ona = b.createProfile('Ona');
    b.setActiveProfile(ona.id);
    const again = tabA();
    expect(again.isHeld()).toBe(true);
    again.markLessonFinished('14-ai');
    again.markStepSeen('14-ai', 2);
    expect(tabB().activeProfile().label).toBe('Ona');
    expect(tabB().exportProfile().progress.lessons).toEqual({});
    for (const p of tabB().listProfiles()) expect(tabB().get(p.id).lessons).toEqual({});
    // The learner acts on the page: from then on the tab records as usual, for its own learner.
    again.adopt();
    expect(again.isHeld()).toBe(false);
    again.markStepSeen('14-ai', 2);
    expect(again.activeProfile().id).not.toBe(ona.id);
    expect(tabB().get(again.activeProfile().id).lessons['14-ai']?.seenSteps).toEqual([2]);
    expect(tabB().get(ona.id).lessons).toEqual({});
  });

  /**
   * The second 2026-12-21 recheck: after "Who is learning?" in another tab, any press on the old
   * tab made it work for the other learner, and its next tick went into their progress. A tab
   * keeps its own learner; picking one is for the tab it is done in and for the tabs opened after.
   */
  it('a learner picked in another tab never takes over an open tab: its presses and ticks stay with its learner', () => {
    const storage = new MemoryStorage();
    const session = { a: new MemoryStorage(), b: new MemoryStorage() };
    const tabA = () => new LocalProgressStore('site', storage, '🙂', clock, () => {}, session.a);
    const tabB = () => new LocalProgressStore('site', storage, '🙂', clock, () => {}, session.b);
    const a = tabA();
    a.markStepSeen('05-ai', 1);
    const ana = a.activeProfile();
    const b = tabB();
    const ben = b.createProfile('Ben');
    b.setActiveProfile(ben.id);
    expect(a.isStale()).toBe(true);
    const reloaded = tabA(); // the old tab loads again
    expect(reloaded.activeProfile().id).toBe(ana.id);
    expect(reloaded.get().lessons['05-ai']?.seenSteps).toEqual([1]); // it shows its learner's progress
    reloaded.adopt(); // a press on the page
    reloaded.setStepDone('05-ai', 1, true);
    expect(tabB().get(ben.id).lessons).toEqual({});
    expect(tabB().get(ana.id).lessons['05-ai']?.doneSteps).toEqual([1]);
    expect(tabB().activeProfile().id).toBe(ben.id); // the other tab keeps Ben
    // A tab opened now starts with the learner picked last; picking in the old tab switches only it and new tabs.
    const fresh = new LocalProgressStore('site', storage, '🙂', clock, () => {}, new MemoryStorage());
    expect(fresh.activeProfile().id).toBe(ben.id);
    reloaded.setActiveProfile(ben.id);
    expect(reloaded.activeProfile().id).toBe(ben.id);
    // A tab whose learner was removed goes on with the device's learner, writing nothing by itself.
    tabB().setActiveProfile(ana.id);
    tabA().deleteProfile(ana.id);
    const orphan = tabB();
    expect(orphan.activeProfile().id).toBe(ben.id);
    expect(orphan.isHeld()).toBe(true);
  });

  /** PAGES-10 of the 2026-12-26 review: a tab that only showed progress had no ticket yet, so it followed the pick. */
  it('a tab that has only shown progress keeps its learner when another tab picks someone else', () => {
    const storage = new MemoryStorage();
    const session = { a: new MemoryStorage(), b: new MemoryStorage() };
    const first = new LocalProgressStore('site', storage, '🙂', clock, () => {}, new MemoryStorage());
    first.markStepSeen('05-ai', 1); // Ana's progress, saved in a tab closed since
    const ana = first.activeProfile();
    const tabA = () => new LocalProgressStore('site', storage, '🙂', clock, () => {}, session.a);
    expect(tabA().get().lessons['05-ai']?.seenSteps).toEqual([1]); // My progress opened: only read
    const b = new LocalProgressStore('site', storage, '🙂', clock, () => {}, session.b);
    const ben = b.createProfile('Ben');
    b.setActiveProfile(ben.id);
    const reloaded = tabA(); // the first tab shown again
    expect(reloaded.activeProfile().id).toBe(ana.id);
    reloaded.adopt();
    expect(reloaded.get().lessons['05-ai']?.seenSteps).toEqual([1]); // still Ana's page
  });

  it('a tick is the learner acting; a new tab records as usual, the tab that deleted from the next press on', () => {
    const storage = new MemoryStorage();
    const session = { a: new MemoryStorage(), b: new MemoryStorage() };
    const a = new LocalProgressStore('site', storage, '🙂', clock, () => {}, session.a);
    a.markStepSeen('05-ai', 1);
    const b = new LocalProgressStore('site', storage, '🙂', clock, () => {}, session.b);
    b.reset();
    b.markStepSeen('05-ai', 3); // the browser's Back shows the page behind: it writes nothing by itself
    expect(b.isHeld()).toBe(true);
    b.adopt();
    b.markStepSeen('05-ai', 4); // the learner pressed something: the tab that deleted goes on
    const reloaded = new LocalProgressStore('site', storage, '🙂', clock, () => {}, session.a);
    reloaded.setStepDone('05-ai', 2, true); // ticked by the learner: written, and the tab records again
    expect(reloaded.isHeld()).toBe(false);
    reloaded.markStepSeen('05-ai', 2);
    const fresh = new LocalProgressStore('site', storage, '🙂', clock, () => {}, new MemoryStorage()); // a new tab
    expect(fresh.isHeld()).toBe(false);
    fresh.markStepSeen('05-ai', 5);
    expect(fresh.get().lessons['05-ai']).toMatchObject({ seenSteps: [2, 4, 5], doneSteps: [2] });
  });

  it('the pages behind a deletion bring nothing back; removing another learner leaves the tab as it was', () => {
    const storage = new MemoryStorage();
    const session = new MemoryStorage();
    const page = () => new LocalProgressStore('site', storage, '🙂', clock, () => {}, session); // each page of one tab
    page().markLessonFinished('05-ai');
    const ana = page().activeProfile();
    const ben = page().createProfile('Ben');
    // Another learner goes: this tab works for its own learner as before.
    page().deleteProfile(ben.id);
    expect(page().isHeld()).toBe(false);
    page().markStepSeen('05-ai', 1);
    expect(page().get().lessons['05-ai']?.seenSteps).toEqual([1]);
    // Their own progress goes, then Back: the end page of the lesson loads again.
    page().reset();
    page().markLessonFinished('05-ai');
    expect(page().get().lessons).toEqual({});
    page().adopt();
    page().markLessonFinished('05-ai');
    expect(page().get().lessons['05-ai']?.finishedAt).toBeTruthy();
    // The last learner goes: nothing in the storage, and Back writes nothing either.
    page().deleteProfile(ana.id);
    page().markLessonFinished('05-ai');
    expect(storage.map.size).toBe(0);
    page().adopt();
    page().markStepSeen('05-ai', 1);
    expect(storage.map.size).toBe(1);
  });

  it('after the last learner is removed, an old tab loaded again writes nothing until the learner acts', () => {
    const storage = new MemoryStorage();
    const session = { a: new MemoryStorage(), b: new MemoryStorage() };
    const a = new LocalProgressStore('site', storage, '🙂', clock, () => {}, session.a);
    a.markLessonFinished('14-ai');
    const b = new LocalProgressStore('site', storage, '🙂', clock, () => {}, session.b);
    b.deleteProfile(b.activeProfile().id);
    const reloaded = new LocalProgressStore('site', storage, '🙂', clock, () => {}, session.a);
    reloaded.markLessonFinished('14-ai');
    expect(storage.map.size).toBe(0);
    reloaded.adopt();
    reloaded.markStepSeen('14-ai', 1);
    expect(storage.map.size).toBe(1);
  });

  it('adds a card or the account to what is stored now, never over it', () => {
    const { a, b, again } = tabs();
    b.setStepDone('01-email', 2, true);
    const card = emptyProgress('2026-01-01T00:00:00Z');
    card.lessons['03-pw'] = { seenSteps: [1, 2], updatedAt: '2026-01-01T00:00:00Z' };
    a.mergeIn(card);
    expect(Object.keys(again().get().lessons).sort()).toEqual(['01-email', '03-pw', '05-ai']);
  });

  it('progress saved before generations existed keeps working', () => {
    const storage = new MemoryStorage();
    const old = { version: 1, activeProfileId: 'p1', profiles: [{ id: 'p1', label: 'flower', createdAt: '' }], progress: {} };
    storage.setItem('site:progress:v1', JSON.stringify(old));
    let stale = 0;
    const a = new LocalProgressStore('site', storage, '🙂', clock, () => stale++);
    const b = new LocalProgressStore('site', storage, '🙂', clock);
    a.markStepSeen('x', 1);
    b.markStepSeen('x', 2);
    expect(stale).toBe(0);
    expect(b.get().lessons.x?.seenSteps).toEqual([1, 2]);
    b.reset();
    a.markStepSeen('x', 3);
    expect(stale).toBe(1);
  });

  it('a tab whose storage write failed goes on with its own copy', () => {
    const storage = new MemoryStorage();
    const s = new LocalProgressStore('site', storage, '🙂', clock);
    s.markStepSeen('x', 1);
    storage.setItem = () => {
      throw new Error('quota');
    };
    s.markStepSeen('x', 2);
    s.markStepSeen('x', 3);
    expect(s.get().lessons.x?.seenSteps).toEqual([1, 2, 3]);
    expect(s.isStale()).toBe(false);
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

  it('finished on either side is finished: the steps that came in after the end are a union', () => {
    const at = '2026-01-02T00:00:00Z';
    const side = (l: object) => ({ ...emptyProgress(at), lessons: { x: { seenSteps: [], updatedAt: at, ...l } } });
    const old = side({ finishedAt: at, added: [4, 5] });
    const fresh = side({ finishedAt: '2026-01-03T00:00:00Z', doneSteps: [4], added: [3] });
    expect(mergeProgress(old, fresh).lessons.x).toMatchObject({ finishedAt: at, doneSteps: [4], added: [3, 4, 5] });
    expect(mergeProgress(fresh, old)).toEqual(mergeProgress(old, fresh));
    expect(mergeProgress(side({ seenSteps: [1] }), old).lessons.x).toMatchObject({ finishedAt: at, added: [4, 5] });
    expect(mergeProgress(side({}), side({})).lessons.x).not.toHaveProperty('added');
  });

  it('resumes at the first unseen step', () => {
    expect(resumeStep(undefined, 3)).toBe(1);
    expect(resumeStep({ seenSteps: [1, 2], updatedAt: '' }, 3)).toBe(3);
    expect(resumeStep({ seenSteps: [1, 2, 3], updatedAt: '' }, 3)).toBeNull();
  });
});
