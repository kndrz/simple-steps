// SPDX-License-Identifier: MIT
// Browser tests: a helper that reads a whole list off the page in one go waits for the page first.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * `const ids = (page: Page) => page.locator(…).evaluateAll(…)` reads the list as it is at that
 * moment. Called right after a click, the address is already the new page's while a long list is
 * still arriving, so the read sees only its first items. It passed on a pull request and failed on
 * main (levels.spec.ts, 2026-12-31). Such a helper waits for the page to load first.
 */
function oneShotReads(source: string): string[] {
  return [
    ...source.matchAll(/^\s*(?:export\s+)?const\s+(\w+)\s*=\s*\(page: Page\)\s*=>\s*page\.locator\([^;{}]*?\)\s*\.evaluateAll\(/gm),
  ].map((m) => m[1]!);
}

describe('one-shot list reads in browser tests', () => {
  it('finds a helper that reads a list without waiting for the page', () => {
    const bad = `const cardIds = (page: Page) =>\n  page.locator('[data-lesson-id]').evaluateAll((els) => els.map((e) => e.id));\n`;
    expect(oneShotReads(bad)).toEqual(['cardIds']);
    const good = `const cardIds = async (page: Page) => {\n  await page.waitForLoadState('domcontentloaded');\n  return page.locator('[data-lesson-id]').evaluateAll((els) => els.map((e) => e.id));\n};\n`;
    expect(oneShotReads(good)).toEqual([]);
  });

  it('no browser test has one', () => {
    const dir = 'tests/e2e';
    const found = readdirSync(dir)
      .filter((f) => f.endsWith('.ts'))
      .flatMap((f) => oneShotReads(readFileSync(join(dir, f), 'utf8')).map((name) => `${f}: ${name}`));
    expect(found).toEqual([]);
  });
});
