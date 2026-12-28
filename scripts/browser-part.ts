/**
 * One part of the browser tests, cut by time instead of by count: each browser job of
 * .github/workflows/ci.yml runs one part. Playwright's --shard cuts the list of tests into runs of equal
 * length, in file order. A few dozen tests that each walk every lesson (most of fold.spec.ts on the phone, the
 * sweeps of look, open, check and come-back) take most of the time and stand together in that list: on
 * 2026-12-27 main's four parts of the same tests took 11 to 39 minutes, and a lesson's pull request ran past the
 * 40-minute cap in one of its two. This lists the run's tests (GATE_LESSONS narrows them as before), gives each
 * the seconds it took when last measured (tests/config/browser-times.json), cuts them into parts that end at
 * about the same time, and runs this job's part with Playwright's --test-list. Every job of a run lists the same
 * tests and cuts them the same way, so each test runs in exactly one part.
 *
 * When a part ends hangs on more than its seconds: Playwright starts a part's tests in one queue (the config's
 * first project, then the next, each project's files by name, each file's tests as declared), each on the first
 * worker that is free. A phone test waits until every laptop test of its part has started, and a long test late
 * in the queue ends late: cut by seconds alone, one of a full run's eight parts took 25 minutes on 2026-12-27
 * (its nine-minute test started at minute 15) while another took 14. So each project gets parts of its own when
 * that ends sooner, and the cut weighs when each test would start (see `cut`).
 *
 *   npm run a11y:part -- <part> <of>             CI: list, cut, run part <part> of <of> (a built site in dist/)
 *   npm run a11y:part -- <part> <of> --dry-run   print the parts' minutes and this part's tests, run nothing
 *   npm run a11y:part -- --times <report.json>   measure again: write tests/config/browser-times.json from the
 *                                                JSON report of a whole run, e.g.
 *                                                PLAYWRIGHT_JSON_OUTPUT_NAME=r.json npm run a11y -- --reporter=json
 *
 * Measure again when a test that walks many pages is added, or when a job's "ending after about N min" drifts
 * far from what it took. A test the file does not name counts as its file's mean.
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

/** A suite of Playwright's JSON report: a file, or a describe block in it, with where it stands in its file. */
interface Suite {
  title: string;
  file?: string;
  line?: number;
  column?: number;
  specs?: { title: string; line?: number; column?: number; tests: { projectName: string; results?: { duration: number }[] }[] }[];
  suites?: Suite[];
}

/** Playwright's JSON report: the config's projects in their order, and the files. */
export interface Report {
  config?: { projects?: { name: string }[] };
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
/** `phone` for `[phone] › fold.spec.ts › …`. */
export const projectOf = (line: string) => line.slice(1, line.indexOf(']'));
const lineOf = (project: string, file: string, titles: readonly string[]) => [`[${project}]`, file, ...titles].join(SEP);

/**
 * The tests of a JSON report (of a listing or of a run), each as the line --test-list reads: the project, the
 * file, then the titles of its describe blocks and its own, between " › ". A describe block without a title adds
 * none, as in the list Playwright prints. A title with "›" or a line break in it, or with spaces at either end,
 * can't stand in such a line (Playwright cuts or trims the line there and would run nothing for it): it stops the run.
 */
export function testsOf(report: Report): Listed[] {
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
        const line = lineOf(test.projectName, file, path);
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

/**
 * Each test's place in the queue Playwright starts a run's tests from: every test of the config's first project,
 * then the next project's, each project's files as listed (by name) and each file's tests as declared. The
 * report lists a describe block's tests apart from the blocks inside it, so they are put back in line by where
 * they stand in the file; tests made in a loop share a line and keep the report's order.
 */
export function startOrder(report: Report): Map<string, number> {
  const order = new Map<string, number>();
  const visit = (project: string, suite: Suite, file: string, titles: string[]) => {
    const specs = suite.specs ?? [];
    const entries = [
      ...specs.map((spec, i) => ({ spec, line: spec.line ?? 0, column: spec.column ?? 0, i })),
      ...(suite.suites ?? []).map((child, i) => ({ child, line: child.line ?? 0, column: child.column ?? 0, i: specs.length + i })),
    ].sort((a, b) => a.line - b.line || a.column - b.column || a.i - b.i);
    for (const entry of entries) {
      if ('spec' in entry) {
        if (entry.spec.tests.some((test) => test.projectName === project))
          order.set(lineOf(project, file, [...titles, entry.spec.title]), order.size);
      } else visit(project, entry.child, file, entry.child.title ? [...titles, entry.child.title] : titles);
    }
  };
  for (const { name } of report.config?.projects ?? [])
    for (const suite of report.suites ?? []) visit(name, suite, suite.file ?? suite.title, []);
  return order;
}

/** A test while cutting: its line, its seconds and its place in the queue (0, 1, 2… among the tests cut). */
interface Item {
  line: string;
  seconds: number;
  at: number;
}

/**
 * When a part ends: its tests (places in the queue, in order; `seconds` by place) start one after another, each
 * on the first of the workers (`free`, when each is free next) that is free. `skip` leaves out the test at that
 * place, `extra` puts in the one at that place; `last`, when given, gets the index of the test that ends last.
 */
function ending(
  part: readonly number[],
  seconds: Float64Array,
  free: Float64Array,
  skip = -1,
  extra = -1,
  last?: { index: number },
): number {
  free.fill(0);
  let ends = 0;
  let pending = extra;
  const start = (at: number, index: number) => {
    let first = 0;
    for (let w = 1; w < free.length; w++) if ((free[w] as number) < (free[first] as number)) first = w;
    const end = (free[first] as number) + (seconds[at] as number);
    free[first] = end;
    if (end > ends) {
      ends = end;
      if (last) last.index = index;
    }
  };
  for (let i = 0; i < part.length; i++) {
    const at = part[i] as number;
    if (pending >= 0 && pending < at) {
      start(pending, i);
      pending = -1;
    }
    if (at !== skip) start(at, i);
  }
  if (pending >= 0) start(pending, part.length);
  return ends;
}

/** When the last of these tests ends, started in this order, each on the first of `workers` that is free. */
export const finish = (seconds: readonly number[], workers: number) =>
  ending(
    seconds.map((_, at) => at),
    Float64Array.from(seconds),
    new Float64Array(Math.max(1, workers)),
  );

/**
 * A first cut: the heaviest test first, each to the part where the latest any of its tests could end grows least.
 * A test can't start later than the seconds queued before it in its part, shared by the workers (they are never
 * idle while the queue holds tests), so it ends by then plus its own seconds; the tests of SLOW_SECONDS or more
 * are watched that way, the others only add to the part's seconds.
 */
function deal(items: readonly Item[], of: number, workers: number): Item[][] {
  const size = items.reduce((most, test) => Math.max(most, test.at + 1), 0);
  const parts = Array.from({ length: of }, () => ({
    items: [] as Item[],
    seconds: 0,
    queued: new Float64Array(size + 1), // a Fenwick tree: the seconds queued before a place, in log steps
    slow: [] as { at: number; seconds: number; before: number }[],
  }));
  const before = (tree: Float64Array, at: number) => {
    let sum = 0;
    for (let i = at; i > 0; i -= i & -i) sum += tree[i] as number;
    return sum;
  };
  const heaviest = [...items].sort((a, b) => b.seconds - a.seconds || a.at - b.at);
  for (const test of heaviest) {
    let best = 0;
    let bestEnd = Number.POSITIVE_INFINITY;
    let bestSeconds = Number.POSITIVE_INFINITY;
    parts.forEach((part, i) => {
      let end = (part.seconds + test.seconds) / workers;
      for (const s of part.slow) end = Math.max(end, (s.before + (test.at < s.at ? test.seconds : 0)) / workers + s.seconds);
      if (test.seconds >= SLOW_SECONDS) end = Math.max(end, before(part.queued, test.at) / workers + test.seconds);
      if (end < bestEnd || (end === bestEnd && part.seconds + test.seconds < bestSeconds)) {
        best = i;
        bestEnd = end;
        bestSeconds = part.seconds + test.seconds;
      }
    });
    const part = parts[best] as (typeof parts)[number];
    for (const s of part.slow) if (test.at < s.at) s.before += test.seconds;
    if (test.seconds >= SLOW_SECONDS) part.slow.push({ at: test.at, seconds: test.seconds, before: before(part.queued, test.at) });
    for (let i = test.at + 1; i < part.queued.length; i += i & -i) part.queued[i] = (part.queued[i] as number) + test.seconds;
    part.seconds += test.seconds;
    part.items.push(test);
  }
  return parts.map((part) => part.items);
}

/**
 * Then, while it helps: of the tests that start no later than the one that ends last in the part that ends
 * last, the 24 heaviest are tried in each of the three parts that end first, and the one move after which both
 * end soonest is made, if both then end before that part did. (More tries found no better parts on 2026-12-27.)
 */
function settle(cut: readonly Item[][], workers: number): Item[][] {
  const byPlace = new Map<number, Item>();
  for (const part of cut) for (const test of part) byPlace.set(test.at, test);
  const seconds = new Float64Array(Math.max(0, ...byPlace.keys()) + 1);
  for (const [at, test] of byPlace) seconds[at] = test.seconds;
  const free = new Float64Array(Math.max(1, workers));
  const parts = cut.map((part) => part.map((test) => test.at).sort((a, b) => a - b));
  const ends = parts.map((part) => ending(part, seconds, free));
  const last = { index: -1 };
  for (let round = 0; round < 5000; round++) {
    const a = ends.indexOf(Math.max(...ends));
    const from = parts[a] as number[];
    const was = ending(from, seconds, free, -1, -1, last);
    const targets = ends
      .map((end, i) => ({ end, i }))
      .filter(({ i }) => i !== a)
      .sort((x, y) => x.end - y.end || x.i - y.i)
      .slice(0, 3);
    const tries = from
      .slice(0, last.index + 1)
      .sort((x, y) => (seconds[y] as number) - (seconds[x] as number) || x - y)
      .slice(0, 24);
    let best: { at: number; to: number; end: number } | undefined;
    for (const at of tries) {
      const without = ending(from, seconds, free, at);
      if (without >= was) continue;
      for (const { i } of targets) {
        const end = Math.max(without, ending(parts[i] as number[], seconds, free, -1, at));
        if (end < was && (!best || end < best.end)) best = { at, to: i, end };
      }
    }
    if (!best) break;
    const { at, to } = best;
    parts[a] = from.filter((x) => x !== at);
    const into = parts[to] as number[];
    let k = 0;
    while (k < into.length && (into[k] as number) < at) k++;
    into.splice(k, 0, at);
    ends[a] = ending(parts[a] as number[], seconds, free);
    ends[to] = ending(into, seconds, free);
  }
  return parts.map((part) => part.map((at) => byPlace.get(at) as Item));
}

/** One part: its tests (in the queue's order), their seconds, and when its last test ends with the run's workers. */
export interface Part {
  lines: string[];
  seconds: number;
  ends: number;
}

/**
 * The parts, so that they end at about the same time with `workers` each (`place` is a test's place in
 * Playwright's queue, see startOrder). Each project's tests get parts of their own, counted out by their
 * seconds, unless the parts end sooner mixed: a phone test then never waits behind laptop tests. Within those,
 * `deal` cuts and `settle` evens out. The same list cuts the same way in whatever order it comes.
 */
export function cut(
  lines: readonly string[],
  of: number,
  weight: (line: string) => number,
  place: (line: string) => number,
  workers: number,
): Part[] {
  const items: Item[] = lines
    .map((line) => ({ line, seconds: weight(line), place: place(line) }))
    .sort((a, b) => a.place - b.place || (a.line < b.line ? -1 : a.line > b.line ? 1 : 0))
    .map(({ line, seconds }, at) => ({ line, seconds, at }));
  const done = (parts: Item[][]): Part[] =>
    parts.map((part) => ({
      lines: part.map((test) => test.line),
      seconds: part.reduce((sum, test) => sum + test.seconds, 0),
      ends: finish(
        part.map((test) => test.seconds),
        workers,
      ),
    }));
  const mixed = done(settle(deal(items, of, workers), workers));
  const projects = [...Map.groupBy(items, (test) => projectOf(test.line)).values()];
  if (projects.length < 2 || of < projects.length) return mixed;
  // Parts per project: one each, then each next part to the project with the most seconds per part.
  const totals = projects.map((tests) => tests.reduce((sum, test) => sum + test.seconds, 0));
  const counts = projects.map(() => 1);
  for (let n = projects.length; n < of; n++) {
    const most = counts.reduce((m, _, i) => ((totals[i] ?? 0) / (counts[i] ?? 1) > (totals[m] ?? 0) / (counts[m] ?? 1) ? i : m), 0);
    counts[most] = (counts[most] ?? 0) + 1;
  }
  const apart = done(projects.flatMap((tests, i) => settle(deal(tests, counts[i] ?? 1, workers), workers)));
  const slowest = (parts: Part[]) => Math.max(...parts.map((part) => part.ends));
  return slowest(apart) <= slowest(mixed) ? apart : mixed;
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
  const report: Report = JSON.parse(readFileSync(listing, 'utf8'));
  const lines = testsOf(report).map((t) => t.line);
  const twice = overlaps(lines);
  if (twice.length)
    throw new Error(`these tests begin with another test's whole name, so a test list would run it twice:\n${twice.join('\n')}`);

  const times: Times = JSON.parse(readFileSync(TIMES_FILE, 'utf8'));
  const growth = lessonCount() / (times.measured.lessons || 1);
  // As many workers as the config gives Playwright (tests/config/playwright.config.ts): when a part ends hangs on it.
  const workers = Number(process.env.PW_WORKERS) || 2;
  const order = startOrder(report);
  const parts = cut(
    lines,
    of,
    (line) => weigh(line, times, growth),
    (line) => order.get(line) ?? order.size,
    workers,
  );
  const min = (seconds: number) => Math.round(seconds / 60);
  const mine = parts[part - 1] as (typeof parts)[number];
  const all = parts.map((p) => min(p.ends));
  // The same in every job of a run: they listed the same tests.
  const fingerprint = createHash('sha256')
    .update([...lines].sort().join('\n'))
    .digest('hex')
    .slice(0, 12);
  console.log(
    `Part ${part} of ${of}: ${mine.lines.length} of ${lines.length} tests (list ${fingerprint}), ending after about ${min(mine.ends)} min with ${workers} workers ` +
      `(all parts: ${Math.min(...all)} to ${Math.max(...all)} min; times measured ${times.measured.date} on ${times.measured.lessons} lessons, ${lessonCount()} now)`,
  );
  if (dryRun) {
    const heaviest = [...mine.lines].sort(
      (a, b) => weigh(b, times, growth) - weigh(a, times, growth) || (order.get(a) ?? 0) - (order.get(b) ?? 0),
    );
    for (const line of heaviest) console.log(`  ${Math.round(weigh(line, times, growth))} s  ${line}`);
    return 0;
  }
  const list = join(dir, `part-${part}-of-${of}.txt`);
  writeFileSync(list, mine.lines.map((line) => `${line}\n`).join(''));
  return playwright(['--test-list', list, '--pass-with-no-tests']);
}

if (isMain(import.meta.url)) main();
