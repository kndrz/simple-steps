/**
 * The dev/CI image (Containerfile) agrees with package.json and .nvmrc, and CI builds and checks
 * inside it. A Dependabot bump of only one side fails here instead of drifting quietly.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';

const read = (path: string) => readFileSync(path, 'utf8');
const containerfile = read('Containerfile');
const pkg = JSON.parse(read('package.json'));
const lock = JSON.parse(read('package-lock.json'));
const nodeMajor = read('.nvmrc').trim().replace(/^v/, '').split('.')[0];
const playwright = pkg.devDependencies['@playwright/test'];
const base = containerfile.match(/^FROM mcr\.microsoft\.com\/playwright:v(\S+)-noble@sha256:[0-9a-f]{64}$/m)?.[1];

type Step = { uses?: string; run?: string; env?: Record<string, string> };
const steps = (file: string, job: string): Step[] => parse(read(file)).jobs[job].steps;

describe('dev/CI image', () => {
  it('base is the Playwright image of the pinned @playwright/test, pinned by digest', () => {
    expect(containerfile.match(/^FROM /gm)).toHaveLength(1);
    expect(base).toBe(playwright);
    expect(lock.packages['node_modules/@playwright/test'].version).toBe(playwright);
    expect(lock.packages['node_modules/playwright-core'].version).toBe(playwright);
  });

  it('Node major is the one in .nvmrc', () => {
    expect(containerfile).toMatch(new RegExp(`^ARG NODE_MAJOR=${nodeMajor}$`, 'm'));
  });

  it('runs as a non-root user, installs from the lockfile without scripts, holds no secrets', () => {
    expect(containerfile).toMatch(/^USER pwuser$/m);
    expect(containerfile).toMatch(/npm ci --ignore-scripts/);
    expect(containerfile).not.toMatch(/^(ARG|ENV)\s.*(TOKEN|SECRET|PASSWORD|_KEY)/im);
  });

  it('the build context holds only what the image copies', () => {
    const lines = read('.dockerignore')
      .split('\n')
      .filter((l) => l && !l.startsWith('#'));
    expect(lines[0]).toBe('*');
    for (const src of containerfile.matchAll(/^COPY (?:--\S+ )*(.+) \S+$/gm)) {
      for (const file of (src[1] ?? '').split(' ')) expect(lines).toContain(`!${file}`);
    }
  });

  it('VS Code / Codespaces build the same Containerfile', () => {
    const dev = JSON.parse(read('.devcontainer/devcontainer.json'));
    expect(dev.build).toMatchObject({ dockerfile: '../Containerfile', context: '..' });
    expect(dev.remoteUser).toBe('pwuser');
  });

  it('CI runs the gate and the deploy build in the image, not on the bare runner', () => {
    const ci = parse(read('.github/workflows/ci.yml'));
    const build = steps('.github/workflows/deploy.yml', 'build');
    for (const job of [steps('.github/workflows/ci.yml', 'rest'), steps('.github/workflows/ci.yml', 'browser'), build]) {
      expect(job.some((s) => s.uses?.startsWith('actions/setup-node'))).toBe(false);
      for (const s of job.filter((s) => s.run?.match(/\b(npm|npx|node)\b/))) expect(s.run).toMatch(/^scripts\/in-container\.sh /);
    }
    expect(ci.jobs.rest.steps.some((s: Step) => s.run === 'scripts/in-container.sh npm run gate:rest')).toBe(true);
    // Every part of the browser tests has a job, and the check a pull request needs waits for all jobs.
    const { browser, gate } = ci.jobs;
    // refit.spec.ts and the checks of every page (tag @every-page) have jobs of their own, the others leave
    // out exactly those: no test falls between. Each group's jobs are parts 1 to n of n. The jobs come from
    // the scope job (scripts/gate-scope.sh): full for every lesson; for a pull request of lessons' own files, refit,
    // its lessons' pages in one part and the others in the same parts as full.
    expect(browser.strategy.matrix.include).toBe('${{ fromJSON(needs.scope.outputs.matrix) }}');
    const scope = read('scripts/gate-scope.sh');
    const matrix = (name: string) => JSON.parse(scope.match(new RegExp(`^${name}='(.*)'$`, 'm'))?.[1] ?? 'null');
    const jobs: { tests: string; part: number; of: number }[] = matrix('full');
    // All tests in two parts ran past the 40-minute cap (PR 449, 2026-12-27): the others take as long as for every
    // lesson, so they keep full's parts, and only the per-page checks shrink to the lessons in scope.
    const one: { tests: string; part: number; of: number }[] = matrix('one');
    expect(one.filter((j) => j.tests !== 'others')).toEqual([
      { tests: 'refit', part: 1, of: 1 },
      { tests: 'pages', part: 1, of: 1 },
    ]);
    expect(one.filter((j) => j.tests === 'others')).toEqual(jobs.filter((j) => j.tests === 'others'));
    expect(ci.jobs.scope.steps.some((s: Step) => s.run === 'scripts/gate-scope.sh')).toBe(true);
    expect(browser.needs).toBe('scope');
    const step = browser.steps.find((s: Step) => s.run?.includes('npm run a11y'));
    expect(step.run).toBe('scripts/in-container.sh npm run a11y -- "$TESTS" "$WHICH" "--shard=$PART/$OF"');
    expect(step.env.TESTS).toContain("(matrix.tests == 'others' || matrix.tests == 'all') && '--grep-invert' || '--grep'");
    expect(step.env.WHICH).toContain(
      "matrix.tests == 'refit' && 'refit\\.spec' || matrix.tests == 'pages' && '@every-page' || matrix.tests == 'all' && '@no-such-tag' || 'refit\\.spec|@every-page'",
    );
    // The lessons the per-page checks walk reach the tests inside the image.
    expect(step.env.GATE_LESSONS).toBe('${{ needs.scope.outputs.lessons }}');
    expect(read('scripts/in-container.sh')).toContain('-e GATE_LESSONS');
    expect(step.env.OF).toContain('matrix.of');
    expect([...new Set(jobs.map((j) => j.tests))]).toEqual(['refit', 'pages', 'others']);
    expect(existsSync('tests/e2e/refit.spec.ts')).toBe(true);
    // The tag of the pages job is the one the phone run leaves out: those checks run once, in the desktop run.
    expect(read('tests/e2e/a11y.spec.ts')).toContain("{ tag: '@every-page' }");
    expect(read('tests/config/playwright.config.ts')).toContain('grepInvert: /@every-page/');
    for (const group of ['refit', 'pages', 'others']) {
      const own = jobs.filter((j) => j.tests === group);
      expect(
        own.map((j) => j.part),
        group,
      ).toEqual(own.map((_, i) => i + 1));
      for (const j of own) expect(j.of, group).toBe(own.length);
    }
    expect(gate.needs).toEqual(['scope', 'rest', 'browser']);
    expect(gate.if).toBe('always()');
    expect(ci.jobs.deploy.needs).toBe('gate');
    expect(build.some((s) => s.run === 'scripts/in-container.sh npm run build')).toBe(true);
  });

  // 2026-12-26: 147 lessons took the one pages job past its 30-minute cap and main went red after a merge whose
  // pull request had just passed. The per-page checks and the others grow with every lesson, so a pull request that
  // adds lessons fails here first, before any job hits the cap: add a part to that group in ci.yml.
  it('each browser part of the per-lesson groups holds few enough lessons to finish well inside the cap', () => {
    const ci = parse(read('.github/workflows/ci.yml'));
    // The matrix of a run that walks every lesson: scripts/gate-scope.sh › full.
    const full = /^full='(.*)'$/m.exec(read('scripts/gate-scope.sh'))?.[1] ?? '[]';
    const jobs: { tests: string; of: number }[] = JSON.parse(full);
    const lessons = Math.max(
      ...readdirSync('content', { withFileTypes: true })
        .filter((d) => d.isDirectory() && existsSync(join('content', d.name, 'lessons')))
        .map((d) => readdirSync(join('content', d.name, 'lessons'), { withFileTypes: true }).filter((l) => l.isDirectory()).length),
    );
    // Measured on main: pages about 0.22 min a lesson, others about 0.33 min a lesson, plus about 2 min setup: about 20 min a part.
    const perPart = { pages: 90, others: 60 };
    for (const [group, max] of Object.entries(perPart)) {
      const parts = jobs.filter((j) => j.tests === group).length;
      expect(lessons / parts, `${lessons} lessons in ${parts} ${group} parts: add a ${group} part in ci.yml`).toBeLessThanOrEqual(max);
    }
    expect(ci.jobs.browser['timeout-minutes']).toBeGreaterThanOrEqual(30);
  });

  // Finding 18 of the 2026-12-20 review: REUSE and zizmor ran on the bare runner through pipx.
  it('the Gate job asks for every job above it, and CI looks for known vulnerabilities', () => {
    const [gate] = steps('.github/workflows/ci.yml', 'gate');
    const above: string[] = parse(read('.github/workflows/ci.yml')).jobs.gate.needs;
    expect(gate?.run).toBe(above.map((job) => `test "$${job.toUpperCase()}" = success`).join(' && '));
    for (const job of above) expect(gate?.env?.[job.toUpperCase()]?.replace(/\s/g, ''), job).toBe(`\${{needs.${job}.result}}`);
    const runs = steps('.github/workflows/ci.yml', 'rest').map((s) => s.run ?? '');
    expect(runs).toContain('scripts/in-container.sh npm audit --audit-level=high');
  });

  // 2026-12-27: a run by hand on main took the waiting place of the newest merge's push run, went green and
  // published nothing (the deploy job asked for a push). Every event that can run on main must deploy.
  it('every run on main that the gate can take deploys after it', () => {
    const ci = parse(read('.github/workflows/ci.yml'));
    const events = Object.keys(ci.on).filter((e) => e !== 'pull_request');
    expect(events).toEqual(['push', 'workflow_dispatch']);
    expect(ci.jobs.deploy.needs).toBe('gate');
    for (const event of events) expect(ci.jobs.deploy.if, event).toContain(`github.event_name == '${event}'`);
    expect(ci.jobs.deploy.if).toContain("github.ref == 'refs/heads/main'");
  });

  it('every dependency has an exact version, and no package runs an install script', () => {
    const versions = Object.entries<string>({ ...pkg.dependencies, ...pkg.devDependencies });
    expect(versions.filter(([, version]) => !/^\d/.test(version))).toEqual([]);
    expect(read('.npmrc')).toMatch(/^ignore-scripts=true$/m);
  });

  it('a forgotten test.only stops the browser tests in CI', () => {
    for (const file of ['playwright.config.ts', 'playwright.devices.config.ts', 'playwright.sync.config.ts'])
      expect(read(`tests/config/${file}`), file).toMatch(/^ {2}forbidOnly: !!process\.env\.CI,$/m);
  });

  it('no check runs beside the image: no pip, pipx, uv or python step on the runner', () => {
    for (const file of ['.github/workflows/ci.yml', '.github/workflows/deploy.yml']) {
      for (const job of Object.values(parse(read(file)).jobs) as { steps?: Step[] }[]) {
        for (const s of job.steps ?? []) expect(s.run ?? '', file).not.toMatch(/\b(pipx?|uvx?|python3?)\b/);
      }
    }
  });

  it('the Python tools of the gate are pinned with hashes and installed in the image', () => {
    const requirements = read('scripts/python/requirements.txt');
    const packages = [...requirements.matchAll(/^([a-z0-9][\w.-]*)==(\S+) \\$/gm)].map((m) => m[1]);
    expect(packages).toEqual(expect.arrayContaining(['reuse', 'zizmor']));
    // Every package line is pinned and has hashes (pip --require-hashes refuses anything else).
    const blocks = requirements.split(/\n(?=[a-z0-9])/).filter((b) => /^[a-z0-9]/.test(b));
    expect(blocks.length).toBe(packages.length);
    for (const b of blocks) expect(b, b.split('\n')[0]).toMatch(/--hash=sha256:[0-9a-f]{64}/);
    for (const name of ['reuse', 'zizmor']) {
      expect(read('scripts/python/requirements.in')).toMatch(new RegExp(`^${name}==`, 'm'));
    }
    expect(containerfile).toMatch(/^COPY scripts\/python\/requirements\.txt /m);
    expect(containerfile).toMatch(/pip install [^\n]*--require-hashes --only-binary=:all:/);
    // A new lock builds a new image (its tag hashes the inputs).
    expect(read('scripts/in-container.sh')).toMatch(/^\s*inputs=\(.*scripts\/python\/requirements\.txt.*\)$/m);
    expect(pkg.scripts.gate).toMatch(/npm run check:licenses && npm run check:workflows/);
    // CI runs the browser tests in jobs of their own (ci.yml): together they are the same gate.
    expect(pkg.scripts['gate:rest']).toBe(pkg.scripts.gate.replace(' && npm run a11y', ''));
    expect(pkg.scripts['check:licenses']).toBe('node scripts/python-tool.mjs reuse lint');
    expect(pkg.scripts['check:workflows']).toMatch(/^node scripts\/python-tool\.mjs zizmor --offline /);
  });

  it('Dependabot proposes base image updates, and updates of the Python tools', () => {
    const updates = parse(read('.github/dependabot.yml')).updates as {
      'package-ecosystem': string;
      directories?: string[];
      directory?: string;
    }[];
    const docker = updates.find((u) => u['package-ecosystem'] === 'docker');
    expect(docker?.directories).toContain('/');
    expect(updates.find((u) => u['package-ecosystem'] === 'pip')?.directory).toBe('/scripts/python');
  });
});

// Only inside the image (scripts/in-container.sh, CI): what actually runs matches the pins.
describe.runIf(process.env.SIMPLE_STEPS_CONTAINER)('inside the image', () => {
  it('runs the Node major from .nvmrc', () => {
    expect(process.versions.node.split('.')[0]).toBe(nodeMajor);
  });

  it('has the Python tools of the gate at their pinned versions', () => {
    const requirements = read('scripts/python/requirements.txt');
    for (const tool of ['reuse', 'zizmor']) {
      const pinned = requirements.match(new RegExp(`^${tool}==(\\S+)`, 'm'))?.[1];
      const out = execFileSync(tool, ['--version'], { encoding: 'utf8' });
      expect(out, tool).toContain(String(pinned));
    }
  });

  it("uses the image's dependencies and has the browsers this Playwright expects", () => {
    expect(existsSync('node_modules/.in-container')).toBe(true);
    expect(JSON.parse(read('node_modules/@playwright/test/package.json')).version).toBe(playwright);
    const { browsers } = JSON.parse(read('node_modules/playwright-core/browsers.json'));
    const dir = process.env.PLAYWRIGHT_BROWSERS_PATH ?? '';
    for (const name of ['chromium', 'chromium-headless-shell']) {
      const { revision } = browsers.find((b: { name: string }) => b.name === name);
      expect(existsSync(join(dir, `${name.replaceAll('-', '_')}-${revision}`))).toBe(true);
    }
  });
});
