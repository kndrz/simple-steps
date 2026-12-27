/**
 * Step moves a pull request needs. A step's number is its place in the lesson (src/lib/progress/devices.ts),
 * so when a lesson that is live on main gets a step inserted, removed or moved, or a step turns into a task or
 * stops being one, saved ticks follow it only through a new row in STEP_MOVES (src/lib/progress/moves.ts) and,
 * for the server's rows, a migration in server/pb_migrations, both in the same pull request. This compares
 * every lesson live on the base (published, not a draft, shown whole there) with this checkout, and fails when:
 *   - its steps changed places and no new row names the lesson (steps added at the end move no number, unless a
 *     step before them now serves other devices: a new one may be its other version, which gets the tick too), or
 *     a new task stands at its end without one: the row keeps the lesson finished for who had finished it;
 *   - its new rows, applied to the base's steps, don't give the steps here: their count; each step a row
 *     keeps, at the place it has here (a step is known by its title and devices where no other step has
 *     both); a step that turns into a task or stops being one, taken out and put back in;
 *   - the rows move, drop or copy ticks and no new migration names the lesson (its id in quotes, written out),
 *     or the new migrations, run on a copy of the server's progress table (node:sqlite, in memory), leave its
 *     ticks elsewhere than a device's rows leave them.
 * Rows are a lesson's, not a language's: with new rows, every language it is live in must show their change.
 * A new row for a lesson whose steps did not change here (a row for a change already on main), or for a lesson
 * that is not live there, is only reported: its numbers can't be checked against main.
 *
 * It also fails when learners would lose everything they saved: a lesson live on the base that is gone here, or
 * shows no steps any more (meant? say so in a new file of changes/, `section: Removed`, with its id, or
 * the language's code, in backticks), and another `siteId` in site.config.yaml, the name their progress is kept under. A checkout
 * with another `url` is another site (a fork's first setup), so nobody loses anything there.
 *
 *   npm run step-moves:needed -- --base HEAD^1   CI on a pull request: HEAD^1 of the merge commit is main
 *   npm run step-moves:needed -- --base "$(git merge-base origin/main HEAD)"
 *                                                a branch, before its pull request: its own changes only
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { runInNewContext } from 'node:vm';
import { parse } from 'yaml';
import { unverifiedAllowed } from '../src/lib/lesson-check.ts';
import { moveLesson, STEP_MOVES, type StepMove } from '../src/lib/progress/moves.ts';
import type { LessonProgress } from '../src/lib/progress/types.ts';
import { readChanges } from './lib/changelog.ts';
import { answerHelp, isMain } from './lib/cli.ts';
import { contentLangs, fileAt, lessonFile, lessonIds, readSiteConfig, siteLangs, splitFrontMatter } from './lib/lessons.ts';
import { movesRows } from './step-moves-order.ts';

const MOVES = 'src/lib/progress/moves.ts';
const MIGRATIONS = 'server/pb_migrations';

/** What a step's number hangs on: whether it is a task, and how it is known (its title and devices). */
export interface StepMark {
  title: string;
  /** Its `only:`, sorted and joined by spaces; '' for every device. */
  devices: string;
  task: boolean;
}

/** What decides on the base whether a lesson shows its steps (lesson-versions.ts › shownAs, asShown). */
export interface SiteFacts {
  features: Record<string, unknown>;
  allowUnverified: boolean;
}

/** A lesson's steps from the text of its index.md, and whether learners can tick them on that site. */
export function readSteps(text: string | undefined, site: SiteFacts): { live: boolean; steps: StepMark[] } | undefined {
  const parts = text === undefined ? null : splitFrontMatter(text);
  if (!parts) return undefined;
  const data = (parse(parts.front) ?? {}) as Record<string, unknown>;
  const steps = (Array.isArray(data.steps) ? data.steps : []).map((s: Record<string, unknown> | null) => ({
    title: String(s?.title ?? ''),
    devices: Array.isArray(s?.only) ? s.only.map(String).sort().join(' ') : '',
    task: s?.kind === 'do',
  }));
  const live =
    (data.status ?? 'published') === 'published' &&
    data.draft !== true &&
    steps.length > 0 &&
    !(typeof data.needs === 'string' && !site.features[data.needs]) &&
    !(data.unverified && !site.allowUnverified);
  return { live, steps };
}

const markKey = (s: StepMark) => `${s.title}\n${s.devices}`;

/** Where each step that no other step shares its title and devices with stands (1-based). */
function placesOfOnes(steps: readonly StepMark[]): Map<string, number> {
  const count = new Map<string, number>();
  for (const s of steps) count.set(markKey(s), (count.get(markKey(s)) ?? 0) + 1);
  const at = new Map<string, number>();
  steps.forEach((s, i) => {
    if (count.get(markKey(s)) === 1) at.set(markKey(s), i + 1);
  });
  return at;
}

/**
 * Why the steps `now` don't keep the numbers of `then`, or undefined: tasks where tasks were and no step found
 * elsewhere, with as many steps or more to read at the end. Steps added at the end move no number (lesson 31's
 * Chromebook steps, #162), unless a step before them now serves other devices: then a new one may be its other
 * version, whose row copies the tick (lesson 22, #255). A task at the end moves none either, but its row says
 * that it came in later: a learner who had finished the lesson is not asked for it (moves.ts › moveLesson).
 */
export function changedPlaces(then: readonly StepMark[], now: readonly StepMark[]): string | undefined {
  if (now.length < then.length) return `${then.length} steps there, ${now.length} here`;
  if (now.length > then.length) {
    const other = then.findIndex((s, i) => s.devices !== now[i]?.devices || s.task !== now[i]?.task);
    if (other >= 0) {
      const devices = (d: string | undefined) => d || 'every device';
      return `${then.length} steps there, ${now.length} here, and step ${other + 1} changed (${devices(then[other]?.devices)} → ${devices(now[other]?.devices)}${then[other]?.task === now[other]?.task ? '' : ', task or not'}): if a new step is another device's version of it, its row copies the tick (copied)`;
    }
    // A rework that gives the steps new titles could hide a step that came in before the end.
    const inPlace = then.filter((s, i) => s.title === now[i]?.title).length;
    if (inPlace * 2 < then.length) {
      return `${then.length} steps there, ${now.length} here, with most titles new (${inPlace} of ${then.length} in place), so where the new steps came in can't be told: a row says it (inserted: […]), even when they are at the end`;
    }
    const tasks = now.flatMap((s, i) => (i >= then.length && s.task ? [i + 1] : []));
    if (tasks.length) {
      return `${then.length} steps there, ${now.length} here, with a new task at the end (step ${tasks.join(', ')}): a row names it (inserted: [${now
        .map((_, i) => i + 1)
        .slice(then.length)
        .join(', ')}]; no number moves), so the lesson stays finished for a learner who had finished it`;
    }
  }
  const flipped = then.findIndex((s, i) => s.task !== now[i]?.task);
  if (flipped >= 0) return `step ${flipped + 1} ${then[flipped]?.task ? 'stops being a task' : 'turns into a task'}`;
  const here = placesOfOnes(now);
  for (const [key, n] of placesOfOnes(then)) {
    const m = here.get(key);
    if (m !== undefined && m !== n) return `step ${n} („${key.split('\n')[0]}“) is step ${m} here`;
  }
  return undefined;
}

/** Step `n` after `rows`, in order: its number now, or null when a row took it out (moves.ts › moveLesson itself). */
export function through(n: number, rows: readonly StepMove[]): number | null {
  let progress = { seenSteps: [n] } as unknown as LessonProgress;
  for (const row of rows) progress = moveLesson(progress, { ...row, copied: undefined });
  return progress.seenSteps[0] ?? null;
}

const ascending = (list: readonly number[]) => list.every((n, i) => Number.isInteger(n) && (i === 0 || n > (list[i - 1] ?? 0)));

/** What is wrong with `rows` for a lesson that had the steps `then` and has `now` here (empty: nothing). */
export function rowProblems(then: readonly StepMark[], now: readonly StepMark[], rows: readonly StepMove[]): string[] {
  let count = then.length;
  for (const row of rows) {
    const removed = row.removed ?? [];
    if (!ascending(removed) || removed.some((n) => n < 1 || n > count)) {
      return [`row ${row.id}: removed: [${removed.join(', ')}] must name steps of the ${count} it had then, ascending`];
    }
    count += row.inserted.length - removed.length;
    if (!ascending(row.inserted) || row.inserted.some((n) => n < 1 || n > count)) {
      return [`row ${row.id}: inserted: [${row.inserted.join(', ')}] must name places among the ${count} steps after it, ascending`];
    }
    const outside = row.copied?.find(([from, to]) => from === to || [from, to].some((n) => !Number.isInteger(n) || n < 1 || n > count));
    if (outside) return [`row ${row.id}: copied: [${outside.join(', ')}] must name two steps of the ${count} after it`];
  }
  if (count !== now.length) return [`its new rows make its ${then.length} steps ${count}, but it has ${now.length} here`];
  const problems: string[] = [];
  const there = placesOfOnes(then);
  const here = placesOfOnes(now);
  then.forEach((step, i) => {
    const n = i + 1;
    const m = through(n, rows);
    if (m === null) return;
    const found = there.has(markKey(step)) ? here.get(markKey(step)) : undefined;
    if (found !== undefined && found !== m) {
      problems.push(`step ${n} („${step.title}“) is step ${found} here, but its rows put it at ${m}`);
    } else if (step.task !== now[m - 1]?.task) {
      const what = step.task ? 'stops being a task' : 'turns into a task';
      problems.push(`step ${n} ${what} here (step ${m}): its row takes it out and puts it back in (removed: [${n}], inserted: [${m}])`);
    }
  });
  return problems;
}

/** Do `rows` change the server's rows of a lesson of `count` steps: a tick moves, goes out or is copied? */
export function touchesServer(count: number, rows: readonly StepMove[]): boolean {
  for (let n = 1; n <= count; n++) if (through(n, rows) !== n) return true;
  return rows.some((row) => (row.copied?.length ?? 0) > 0);
}

/** One row of the server's progress table: a tick (or a tick taken away, `undone`) of one learner. */
export interface Tick {
  user: string;
  step: number;
  at: string;
  undone: boolean;
}

const sortTicks = (ticks: Tick[]) => ticks.sort((a, b) => (a.user < b.user ? -1 : a.user > b.user ? 1 : a.step - b.step));
const time = (n: number) =>
  `2026-01-01 ${String(Math.floor(n / 3600)).padStart(2, '0')}:${String(Math.floor(n / 60) % 60).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}.000Z`;

/** Ticks of three made-up learners on a lesson of `count` steps: every step, every other one (some taken away), the last. */
export function sampleTicks(count: number): Tick[] {
  const ticks: Tick[] = [{ user: 'a', step: 0, at: time(0), undone: false }];
  for (let n = 1; n <= count; n++) {
    ticks.push({ user: 'a', step: n, at: time(n), undone: false });
    if (n % 2 === 1) ticks.push({ user: 'b', step: n, at: time(1000 + n), undone: n % 4 === 1 });
  }
  ticks.push({ user: 'c', step: count, at: time(2000), undone: false });
  return sortTicks(ticks);
}

/** Where a device puts `ticks` after `rows` (moves.ts › moveLesson): the server must hold the same. Step 0 (finished) stays. */
export function deviceTicks(ticks: readonly Tick[], rows: readonly StepMove[]): Tick[] {
  const out: Tick[] = [];
  for (const user of new Set(ticks.map((t) => t.user))) {
    const mine = ticks.filter((t) => t.user === user && t.step > 0);
    out.push(...ticks.filter((t) => t.user === user && t.step === 0));
    let progress = {
      seenSteps: mine.map((t) => t.step),
      doneSteps: mine.filter((t) => !t.undone).map((t) => t.step),
      tickedAt: Object.fromEntries(mine.map((t) => [String(t.step), t.at])),
    } as unknown as LessonProgress;
    for (const row of rows) progress = moveLesson(progress, row);
    const done = new Set(progress.doneSteps);
    for (const [step, at] of Object.entries(progress.tickedAt ?? {}))
      out.push({ user, step: Number(step), at, undone: !done.has(Number(step)) });
  }
  return sortTicks(out);
}

/**
 * The server's ticks of `lesson` after `migrations` ran on a progress table that held `ticks`: the table as
 * PocketBase keeps it (an id of its own by default, one row per learner, lesson and step), and of PocketBase
 * only what a step move's migration uses, app.db().newQuery(sql).bind(values).execute().
 */
export function serverTicks(lesson: string, ticks: readonly Tick[], migrations: readonly { name: string; source: string }[]): Tick[] {
  // Loaded here, not on import: --help and the checks that need no server stay without its warning.
  const { DatabaseSync } = createRequire(import.meta.url)('node:sqlite') as typeof import('node:sqlite');
  const db = new DatabaseSync(':memory:');
  db.exec(
    "CREATE TABLE progress (id TEXT PRIMARY KEY DEFAULT ('r' || lower(hex(randomblob(7)))) NOT NULL, user TEXT DEFAULT '' NOT NULL, " +
      "lesson TEXT DEFAULT '' NOT NULL, step NUMERIC DEFAULT 0 NOT NULL, done_at TEXT DEFAULT '' NOT NULL, undone BOOLEAN DEFAULT FALSE NOT NULL);" +
      'CREATE UNIQUE INDEX idx_progress_user_lesson_step ON progress (user, lesson, step);',
  );
  const add = db.prepare('INSERT INTO progress (user, lesson, step, done_at, undone) VALUES (?, ?, ?, ?, ?)');
  for (const t of ticks) add.run(t.user, lesson, t.step, t.at, t.undone ? 1 : 0);
  const app = {
    db: () => ({
      newQuery: (sql: string) => {
        let values: Record<string, unknown> = {};
        const query = {
          bind: (more: Record<string, unknown>) => {
            values = { ...values, ...more };
            return query;
          },
          execute: () => {
            // PocketBase writes a value as {:name}, SQLite as :name; only the names the query uses.
            const names = [...new Set([...sql.matchAll(/\{:(\w+)\}/g)].map((m) => m[1] as string))];
            const bound = Object.fromEntries(names.map((name) => [name, values[name] as number | string]));
            db.prepare(sql.replace(/\{:(\w+)\}/g, ':$1')).run(bound);
          },
        };
        return query;
      },
    }),
  };
  for (const { name, source } of migrations) {
    const ups: ((app: unknown) => void)[] = [];
    runInNewContext(source, { migrate: (up: (app: unknown) => void) => ups.push(up) }, { filename: name });
    for (const up of ups) up(app);
  }
  const rows = db.prepare('SELECT user, step, done_at, undone FROM progress WHERE lesson = ?').all(lesson) as {
    user: string;
    step: number;
    done_at: string;
    undone: number;
  }[];
  return sortTicks(rows.map((r) => ({ user: r.user, step: Number(r.step), at: r.done_at, undone: Boolean(r.undone) })));
}

/** The ticks of `ticks`, each as "step←step it came from" (made-up times name it), for a message. */
function where(ticks: readonly Tick[], from: readonly Tick[]): string {
  return ticks
    .filter((t) => t.step > 0)
    .map(
      (t) => `${t.user}:${t.step}←${from.find((f) => f.user === t.user && f.at === t.at)?.step ?? '?'}${t.undone ? ' (taken away)' : ''}`,
    )
    .join(', ');
}

/** What is wrong with the server side of `rows` for a lesson of `count` steps (empty: nothing): no migration, or one that moves differently. */
export function migrationProblems(
  lesson: string,
  count: number,
  rows: readonly StepMove[],
  added: readonly { name: string; source: string }[],
): string[] {
  if (!touchesServer(count, rows)) return [];
  const mine = added.filter((m) => m.source.includes(`'${lesson}'`) || m.source.includes(`"${lesson}"`));
  if (mine.length === 0) {
    return [
      `its rows move, drop or copy ticks, and no new migration in ${MIGRATIONS} names it: add one that renumbers its rows the same way (like 1766801800_devices_23.js) and name it in the header of ${MOVES}`,
    ];
  }
  const names = `${mine.length === 1 ? 'the migration' : 'the migrations'} ${mine.map((m) => m.name).join(', ')}`;
  const ticks = sampleTicks(count);
  let server: Tick[];
  try {
    server = serverTicks(lesson, ticks, mine);
  } catch (e) {
    return [
      `${names} did not run on a copy of the progress table (${(e as Error).message}); a step move's migration uses only app.db().newQuery(…).bind(…).execute(), like 1766801800_devices_23.js`,
    ];
  }
  const device = deviceTicks(ticks, rows);
  if (JSON.stringify(server) === JSON.stringify(device)) return [];
  return [
    [
      `${names} ${mine.length === 1 ? 'leaves' : 'leave'} the server's ticks elsewhere than its rows leave a device's (learner:step←step it was on there):`,
      `      a device: ${where(device, ticks)}`,
      `      server:   ${where(server, ticks)}`,
    ].join('\n'),
  ];
}

/** One language's version of a lesson that is live on the base: its steps there and here. */
export interface Version {
  lang: string;
  before: StepMark[];
  now: StepMark[];
}

/**
 * What is wrong with one lesson against the base, and what is only worth a note. Its rows and the server's rows
 * are the lesson's, not a language's: when it has new rows, every live language has to show the change they
 * describe, and the migration is checked once.
 */
export function lessonProblems(
  id: string,
  versions: readonly Version[],
  rows: readonly StepMove[],
  added: readonly { name: string; source: string }[],
  base: string,
): { problems: string[]; notes: string[] } {
  const problems: string[] = [];
  const looks = versions.map((v) => {
    const change = changedPlaces(v.before, v.now);
    // Steps to read added at the end need no row; a row that names them is checked all the same.
    return { ...v, change, same: !change && v.before.length === v.now.length };
  });
  if (rows.length === 0) {
    for (const v of looks.filter((v) => v.change)) {
      problems.push(
        `${v.lang}/${id}: against ${base}, ${v.change}. No new row in STEP_MOVES names it: add one at the end (${MOVES}, "When to add a row") and, when a number moves, its server migration.`,
      );
    }
    return { problems, notes: [] };
  }
  const ids = rows.map((r) => r.id).join(', ');
  const moved = looks.filter((v) => !v.same);
  const first = moved[0];
  if (first === undefined)
    return { problems, notes: [`${id}: new rows (${ids}) but its steps are ${base}'s: not checked (a change already there?)`] };
  for (const v of looks) {
    if (v.same) {
      problems.push(
        `${v.lang}/${id}: its steps are ${base}'s, but the new rows (${ids}) move them, as ${first.lang}'s changed: every language of a lesson keeps the same steps`,
      );
    } else {
      for (const p of rowProblems(v.before, v.now, rows)) problems.push(`${v.lang}/${id}: ${p}`);
    }
  }
  for (const p of migrationProblems(id, first.before.length, rows, added)) problems.push(`${id}: ${p}`);
  return { problems, notes: [] };
}

/** The two values of site.config.yaml that learners' saved progress hangs on. */
export interface SiteName {
  siteId?: unknown;
  url?: unknown;
}

/** A lesson live on the base that this checkout does not show whole. */
export interface GoneLesson {
  lang: string;
  id: string;
  /** Its folder is still here: a draft, not published, or without steps. */
  here: boolean;
}

/**
 * What learners of the base's site would lose, besides ticks on moved steps. `removed`: the lessons
 * (or languages) that new change notes say are removed.
 */
export function lossProblems(
  was: SiteName,
  is: SiteName,
  gone: readonly GoneLesson[],
  removed: ReadonlySet<string>,
  base: string,
): string[] {
  if (was.url !== is.url) return [];
  const problems = gone
    .filter((l) => !removed.has(l.id) && !removed.has(l.lang))
    .map(
      (l) =>
        `${l.lang}/${l.id}: live on ${base}, ${l.here ? 'without its steps' : 'gone'} here: its address and its ticks lead nowhere. Meant? Say so in a new file in changes/ (section: Removed) that names \`${l.id}\``,
    );
  // src/lib/progress/local.ts keeps every learner's progress in the browser under siteId.
  if (was.siteId !== is.siteId)
    problems.push(
      `site.config.yaml: siteId is ${is.siteId} here, ${was.siteId} on ${base}: every learner of this site would start from nothing`,
    );
  return problems;
}

/** What change notes added since `rev` say is removed: the words they put in backticks. */
function removedSince(rev: string): Set<string> {
  const old = new Set(gitLines(['ls-tree', '--name-only', `${rev}:changes`]).map((name) => `changes/${name}`));
  const added = readChanges('.').changes.filter((c) => c.section === 'Removed' && !old.has(c.file));
  return new Set(added.flatMap((c) => [...c.entry.matchAll(/`([^`]+)`/g)].map((m) => m[1] ?? '')));
}

/** The lesson folders of a language at `rev`. */
function lessonIdsAt(rev: string, lang: string): string[] {
  return gitLines(['ls-tree', '--name-only', `${rev}:content/${lang}/lessons`]);
}

function gitLines(args: string[]): string[] {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
      .split('\n')
      .filter(Boolean);
  } catch {
    return [];
  }
}

const siteFacts = (config: Record<string, unknown>): SiteFacts => ({
  features: (config.features ?? {}) as Record<string, unknown>,
  allowUnverified: unverifiedAllowed(config.allowUnverified, config.url),
});

function main() {
  answerHelp(import.meta.url);
  const { values } = parseArgs({ options: { base: { type: 'string' } } });
  const base = values.base;
  if (!base) throw new Error('name the commit to compare with: --base HEAD^1 (see --help)');
  const then = fileAt(base, MOVES);
  if (then === undefined) throw new Error(`no ${MOVES} at ${base} (a shallow clone? CI fetches the whole history)`);
  const shipped = new Set(movesRows(then).map((row) => row.match(/^\{id:'([^']*)'/)?.[1]));
  const fresh = STEP_MOVES.filter((row) => !shipped.has(row.id));
  const old = new Set(gitLines(['ls-tree', '--name-only', `${base}:${MIGRATIONS}`]));
  const added = (existsSync(MIGRATIONS) ? readdirSync(MIGRATIONS) : [])
    .filter((name) => name.endsWith('.js') && !old.has(name))
    .sort()
    .map((name) => ({ name, source: readFileSync(join(MIGRATIONS, name), 'utf8') }));
  const siteThen = (parse(fileAt(base, 'site.config.yaml') ?? '') ?? {}) as Record<string, unknown>;
  const site = siteFacts(siteThen);

  // Rows and the server's rows are per lesson, so every language of a lesson is looked at together.
  const versions = new Map<string, Version[]>();
  const gone: GoneLesson[] = [];
  const shownHere = siteLangs().langs;
  for (const lang of Array.isArray(siteThen.locales) ? siteThen.locales.map(String) : contentLangs()) {
    const here = new Set(shownHere.includes(lang) ? lessonIds(lang) : []);
    for (const id of lessonIdsAt(base, lang)) {
      const path = lessonFile(lang, id);
      const before = readSteps(fileAt(base, path), site);
      if (!before?.live) continue;
      const now = here.has(id) ? readSteps(readFileSync(path, 'utf8'), site) : undefined;
      if (!now?.live) gone.push({ lang, id, here: now !== undefined });
      if (now) versions.set(id, [...(versions.get(id) ?? []), { lang, before: before.steps, now: now.steps }]);
    }
  }
  const losses = lossProblems(siteThen, readSiteConfig(), gone, removedSince(base), base);
  const problems: string[] = [];
  const notes: string[] = [];
  for (const [id, list] of versions) {
    const found = lessonProblems(
      id,
      list,
      fresh.filter((row) => row.lesson === id),
      added,
      base,
    );
    problems.push(...found.problems);
    notes.push(...found.notes);
  }
  const live = [...versions.values()].reduce((n, list) => n + list.length, 0);
  const liveIds = new Set(versions.keys());
  for (const row of fresh.filter((r) => !liveIds.has(r.lesson))) {
    notes.push(`${row.lesson}: new row ${row.id}, but the lesson is not live on ${base} (a lesson that never was needs no row)`);
  }
  for (const note of notes) console.log(`step-moves:needed: note: ${note}`);
  if (problems.length || losses.length) {
    throw new Error(
      [
        ...(losses.length ? [`${losses.length} problem(s) against ${base}: learners would lose what they saved.`] : []),
        ...losses.map((p) => `  ${p}`),
        ...(problems.length
          ? [
              `${problems.length} problem(s) against ${base}: a step's number is its place in the lesson, so saved ticks would land on other steps.`,
            ]
          : []),
        ...problems.map((p) => `  ${p}`),
      ].join('\n'),
    );
  }
  console.log(`step-moves:needed: ${live} live lesson versions on ${base}, every changed one with its rows and migration: OK`);
}

if (isMain(import.meta.url)) {
  try {
    main();
  } catch (e) {
    console.error(`step-moves:needed: ${(e as Error).message}`);
    process.exit(1);
  }
}
