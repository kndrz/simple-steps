/** docs/ARCHITECTURE.md keeps up with the code: every command-line tool in scripts/ is in its table. */
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const doc = readFileSync('docs/ARCHITECTURE.md', 'utf8');

/** The text of a section, from its heading to the next heading of the same or a higher level. */
function section(markdown: string, heading: string): string {
  const start = markdown.indexOf(heading);
  if (start < 0) return '';
  const level = heading.match(/^#+/)?.[0].length ?? 2;
  const rest = markdown.slice(start + heading.length);
  const next = rest.search(new RegExp(`^#{1,${level}} `, 'm'));
  return next < 0 ? rest : rest.slice(0, next);
}

describe('docs/ARCHITECTURE.md', () => {
  const table = section(doc, '### Command-line tools (`scripts/`)');

  it('has the table of command-line tools', () => expect(table).toContain('| File | Run with | What it does |'));

  it.each(readdirSync('scripts', { withFileTypes: true }).map((e) => (e.isDirectory() ? `${e.name}/` : e.name)))(
    'names scripts/%s',
    (name) => {
      // Each file or folder in the first column, in backticks: `check-media.mjs`, `lib/`.
      const rows = table.split('\n').filter((l) => l.startsWith('| `'));
      const named = rows.some((row) => (row.split('|')[1] ?? '').includes(`\`${name}\``));
      expect(named, `add a row for scripts/${name} to the table "Command-line tools" in docs/ARCHITECTURE.md`).toBe(true);
    },
  );
});
