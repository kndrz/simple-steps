/**
 * Step moves after a merge: the rows of STEP_MOVES (src/lib/progress/moves.ts) that a commit has
 * must start the list here, each unchanged, with this branch's new rows after them. The unit test
 * tests/unit/step-moves-shipped.test.ts compares the rows with SHIPPED in the same tree, so a merge
 * that puts a branch's rows first in both lists still passes it; this compares with main itself.
 *
 *   npm run step-moves:order -- --base HEAD^1   CI on a pull request: HEAD^1 of the checked-out merge
 *                                               commit is main
 *   npm run step-moves:order -- --base <rev>    any commit: its rows must come first here
 */
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { answerHelp } from './lib/cli.ts';
import { fileAt } from './lib/lessons.ts';

const MOVES = 'src/lib/progress/moves.ts';

/** The rows of STEP_MOVES in one version of moves.ts, in order, each without spaces and trailing commas. */
export function movesRows(source: string): string[] {
  const start = source.indexOf('export const STEP_MOVES');
  const end = start < 0 ? -1 : source.indexOf('\n];', start);
  if (end < 0) throw new Error(`${MOVES} has no STEP_MOVES list`);
  return [...source.slice(start, end).matchAll(/\{\s*id:\s*'[^']*'[^}]*\}/g)].map((m) =>
    m[0].replace(/\s+/g, '').replace(/,(?=[\]}])/g, ''),
  );
}

/** The first of `base`'s rows that does not stand at its place in `now` (1-based), or undefined: all of them do. */
export function firstMoved(base: readonly string[], now: readonly string[]): { row: number; base: string; now?: string } | undefined {
  const i = base.findIndex((row, j) => now[j] !== row);
  return i < 0 ? undefined : { row: i + 1, base: base[i] as string, now: now[i] };
}

function main() {
  answerHelp(import.meta.url);
  const { values } = parseArgs({ options: { base: { type: 'string' } } });
  if (!values.base) throw new Error('name the commit to compare with: --base HEAD^1 (see --help)');
  const then = fileAt(values.base, MOVES);
  if (then === undefined) throw new Error(`no ${MOVES} at ${values.base} (a shallow clone? CI fetches the whole history)`);
  const base = movesRows(then);
  const now = movesRows(readFileSync(MOVES, 'utf8'));
  const moved = firstMoved(base, now);
  if (moved) {
    throw new Error(
      [
        `row ${moved.row} of ${values.base} is not at its place here.`,
        `  ${values.base}: ${moved.base}`,
        `  here: ${moved.now ?? '(no row)'}`,
        `A row that shipped never moves or changes: keep ${values.base}'s ${base.length} rows first, then this branch's new rows,`,
        'in STEP_MOVES and in SHIPPED (tests/unit/step-moves-shipped.test.ts).',
      ].join('\n'),
    );
  }
  console.log(
    `step-moves:order: the ${base.length} rows of ${values.base} come first, unchanged, then ${now.length - base.length} new: OK`,
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    main();
  } catch (e) {
    console.error(`step-moves:order: ${(e as Error).message}`);
    process.exit(1);
  }
}
