/**
 * Pictures on a phone (src/lib/crop.ts, docs/DESIGN.md): a picture with marks shows a bigger
 * window around them. The window keeps the picture's shape and every mark; every picture file is
 * in capture/picture-marks.json (scripts/picture-marks.mjs), so a new picture can't be forgotten.
 */
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { walk } from '../../scripts/lib/scan.mjs';
import { cropFor, type MarkBox } from '../../src/lib/crop';
import { imageSize } from '../../src/lib/image-size';
import { allMarks, MARKS_FILE, pictureId } from '../../src/lib/picture-marks';

const size = { width: 1200, height: 900 };
const inside = (c: { x: number; y: number; width: number; height: number }, [x, y, w, h]: MarkBox) =>
  x >= c.x && y >= c.y && x + w <= c.x + c.width + 1 && y + h <= c.y + c.height + 1;

describe('the window around the marks', () => {
  it('is bigger than the picture, keeps its shape, holds every mark and stays inside the picture', () => {
    const marks: MarkBox[] = [
      [900, 700, 200, 80],
      [1000, 820, 60, 60],
    ];
    const c = cropFor(size, marks)!;
    expect(c.width).toBeLessThan(size.width * 0.85);
    expect(c.width).toBeGreaterThanOrEqual(size.width * 0.45 - 1);
    expect(c.width / c.height).toBeCloseTo(size.width / size.height, 1);
    for (const m of marks) expect(inside(c, m)).toBe(true);
    expect(c.x + c.width).toBeLessThanOrEqual(size.width);
    expect(c.y + c.height).toBeLessThanOrEqual(size.height);
    expect(Math.min(c.x, c.y)).toBeGreaterThanOrEqual(0);
  });
  it('never zooms in more than about two times (some of what is around stays)', () => {
    expect(cropFor(size, [[600, 450, 10, 10]])!.width).toBeGreaterThanOrEqual(size.width * 0.45 - 1);
  });
  it('is none without marks, or when the marks spread over nearly the whole picture', () => {
    expect(cropFor(size, [])).toBeNull();
    expect(
      cropFor(size, [
        [20, 10, 300, 60],
        [900, 800, 200, 60],
      ]),
    ).toBeNull();
  });
});

describe(MARKS_FILE, () => {
  const files = ['public/media', 'public/third-party']
    .flatMap((dir) => (existsSync(dir) ? walk(dir).map((f: string) => `${dir}/${f.replace(/\\/g, '/')}`) : []))
    .filter((f: string) => /\.(webp|png|jpe?g|avif)$/i.test(f));
  const marks = allMarks();

  const FIX = 'run: npm run marks (or scripts/in-container.sh npm run marks), then commit capture/picture-marks.json';

  it('knows every picture (after a capture: npm run marks)', () => {
    const missing = files.filter((f: string) => {
      const entry = marks[pictureId(readFileSync(f))];
      const real = imageSize(f);
      return !entry || entry.size[0] !== real?.width || entry.size[1] !== real?.height;
    });
    expect(missing, FIX).toEqual([]);
  });

  it('holds no picture that is gone: every entry is a file of today (npm run marks drops the others)', () => {
    const ids = new Set(files.map((f: string) => pictureId(readFileSync(f))));
    // A fork may delete a whole language (docs/FORKING.md): the entries of its folders stay harmless.
    const folderGone = (file: string) => {
      const folder = file.match(/^((?:media|third-party)\/[^/]+)\//)?.[1];
      return folder !== undefined && !existsSync(`public/${folder}`);
    };
    const leftovers = Object.entries(marks)
      .filter(([id, p]) => !ids.has(id) && !folderGone(p.file))
      .map(([id, p]) => `${id} ${p.file}`);
    expect(leftovers, FIX).toEqual([]);
  });

  it('a step picture has as many marks in every language (a capture marks the same things; a different count is a wrong find)', () => {
    // npm run marks once took the amber step circle of the site's own progress row for a number
    // (en 00-how-to-use/6, 2026-12-19): the phone window then shrank that picture's marks below 24px.
    const counts = new Map<string, Map<string, number>>();
    for (const p of Object.values(marks)) {
      const [, lang, step] = p.file.match(/^media\/([^/]+)\/(.+)$/) ?? [];
      if (!lang || !step || lang === 'shared') continue;
      if (!counts.has(step)) counts.set(step, new Map());
      counts.get(step)!.set(lang, p.marks.length);
    }
    const differ = [...counts]
      .filter(([, by]) => new Set(by.values()).size > 1)
      .map(([step, by]) => `${step} ${JSON.stringify(Object.fromEntries(by))}`);
    expect(differ, `look with npm run marks -- --sheet .cache/marks.png, then fix the wrong entry in ${MARKS_FILE} by hand`).toEqual([]);
  });

  it('every mark lies inside its picture, and every window holds all its marks', () => {
    for (const p of Object.values(marks)) {
      const [width, height] = p.size;
      for (const [x, y, w, h] of p.marks) {
        expect(x >= 0 && y >= 0 && x + w <= width && y + h <= height && w > 0 && h > 0, p.file).toBe(true);
      }
      const c = cropFor({ width, height }, p.marks);
      if (c) for (const m of p.marks) expect(inside(c, m), `${p.file} ${m}`).toBe(true);
    }
  });
});
