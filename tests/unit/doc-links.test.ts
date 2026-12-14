/** The doc-link check of the gate (scripts/check-doc-links.mjs): GitHub's heading anchors and relative links. */
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { anchors, linkProblems, links, markdownFiles, slug } from '../../scripts/lib/doc-links.mjs';

describe('heading anchors (as GitHub makes them)', () => {
  it('drops punctuation and keeps double hyphens where symbols were', () => {
    expect(slug('Settings (repository → Settings → Secrets and variables → Actions)')).toBe(
      'settings-repository--settings--secrets-and-variables--actions',
    );
    expect(slug('Mode (a): public repository, its own GitHub Pages (zero config)')).toBe(
      'mode-a-public-repository-its-own-github-pages-zero-config',
    );
    expect(slug('Old `addresses`')).toBe('old-addresses');
    expect(slug('Ką daryti?')).toBe('ką-daryti');
  });

  it('numbers repeated headings and ignores headings in code', () => {
    expect([...anchors('# A\n## A\n## 1. Start: `npm run x`\n```\n# B\n```\n<a id="x"></a>')]).toEqual([
      'a',
      'a-1',
      '1-start-npm-run-x',
      'x',
    ]);
  });
});

describe('links', () => {
  it('finds Markdown, reference and HTML links, not those in code', () => {
    const md = '[a](x.md) ![b](img.png "t")\n[ref]: y.md\n<img src="z.png">\n`[c](no.md)`\n```\n[d](no.md)\n```';
    expect(links(md).map((l) => l.target)).toEqual(['x.md', 'img.png', 'y.md', 'z.png']);
  });

  it('reports a missing file and a missing anchor, skips outside links', () => {
    const root = mkdtempSync(join(tmpdir(), 'doc-links-'));
    mkdirSync(join(root, 'docs'));
    writeFileSync(join(root, 'docs', 'B.md'), '# Real heading\n');
    writeFileSync(
      join(root, 'README.md'),
      '[ok](docs/B.md#real-heading) [gone](docs/C.md) [bad](docs/B.md#nope) [web](https://example.org/x) [self](#top)\n# Top\n',
    );
    expect(markdownFiles(root)).toEqual(['README.md', 'docs/B.md']);
    expect(linkProblems('README.md', root)).toEqual([
      'README.md:1: docs/C.md → no such file',
      'README.md:1: docs/B.md#nope → no heading #nope in docs/B.md',
    ]);
  });
});
