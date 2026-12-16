#!/usr/bin/env node
/**
 * One-time upgrades for forks and branches from before a change of the content model:
 *
 *   npm run migrate                    lists them
 *   npm run migrate -- step-kinds      runs one (scripts/migrations/step-kinds.ts)
 *
 * Each upgrade is a file in scripts/migrations/ that exports main(). Every one is safe to run
 * twice: a lesson that has what it adds is left alone.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { answerHelp } from './lib/cli.ts';

const dir = new URL('./migrations/', import.meta.url);

/** The upgrades there are, with the first line of each one's comment. */
export function migrations(): { name: string; about: string }[] {
  return readdirSync(dir)
    .filter((f) => f.endsWith('.ts'))
    .sort()
    .map((f) => {
      const text = readFileSync(new URL(f, dir), 'utf8');
      const first = text.match(/\/\*\*\s*\n\s*\*\s*(.+)/)?.[1] ?? '';
      return { name: f.replace(/\.ts$/, ''), about: first.split(' (')[0]?.replace(/[,:]$/, '') ?? '' };
    });
}

async function main() {
  answerHelp(import.meta.url);
  const name = process.argv[2];
  const all = migrations();
  if (!name) {
    console.log(`npm run migrate -- <name>\n${all.map((m) => `  ${m.name.padEnd(12)} ${m.about}`).join('\n')}`);
    return;
  }
  if (!all.some((m) => m.name === name)) {
    console.error(`migrate: no upgrade "${name}" (there are: ${all.map((m) => m.name).join(', ')})`);
    process.exit(1);
  }
  const mod = (await import(new URL(`${name}.ts`, dir).href)) as { main: () => void | Promise<void> };
  await mod.main();
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
