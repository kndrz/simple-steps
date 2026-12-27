/**
 * One part of the browser tests, cut by time instead of by count: each browser job of
 * .github/workflows/ci.yml runs one part. Playwright's --shard cuts the list of tests into runs of equal
 * length, in file order. A few dozen tests that each walk every lesson (most of fold.spec.ts on the phone, the
 * sweeps of look, open, check and come-back) take most of the time and stand together in that list: on
 * 2026-12-27 main's four parts of the same tests took 11 to 39 minutes, and a lesson's pull request ran past the
 * 40-minute cap in one of its two. This lists the run's tests (GATE_LESSONS narrows them as before), gives each
 * the seconds it took when last measured (tests/config/browser-times.json), deals them out heaviest first, each
 * to the part with the fewest seconds so far, and runs this job's part with Playwright's --test-list. Every job
 * of a run lists the same tests and cuts them the same way, so each test runs in exactly one part.
 *
 *   npm run a11y:part -- <part> <of>             CI: list, cut, run part <part> of <of> (a built site in dist/)
 *   npm run a11y:part -- <part> <of> --dry-run   print the parts' minutes and this part's tests, run nothing
 *   npm run a11y:part -- --times <report.json>   measure again: write tests/config/browser-times.json from the
 *                                                JSON report of a whole run, e.g.
 *                                                PLAYWRIGHT_JSON_OUTPUT_NAME=r.json npm run a11y -- --reporter=json
 *
 * Measure again when a test that walks many pages is added, or when a job's "about N min" drifts far from what
 * it took. A test the file does not name counts as its file's mean.
 */
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { answerHelp, isMain } from './lib/cli.ts';
import { contentLangs, lessonIds } from './lib/lessons.ts';

export const TIMES_FILE = 'tests/config/browser-times.json';
const CONFIG = 'tests/config/playwright.config.ts';
/** A test that took this many seconds or more keeps its own time in the file; the others count as their file's mean. */
export const SLOW_SECONDS = 20;

/** tests/config/browser-times.json. */
export interface Times {
  /** When, on how many lessons (the most in one language) and with how many workers the times were measured. */
  measured: { date: string; lessons: number; workers: number };
  /** The seconds of each test that took SLOW_SECONDS or more, by its line in a test list. */
  slow: Record<string, number>;
  /** The mean seconds of each file's other tests, by project and file (`[phone] › fold.spec.ts`). */
  files: Record<string, number>;
  /** The seconds of a test in a file that was not measured. */
  other: number;
}

/** A suite of Playwright's JSON report: a file, or a describe block in it. */
interface Suite {
  title: string;
  file?: string;
  specs?: { title: string; tests: { projectName: string; results?: { duration: number }[] }[] }[];
  suites?: Suite[];
}

/** One test of a JSON report: its line in a test list and, in the report of a run, the seconds it took. */
export interface Listed {
  line: string;
  seconds?: number;
}

const SEP = ' › ';

/** `[project] › file`, the start of a test's line. */
export const fileOf = (line: string) => line.split(SEP, 2).join(SEP);

/**
 * The tests of a JSON report (of a listing or of a run), each as the line --test-list reads: the project, the
 * file, then the titles of its describe blocks and its own, between " › ". A describe block without a title adds
 * none, as in the list Playwright prints. A title with "›" or a line break in it, or with spaces at either end,
 * can't stand in such a line (Playwright cuts or trims the line there and would run nothing for it): it stops the run.
 */
export function testsOf(report: { suites?: Suite[] }): Listed[] {
  const out: Listed[] = [];
  const visit = (suite: Suite, file: string, titles: string[]) => {
    for (const spec of suite.specs ?? []) {
      const path = [...titles, spec.title];
      const bad = path.find((t) => /[›\n]/.test(t) || t !== t.trim());
      if (bad !== undefined)
        throw new Error(
          `${file}: this test title can't stand in a test list ("›", a line break or spaces at an end): ${JSON.stringify(bad)}`,
        );
      for (const test of spec.tests) {
        const line = [`[${test.projectName}]`, file, ...path].join(SEP);
        const results = test.results ?? [];
        out.push(results.length ? { line, seconds: results.reduce((s, r) => s + r.duration, 0) / 1000 } : { line });
      }
    }
    for (const child of suite.suites ?? []) visit(child, file, child.title ? [...titles, child.title] : titles);
  };
  for (const suite of report.suites ?? []) visit(suite, suite.file ?? suite.title, []);
  return out;
}

/**
 * --test-list runs every test whose title path begins with a line's: a test named like a describe block beside
 * it would run in two parts. The lines that begin with another whole line (none, or the run stops).
 */
export function overlaps(lines: readonly string[]): string[] {
  const all = new Set(lines);
  return lines.filter((line) => {
    const parts = line.split(SEP);
    for (let n = 3; n < parts.length; n++) if (all.has(parts.slice(0, n).join(SEP))) return true;
    return false;
  });
}

/** A test's seconds: its own if it was slow (grown with the lessons since, as it walks them), else its file's mean. */
export function weigh(line: string, times: Times, growth = 1): number {
  const own = times.slow[line];
  return own !== undefined ? own * growth : (times.files[fileOf(line)] ?? times.other);
}

/** The parts: the heaviest test first, each to the part with the fewest seconds so far (the first of equals). */
export function cut(lines: readonly string[], of: number, weight: (line: string) => number): { lines: string[]; seconds: number }[] {
  const parts = Array.from({ length: of }, () => ({ lines: [] as string[], seconds: 0 }));
  const order = lines
    .map((line) => ({ line, seconds: weight(line) }))
    .sort((a, b) => b.seconds - a.seconds || (a.line < b.line ? -1 : a.line > b.line ? 1 : 0));
  for (const { line, seconds } of order) {
    const least = parts.reduce((min, part) => (part.seconds < min.seconds ? part : min));
    least.lines.push(line);
    least.seconds += seconds;
  }
  return parts;
}

/** browser-times.json from the tests of a run: slow ones by name, the others as their file's mean. */
export function timesOf(tests: readonly Listed[], measured: Times['measured']): Times {
  const slow: Record<string, number> = {};
  const sums = new Map<string, { seconds: number; n: number }>();
  for (const { line, seconds } of tests) {
    if (seconds === undefined) continue;
    if (seconds >= SLOW_SECONDS) {
      slow[line] = Math.round(seconds);
      continue;
    }
    const sum = sums.get(fileOf(line)) ?? { seconds: 0, n: 0 };
    sums.set(fileOf(line), { seconds: sum.seconds + seconds, n: sum.n + 1 });
  }
  const byName = <T>(entries: [string, T][]) => Object.fromEntries(entries.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
  const files: Record<string, number> = byName([...sums].map(([file, s]) => [file, Math.round((10 * s.seconds) / s.n) / 10]));
  const means = Object.values(files).sort((a, b) => a - b);
  return { measured, slow: byName(Object.entries(slow)), files, other: means[Math.floor(means.length / 2)] ?? 5 };
}

/** The most lessons in one language here. */
const lessonCount = () => Math.max(0, ...contentLangs().map((lang) => lessonIds(lang).length));

/** Runs Playwright here (the project's own, through npx) and returns its exit code. */
function playwright(args: string[], env: NodeJS.ProcessEnv = process.env, quiet = false): number {
  const run = spawnSync('npx', ['playwright', 'test', '--config', CONFIG, ...args], {
    stdio: quiet ? ['ignore', 'ignore', 'inherit'] : 'inherit',
    env,
  });
  return run.status ?? 1;
}

function main() {
  answerHelp(import.meta.url);
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { 'dry-run': { type: 'boolean' }, times: { type: 'string' } },
  });
  if (values.times) {
    const report = JSON.parse(readFileSync(values.times, 'utf8'));
    const workers = Number(report.config?.workers) || 0;
    const times = timesOf(testsOf(report), { date: new Date().toISOString().slice(0, 10), lessons: lessonCount(), workers });
    writeFileSync(TIMES_FILE, `${JSON.stringify(times, null, 2)}\n`);
    console.log(`${TIMES_FILE}: ${Object.keys(times.slow).length} slow tests, ${Object.keys(times.files).length} files`);
    return;
  }
  const [part = Number.NaN, of = Number.NaN] = positionals.map(Number);
  if (!Number.isInteger(part) || !Number.isInteger(of) || part < 1 || part > of)
    throw new Error('name the part and how many there are: npm run a11y:part -- 2 4 (see --help)');

  const dir = mkdtempSync(join(tmpdir(), 'browser-part-'));
  try {
    process.exitCode = runPart(part, of, dir, values['dry-run'] === true);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** Lists the tests, cuts them and runs part `part` of `of` (or only prints it); the exit code of the run. */
function runPart(part: number, of: number, dir: string, dryRun: boolean): number {
  const listing = join(dir, 'list.json');
  if (
    playwright(['--list', '--reporter=json'], { ...process.env, PLAYWRIGHT_JSON_OUTPUT_NAME: listing }, true) !== 0 ||
    !existsSync(listing)
  )
    throw new Error('Playwright could not list the tests (is the site built in dist/?)');
  const lines = testsOf(JSON.parse(readFileSync(listing, 'utf8'))).map((t) => t.line);
  const twice = overlaps(lines);
  if (twice.length)
    throw new Error(`these tests begin with another test's whole name, so a test list would run it twice:\n${twice.join('\n')}`);

  const times: Times = JSON.parse(readFileSync(TIMES_FILE, 'utf8'));
  const growth = lessonCount() / (times.measured.lessons || 1);
  const parts = cut(lines, of, (line) => weigh(line, times, growth));
  const workers = Number(process.env.PW_WORKERS) || 2;
  const min = (seconds: number) => Math.round(seconds / workers / 60);
  const mine = parts[part - 1] as (typeof parts)[number];
  const all = parts.map((p) => min(p.seconds));
  // The same in every job of a run: they listed the same tests.
  const fingerprint = createHash('sha256')
    .update([...lines].sort().join('\n'))
    .digest('hex')
    .slice(0, 12);
  console.log(
    `Part ${part} of ${of}: ${mine.lines.length} of ${lines.length} tests (list ${fingerprint}), about ${min(mine.seconds)} min of tests with ${workers} workers ` +
      `(all parts: ${Math.min(...all)} to ${Math.max(...all)} min; times measured ${times.measured.date} on ${times.measured.lessons} lessons, ${lessonCount()} now)`,
  );
  if (dryRun) {
    for (const line of mine.lines) console.log(`  ${Math.round(weigh(line, times, growth))} s  ${line}`);
    return 0;
  }
  const list = join(dir, `part-${part}-of-${of}.txt`);
  writeFileSync(list, mine.lines.map((line) => `${line}\n`).join(''));
  return playwright(['--test-list', list, '--pass-with-no-tests']);
}

if (isMain(import.meta.url)) main();
