/**
 * The drawings behind "Explain it simply" (public/media/shared/explain/, docs/DESIGN.md
 * "Explain-simply illustrations"): one wordless SVG for every language, small, only the colours
 * of the site, light by itself and dark in the dark theme, and nothing that leaves the site.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { contentLangs, lessonIds, readLesson } from '../../scripts/lib/lessons';
import { type Lesson, lessonSchema } from '../../src/lib/schema';

const dir = 'public/media/shared/explain';
const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.svg')) : [];
const read = (f: string) => readFileSync(join(dir, f), 'utf8');

/** Light value → dark value of each colour role (the table in docs/DESIGN.md; Radix steps in brackets). */
const PALETTE: Record<string, string> = {
  '#f1f0ef': '#222221', // background (sand-3)
  '#21201c': '#eeeeec', // ink: outline of people and of what the drawing is about (sand-12)
  '#8d8d86': '#7c7b74', // soft line: scenery (sand-9 / sand-10)
  '#fdfdfc': '#3b3a37', // paper: faces, cards, bubbles (sand-1 / sand-6)
  '#e2e1de': '#31312e', // scenery, lighter (sand-5)
  '#cfceca': '#494844', // scenery, darker (sand-7)
  '#63635e': '#111110', // a stranger, a dark opening (sand-11 / sand-1)
  '#ffc53d': '#ffc53d', // amber: the one thing the explanation is about (amber-9)
  '#5eb1ef': '#2870bd', // blue: you (blue-8)
  '#218358': '#3dd68c', // green: right, safe (green-11)
  '#ce2c31': '#ec5d5e', // red: wrong, lost (red-11 / red-10)
};
const light = new Set(Object.keys(PALETTE));
const dark = new Set([...Object.values(PALETTE), '#111110']); // + the tick and the cross on a dark badge
const hexes = (text: string) => [...text.matchAll(/#[0-9a-f]{3,8}\b/gi)].map((m) => m[0].toLowerCase());

/** The part of the file that only applies in the dark theme, and the rest. */
function parts(svg: string) {
  const style = svg.match(/<style>([\s\S]*?)<\/style>/)?.[1] ?? '';
  return { style, rest: svg.replace(/<style>[\s\S]*?<\/style>/, '') };
}

describe('"Explain it simply" drawings', () => {
  it('there are some', () => expect(files.length).toBeGreaterThan(0));

  it.each(files)('%s: 800 × 600, a few KB, no words, nothing from outside', (f) => {
    const svg = read(f);
    expect(svg).toMatch(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 800 600"/);
    expect(Buffer.byteLength(svg), 'bytes').toBeLessThanOrEqual(20 * 1024);
    expect(svg).not.toMatch(/<(text|tspan|title|desc|image|use|script|foreignObject|a)\b/);
    expect(svg).not.toMatch(/\b(href|src)\s*=|url\(\s*['"]?(?!#)|@import|@font-face/i);
    expect(svg).not.toMatch(/\sstyle\s*=|\son\w+\s*=/); // no inline styles or handlers
    expect(svg).not.toMatch(/<animate|@keyframes|\banimation\b|\btransition\b/); // nothing moves
  });

  it.each(files)('%s: only the colours of the site, written out for the light theme', (f) => {
    const { rest } = parts(read(f));
    const other = [...new Set(hexes(rest))].filter((h) => !light.has(h));
    expect(other, 'colours outside the palette (DESIGN.md)').toEqual([]);
    expect(rest).not.toMatch(/\b(rgb|hsl)a?\(|currentColor|fill="(?!none|#)[a-z]+"|stroke="(?!none|#)[a-z]+"/i);
    // The first shape is the drawing's own background, so it never depends on the page behind it.
    expect(rest).toMatch(/^<svg[^>]*>\s*<rect width="800" height="600" fill="#f1f0ef"/);
  });

  it.each(files)('%s: a dark palette for the dark theme only, on screens only', (f) => {
    const { style } = parts(read(f));
    // Light is the fallback (written on the shapes): a browser that ignores the style block, or a
    // printer, shows the light drawing.
    expect(style).toMatch(/^@media screen and \(prefers-color-scheme:dark\)\{.*\}$/s);
    const other = [...new Set(hexes(style))].filter((h) => !dark.has(h));
    expect(other, 'dark colours outside the palette (DESIGN.md)').toEqual([]);
    expect(style).toContain('#222221'); // the background turns dark
    expect(style).toContain('#eeeeec'); // the ink turns light
  });

  it('every explanation of a lesson with a drawn scene uses a drawing from this folder', () => {
    for (const lang of contentLangs()) {
      for (const id of lessonIds(lang)) {
        const lesson = lessonSchema.parse(readLesson(lang, id).data) as Lesson;
        for (const e of [lesson.explain, ...lesson.steps.map((s) => s.explain)]) {
          if (e?.image) expect(e.image, `${lang}/${id}`).toMatch(/^media\/shared\/explain\/[a-z0-9-]+\.svg$/);
        }
      }
    }
  });

  it('no drawing is left unused', () => {
    const used = new Set<string>();
    for (const lang of contentLangs()) {
      for (const id of lessonIds(lang)) {
        const lesson = lessonSchema.parse(readLesson(lang, id).data) as Lesson;
        for (const e of [lesson.explain, ...lesson.steps.map((s) => s.explain)]) if (e?.image) used.add(e.image.split('/').pop() ?? '');
      }
    }
    expect(files.filter((f) => !used.has(f))).toEqual([]);
  });
});
