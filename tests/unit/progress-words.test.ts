/**
 * "My progress" counts the ticked tasks, the player counts every step: "Step 4 of 7" next to
 * "Done: 3 of 6" read as a mistake (review round 3). The count line says "Tasks done: 3 of 6", its
 * words are picked in one place (countLine), and in every language they do not use the step word.
 */
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { loadConfig } from '../../src/lib/config';
import { viewFor } from '../../src/lib/progress/devices';
import { countLine, lessonStatus } from '../../src/lib/progress/state';

/** A lesson of 7 steps; steps 2, 3, 4, 5, 6 and 7 are to do (step 1 is to read). */
const ticks = [2, 3, 4, 5, 6, 7];

describe('the count line of a lesson on My progress', () => {
  it('counts ticked tasks over the tasks, never over every step', () => {
    const p = { seenSteps: [1, 2, 3, 4], doneSteps: [2, 3, 4], updatedAt: '' };
    const view = viewFor(p, 7);
    expect(countLine(lessonStatus(p, view, ticks), view)).toEqual({ key: 'progress.ticked', n: 3, total: 6 });
  });

  it('a lesson without tasks counts the steps seen; nothing for a lesson not started or finished', () => {
    const p = { seenSteps: [1, 2], updatedAt: '' };
    const view = viewFor(p, 5);
    expect(countLine(lessonStatus(p, view, []), view)).toEqual({ key: 'progress.stepsSeen', n: 2, total: 5 });
    expect(countLine(lessonStatus(undefined, viewFor(undefined, 5), ticks), viewFor(undefined, 5))).toBeUndefined();
    const all = { seenSteps: [1, 2, 3, 4, 5, 6, 7], doneSteps: ticks, finishedAt: 'x', updatedAt: '' };
    expect(countLine(lessonStatus(all, viewFor(all, 7), ticks), viewFor(all, 7))).toBeUndefined();
  });

  for (const lang of loadConfig().locales) {
    if (!existsSync(`locales/${lang}.json`)) continue;
    it(`${lang}: the tasks line does not use the player's word for a step`, () => {
      const strings = JSON.parse(readFileSync(`locales/${lang}.json`, 'utf8'));
      const ticked: string = strings.progress.ticked;
      expect(ticked).toContain('{n}');
      expect(ticked).toContain('{total}');
      // "Step {n} of {total}" → "step"; Lithuanian "Žingsnis" → "žings" (its other forms share the start).
      const word = (strings.player.stepOf as string).split(/[\s{]/)[0]?.toLocaleLowerCase(lang) ?? '';
      const stem = word.slice(0, 5);
      expect(stem.length, 'player.stepOf starts with the word for a step').toBeGreaterThan(1);
      expect(ticked.toLocaleLowerCase(lang), `progress.ticked must name tasks, not steps (${stem}…)`).not.toContain(stem);
      // It says what it counts: "Tasks done: 3 of 6", not a bare "Done: 3 of 6".
      const before =
        ticked
          .split('{n}')[0]
          ?.split(/\s+/)
          .filter((w) => /\p{L}/u.test(w)) ?? [];
      expect(before.length, `progress.ticked names what it counts before the number: "${ticked}"`).toBeGreaterThanOrEqual(2);
    });
  }
});
