/**
 * Step moves (src/lib/progress/moves.ts) keep their order for good. A device remembers the ids of
 * the rows it applied, and a printed card names how many rows it follows (its revision, the "m44" of
 * "v4~m44~…", card.ts), so a row that has shipped never moves, changes or goes, and nothing is put
 * in front of it. When two branches each added rows, a merge can quietly put one branch's rows
 * before the other's (2026-12-24: #112's lesson 33 and 35 rows and batch 5's six). Every card
 * printed in between would then read its step numbers through the wrong rows.
 *
 * SHIPPED is every row as it stands, one line each, in order: id, lesson, steps that went out (-),
 * steps that came in (+) and copied ticks (=from>to). A new row goes at the END of STEP_MOVES, and
 * its line at the END of SHIPPED. A row without its line yet still passes: two pull requests that
 * each add a row may merge in either order (main does not ask a branch to be up to date first), and
 * a failure here would then stop every pull request after them. Merging main into a branch with new
 * rows: main's rows and lines stay where they are, and the branch's come after them. A fork that
 * deletes a row before its first deploy (moves.ts) deletes its line here too. This file can
 * only compare the rows with its own list, which a merge may have put in the wrong order as well:
 * on a pull request, CI also compares them with main's own (scripts/step-moves-order.ts).
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { firstMoved, movesRows } from '../../scripts/step-moves-order';
import { STEP_MOVES, type StepMove } from '../../src/lib/progress/moves';

const line = (m: StepMove) =>
  [
    m.id,
    m.lesson,
    `-${(m.removed ?? []).join(',')}`,
    `+${m.inserted.join(',')}`,
    ...(m.copied?.length ? [`=${m.copied.map(([from, to]) => `${from}>${to}`).join(',')}`] : []),
  ].join(' ');

const SHIPPED: readonly string[] = [
  '2026-12-safety-10 10-client-reply - +2',
  '2026-12-safety-12 12-scam-check - +3',
  '2026-12-simple-06 06-letter-photo -1 +',
  '2026-12-simple-10 10-client-reply -2 +',
  '2026-12-simple-11 11-explain-document -1 +',
  '2026-12-simple-12 12-scam-check -3 +',
  '2026-12-simple-08 08-part-photo -6 +',
  '2026-12-simple-09 09-quote-invoice -1 +',
  '2026-12-clear-21 21-ai-in-browser - +9',
  '2026-12-clear-09 09-quote-invoice - +5,7',
  '2026-12-clear-10 10-client-reply - +6,8',
  '2026-12-clear-11 11-explain-document - +2',
  '2026-12-clear-22 22-find-a-recipe - +6',
  '2026-12-clear-23 23-type-text - +5,7,9',
  '2026-12-clear-25 25-copy-paste - +3,5,7',
  '2026-12-twins-09 09-quote-invoice - + =6>7',
  '2026-12-twins-10 10-client-reply - + =7>8',
  '2026-12-twins-11 11-explain-document - + =1>2',
  '2026-12-twins-23 23-type-text - + =4>5,6>7,8>9',
  '2026-12-twins-25 25-copy-paste - + =2>3,4>5,6>7',
  '2026-12-computer-28 28-ask-ai-screen - +8 =7>8',
  '2026-12-pattern-00 00-how-to-use -3 +3',
  '2026-12-pattern-12 12-scam-check -1,2,3,4,5,6,7 +1,2,3,4',
  '2026-12-pattern-26 26-buy-cinema-ticket -1,2,3,4,5,6,7,8 +1,2,3,4,5',
  '2026-12-rework-25 25-copy-paste -1,2,3,4,5,6,7 +1,2,3,4,5,6',
  '2026-12-rework-05 05-first-ai-question -1,2,3,4,5 +1,2,3,4',
  '2026-12-rework-24 24-take-photo -1,2,3,4,5 +1,2,3,4',
  '2026-12-rework-06 06-letter-photo -1,2,3,4,5 +1,2,3',
  '2026-12-rework-08 08-part-photo -1,2,3,4,5 +1,2',
  '2026-12-rework-11 11-explain-document -1,2,3,4,5,6,7 +1,2,3',
  '2026-12-rework-28 28-ask-ai-screen -1,2,3,4,5,6,7,8,9,10 +1,2,3,4,5,6',
  '2026-12-walk-21 21-ai-in-browser -9 +9',
  '2026-12-devices-12 12-scam-check - +3,5,6 =2>3,4>5,4>6',
  '2026-12-devices-26 26-buy-cinema-ticket - +5,6 =4>5,4>6',
  '2026-12-devices-28 28-ask-ai-screen - +4,7 =3>4,6>7',
  '2026-12-rework-07 07-family-message -1,2,3,4,5 +1,2,3,4',
  '2026-12-rework-13 13-what-is-ai -1,2,3,4,5,6,7,8,9 +1,2,3',
  '2026-12-rework-09 09-quote-invoice -1,2,3,4,5,6,7,8 +1,2,3',
  '2026-12-rework-10 10-client-reply -1,2,3,4,5,6,7,8 +1,2,3',
  '2026-12-rework-04 04-scams -1,2,3,4,5,6,7,8 +1,2,3,4',
  '2026-12-rework-30 30-fake-ads -1,2,3,4,5 +1,2,3',
  '2026-12-rework-29 29-confirm-on-phone -1,2,3,4,5,6 +1,2,3',
  '2026-12-walk-33 33-free-space -6,7 +8,9',
  '2026-12-walk-35 35-video-call -4 +4',
  '2026-12-devices-25 25-copy-paste - +3',
  '2026-12-computer-05 05-first-ai-question - +3 =2>3',
  '2026-12-computer-11 11-explain-document - +3,5 =2>3,4>5',
  '2026-12-computer-31 31-take-screenshot - +6,7 =5>6,5>7',
  '2026-12-rework-01 01-email -1,2,3,4,5,6,7,8 +1,2,3,4,5',
  '2026-12-rework-03 03-passwords -1,2,3,4,5,6,7 +1,2,3',
  '2026-12-rework-16 16-chatgpt -1,2,3,4,5,6,7,8 +1,2,3,4',
  '2026-12-rework-17 17-gemini -1,2,3,4,5,6,7,8 +1,2,3',
  '2026-12-rework-18 18-claude -1,2,3,4,5,6,7,8 +1,2,3',
  '2026-12-rework-19 19-copilot -1,2,3,4,5,6,7,8 +1,2,3',
  '2026-12-step4-17 17-gemini - +4',
  '2026-12-step4-18 18-claude - +4',
  '2026-12-step4-19 19-copilot - +4',
  '2026-12-rework-27 27-bigger-text -1,2,3,4,5 +1,2,3,4',
  '2026-12-rework-22 22-find-a-recipe -1,2,3,4,5,6,7,8 +1,2,3,4,5,6',
];

describe('step moves keep their order', () => {
  it('a row that shipped keeps its place and its numbers', () => {
    const rows = STEP_MOVES.map(line);
    for (const [i, shipped] of SHIPPED.entries()) {
      expect(rows[i], `row ${i + 1}: a row that shipped never moves or changes, and new rows go after it`).toBe(shipped);
    }
  });

  it('a new row comes after every listed one (its line here may follow later)', () => {
    // Rows after SHIPPED pass without their lines: see the top of this file.
    expect(STEP_MOVES.length).toBeGreaterThanOrEqual(SHIPPED.length);
  });
});

describe("CI's check against main (scripts/step-moves-order.ts)", () => {
  const rows = movesRows(readFileSync('src/lib/progress/moves.ts', 'utf8'));

  it('reads every row of moves.ts, in order', () => {
    expect(rows).toHaveLength(STEP_MOVES.length);
    expect(rows.map((row) => row.match(/^\{id:'([^']*)',/)?.[1])).toEqual(STEP_MOVES.map((m) => m.id));
  });

  it("passes main's rows first with new ones after them, fails new ones in front", () => {
    const main = rows.slice(0, -2);
    const branch = rows.slice(-2);
    expect(firstMoved(main, [...main, ...branch])).toBeUndefined();
    expect(firstMoved(main, [...main.slice(0, -1), ...branch, ...main.slice(-1)])).toEqual({
      row: main.length,
      base: main.at(-1),
      now: branch[0],
    });
    expect(firstMoved(main, main.slice(1))?.row).toBe(1);
  });

  it('a row that only changed its line breaks is the same row', () => {
    const wrapped = movesRows(
      "export const STEP_MOVES = [\n  {\n    id: 'a',\n    lesson: 'b',\n    removed: [1, 2],\n    inserted: [\n      3,\n    ],\n  },\n];",
    );
    const flat = movesRows("export const STEP_MOVES = [\n  { id: 'a', lesson: 'b', removed: [1, 2], inserted: [3] },\n];");
    expect(wrapped).toEqual(flat);
    expect(
      firstMoved(flat, movesRows("export const STEP_MOVES = [\n  { id: 'a', lesson: 'b', removed: [1], inserted: [3] },\n];"))?.row,
    ).toBe(1);
  });
});
