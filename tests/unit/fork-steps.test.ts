/**
 * The command blocks of docs/FORKING.md that the fork test runs word for word (scripts/fork-test.mjs,
 * scripts/lib/fork-steps.mjs): read as a person reads them, and the doc has the steps the test needs.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { forkBlocks } from '../../scripts/lib/fork-steps.mjs';

describe('forkBlocks', () => {
  it('reads tagged sh blocks in order, inside list items too, and leaves every other block alone', () => {
    const md = [
      '- [ ] **2. Add it**',
      '  ```sh fork-step',
      '  npm run new-locale -- es --from en',
      '  ```',
      '  ```bash',
      '  npm run dev',
      '  ```',
      '```sh fork-option',
      'npm run setup -- --yes \\',
      '  --github-pages lucia/simple-steps',
      '```',
    ].join('\n');
    expect(forkBlocks(md)).toEqual([
      { tag: 'fork-step', code: 'npm run new-locale -- es --from en', line: 2 },
      { tag: 'fork-option', code: 'npm run setup -- --yes \\\n  --github-pages lucia/simple-steps', line: 8 },
    ]);
  });

  it('a tagged block that would not run as written is an error, not skipped', () => {
    expect(() => forkBlocks('```bash fork-step\nnpm ci\n```')).toThrow(/line 1: a fork-step block must be ```sh/);
    expect(() => forkBlocks('```sh fork-steps\nnpm ci\n```')).toThrow(/line 1: unknown tag "fork-steps"/);
    expect(() => forkBlocks('text\n```sh fork-step\nnpm ci\n')).toThrow(/line 2: .* never closed/);
  });
});

describe('docs/FORKING.md', () => {
  const blocks = forkBlocks(readFileSync('docs/FORKING.md', 'utf8'));
  const steps = blocks.filter((b) => b.tag === 'fork-step').map((b) => b.code);

  it('its steps add a language from the English template, then set the site up without questions', () => {
    expect(steps).toEqual([
      expect.stringMatching(/^npm run new-locale -- es --from en --quotes \S+ --letters \S+$/),
      expect.stringMatching(/^npm run setup -- --yes /),
    ]);
  });

  it('every block is one of the project’s own commands, or deletes files of the tree', () => {
    for (const { code, line } of blocks) {
      for (const command of code.split(/\n(?! )/)) expect(command, `docs/FORKING.md:${line}`).toMatch(/^(npm run [\w:-]+ -- |rm -rf )/);
    }
  });
});
