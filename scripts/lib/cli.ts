/**
 * What every command-line tool in scripts/ shares: `--help` (or `-h`) prints how to use it and
 * exits 0. The usage is the tool's own doc comment at the top of its file, so it is written once.
 * `isMain` tells a tool that was started from one that a test or another tool imports.
 */
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** The doc comment at the top of a script (its first block comment), as plain lines. */
export function usage(scriptUrl: string): string {
  const text = readFileSync(fileURLToPath(scriptUrl), 'utf8');
  const block = text.match(/\/\*\*([\s\S]*?)\*\//)?.[1] ?? '';
  return block
    .split('\n')
    .map((line) => line.replace(/^\s*\* ?/, ''))
    .join('\n')
    .trim();
}

/** `--help` or `-h` among the arguments: print the usage and exit 0 (before any other parsing). */
export function answerHelp(scriptUrl: string, args = process.argv.slice(2)): void {
  if (!args.includes('--help') && !args.includes('-h')) return;
  console.log(usage(scriptUrl));
  process.exit(0);
}

/**
 * Was this script started (`node scripts/x.ts`), not imported? Its two names are compared as files:
 * in a folder with a space or an accented letter its address spells them in codes, and a comparison
 * of texts said no, so the tool did nothing, and the gate called that a pass.
 */
export function isMain(scriptUrl: string, started = process.argv[1]): boolean {
  return started !== undefined && existsSync(started) && realpathSync(started) === realpathSync(fileURLToPath(scriptUrl));
}
