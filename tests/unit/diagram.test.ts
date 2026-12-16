/**
 * The diagram kit of "Explain it simply" (src/lib/diagram.ts, docs/DESIGN.md "Diagram kit"): every
 * layout draws a wordless picture in the palette of the drawn scenes, every icon of the kit is a
 * plain Lucide icon, and the page's dark colours for diagrams are the same as the scenes' own.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contentLangs, lessonIds, readLesson } from '../../scripts/lib/lessons';
import { DRAWING_PALETTE, darkRules, diagramSvg, iconNode } from '../../src/lib/diagram';
import { DIAGRAM_ICONS, DIAGRAM_KINDS, type Explain, explainSchema, type Lesson, lessonSchema } from '../../src/lib/schema';

const words = { alt: 'A picture.', lines: ['One.', 'Two.'] };
const sample: Record<(typeof DIAGRAM_KINDS)[number], Record<string, unknown>> = {
  flow: { parts: ['globe', { show: 'mail', look: 'blue' }, { show: 'ticket', look: 'amber' }, { show: 'door-open', mark: 'tick' }] },
  cycle: { parts: ['you', 'message-square', 'helper', { show: 'search', mark: 'cross' }] },
  compare: {
    left: { parts: ['key', 'lock', 'lock'], mark: 'cross' },
    right: { parts: [{ show: 'key-round', look: 'amber', many: true }, 'lock'], mark: 'tick' },
  },
  'before-after': { before: ['scroll-text'], after: [{ show: 'sticky-note', look: 'amber' }] },
  'what-goes-where': {
    rows: [
      { thing: 'newspaper', place: 'helper', mark: 'tick' },
      { thing: { show: 'credit-card', look: 'dashed' }, place: 'stranger', mark: 'cross' },
      { thing: 'mail', place: { show: 'you', look: 'plain' } },
    ],
  },
  layers: {
    layers: [[{ show: 'lock', look: 'amber' }, 'smartphone'], ['lock', 'key'], [{ show: 'door-closed', look: 'dashed' }], ['someone']],
  },
};
const explain = (kind: (typeof DIAGRAM_KINDS)[number]) => explainSchema.parse({ diagram: kind, ...sample[kind], ...words });

/** Every diagram the lessons use, by where it is. */
function lessonDiagrams(): [string, Explain][] {
  const out: [string, Explain][] = [];
  for (const lang of contentLangs()) {
    for (const id of lessonIds(lang)) {
      const lesson = lessonSchema.parse(readLesson(lang, id).data) as Lesson;
      for (const [i, e] of [lesson.explain, ...lesson.steps.map((s) => s.explain)].entries()) {
        if (e?.diagram) out.push([`${lang}/${id}${i ? ` step ${i}` : ''}`, e]);
      }
    }
  }
  return out;
}

const light = new Set<string>(Object.values(DRAWING_PALETTE).map(([l]) => l));
const hexes = (text: string) => [...text.matchAll(/#[0-9a-f]{3,8}\b/gi)].map((m) => m[0].toLowerCase());
const classes = new Set(Object.keys(DRAWING_PALETTE).flatMap((role) => [`f-${role}`, `s-${role}`]));

function expectWordless(svg: string) {
  // 800 wide like the scenes; as high as its layout needs (a single row is low, at most 4:3).
  const h = svg.match(
    /^<svg viewBox="0 0 800 (\d+)" width="800" height="\1" class="explain-drawing diagram" role="img" aria-label="[^"]+">/,
  )?.[1];
  expect(Number(h)).toBeGreaterThanOrEqual(300);
  expect(Number(h)).toBeLessThanOrEqual(600);
  expect(svg).toContain(`<rect width="800" height="${h}" fill="#f1f0ef" class="f-plate"/>`); // its own background first
  // Shapes only: no words, no pictures from elsewhere, no links, no styles of its own (the CSP), nothing that moves by itself.
  const body = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  expect(body).not.toMatch(/<(?!\/?(?:g|path|rect|circle|line|ellipse|polyline|polygon)\b)/);
  expect(body).not.toMatch(/>[^<\s]/); // no text between tags
  expect(svg).not.toMatch(/\b(href|src)\s*=|url\(|\sstyle\s*=|\son\w+\s*=|<animate|<style/i);
  expect(
    [...new Set(hexes(svg))].filter((h) => !light.has(h)),
    'colours outside the palette',
  ).toEqual([]);
  const used = new Set([...svg.matchAll(/class="([^"]+)"/g)].flatMap((m) => (m[1] ?? '').split(' ')));
  const unknown = [...used].filter((c) => !classes.has(c) && !/^dg-(in|t[1-9])$/.test(c) && !['explain-drawing', 'diagram'].includes(c));
  expect(unknown, 'classes the page does not style').toEqual([]);
  expect(Buffer.byteLength(svg), 'bytes').toBeLessThanOrEqual(20 * 1024);
}

describe('diagram kit', () => {
  it.each(DIAGRAM_KINDS)('%s: a wordless drawing in the palette of the scenes', (kind) => {
    const svg = diagramSvg(explain(kind), 'A picture.', { className: 'explain-drawing diagram' }) ?? '';
    expectWordless(svg);
    expect(svg).toContain('class="dg-in dg-t1"'); // it builds up in reading order
  });

  it('an explanation with a drawn scene has no diagram', () => {
    expect(diagramSvg(explainSchema.parse({ image: 'media/shared/explain/a.svg', ...words }), 'x')).toBeUndefined();
  });

  it('the name of the picture is its alt text, made safe for an attribute', () => {
    const svg = diagramSvg(explain('flow'), 'A "key" & <a> door.') ?? '';
    expect(svg).toContain('aria-label="A &quot;key&quot; &amp; &lt;a> door."');
  });

  it('a diagram saved as a file of its own carries the dark palette, like a drawn scene', () => {
    const svg = diagramSvg(explain('cycle'), 'x', { standalone: true }) ?? '';
    expect(svg).toMatch(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 800 600" width="800" height="600"/);
    expect(svg).toContain('<style>@media screen and (prefers-color-scheme:dark){.f-plate{fill:#222221}');
  });

  it.each(DIAGRAM_ICONS)('icon %s: a plain Lucide icon of the installed version', (name) => {
    expect(iconNode(name).length).toBeGreaterThan(0);
  });

  it('every diagram in the lessons draws', () => {
    for (const [where, e] of lessonDiagrams()) {
      const svg = diagramSvg(e, e.alt, { className: 'explain-drawing diagram' });
      expect(svg, where).toBeDefined();
      expectWordless(svg ?? '');
    }
  });

  it('the page gives diagrams the same dark colours as the drawn scenes (player.css)', () => {
    const css = readFileSync('src/styles/player.css', 'utf8');
    const block = css.match(/@media screen and \(prefers-color-scheme: dark\) \{([^@]*?)\n\}/)?.[1] ?? '';
    const rules = [...block.matchAll(/\.diagram \.([fs]-[a-z0-9]+) \{\s*(fill|stroke): (#[0-9a-f]{6});\s*\}/g)].map(
      (m) => `.${m[1]}{${m[2]}:${m[3]}}`,
    );
    expect(rules.join('')).toBe(darkRules());
    // The same pairs as the scenes (tests/unit/explain-drawings.test.ts, docs/DESIGN.md "Colour roles").
    expect(DRAWING_PALETTE.ink).toEqual(['#21201c', '#eeeeec']);
    expect(DRAWING_PALETTE.amber).toEqual(['#ffc53d', '#ffc53d']);
  });
});
