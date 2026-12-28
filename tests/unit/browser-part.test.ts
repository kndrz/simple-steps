/** scripts/browser-part.ts: the browser jobs' parts, cut by time and run from a test list. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  cut,
  fileOf,
  finish,
  overlaps,
  projectOf,
  SLOW_SECONDS,
  startOrder,
  TIMES_FILE,
  type Times,
  testsOf,
  timesOf,
  weigh,
} from '../../scripts/browser-part';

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

  it('queues the tests as Playwright starts them: each project in turn, its files as listed, each file in the order it declares them', () => {
    const both = [{ projectName: 'desktop' }, { projectName: 'phone' }];
    const report = {
      config: { projects: [{ name: 'desktop' }, { name: 'phone' }] },
      suites: [
        {
          title: 'a.spec.ts',
          file: 'a.spec.ts',
          // The report lists a file's tests apart from its describe blocks: "block" stands between them.
          specs: [
            { title: 'first', line: 3, column: 1, tests: both },
            { title: 'last', line: 20, column: 1, tests: both },
          ],
          suites: [
            { title: 'block', line: 10, column: 1, specs: [{ title: 'inside', line: 11, column: 3, tests: [{ projectName: 'desktop' }] }] },
          ],
        },
        {
          title: 'b.spec.ts',
          file: 'b.spec.ts',
          // Made in a loop: one line, in the report's order.
          specs: [
            { title: 'page /x/', line: 5, column: 3, tests: [{ projectName: 'phone' }] },
            { title: 'page /y/', line: 5, column: 3, tests: [{ projectName: 'phone' }] },
          ],
        },
      ],
    };
    expect([...startOrder(report).keys()]).toEqual([
      '[desktop] › a.spec.ts › first',
      '[desktop] › a.spec.ts › block › inside',
      '[desktop] › a.spec.ts › last',
      '[phone] › a.spec.ts › first',
      '[phone] › a.spec.ts › last',
      '[phone] › b.spec.ts › page /x/',
      '[phone] › b.spec.ts › page /y/',
    ]);
    expect(projectOf('[phone] › b.spec.ts › page /x/')).toBe('phone');
  });

  it('a part ends when its last test does, each test started in the queue on the first worker that is free', () => {
    expect(finish([10, 1, 1, 1, 1], 2)).toBe(10);
    // The same tests, the long one last: it starts once the others have.
    expect(finish([1, 1, 1, 1, 10], 2)).toBe(12);
    expect(finish([], 4)).toBe(0);
  });

  it('cuts every test into one part, and a long test late in the queue into a part where it starts at once', () => {
    const long = '[phone] › z.spec.ts › every lesson';
    const pages = Array.from({ length: 40 }, (_, i) => `[phone] › a.spec.ts › page ${i}`);
    const weight = (line: string) => (line === long ? 100 : 5);
    const place = (line: string) => (line === long ? 40 : Number(line.split(' ').pop()));
    const parts = cut([long, ...pages], 2, weight, place, 2);
    expect(parts.flatMap((part) => part.lines).sort()).toEqual([long, ...pages].sort());
    // Cut by seconds alone, the long test's part would take some pages first and end at 125.
    expect(parts).toEqual([
      { lines: [long], seconds: 100, ends: 100 },
      { lines: pages, seconds: 200, ends: 100 },
    ]);
    // Every job of a run cuts the same list: the parts don't hang on the order Playwright lists it in.
    expect(cut([...pages].reverse().concat(long), 2, weight, place, 2)).toEqual(parts);
    expect(cut([long], 3, weight, place, 2).map((part) => part.lines)).toEqual([[long], [], []]);
  });

  it('gives each project parts of its own, counted out by their seconds, so a phone test never waits behind laptop tests', () => {
    const laptop = Array.from({ length: 30 }, (_, i) => `[desktop] › a.spec.ts › page ${i}`);
    const phone = ['[phone] › a.spec.ts › every lesson', '[phone] › a.spec.ts › page 0'];
    const weight = (line: string) => (line.endsWith('every lesson') ? 40 : 10);
    const place = (line: string) =>
      (line.startsWith('[phone]') ? 100 : 0) + (line.endsWith('every lesson') ? 50 : Number(line.split(' ').pop()));
    const parts = cut([...phone, ...laptop], 4, weight, place, 2);
    expect(parts.map((part) => new Set(part.lines.map(projectOf)).size)).toEqual([1, 1, 1, 1]);
    // 300 laptop seconds in three parts, 50 phone seconds in one.
    expect(parts.map((part) => part.seconds)).toEqual([100, 100, 100, 50]);
    expect(Math.max(...parts.map((part) => part.ends))).toBe(50);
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
