/**
 * Lesson orders across open pull requests: two lessons may not share an `order:` in one language
 * (tests/unit/content.test.ts). Each pull request's CI sees only itself on top of main, so two
 * branches that each pass can still take the same number, and main fails once both are merged
 * (2026-12-25: lessons 49 and 50 both at 118). This reads the lessons here and every `order:` an
 * open pull request sets (a new lesson, or a changed order), and names each clash with the nearest
 * free numbers. Run it before turning on auto-merge for a lesson pull request (docs/LESSONS.md).
 * Needs the GitHub CLI (`gh`), signed in; the repository is origin's.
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
 * by a pull request that sets that lesson's order. Two pull requests that set one lesson's order
 * both stay (each with its number), so a disagreement between them shows too.
 */
export function merged(here: readonly OrderEntry[], prs: readonly OrderEntry[]): OrderEntry[] {
  const set = new Set(prs.map((e) => `${e.lang}/${e.lesson}`));
  return [...here.filter((e) => !set.has(`${e.lang}/${e.lesson}`)), ...prs];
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

const gh = (path: string): unknown => JSON.parse(execFileSync('gh', ['api', path], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }));

/** Every page of a list endpoint (`--paginate` can stop after the first page; this does not). */
function all<T>(path: string): T[] {
  const out: T[] = [];
  for (let page = 1; ; page++) {
    const items = gh(`${path}${path.includes('?') ? '&' : '?'}per_page=100&page=${page}`) as T[];
    out.push(...items);
    if (items.length < 100) return out;
  }
}

function originRepo(): string {
  const url = execFileSync('git', ['remote', 'get-url', 'origin'], { encoding: 'utf8' }).trim();
  const m = url.match(/github\.com[:/]([^/]+\/[^/]+?)(?:\.git)?$/) ?? url.match(/\/git\/([^/]+\/[^/]+?)(?:\.git)?$/);
  if (!m) throw new Error(`origin (${url}) is not a GitHub repository: name it with --repo <owner>/<name>`);
  return m[1] as string;
}

function prEntries(repo: string): OrderEntry[] {
  const out: OrderEntry[] = [];
  for (const pr of all<{ number: number; draft: boolean }>(`repos/${repo}/pulls?state=open`)) {
    for (const f of all<{ filename: string; status: string; patch?: string }>(`repos/${repo}/pulls/${pr.number}/files`)) {
      const m = f.filename.match(LESSON_FILE);
      if (!m || f.status === 'removed') continue;
      const order = orderInPatch(f.patch);
      if (order !== undefined) out.push({ lang: m[1] as string, lesson: m[2] as string, order, where: `#${pr.number}` });
    }
  }
  return out;
}

function main() {
  answerHelp(import.meta.url);
  const { values } = parseArgs({ options: { list: { type: 'boolean' }, repo: { type: 'string' } } });
  const repo = values.repo ?? originRepo();
  const here = hereEntries();
  const prs = prEntries(repo);
  const all = merged(here, prs);
  if (values.list) {
    for (const e of [...all].sort((a, b) => a.lang.localeCompare(b.lang) || a.order - b.order || a.lesson.localeCompare(b.lesson))) {
      console.log(`${e.lang} ${String(e.order).padStart(4)}  ${e.lesson}  (${e.where})`);
    }
  }
  const found = clashes(all);
  // The same clash in every language is one line: "lt, en: …".
  const lines = new Map<string, string[]>();
  for (const c of found) {
    const who = c.entries.map((e) => `${e.lesson} at ${e.order} (${e.where})`).join(', ');
    const line = `${who}. Free near ${c.order}: ${freeNear(all, c.lang, c.order).join(', ')}`;
    lines.set(line, [...(lines.get(line) ?? []), c.lang]);
  }
  for (const [line, langs] of lines) console.error(`${langs.join(', ')}: ${line}`);
  const summary = `${here.length} lesson files here, ${prs.length} orders set in open pull requests of ${repo}`;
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
    console.error(`lessons:orders: ${(e as Error).message}`);
    process.exit(1);
  }
}
