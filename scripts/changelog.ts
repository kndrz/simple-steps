#!/usr/bin/env node
/**
 * The changelog pieces in changes/ (changes/README.md):
 *
 *   npm run changelog                      check the pieces and print Unreleased as it will read
 *   npm run changelog -- --release 0.2.0   gather them into CHANGELOG.md under 0.2.0, delete them
 */
import { readFileSync } from 'node:fs';
import { gather, readChanges, release } from './lib/changelog.ts';
import { answerHelp } from './lib/cli.ts';

answerHelp(import.meta.url);
const args = process.argv.slice(2);
const at = args.indexOf('--release');
const { changes, problems } = readChanges('.');
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
if (at >= 0) {
  const version = args[at + 1];
  if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
    console.error('npm run changelog -- --release <x.y.z>');
    process.exit(1);
  }
  const done = release('.', version, new Date().toISOString().slice(0, 10));
  console.log(`CHANGELOG.md: ${done.length} piece(s) gathered under ${version}; changes/ is empty again.`);
} else {
  const text = gather(readFileSync('CHANGELOG.md', 'utf8'), changes);
  const start = text.indexOf('## [Unreleased]');
  const end = text.indexOf('\n## [', start + 1);
  console.log(text.slice(start, end < 0 ? undefined : end));
  console.log(`\nchangelog: ${changes.length} piece(s) in changes/: OK`);
}
