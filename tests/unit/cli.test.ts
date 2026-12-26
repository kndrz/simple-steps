/** Every command-line tool in scripts/ (*.ts) answers --help with how to use it, and exit code 0. */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import { usage } from '../../scripts/lib/cli';

const tools = readdirSync('scripts').filter((f) => f.endsWith('.ts'));

describe('scripts/*.ts --help', () => {
  it('finds the tools', () => expect(tools).toEqual(expect.arrayContaining(['new-locale.ts', 'setup.ts'])));

  it.each(tools)('%s prints its usage and exits 0', (file) => {
    const expected = usage(pathToFileURL(`scripts/${file}`).href);
    expect(expected.length, `scripts/${file} has a doc comment at the top`).toBeGreaterThan(40);
    for (const flag of ['--help', '-h']) {
      // execFileSync throws on any exit code other than 0.
      const out = execFileSync(process.execPath, [`scripts/${file}`, flag], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
      expect(out.trim()).toBe(expected);
    }
  });
});

describe('isMain: a script that was started does its work', () => {
  it('in a folder with a space and an accented letter, and through a link to it; not when it is imported', () => {
    const dir = mkdtempSync(join(tmpdir(), 'mano žingsniai '));
    try {
      const lib = JSON.stringify(pathToFileURL('scripts/lib/cli.ts').href);
      writeFileSync(join(dir, 'tool.ts'), `import { isMain } from ${lib};\nif (isMain(import.meta.url)) console.log('ran');\n`);
      writeFileSync(join(dir, 'other.ts'), `import './tool.ts';\nconsole.log('imported');\n`);
      symlinkSync(join(dir, 'tool.ts'), join(dir, 'link.ts'));
      const run = (file: string) => execFileSync(process.execPath, [join(dir, file)], { encoding: 'utf8', stdio: 'pipe' }).trim();
      expect(run('tool.ts')).toBe('ran');
      expect(run('link.ts')).toBe('ran');
      expect(run('other.ts')).toBe('imported');
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('every script asks it this way', () => {
    const scripts = readdirSync('scripts', { recursive: true, encoding: 'utf8' }).filter((f) => /\.(ts|mjs)$/.test(f));
    expect(scripts.filter((f) => /import\.meta\.url\s*===/.test(readFileSync(join('scripts', f), 'utf8')))).toEqual([]);
  });
});
