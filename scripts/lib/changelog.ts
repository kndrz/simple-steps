/**
 * The changelog in pieces: each pull request adds one file to changes/ instead of editing
 * CHANGELOG.md, so two pull requests never clash there (changes/README.md). A release gathers the
 * pieces into CHANGELOG.md under its version and deletes them. Pure functions plus two that read
 * and write the folder; scripts/changelog.ts runs them, tests/unit/changelog.test.ts checks them.
 */
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** Keep a Changelog's sections, in its order. */
export const SECTIONS = ['Added', 'Changed', 'Deprecated', 'Removed', 'Fixed', 'Security'] as const;
export type Section = (typeof SECTIONS)[number];

export interface Change {
  file: string;
  section: Section;
  /** The entry as it goes under its section: one list item, "- " first. */
  entry: string;
}

/** One file of changes/: "section: Fixed" on its first line, a blank line, then the entry. */
export function parseChange(file: string, text: string): Change | string {
  const m = text.replace(/\r\n/g, '\n').match(/^section: *(\S+)\n\n([\s\S]*\S)\s*$/);
  if (!m) return `${file}: start with "section: <${SECTIONS.join('|')}>", then a blank line, then the entry`;
  const section = m[1] as Section;
  if (!SECTIONS.includes(section)) return `${file}: "${m[1]}" is not a section (${SECTIONS.join(', ')})`;
  const body = m[2] ?? '';
  const entry = body.startsWith('- ') ? body : `- ${body.replace(/\n(?!\n)/g, '\n  ')}`;
  return { file, section, entry };
}

/** The pieces in changes/ (every .md but README.md), sorted by file name, or the problems. */
export function readChanges(root = '.'): { changes: Change[]; problems: string[] } {
  const dir = join(root, 'changes');
  const changes: Change[] = [];
  const problems: string[] = [];
  if (!existsSync(dir)) return { changes, problems };
  for (const f of readdirSync(dir).sort()) {
    if (f === 'README.md' || f.startsWith('.')) continue;
    if (!f.endsWith('.md')) {
      problems.push(`changes/${f}: name it <something>.md, or it is never gathered`);
      continue;
    }
    const c = parseChange(`changes/${f}`, readFileSync(join(dir, f), 'utf8'));
    if (typeof c === 'string') problems.push(c);
    else changes.push(c);
  }
  return { changes, problems };
}

/**
 * CHANGELOG.md with the pieces gathered: the Unreleased section becomes `## [version] - date`
 * (its own entries first in each section, then the pieces), and a new empty Unreleased goes above.
 * With no version, the pieces only join Unreleased (a preview).
 */
export function gather(changelog: string, changes: readonly Change[], release?: { version: string; date: string }): string {
  const start = changelog.indexOf('## [Unreleased]');
  if (start < 0) throw new Error('CHANGELOG.md has no "## [Unreleased]" heading');
  const after = changelog.indexOf('\n## [', start + 1);
  const end = after < 0 ? changelog.length : after + 1;
  const old = changelog.slice(start, end);
  const sections = new Map<string, string[]>();
  let current: string | undefined;
  for (const line of old.split('\n').slice(1)) {
    const h = line.match(/^### (.+)$/);
    if (h?.[1]) {
      current = h[1];
      if (!sections.has(current)) sections.set(current, []);
    } else if (current) sections.get(current)?.push(line);
  }
  for (const c of changes) {
    const lines = sections.get(c.section) ?? [];
    while (lines.length && lines.at(-1)?.trim() === '') lines.pop();
    lines.push(...c.entry.split('\n'));
    sections.set(c.section, lines);
  }
  const order = [...SECTIONS.filter((s) => sections.has(s)), ...[...sections.keys()].filter((s) => !SECTIONS.includes(s as Section))];
  const body = order
    .map((s) => {
      const lines = sections.get(s) ?? [];
      while (lines.length && lines.at(-1)?.trim() === '') lines.pop();
      return `### ${s}\n${lines.join('\n')}\n`;
    })
    .join('\n');
  const heading = release ? `## [Unreleased]\n\n## [${release.version}] - ${release.date}` : '## [Unreleased]';
  const text = `${changelog.slice(0, start)}${heading}\n\n${body}\n${changelog.slice(end)}`.replace(/\n{3,}(?=## \[)/g, '\n\n');
  // The links at the end: Unreleased compares from the new tag, the version from the one before.
  return release
    ? text.replace(
        /^\[Unreleased\]: (.+)\/compare\/(.+)\.\.\.HEAD$/m,
        (_, base: string, from: string) =>
          `[Unreleased]: ${base}/compare/v${release.version}...HEAD\n[${release.version}]: ${base}/compare/${from}...v${release.version}`,
      )
    : text;
}

/** Writes CHANGELOG.md with the pieces gathered under the version and deletes the pieces. */
export function release(root: string, version: string, date: string): Change[] {
  const { changes, problems } = readChanges(root);
  if (problems.length) throw new Error(problems.join('\n'));
  const file = join(root, 'CHANGELOG.md');
  writeFileSync(file, gather(readFileSync(file, 'utf8'), changes, { version, date }));
  for (const c of changes) rmSync(join(root, c.file));
  return changes;
}
