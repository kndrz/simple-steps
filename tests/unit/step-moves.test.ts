/**
 * Step moves (src/lib/progress/moves.ts): a step inserted into a live lesson renumbers the later
 * ones, so the device's saved numbers move with their steps, once. Lesson 10 got a step at 2 and
 * lesson 12 one at 3 (names and numbers out before AI): a learner who ticked old step 3 must not
 * see the new step ticked.
 */
import { describe, expect, it } from 'vitest';
import { contentLangs, lessonIds, readLesson } from '../../scripts/lib/lessons';
import { LocalProgressStore } from '../../src/lib/progress/local';
import { applyMoves, moveLesson, STEP_MOVES } from '../../src/lib/progress/moves';
import type { KeyValueStorage, LessonProgress, ProgressData } from '../../src/lib/progress/types';

class MemoryStorage implements KeyValueStorage {
  map = new Map<string, string>();
  getItem = (k: string) => this.map.get(k) ?? null;
  setItem = (k: string, v: string) => void this.map.set(k, v);
  removeItem = (k: string) => void this.map.delete(k);
}

const KEY = 'site:progress:v1';
const at = '2026-12-01T10:00:00.000Z';
const lesson = (seenSteps: number[], doneSteps?: number[]): LessonProgress => ({
  seenSteps,
  ...(doneSteps ? { doneSteps } : {}),
  updatedAt: at,
});
const progress = (lessons: Record<string, LessonProgress>): ProgressData => ({ version: 1, lessons, updatedAt: at });

/** A device saved before the moves: no `moves`, numbers as main had them. */
function oldDevice(profiles: Record<string, Record<string, LessonProgress>>) {
  const storage = new MemoryStorage();
  const ids = Object.keys(profiles);
  storage.setItem(
    KEY,
    JSON.stringify({
      version: 1,
      activeProfileId: ids[0],
      profiles: ids.map((id) => ({ id, label: id, emoji: 'cat', createdAt: at })),
      progress: Object.fromEntries(ids.map((id) => [id, progress(profiles[id]!)])),
    }),
  );
  return storage;
}

const oldLessons = () => ({
  '10-client-reply': lesson([1, 2, 3, 4], [1, 2, 3]),
  '12-scam-check': lesson([1, 2, 3, 4], [3, 4]),
  '01-email': lesson([1, 2, 3], [2, 3]),
});

describe('step moves on a device saved before them', () => {
  it('move seen and ticked steps along with their steps; the new steps are not ticked', () => {
    const storage = oldDevice({ a: oldLessons() });
    const lessons = new LocalProgressStore('site', storage).get().lessons;
    expect(lessons['10-client-reply']).toMatchObject({ seenSteps: [1, 3, 4, 5], doneSteps: [1, 3, 4] });
    expect(lessons['12-scam-check']).toMatchObject({ seenSteps: [1, 2, 4, 5], doneSteps: [4, 5] });
    expect(lessons['10-client-reply']?.doneSteps).not.toContain(2);
    expect(lessons['12-scam-check']?.doneSteps).not.toContain(3);
    // Other lessons stay as they were.
    expect(lessons['01-email']).toEqual(lesson([1, 2, 3], [2, 3]));
    // Written back, with the moves noted.
    const saved = JSON.parse(storage.getItem(KEY)!);
    expect(saved.moves).toEqual(STEP_MOVES.map((m) => m.id));
    expect(saved.progress.a.lessons['10-client-reply'].doneSteps).toEqual([1, 3, 4]);
  });

  it('never move twice: a second read changes nothing', () => {
    const storage = oldDevice({ a: oldLessons() });
    new LocalProgressStore('site', storage).get();
    const once = storage.getItem(KEY);
    const lessons = new LocalProgressStore('site', storage).get().lessons;
    expect(storage.getItem(KEY)).toBe(once);
    expect(lessons['10-client-reply']?.doneSteps).toEqual([1, 3, 4]);
    expect(lessons['12-scam-check']?.doneSteps).toEqual([4, 5]);
  });

  it('a device with tick times moves them too', () => {
    const storage = oldDevice({ a: { '10-client-reply': { ...lesson([1, 2], [2]), tickedAt: { 1: at, 2: at } } } });
    const ten = new LocalProgressStore('site', storage).get().lessons['10-client-reply'];
    expect(ten).toMatchObject({ seenSteps: [1, 3], doneSteps: [3], tickedAt: { 1: at, 3: at } });
    expect(ten?.tickedAt).not.toHaveProperty('2');
  });

  it('move every learner on the device', () => {
    const storage = oldDevice({
      a: oldLessons(),
      b: { '10-client-reply': lesson([2, 6], [6]) },
      c: { '12-scam-check': lesson([7], [2, 7]) },
    });
    const store = new LocalProgressStore('site', storage);
    expect(store.get('a').lessons['10-client-reply']?.doneSteps).toEqual([1, 3, 4]);
    expect(store.get('b').lessons['10-client-reply']).toMatchObject({ seenSteps: [3, 7], doneSteps: [7] });
    expect(store.get('c').lessons['12-scam-check']).toMatchObject({ seenSteps: [8], doneSteps: [2, 8] });
  });

  it('keep a lesson without ticks without ticks, and its finish and dates', () => {
    const storage = oldDevice({ a: { '10-client-reply': { seenSteps: [1, 2], finishedAt: at, updatedAt: at } } });
    expect(new LocalProgressStore('site', storage).get().lessons['10-client-reply']).toEqual({
      seenSteps: [1, 3],
      finishedAt: at,
      updatedAt: at,
    });
  });
});

describe('step moves on a device that starts today', () => {
  it('notes every move at once, so a tick on the new step 2 stays on step 2', () => {
    const storage = new MemoryStorage();
    const store = new LocalProgressStore('site', storage);
    store.setStepDone('10-client-reply', 2, true);
    expect(JSON.parse(storage.getItem(KEY)!).moves).toEqual(STEP_MOVES.map((m) => m.id));
    expect(new LocalProgressStore('site', storage).get().lessons['10-client-reply']?.doneSteps).toEqual([2]);
  });

  it('a broken saved state starts over on today’s numbers too', () => {
    const storage = new MemoryStorage();
    storage.setItem(KEY, '{not json');
    const store = new LocalProgressStore('site', storage);
    store.setStepDone('12-scam-check', 3, true);
    expect(new LocalProgressStore('site', storage).get().lessons['12-scam-check']?.doneSteps).toEqual([3]);
  });
});

describe('moving numbers (pure)', () => {
  const move = (inserted: number[], removed?: number[]) => ({ id: 'x', lesson: 'l', inserted, ...(removed ? { removed } : {}) });

  it('inserts: every number from the new step on goes one up; several at once', () => {
    expect(moveLesson(lesson([1, 2, 3], [2]), move([2]))).toEqual(lesson([1, 3, 4], [3]));
    // New 2 and 4: old 1 → 1, old 2 → 3, old 3 → 5.
    expect(moveLesson(lesson([1, 2, 3]), move([2, 4])).seenSteps).toEqual([1, 3, 5]);
  });

  it('removes: the removed step goes, the later ones one down; then inserts', () => {
    expect(moveLesson(lesson([1, 2, 3, 4], [2, 3]), move([], [2]))).toEqual(lesson([1, 2, 3], [2]));
    // Step 4 moved to 2 = removed 4, inserted 2: its own tick is lost, nothing else is wrong.
    expect(moveLesson(lesson([1, 2, 3, 4], [4]), move([2], [4]))).toEqual(lesson([1, 3, 4], []));
  });

  it('moves the time of each tick (a tick taken away too) with its step', () => {
    const later = '2026-12-02T10:00:00.000Z';
    const before: LessonProgress = { ...lesson([1, 2, 3, 4], [3]), tickedAt: { 2: later, 3: at, 4: later } };
    expect(moveLesson(before, move([2], [4])).tickedAt).toEqual({ 3: later, 4: at });
    expect(moveLesson(lesson([1]), move([1])).tickedAt, 'no times stay no times').toBeUndefined();
  });

  it('applies only the moves not applied yet, and only to their lesson', () => {
    const data = progress({ '10-client-reply': lesson([2]), '12-scam-check': lesson([3]), other: lesson([2]) });
    const all = applyMoves(data, []);
    expect(all.lessons).toEqual({ '10-client-reply': lesson([3]), '12-scam-check': lesson([4]), other: lesson([2]) });
    expect(applyMoves(data, ['2026-12-safety-10']).lessons['10-client-reply']).toEqual(lesson([2]));
    expect(
      applyMoves(
        data,
        STEP_MOVES.map((m) => m.id),
      ),
    ).toEqual(data);
    expect(data.lessons['10-client-reply'], 'the input stays as it was').toEqual(lesson([2]));
  });
});

describe('the table of step moves', () => {
  it('ids are unique; positions are whole, ascending and from 1', () => {
    expect(new Set(STEP_MOVES.map((m) => m.id)).size).toBe(STEP_MOVES.length);
    for (const m of STEP_MOVES)
      for (const list of [m.inserted, m.removed ?? []]) {
        expect(
          list.every((n) => Number.isInteger(n) && n >= 1),
          m.id,
        ).toBe(true);
        expect(
          [...list].sort((a, b) => a - b),
          m.id,
        ).toEqual(list);
        expect(new Set(list).size, m.id).toBe(list.length);
      }
  });

  it('every move names a lesson of every content language, and a step it has', () => {
    const langs = contentLangs();
    expect(langs).toContain('en');
    for (const lang of langs)
      for (const m of STEP_MOVES) {
        expect(lessonIds(lang), `${lang}: ${m.id}`).toContain(m.lesson);
        const steps = readLesson(lang, m.lesson).data.steps;
        const count = Array.isArray(steps) ? steps.length : 0;
        for (const p of m.inserted) expect(p, `${lang}/${m.lesson}: ${m.id} inserts step ${p} of ${count}`).toBeLessThanOrEqual(count);
      }
  });
});
