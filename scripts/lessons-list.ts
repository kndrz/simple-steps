/**
 * The lessons of one language that a fork has to look at, printed from the lessons themselves, so
 * no document keeps a list that every lesson pull request edits (2026-12-25: ten lesson pull
 * requests in a row conflicted on the lists of docs/FORKING.md).
 *
 *   npm run lessons:list -- unverified            lessons with `unverified:`: button names from help pages
 *   npm run lessons:list -- country               lessons with `country:` places, each place and what it holds
 *   npm run lessons:list -- unverified --lang lt  another language than English (the template)
 */
import { existsSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { answerHelp } from './lib/cli.ts';
import { lessonIds, lessonsDir, readLesson } from './lib/lessons.ts';

export const KINDS = ['unverified', 'country'] as const;
export type Kind = (typeof KINDS)[number];

/** Lines to print: one per lesson, and for `country` one more per place. */
export function listLessons(kind: Kind, lang: string, root = '.'): string[] {
  const lines: string[] = [];
  for (const id of lessonIds(lang, root)) {
    const { data } = readLesson(lang, id, root);
    const value = data[kind];
    if (!value) continue;
    if (kind === 'unverified') lines.push(`${id}: ${String(value)}`);
    else {
      lines.push(id);
      for (const [place, what] of Object.entries(value as Record<string, unknown>)) lines.push(`  ${place}: ${String(what)}`);
    }
  }
  return lines;
}

function main() {
  answerHelp(import.meta.url);
  const { values, positionals } = parseArgs({ allowPositionals: true, options: { lang: { type: 'string' } } });
  const kind = positionals[0] as Kind;
  if (!KINDS.includes(kind)) {
    console.error(`lessons:list: say which list: ${KINDS.join(' or ')} (npm run lessons:list -- --help)`);
    process.exit(2);
  }
  const lang = values.lang ?? 'en';
  if (!existsSync(lessonsDir(lang))) {
    console.error(`lessons:list: no lessons in ${lessonsDir(lang)}`);
    process.exit(2);
  }
  const lines = listLessons(kind, lang);
  console.log(lines.length ? lines.join('\n') : `lessons:list: no lesson in ${lang} has ${kind}:`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
