/** public/frame-guard.js as every page carries it: in the page itself, allowed by its hash (astro.config.ts), so nothing waits for a request. */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
export const frameGuard = readFileSync('public/frame-guard.js', 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/^\s*\/\/.*$/gm, '')
  .replace(/\n\s*/g, '\n')
  .trim();
export const frameGuardHash = `sha256-${createHash('sha256').update(frameGuard).digest('base64')}`;
