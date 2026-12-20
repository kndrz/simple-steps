#!/usr/bin/env node
/**
 * Runs one of the gate's Python tools (scripts/python/requirements.txt: reuse for the licences,
 * zizmor for the workflows), as the image installs them (Containerfile). Usage:
 *
 *   node scripts/python-tool.mjs reuse lint
 *   node scripts/python-tool.mjs zizmor --offline --min-severity medium .github/workflows/
 *
 * Inside the image (scripts/in-container.sh, CI) the tool must be there and at its pinned version.
 * On a bare machine without it, the check says it skipped and how to run it: `npm run gate` there
 * is the quick run, the container run is the proof (README › Quick start).
 */
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const [tool, ...args] = process.argv.slice(2);
const requirements = readFileSync(join(import.meta.dirname, 'python/requirements.txt'), 'utf8');
const pinned = tool && requirements.match(new RegExp(`^${tool}==(\\S+)`, 'm'))?.[1];
if (!tool || !pinned) {
  console.error(`python-tool: name a tool of scripts/python/requirements.txt (reuse, zizmor), not "${tool ?? ''}"`);
  process.exit(2);
}

const version = spawnSync(tool, ['--version'], { encoding: 'utf8' });
if (version.error) {
  if (process.env.SIMPLE_STEPS_CONTAINER) {
    console.error(
      `python-tool: ${tool} is missing from the image: build it again (Containerfile installs scripts/python/requirements.txt)`,
    );
    process.exit(1);
  }
  console.log(
    `${tool}: skipped, not installed on this machine. The container run checks it (scripts/in-container.sh npm run gate), and so does CI; ` +
      `or install it yourself: pipx install ${tool}==${pinned}`,
  );
  process.exit(0);
}
const have = `${version.stdout}${version.stderr}`.match(/\d+\.\d+\.\d+/)?.[0];
if (have !== pinned) {
  const say = process.env.SIMPLE_STEPS_CONTAINER ? console.error : console.warn;
  say(`python-tool: ${tool} ${have ?? '(unknown version)'} here, scripts/python/requirements.txt pins ${pinned}`);
  if (process.env.SIMPLE_STEPS_CONTAINER) process.exit(1);
}
const run = spawnSync(tool, args, { stdio: 'inherit' });
process.exit(run.status ?? 1);
