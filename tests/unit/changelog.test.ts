import { cpSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { gather, parseChange, readChanges, release } from '../../scripts/lib/changelog';

const LOG = `# Changelog

Intro.

## [Unreleased]

### Fixed
- An old fix.

### Added
- An old addition.

## [0.1.0] - 2026-12-14

### Added
- The start.

[Unreleased]: https://example.org/r/compare/abc123...HEAD
[0.1.0]: https://example.org/r/commit/abc123
`;

describe('changes/ (one file per change)', () => {
  it('every file of changes/ is a valid piece', () => {
    expect(readChanges('.').problems).toEqual([]);
  });

  it('reads a piece and names what is wrong with a bad one', () => {
    expect(parseChange('changes/a.md', 'section: Fixed\n\n**Wi-Fi** stays whole.\nOn every phone.\n')).toEqual({
      file: 'changes/a.md',
      section: 'Fixed',
      entry: '- **Wi-Fi** stays whole.\n  On every phone.',
    });
    expect(parseChange('changes/b.md', 'section: Fixed\n\n- Already a list item.')).toMatchObject({ entry: '- Already a list item.' });
    expect(parseChange('changes/c.md', 'section: Improved\n\nx')).toBe(
      'changes/c.md: "Improved" is not a section (Added, Changed, Deprecated, Removed, Fixed, Security)',
    );
    expect(parseChange('changes/d.md', 'Fixed: x')).toMatch(/^changes\/d\.md: start with "section:/);
  });

  it('gathers the pieces after the entries already there, sections in Keep a Changelog order', () => {
    const pieces = [
      { file: 'changes/x.md', section: 'Added' as const, entry: '- A new addition.' },
      { file: 'changes/y.md', section: 'Removed' as const, entry: '- A removal.' },
    ];
    const preview = gather(LOG, pieces);
    expect(preview).toContain(
      '## [Unreleased]\n\n### Added\n- An old addition.\n- A new addition.\n\n### Removed\n- A removal.\n\n### Fixed\n- An old fix.\n\n## [0.1.0]',
    );
    const out = gather(LOG, pieces, { version: '0.2.0', date: '2026-12-25' });
    expect(out).toContain('## [Unreleased]\n\n## [0.2.0] - 2026-12-25\n\n### Added\n- An old addition.\n- A new addition.');
    expect(out).toContain('## [0.1.0] - 2026-12-14\n\n### Added\n- The start.\n');
    expect(
      out.endsWith(
        '[Unreleased]: https://example.org/r/compare/v0.2.0...HEAD\n[0.2.0]: https://example.org/r/compare/abc123...v0.2.0\n[0.1.0]: https://example.org/r/commit/abc123\n',
      ),
    ).toBe(true);
  });

  it('a release writes CHANGELOG.md and empties changes/ (its README stays)', () => {
    const root = mkdtempSync(join(tmpdir(), 'changelog-'));
    writeFileSync(join(root, 'CHANGELOG.md'), LOG);
    cpSync('changes/README.md', join(root, 'changes/README.md'));
    writeFileSync(join(root, 'changes/wifi.md'), 'section: Fixed\n\nWi-Fi stays whole.\n');
    expect(release(root, '0.2.0', '2026-12-25').map((c) => c.file)).toEqual(['changes/wifi.md']);
    expect(readFileSync(join(root, 'CHANGELOG.md'), 'utf8')).toContain('### Fixed\n- An old fix.\n- Wi-Fi stays whole.');
    expect(readdirSync(join(root, 'changes'))).toEqual(['README.md']);
    writeFileSync(join(root, 'changes/fix.txt'), 'section: Fixed\n\nx\n');
    expect(readChanges(root).problems).toEqual(['changes/fix.txt: name it <something>.md, or it is never gathered']);
  });
});
