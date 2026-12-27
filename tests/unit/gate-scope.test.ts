// SPDX-License-Identifier: MIT
// scripts/gate-scope.sh: which lessons a Gate run walks page by page (.github/workflows/ci.yml, the scope job).
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const script = resolve('scripts/gate-scope.sh');

/** A repository with main (one commit) and a merge commit that changes `files`; the script's outputs. */
function scope(files: Record<string, string>, event = 'pull_request'): Record<string, string> {
  const dir = mkdtempSync(join(tmpdir(), 'gate-scope-'));
  const git = (...args: string[]) => execFileSync('git', args, { cwd: dir, stdio: 'pipe' });
  const write = (path: string, text: string) => {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), text);
  };
  git('init', '-q', '-b', 'main');
  git('config', 'user.email', 'test@example.com');
  git('config', 'user.name', 'test');
  write('content/en/lessons/01-email/index.md', 'image: media/shared/mail/inbox.svg\n');
  write('content/lt/lessons/01-email/index.md', 'image: media/shared/mail/inbox.svg\n');
  write('content/en/lessons/02-other/index.md', 'text\n');
  write('content/en/lessons/03-detour/index.md', 'detour: 02-other\n');
  write('src/a.ts', '');
  git('add', '-A');
  git('commit', '-qm', 'main');
  git('checkout', '-qb', 'pr');
  for (const [path, text] of Object.entries(files)) write(path, text);
  git('add', '-A');
  git('commit', '-qm', 'pr');
  git('checkout', '-q', 'main');
  git('merge', '-q', '--no-ff', '--no-edit', 'pr');
  const out = join(dir, 'out');
  writeFileSync(out, '');
  execFileSync('bash', [script], { cwd: dir, env: { ...process.env, EVENT: event, GITHUB_OUTPUT: out }, stdio: 'pipe' });
  return Object.fromEntries(
    readFileSync(out, 'utf8')
      .trim()
      .split('\n')
      .map((line) => [line.slice(0, line.indexOf('=')), line.slice(line.indexOf('=') + 1)]),
  );
}

const sorted = (list: string) => list.split(',').sort().join(',');

describe('gate-scope.sh', () => {
  it("a pull request of lessons' own files walks those lessons: their pages in one job, the others as for every lesson", () => {
    const out = scope({ 'content/lt/lessons/02-other/index.md': 'new\n', 'changes/x.md': 'x\n' });
    // 03-detour names 02-other (a detour): its pages are walked too.
    expect(sorted(out.lessons ?? '')).toBe('02-other,03-detour');
    expect(JSON.parse(out.matrix ?? '').map((j: { tests: string }) => j.tests)).toEqual([
      'refit',
      'pages',
      'others',
      'others',
      'others',
      'others',
    ]);
  });

  it('a changed picture walks the lessons that name it, in any language', () => {
    const out = scope({ 'public/media/shared/mail/inbox.svg': '<svg/>', 'public/media/shared/mail/inbox.svg.license': 'x' });
    expect(sorted(out.lessons ?? '')).toBe('01-email');
  });

  it('more than ten lessons in scope walk every lesson in every job', () => {
    const many = Object.fromEntries(Array.from({ length: 11 }, (_, i) => [`content/en/lessons/${String(i + 10)}-new/index.md`, 'new\n']));
    const out = scope(many);
    expect(out.lessons).toBe('');
    expect(JSON.parse(out.matrix ?? '').length).toBe(8);
  });

  it('notes only walk no lesson', () => {
    expect(scope({ 'docs/NOTE.md': 'x\n' }).lessons).toBe('none');
  });

  it('any other file, or main, walks every lesson in eight jobs', () => {
    // capture/: its marks and numbers feed every lesson's screenshots.
    for (const out of [
      scope({ 'src/a.ts': 'x' }),
      scope({ 'content/lt/levels.yaml': 'x' }),
      scope({ 'capture/picture-marks.json': '{}' }),
      scope({ 'changes/x.md': 'x' }, 'push'),
    ]) {
      expect(out.lessons).toBe('');
      expect(JSON.parse(out.matrix ?? '').length).toBe(8);
    }
  });
});
