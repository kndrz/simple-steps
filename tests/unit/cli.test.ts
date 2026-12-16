/** Every command-line tool in scripts/ (*.ts) answers --help with how to use it, and exit code 0. */
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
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
