/**
 * Lesson orders across open pull requests: two lessons may not share an `order:` in one language
 * (tests/unit/content.test.ts). Each pull request's CI sees only itself on top of main, so two
 * branches that each pass can still take the same number, and main fails once both are merged
 * (2026-12-25: lessons 49 and 50 both at 118). This reads the lessons here and every `order:` an
 * open pull request sets (a new lesson, or a changed order), and names each clash with the nearest
 * free numbers. Run it before turning on auto-merge for a lesson pull request (docs/LESSONS.md).
 * Needs the GitHub CLI (`gh`), signed in; the repository is origin's. The open pull request of the
 * branch checked out here is left out: this tree is its newest state, so renumber and run it again.
 * Exit 0: no clash. 1: a clash. 2: nothing was checked (gh missing or signed out, a rate limit, an
 * API error); try again later.
 *
 *   npm run lessons:orders                     clashes between this tree and the open pull requests
 *   npm run lessons:orders -- --list           also every order, with where it comes from
 *   npm run lessons:orders -- --repo <o>/<r>   another repository than origin's
 */
import { execFileSync } from 'node:child_process';
import { parseArgs } from 'node:util';
import { answerHelp } from './lib/cli.ts';
import { contentLangs, lessonIds, readLesson } from './lib/lessons.ts';

/** One lesson's order in one language, and where it is set: `here` (this tree) or a pull request. */
export interface OrderEntry {
  lang: string;
  lesson: string;
  order: number;
  where: string;
}

/** A lesson file in a pull request's diff that sets `order:` (a `+order: N` line). */
const LESSON_FILE = /^content\/([^/]+)\/lessons\/([^/]+)\/index\.md$/;

/** The order a pull request's patch of one lesson file sets, or undefined: it leaves the order alone. */
export function orderInPatch(patch: string | undefined): number | undefined {
  const m = patch?.match(/^\+order:\s*(\d+)\s*(?:#.*)?$/m);
  return m ? Number(m[1]) : undefined;
}

/**
 * The lessons as they stand once every pull request is merged: this tree's orders, each replaced
 * by a pull request that sets that lesson's order, without the lessons a pull request removes or
 * renames (`gone`, "<lang>/<id>": its number is free). Two pull requests that set one lesson's order
 * both stay (each with its number), so a disagreement between them shows too.
 */
export function merged(here: readonly OrderEntry[], prs: readonly OrderEntry[], gone: readonly string[] = []): OrderEntry[] {
  const set = new Set([...prs.map((e) => `${e.lang}/${e.lesson}`), ...gone]);
  return [...here.filter((e) => !set.has(`${e.lang}/${e.lesson}`)), ...prs];
}

/** A remote URL without its user and password (a token): safe to print. */
export const withoutUserinfo = (url: string): string => url.replace(/^([a-z][a-z0-9+.-]*:\/\/)[^@/]*@/i, '$1');

/** The open pull request of the branch checked out here (same branch, same repository): this tree is newer. */
export function isThisBranch(
  pr: { head: { ref: string; repo: { full_name: string } | null } },
  branch: string,
  origin: string | undefined,
): boolean {
  return pr.head.ref === branch && origin !== undefined && pr.head.repo?.full_name.toLowerCase() === origin.toLowerCase();
}

/** Each order that two different lessons (or one lesson at two numbers) share in one language. */
export function clashes(entries: readonly OrderEntry[]): { lang: string; order: number; entries: OrderEntry[] }[] {
  const by = new Map<string, OrderEntry[]>();
  for (const e of entries) by.set(`${e.lang} ${e.order}`, [...(by.get(`${e.lang} ${e.order}`) ?? []), e]);
  const out = [];
  for (const list of by.values()) {
    const [first] = list;
    if (first && new Set(list.map((e) => e.lesson)).size > 1) out.push({ lang: first.lang, order: first.order, entries: list });
  }
  // One lesson set to two numbers by two pull requests: whichever merges last wins, so say so.
  const byLesson = new Map<string, OrderEntry[]>();
  for (const e of entries) byLesson.set(`${e.lang}/${e.lesson}`, [...(byLesson.get(`${e.lang}/${e.lesson}`) ?? []), e]);
  for (const list of byLesson.values()) {
    const [first] = list;
    if (first && new Set(list.map((e) => e.order)).size > 1) out.push({ lang: first.lang, order: first.order, entries: list });
  }
  return out.sort((a, b) => a.lang.localeCompare(b.lang) || a.order - b.order);
}

/** The free orders nearest `order` in one language (up to `count`, the closest first, lower first on a tie). */
export function freeNear(entries: readonly OrderEntry[], lang: string, order: number, count = 3): number[] {
  const used = new Set(entries.filter((e) => e.lang === lang).map((e) => e.order));
  const free: number[] = [];
  for (let d = 1; free.length < count && d < 1000; d++) {
    for (const n of [order - d, order + d]) if (n > 0 && !used.has(n) && free.length < count) free.push(n);
  }
  return free;
}

/** This tree's lessons, every language, drafts too (the content test counts them). */
function hereEntries(): OrderEntry[] {
  return contentLangs().flatMap((lang) =>
    lessonIds(lang).flatMap((id) => {
      const order = readLesson(lang, id).data.order;
      return typeof order === 'number' ? [{ lang, lesson: id, order, where: 'here' }] : [];
    }),
  );
}

/** Nothing was checked: gh is missing or signed out, a rate limit, an API error (exit 2). */
class CouldNotCheck extends Error {}

function gh(path: string): unknown {
  try {
    const out = execFileSync('gh', ['api', path], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
    return JSON.parse(out);
  } catch (e) {
    const err = e as NodeJS.ErrnoException & { stderr?: string };
    if (err.code === 'ENOENT') throw new CouldNotCheck('needs the GitHub CLI (gh), signed in: https://cli.github.com');
    const last = String(err.stderr || err.message)
      .trim()
      .split('\n')
      .pop();
    throw new CouldNotCheck(`could not read gh api ${path}: ${last}`);
  }
}

/** Every page of a list endpoint (`--paginate` can stop after the first page; this does not). */
function all<T>(path: string): T[] {
  const out: T[] = [];
  for (let page = 1; ; page++) {
    const items = gh(`${path}${path.includes('?') ? '&' : '?'}per_page=100&page=${page}`) as T[];
    out.push(...items);
    if (items.length < 100) return out;
  }
}

const git = (...args: string[]): string => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

/** origin's repository on GitHub ("owner/name"), or undefined: origin is elsewhere (or none). */
function originRepo(): string | undefined {
  let url: string;
  try {
    url = git('remote', 'get-url', 'origin');
  } catch {
    return undefined;
  }
  return (url.match(/github\.com[:/]([^/]+\/[^/]+?)(?:\.git)?$/) ?? url.match(/\/git\/([^/]+\/[^/]+?)(?:\.git)?$/))?.[1];
}

/** For the error: origin's address without a token in it. */
function originShown(): string {
  try {
    return withoutUserinfo(git('remote', 'get-url', 'origin'));
  } catch {
    return 'none';
  }
}

/** A lesson file's `order:` at a pull request's head (a diff too large for a patch, a renamed lesson). */
function orderAt(repo: string, path: string, sha: string): number | undefined {
  const file = gh(`repos/${repo}/contents/${path}?ref=${sha}`) as { content?: string };
  const text = Buffer.from(file.content ?? '', 'base64').toString('utf8');
  const m = text.match(/^order:\s*(\d+)\s*(?:#.*)?$/m);
  return m ? Number(m[1]) : undefined;
}

interface Pull {
  number: number;
  head: { ref: string; sha: string; repo: { full_name: string } | null };
}

/** The orders the open pull requests set, the lessons they remove or rename, and the one left out as this branch's. */
function prEntries(repo: string, branch: string, origin: string | undefined) {
  const entries: OrderEntry[] = [];
  const gone: string[] = [];
  let skipped: number | undefined;
  for (const pr of all<Pull>(`repos/${repo}/pulls?state=open`)) {
    if (isThisBranch(pr, branch, origin)) {
      skipped = pr.number;
      continue;
    }
    type PrFile = { filename: string; status: string; patch?: string; previous_filename?: string };
    for (const f of all<PrFile>(`repos/${repo}/pulls/${pr.number}/files`)) {
      const before = f.previous_filename?.match(LESSON_FILE);
      if (before && f.status === 'renamed') gone.push(`${before[1]}/${before[2]}`);
      const m = f.filename.match(LESSON_FILE);
      if (!m) continue;
      if (f.status === 'removed') {
        gone.push(`${m[1]}/${m[2]}`);
        continue;
      }
      // No patch (a diff too large to show) or a renamed lesson: read its order at the pull request's head.
      const read = f.patch === undefined || f.status === 'renamed';
      const order = orderInPatch(f.patch) ?? (read ? orderAt(repo, f.filename, pr.head.sha) : undefined);
      if (order !== undefined) entries.push({ lang: m[1] as string, lesson: m[2] as string, order, where: `#${pr.number}` });
    }
  }
  return { entries, gone, skipped };
}

function main() {
  answerHelp(import.meta.url);
  const { values } = parseArgs({ options: { list: { type: 'boolean' }, repo: { type: 'string' } } });
  const origin = originRepo();
  const repo = values.repo ?? origin;
  if (!repo) throw new Error(`origin (${originShown()}) is not a GitHub repository: name it with --repo <owner>/<name>`);
  const branch = git('rev-parse', '--abbrev-ref', 'HEAD');
  const here = hereEntries();
  const { entries: prs, gone, skipped } = prEntries(repo, branch, origin);
  const lessons = merged(here, prs, gone);
  if (values.list) {
    for (const e of [...lessons].sort((a, b) => a.lang.localeCompare(b.lang) || a.order - b.order || a.lesson.localeCompare(b.lesson))) {
      console.log(`${e.lang} ${String(e.order).padStart(4)}  ${e.lesson}  (${e.where})`);
    }
  }
  const found = clashes(lessons);
  // The same clash in every language is one line: "lt, en: …".
  const lines = new Map<string, string[]>();
  for (const c of found) {
    const who = c.entries.map((e) => `${e.lesson} at ${e.order} (${e.where})`).join(', ');
    const line = `${who}. Free near ${c.order}: ${freeNear(lessons, c.lang, c.order).join(', ')}`;
    lines.set(line, [...(lines.get(line) ?? []), c.lang]);
  }
  for (const [line, langs] of lines) console.error(`${langs.join(', ')}: ${line}`);
  const at = `${branch} at ${git('rev-parse', '--short', 'HEAD')}${git('status', '--porcelain', '--', 'content') ? ' with changes' : ''}`;
  const mine = skipped === undefined ? '' : ` (#${skipped}, this branch's, read from here)`;
  const summary = `${here.length} lesson files here (${at}), ${prs.length} orders set in open pull requests of ${repo}${mine}`;
  if (found.length) {
    console.error(`lessons:orders: ${summary}: ${lines.size} clash(es). Give the newer lesson a free number, in every language.`);
    process.exit(1);
  }
  console.log(`lessons:orders: ${summary}: no clash: OK`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    main();
  } catch (e) {
    if (e instanceof CouldNotCheck) {
      console.error(`lessons:orders: ${e.message}. Nothing was checked; try again later.`);
      process.exit(2);
    }
    console.error(`lessons:orders: ${(e as Error).message}`);
    process.exit(1);
  }
}
