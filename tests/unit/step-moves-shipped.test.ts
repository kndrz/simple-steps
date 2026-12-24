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
 * its line goes at the END of SHIPPED, in the same pull request. Merging main into a branch with
 * new rows: main's rows and lines stay where they are, and the branch's come after them. A fork
 * that deletes a row before its first deploy (moves.ts) deletes its line here too.
 */
import { describe, expect, it } from 'vitest';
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
];

describe('step moves keep their order', () => {
  it('a row that shipped keeps its place and its numbers', () => {
    const rows = STEP_MOVES.map(line);
    for (const [i, shipped] of SHIPPED.entries()) {
      expect(rows[i], `row ${i + 1}: a row that shipped never moves or changes, and new rows go after it`).toBe(shipped);
    }
  });

  it('a new row is added at the end, and its line at the end of SHIPPED', () => {
    const added = STEP_MOVES.slice(SHIPPED.length).map(line);
    expect(added, 'add these lines at the end of SHIPPED (tests/unit/step-moves-shipped.test.ts)').toEqual([]);
  });
});
