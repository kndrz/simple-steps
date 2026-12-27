#!/usr/bin/env node
/**
 * One-time upgrade to translation stamps by blob id (docs/TRANSLATING.md#check), for forks and
 * branches from before them:
 *
 *   npm run migrate -- stamps
 *
 * `translatedFrom: {lang: lt, rev: <commit>}` named the commit a translation started from. A rebase
 * (or GitHub's "Rebase and merge") rewrites commit ids, so those stamps went stale. Each becomes
 * `translatedFrom: {lang: lt, source: <blob>, practice: <blob>}`: the git blob ids of the source's
 * index.md and practice.yaml at that commit (practice only when it had one then), which no rebase
 * changes. The same text as before, so nothing becomes outdated or current by this. Needs the
 * commits (a clone with its history); a commit that is not here is named, and its lesson left as it
 * is: check that translation against its source, then `npm run i18n:status -- --mark <lang>/<id>`.
 * Safe to run twice: a stamp with `source:` is done. Comments and everything else stay as they are.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { parse } from 'yaml';
import { contentLangs, lessonFile, lessonIds, practiceFile, STAMP_DIGITS, setFrontMatter, splitFrontMatter } from '../lib/lessons.ts';
import { isMain } from '../lib/cli.ts';

/** The blob id of a file at a commit (abbreviated as stamps are), or undefined: no such commit here, or no such file in it. */
function blobAt(rev: string, path: string, root: string): string | undefined {
  try {
    const id = execFileSync('git', ['rev-parse', '--verify', '--quiet', `${rev}:${path}`], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return /^[0-9a-f]{40,64}$/.test(id) ? id.slice(0, STAMP_DIGITS) : undefined;
  } catch {
    return undefined;
  }
}

export interface StampsResult {
  /** "en/01-email" … */
  changed: string[];
  /** Lessons whose `rev:` is no commit here that has their source: left as they are. */
  failed: { lesson: string; why: string }[];
}

export function migrateStamps(root = '.'): StampsResult {
  const result: StampsResult = { changed: [], failed: [] };
  for (const lang of contentLangs(root)) {
    for (const id of lessonIds(lang, root)) {
      const file = lessonFile(lang, id, root);
      const text = readFileSync(file, 'utf8');
      const data = (parse(splitFrontMatter(text)?.front ?? '') ?? {}) as { translatedFrom?: Record<string, unknown> };
      const from = data.translatedFrom;
      if (!from || typeof from !== 'object' || from.source || !from.rev || typeof from.lang !== 'string') continue;
      const rev = String(from.rev);
      const source = blobAt(rev, lessonFile(from.lang, id), root);
      if (!source) {
        result.failed.push({
          lesson: `${lang}/${id}`,
          why: `commit ${rev} is not here, or has no content/${from.lang}/lessons/${id}/index.md`,
        });
        continue;
      }
      const practice = blobAt(rev, practiceFile(from.lang, id), root);
      writeFileSync(file, setFrontMatter(text, { translatedFrom: { lang: from.lang, source, ...(practice ? { practice } : {}) } }));
      result.changed.push(`${lang}/${id}`);
    }
  }
  return result;
}

/** `npm run migrate -- stamps` (scripts/migrate.ts). */
export function main() {
  const { changed, failed } = migrateStamps();
  console.log(
    `migrate stamps: ${changed.length} translations now name their source's text by blob id${changed.length ? ` (${changed.join(', ')})` : ''}`,
  );
  for (const f of failed) {
    console.log(`  ${f.lesson}: left as it is (${f.why}): check it against its source, then npm run i18n:status -- --mark ${f.lesson}`);
  }
  console.log('Next: npm run i18n:status (nothing became outdated by this), then commit');
  if (failed.length) process.exitCode = 1;
}

if (isMain(import.meta.url)) main();
