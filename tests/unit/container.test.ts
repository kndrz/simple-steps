/**
 * The dev/CI image (Containerfile) agrees with package.json and .nvmrc, and CI builds and checks
 * inside it. A Dependabot bump of only one side fails here instead of drifting quietly.
 */
import { existsSync, readFileSync } from 'node:fs';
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
    const gate = steps('.github/workflows/ci.yml', 'gate');
    const build = steps('.github/workflows/deploy.yml', 'build');
    for (const job of [gate, build]) {
      expect(job.some((s) => s.uses?.startsWith('actions/setup-node'))).toBe(false);
      for (const s of job.filter((s) => s.run?.match(/\b(npm|npx|node)\b/))) expect(s.run).toMatch(/^scripts\/in-container\.sh /);
    }
    expect(gate.some((s) => s.run === 'scripts/in-container.sh npm run gate')).toBe(true);
    expect(build.some((s) => s.run === 'scripts/in-container.sh npm run build')).toBe(true);
  });

  it('Dependabot proposes base image updates', () => {
    const docker = parse(read('.github/dependabot.yml')).updates.find(
      (u: { 'package-ecosystem': string }) => u['package-ecosystem'] === 'docker',
    );
    expect(docker.directories).toContain('/');
  });
});

// Only inside the image (scripts/in-container.sh, CI): what actually runs matches the pins.
describe.runIf(process.env.SIMPLE_STEPS_CONTAINER)('inside the image', () => {
  it('runs the Node major from .nvmrc', () => {
    expect(process.versions.node.split('.')[0]).toBe(nodeMajor);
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
