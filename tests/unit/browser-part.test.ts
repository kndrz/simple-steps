/** scripts/browser-part.ts: the browser jobs' parts, cut by time and run from a test list. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { cut, fileOf, overlaps, SLOW_SECONDS, TIMES_FILE, type Times, testsOf, timesOf, weigh } from '../../scripts/browser-part';

describe('browser-part', () => {
  it('names each test as a line of a test list: project, file, the titles of its describe blocks and its own', () => {
    const report = {
      suites: [
        {
          title: 'fold.spec.ts',
          file: 'fold.spec.ts',
          specs: [
            {
              title: 'top',
              tests: [
                { projectName: 'desktop', results: [{ duration: 1500 }] },
                { projectName: 'phone', results: [] },
              ],
            },
          ],
          suites: [
            // A describe block without a title adds none (Playwright lists the test without it).
            {
              title: '',
              specs: [{ title: 'phone 320x568, en: the first line', tests: [{ projectName: 'phone', results: [{ duration: 400_000 }] }] }],
            },
            { title: 'axe', specs: [{ title: 'no serious issues: /', tests: [{ projectName: 'desktop' }] }] },
          ],
        },
      ],
    };
    expect(testsOf(report)).toEqual([
      { line: '[desktop] › fold.spec.ts › top', seconds: 1.5 },
      { line: '[phone] › fold.spec.ts › top' },
      { line: '[phone] › fold.spec.ts › phone 320x568, en: the first line', seconds: 400 },
      { line: '[desktop] › fold.spec.ts › axe › no serious issues: /' },
    ]);
    expect(fileOf('[desktop] › fold.spec.ts › axe › no serious issues: /')).toBe('[desktop] › fold.spec.ts');
  });

  it('stops at a title a test list would cut in two, and names a test that begins with another whole test', () => {
    const cutInTwo = {
      suites: [{ title: 'a.spec.ts', file: 'a.spec.ts', specs: [{ title: 'Settings › Display', tests: [{ projectName: 'phone' }] }] }],
    };
    expect(() => testsOf(cutInTwo)).toThrow('Settings › Display');
    const trimmed = {
      suites: [{ title: 'a.spec.ts', file: 'a.spec.ts', specs: [{ title: 'ends in a space ', tests: [{ projectName: 'phone' }] }] }],
    };
    expect(() => testsOf(trimmed)).toThrow('ends in a space ');
    expect(overlaps(['[phone] › a.spec.ts › menu', '[phone] › a.spec.ts › menu › opens', '[phone] › a.spec.ts › menus'])).toEqual([
      '[phone] › a.spec.ts › menu › opens',
    ]);
  });

  it('deals each test to one part, the heaviest first, each to the part with the least so far, in any order', () => {
    const seconds: Record<string, number> = { a: 10, b: 9, c: 8, d: 1, e: 1, f: 1 };
    const weight = (line: string) => seconds[line] ?? 0;
    const parts = cut(Object.keys(seconds), 2, weight);
    expect(parts).toEqual([
      { lines: ['a', 'd', 'e', 'f'], seconds: 13 },
      { lines: ['b', 'c'], seconds: 17 },
    ]);
    // Every job of a run cuts the same list: the parts don't hang on the order Playwright lists it in.
    expect(cut(Object.keys(seconds).reverse(), 2, weight)).toEqual(parts);
    expect(cut(['a'], 3, weight).map((part) => part.lines)).toEqual([['a'], [], []]);
  });

  it("weighs a slow test by its own time, grown with the lessons it walks, any other by its file's mean", () => {
    const times: Times = {
      measured: { date: '2026-12-27', lessons: 100, workers: 4 },
      slow: { '[phone] › f.spec.ts › every step': 300 },
      files: { '[phone] › f.spec.ts': 2 },
      other: 5,
    };
    expect(weigh('[phone] › f.spec.ts › every step', times, 1.1)).toBeCloseTo(330);
    expect(weigh('[phone] › f.spec.ts › one page', times, 1.1)).toBe(2);
    expect(weigh('[desktop] › new.spec.ts › one page', times)).toBe(5);
  });

  it("measures again from a run: the slow tests by name, the others as their file's mean", () => {
    const measured = { date: '2026-12-27', lessons: 221, workers: 4 };
    const run = [
      { line: '[phone] › fold.spec.ts › every step', seconds: 400.4 },
      { line: '[phone] › fold.spec.ts › one', seconds: 2 },
      { line: '[phone] › fold.spec.ts › two', seconds: 3 },
      { line: '[desktop] › a11y.spec.ts › axe › /', seconds: 1.04 },
      { line: '[desktop] › a11y.spec.ts › not run' },
    ];
    expect(timesOf(run, measured)).toEqual({
      measured,
      slow: { '[phone] › fold.spec.ts › every step': 400 },
      files: { '[desktop] › a11y.spec.ts': 1, '[phone] › fold.spec.ts': 2.5 },
      other: 2.5,
    });
  });

  it('every browser test stands alone, so a part may take any test (no serial blocks, no shared setup)', () => {
    for (const file of readdirSync('tests/e2e').filter((f) => f.endsWith('.spec.ts'))) {
      expect(readFileSync(`tests/e2e/${file}`, 'utf8'), file).not.toMatch(/describe\.serial|mode: '(serial|default)'|beforeAll|afterAll/);
    }
  });

  it('no title in the browser tests has "›" in it: a test list cuts its lines there', () => {
    for (const file of readdirSync('tests/e2e').filter((f) => f.endsWith('.ts'))) {
      const text = readFileSync(`tests/e2e/${file}`, 'utf8');
      expect(text.match(/\b(?:test|describe)(?:\.\w+)*\(\s*(['"`])(?:(?!\1).)*›/g), file).toBeNull();
    }
  });

  it('the measured times name test files that are here, slow tests at least as slow as the line', () => {
    const times: Times = JSON.parse(readFileSync(TIMES_FILE, 'utf8'));
    expect(times.measured.lessons).toBeGreaterThan(0);
    expect(Object.keys(times.slow).length).toBeGreaterThan(0);
    for (const line of [...Object.keys(times.slow), ...Object.keys(times.files)]) {
      expect(line, line).toMatch(/^\[(desktop|phone)\] › [^ ]+\.spec\.ts( › |$)/);
      expect(existsSync(`tests/e2e/${line.split(' › ')[1]}`), line).toBe(true);
    }
    for (const seconds of Object.values(times.slow)) expect(seconds).toBeGreaterThanOrEqual(SLOW_SECONDS);
  });
});
