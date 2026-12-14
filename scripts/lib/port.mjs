/**
 * The port of this checkout's own preview server (browser checks, screenshots).
 * Several checkouts on one machine (git worktrees, parallel runs) may run at the same time;
 * with one fixed port they would test or photograph each other's build. The port follows the
 * folder, so it is the same between runs and between the test runner's own processes.
 */
import { createHash } from 'node:crypto';

/** @param {0 | 1} slot 0 = browser checks, 1 = screenshots (they may run side by side). */
export function ownPort(slot = 0, dir = process.cwd()) {
  const n = createHash('sha1').update(dir).digest().readUInt16BE(0);
  return 20000 + (n % 4000) * 2 + slot;
}
