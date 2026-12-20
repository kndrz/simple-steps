/**
 * The command blocks of docs/FORKING.md that the fork test runs word for word (scripts/fork-test.mjs,
 * scripts/lib/fork-steps.mjs): read as a person reads them, and the doc has the steps the test needs.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { forkBlocks, forkTestSkip, shellCommands, UPSTREAM_SITE } from '../../scripts/lib/fork-steps.mjs';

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
      expect.stringMatching(
        /^npm run new-locale -- es --from en --quotes \S+ --letters \S+ \\\n {2}--position-words "[^"]+" \\\n {2}--control-words "[^"]+" \\\n {2}--address-words "[^"]+" \\\n {2}--type-words "[^"]+" \\\n {2}--app-words "[^"]+" \\\n {2}--go-words "[^"]+" \\\n {2}--same-words "[^"]+"$/,
      ),
      expect.stringMatching(/^npm run setup -- --yes /),
    ]);
  });

  it('every block is one of the project’s own commands, or deletes files of the tree', () => {
    for (const { code, line } of blocks) {
      for (const command of code.split(/\n(?! )/)) expect(command, `docs/FORKING.md:${line}`).toMatch(/^(npm run [\w:-]+ -- |rm -rf )/);
    }
  });
});

describe("forkTestSkip: the fork test runs on upstream's tree, and skips in a fork", () => {
  it("never skips on upstream's config: as it is, at a new address, or with a new language such as Spanish", () => {
    const upstream = { url: UPSTREAM_SITE.url, locales: UPSTREAM_SITE.locales };
    expect(forkTestSkip(upstream)).toBeUndefined();
    expect(forkTestSkip({ ...upstream, url: `${UPSTREAM_SITE.url}/` })).toBeUndefined();
    expect(forkTestSkip({ ...upstream, url: 'https://a-new-address.example' })).toBeUndefined();
    // Upstream adds a real Spanish translation: the steps then fail loudly; the test never goes quiet.
    expect(forkTestSkip({ ...upstream, locales: [...UPSTREAM_SITE.locales, 'es'] })).toBeUndefined();
    // No config to read: run (and fail on it), never skip.
    expect(forkTestSkip(undefined)).toBeUndefined();
  });

  it("never skips in upstream's own CI (GITHUB_REPOSITORY), even with a fork's config there by mistake", () => {
    const fork = { url: 'https://pasosfaciles.es', locales: ['es', 'en'] };
    expect(forkTestSkip(fork, UPSTREAM_SITE, UPSTREAM_SITE.repo)).toBeUndefined();
    expect(forkTestSkip(fork, UPSTREAM_SITE, UPSTREAM_SITE.repo.toUpperCase())).toBeUndefined();
    // A fork's own CI, or a run outside GitHub: the config decides.
    expect(forkTestSkip(fork, UPSTREAM_SITE, 'lucia/simple-steps')).toBeDefined();
    expect(forkTestSkip(fork, UPSTREAM_SITE, undefined)).toBeDefined();
    // The container passes it in, and fork-test hands it over.
    expect(readFileSync('scripts/in-container.sh', 'utf8')).toMatch(/-e GITHUB_REPOSITORY\b/);
    expect(readFileSync('scripts/fork-test.mjs', 'utf8')).toContain('process.env.GITHUB_REPOSITORY');
  });

  it("upstream's repository is the one the README's badge and FORKING.md's fork command name", () => {
    const repo = UPSTREAM_SITE.repo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    expect(readFileSync('README.md', 'utf8')).toMatch(new RegExp(`github\\.com/${repo}/actions/workflows/ci\\.yml`));
    expect(readFileSync('docs/FORKING.md', 'utf8')).toMatch(new RegExp(`gh repo fork ${repo} `));
  });

  it('skips in a fork, whatever its language, with one line that names both sites', () => {
    const pt = forkTestSkip({ url: 'https://passosfaceis.pt', locales: ['pt', 'en'] });
    expect(pt).toMatch(/^site\.config\.yaml is your site's \(https:\/\/passosfaceis\.pt, pt, en\), not upstream's \(/);
    expect(pt).not.toContain('\n');
    expect(forkTestSkip({ url: 'https://pasosfaciles.es', locales: ['es', 'en'] })).toMatch(/pasosfaciles\.es/);
    expect(forkTestSkip({ url: 'https://lucia.github.io', locales: ['es', 'en', 'lt'] })).toBeDefined();
  });
});

describe('README.md', () => {
  const readme = readFileSync('README.md', 'utf8');
  const forking = readFileSync('docs/FORKING.md', 'utf8');

  it('shellCommands reads the commands of a section as written', () => {
    const md =
      '# A\n## One\n```bash\nnpm ci   # comment\n# only a comment\nnpm run x -- \\\n  --y z\n```\n## Two\n```sh\nnpm run two\n```\n';
    expect(shellCommands(md, '## One')).toEqual(['npm ci', 'npm run x -- --y z']);
    expect(shellCommands(md)).toEqual(['npm ci', 'npm run x -- --y z', 'npm run two']);
    expect(shellCommands(md, '## Three')).toEqual([]);
  });

  it('"Bring it to your country" uses the commands of docs/FORKING.md, word for word', () => {
    const commands = shellCommands(readme, '## Bring it to your country');
    const documented = new Set(shellCommands(forking));
    for (const command of commands) expect(documented, `README.md: ${command}`).toContain(command);
    // The new language as the fork test runs it (with its quotation marks, alphabet and words).
    const step = forkBlocks(forking).find((b) => b.tag === 'fork-step' && b.code.startsWith('npm run new-locale'));
    const asRead = step?.code.replace(/\\\n\s*/g, '').replace(/\s+/g, ' ');
    if (commands.some((c) => c.startsWith('npm run new-locale'))) expect(commands).toContain(asRead);
  });
});

describe("the fork test's browser run", () => {
  // Review finding 13 (2026-12-20): the fork's own gate failed on lesson 0's pictures and nobody
  // saw it, because the fork test did not run that check. It runs every test of capture-fresh.
  it('runs every test of capture-fresh.spec.ts in the fork, by its exact title', () => {
    const forkTest = readFileSync('scripts/fork-test.mjs', 'utf8');
    const grep = forkTest.match(/const grep = `([^`]*)`/)?.[1] ?? '';
    const parts = grep.split('|');
    const titles = [...readFileSync('tests/e2e/capture-fresh.spec.ts', 'utf8').matchAll(/^test\((['"])(.+?)\1,/gm)].map((m) => m[2]);
    expect(titles.length).toBeGreaterThan(0);
    for (const title of titles) expect(parts, title).toContain(title);
  });
});
