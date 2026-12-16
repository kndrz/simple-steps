/**
 * The diagram kit of "Explain it simply" (docs/DESIGN.md, "Diagram kit"): a few lines of front matter
 * (`diagram: flow` and its parts) become a wordless SVG in the style of the drawn scenes. Same
 * canvas (800 × 600), same palette and classes, same people, same badges; Lucide icons (design
 * library IC-01) for the things, drawn with the ink line of the scenes.
 *
 * Pure: front matter in, SVG text out. The page puts the SVG inline (so it can build once when
 * its sheet opens, player.css); the contact sheet (scripts/screenshots.mjs) uses the same text.
 * Light colours are written on the shapes (a printer, or a page without CSS, shows the light
 * drawing); the dark ones come from the page (player.css), or from `darkStyle` in a file of its own.
 *
 * Every group that builds up carries `dg-in` and its turn (`dg-t1` … `dg-t9`): reading order.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { DiagramPart, DiagramSide, Explain } from './schema';

// ------------------------------------------------------------------------------------- colours

/** The palette of the drawings (docs/DESIGN.md, "Colour roles"): role → [light, dark]. */
export const DRAWING_PALETTE = {
  plate: ['#f1f0ef', '#222221'],
  ink: ['#21201c', '#eeeeec'],
  line: ['#8d8d86', '#7c7b74'],
  paper: ['#fdfdfc', '#3b3a37'],
  tone1: ['#e2e1de', '#31312e'],
  tone2: ['#cfceca', '#494844'],
  shade: ['#63635e', '#111110'],
  amber: ['#ffc53d', '#ffc53d'],
  blue: ['#5eb1ef', '#2870bd'],
  green: ['#218358', '#3dd68c'],
  red: ['#ce2c31', '#ec5d5e'],
  /** The tick or the cross on a badge. */
  mark: ['#fdfdfc', '#111110'],
  /** An icon on amber stays dark in both themes, so it can still be read. */
  onamber: ['#21201c', '#111110'],
} as const;
type Role = keyof typeof DRAWING_PALETTE;

/** The dark half as CSS rules for the classes below (`f-` fill, `s-` stroke). */
export function darkRules(scope = ''): string {
  return Object.entries(DRAWING_PALETTE)
    .flatMap(([role, [, dark]]) => [`${scope}.f-${role}{fill:${dark}}`, `${scope}.s-${role}{stroke:${dark}}`])
    .join('');
}

/** The `<style>` block a diagram saved as a file of its own carries, like the drawn scenes. */
export const darkStyle = `<style>@media screen and (prefers-color-scheme:dark){${darkRules()}}</style>`;

const fill = (role: Role) => `fill="${DRAWING_PALETTE[role][0]}"`;
const stroke = (role: Role) => `stroke="${DRAWING_PALETTE[role][0]}"`;
/** Fill + ink outline: the look of every thing the drawing is about. */
const inked = (role: Role, width = 6) =>
  `${fill(role)} ${stroke('ink')} class="f-${role} s-ink" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;
const line = (role: Role, width: number) =>
  `fill="none" ${stroke(role)} class="s-${role}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;
const n = (v: number) => String(Math.round(v * 10) / 10);

// --------------------------------------------------------------------------------------- icons

type IconNode = [string, Record<string, string>][];
const iconCache = new Map<string, IconNode>();

/**
 * A Lucide icon's shapes, read from the installed @lucide/astro (the same pinned version the
 * site's keys use). Only the plain shapes Lucide draws with are let through.
 */
export function iconNode(name: string): IconNode {
  const cached = iconCache.get(name);
  if (cached) return cached;
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error(`diagram: "${name}" is not an icon name`);
  const file = join(process.cwd(), 'node_modules', '@lucide', 'astro', 'src', 'icons', `${name}.ts`);
  const source = readFileSync(file, 'utf8');
  const data = source.match(/const iconData: LucideIconData = (\{.*\});/)?.[1];
  if (!data) throw new Error(`diagram: cannot read the shapes of the icon "${name}" (${file})`);
  const node = (JSON.parse(data) as { node: IconNode }).node;
  for (const [tag, attrs] of node) {
    if (!['path', 'circle', 'rect', 'line', 'ellipse', 'polyline', 'polygon'].includes(tag)) {
      throw new Error(`diagram: the icon "${name}" has a <${tag}>`);
    }
    for (const [k, v] of Object.entries(attrs)) {
      if (!/^[a-z][a-z0-9-]*$/.test(k) || /[<>"&]/.test(v)) throw new Error(`diagram: the icon "${name}" has an unexpected attribute ${k}`);
    }
  }
  iconCache.set(name, node);
  return node;
}

/** A Lucide icon centred on (cx, cy), `size` wide, its line as thick as the drawing's ink line. */
function icon(name: string, cx: number, cy: number, size: number, role: Role): string {
  const k = size / 24;
  const width = n(6.5 / k); // 6.5 units on the canvas, whatever the size
  const shapes = iconNode(name)
    .map(([tag, attrs]) => {
      const a = Object.entries(attrs)
        .map(([key, v]) =>
          key === 'fill' && v === 'currentColor' ? `fill="${DRAWING_PALETTE[role][0]}" class="f-${role}"` : `${key}="${v}"`,
        )
        .join(' ');
      return `<${tag} ${a}/>`;
    })
    .join('');
  return `<g transform="translate(${n(cx - size / 2)} ${n(cy - size / 2)}) scale(${Math.round(k * 1000) / 1000})" ${line(role, Number(width))}>${shapes}</g>`;
}

// -------------------------------------------------------------------------------------- pieces

/** A round badge: a white tick on green, a white cross on red (the same as in the scenes). */
function badge(cx: number, cy: number, r: number, mark: 'tick' | 'cross'): string {
  const k = r / 32;
  const sign =
    mark === 'tick'
      ? `M${n(cx - 13.7 * k)} ${n(cy + 1.3 * k)}l${n(9.3 * k)} ${n(9.3 * k)} ${n(17.4 * k)} ${n(-19.9 * k)}`
      : `M${n(cx - 10.7 * k)} ${n(cy - 10.7 * k)}l${n(21.4 * k)} ${n(21.4 * k)}M${n(cx + 10.7 * k)} ${n(cy - 10.7 * k)}l${n(-21.4 * k)} ${n(21.4 * k)}`;
  const role: Role = mark === 'tick' ? 'green' : 'red';
  // A ring in the plate's colour keeps the badge apart from whatever it sits on.
  return `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r + 5)}" ${fill('plate')} class="f-plate"/><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" ${fill(role)} class="f-${role}"/><path d="${sign}" ${line('mark', Number(n(9.5 * k)))}/>`;
}

/** An arrow from (x1, y1) to (x2, y2): a thick ink line with an open head. */
function arrow(x1: number, y1: number, x2: number, y2: number, width = 9): string {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const head = 24 + width;
  const p = (da: number) => `${n(x2 - head * Math.cos(a + da))} ${n(y2 - head * Math.sin(a + da))}`;
  return `<path d="M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}M${p(0.7)}L${n(x2)} ${n(y2)}L${p(-0.7)}" ${line('ink', width)}/>`;
}

/** An arc of a circle around (cx, cy) from angle a1 to a2 (radians, clockwise), with a head at its end. */
function arcArrow(cx: number, cy: number, r: number, a1: number, a2: number): string {
  const at = (a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
  const [x1, y1] = at(a1);
  const [x2, y2] = at(a2);
  const tangent = a2 + Math.PI / 2; // clockwise
  const head = 33;
  const p = (da: number) => `${n(x2 - head * Math.cos(tangent + da))} ${n(y2 - head * Math.sin(tangent + da))}`;
  const large = a2 - a1 > Math.PI ? 1 : 0;
  return `<path d="M${n(x1)} ${n(y1)}A${r} ${r} 0 ${large} 1 ${n(x2)} ${n(y2)}M${p(0.7)}L${n(x2)} ${n(y2)}L${p(-0.7)}" ${line('ink', 9)}/>`;
}

interface Part {
  name: string;
  person: boolean;
  look: 'plain' | 'amber' | 'blue' | 'dashed';
  mark?: 'tick' | 'cross';
  many?: boolean;
}
const PEOPLE = new Set(['you', 'helper', 'someone', 'stranger']);
function part(p: DiagramPart): Part {
  const o = typeof p === 'string' ? { show: p } : p;
  const person = PEOPLE.has(o.show);
  const look = o.look ?? (o.show === 'you' ? 'blue' : o.show === 'helper' ? 'amber' : 'plain');
  return { name: o.show, person, look, mark: o.mark, many: 'many' in o ? o.many : undefined };
}
const side = (s: DiagramSide) => (Array.isArray(s) ? { parts: s.map(part) } : { parts: s.parts.map(part), mark: s.mark });

/**
 * A game piece seen from the chest up, inside a tile `s` wide whose bottom edge is `bottom`: round
 * head, bell-shaped body (docs/DESIGN.md, "People are game pieces"). `face` turns the eyes.
 */
function bust(p: Part, cx: number, bottom: number, s: number, face: -1 | 0 | 1): string {
  const r = s * 0.19;
  const hy = bottom - s * 0.6; // head centre
  const bw = s * 0.66;
  const top = bottom - s * 0.36;
  const bodyRole: Role =
    p.name === 'you'
      ? p.look === 'plain'
        ? 'tone2'
        : 'blue'
      : p.name === 'helper'
        ? p.look === 'amber'
          ? 'amber'
          : 'tone2'
        : p.name === 'stranger'
          ? 'shade'
          : p.look === 'blue'
            ? 'blue'
            : p.look === 'amber'
              ? 'amber'
              : 'tone2';
  const body = `<path d="M${n(cx - bw / 2)} ${n(bottom)}C${n(cx - bw / 2)} ${n(bottom - (bottom - top) * 0.68)} ${n(cx - bw * 0.327)} ${n(top)} ${n(cx)} ${n(top)}S${n(cx + bw / 2)} ${n(bottom - (bottom - top) * 0.68)} ${n(cx + bw / 2)} ${n(bottom)}z" ${inked(bodyRole)}/>`;
  const head =
    p.name === 'helper'
      ? `<rect x="${n(cx - r * 1.04)}" y="${n(hy - r * 0.95)}" width="${n(r * 2.08)}" height="${n(r * 1.92)}" rx="${n(r * 0.54)}" ${inked('paper')}/>`
      : `<circle cx="${n(cx)}" cy="${n(hy)}" r="${n(r)}" ${inked('paper')}/>`;
  const ex = cx + face * r * 0.28;
  const gap = r * 0.25;
  const eyes = `<circle cx="${n(ex - gap)}" cy="${n(hy - r * 0.07)}" r="${n(r * 0.11)}" ${fill('ink')} class="f-ink"/><circle cx="${n(ex + gap)}" cy="${n(hy - r * 0.07)}" r="${n(r * 0.11)}" ${fill('ink')} class="f-ink"/>`;
  const my = hy + r * 0.34;
  const mouth =
    p.name === 'stranger'
      ? `<path d="M${n(ex - r * 0.17)} ${n(my + r * 0.05)}h${n(r * 0.34)}" ${line('ink', 5)}/>`
      : `<path d="M${n(ex - r * 0.18)} ${n(my)}q${n(r * 0.18)} ${n(r * 0.13)} ${n(r * 0.36)} 0" ${line('ink', 5)}/>`;
  const cap =
    p.name === 'stranger' ? `<path d="M${n(cx - r)} ${n(hy - r * 0.07)}a${n(r)} ${n(r)} 0 0 1 ${n(2 * r)} 0z" ${inked('shade')}/>` : '';
  return body + head + eyes + mouth + cap;
}

/**
 * One part in a tile `s` wide centred on (cx, cy): a rounded card with an icon on it, or a person
 * from the chest up. `face` turns a person's eyes towards the next part.
 */
function tile(p: Part, centreX: number, centreY: number, s: number, face: -1 | 0 | 1 = 0): string {
  // A stack (`many`) is centred as a whole: the front card sits a little down and to the left.
  const shift = p.many && !p.person && p.look !== 'dashed' ? s * 0.1 : 0;
  const cx = centreX - shift;
  const cy = centreY + shift;
  const x = cx - s / 2;
  const y = cy - s / 2;
  const rx = s * 0.2;
  const box = (extra: string) => `<rect x="${n(x)}" y="${n(y)}" width="${n(s)}" height="${n(s)}" rx="${n(rx)}" ${extra}/>`;
  let out: string;
  if (p.look === 'dashed') {
    const inner = p.person ? bust({ ...p, look: 'plain' }, cx, y + s, s, face) : icon(p.name, cx, cy, s * 0.54, 'line');
    out = `${box(`${fill('plate')} class="f-plate"`)}<g opacity="0.55">${inner}</g>${box(`fill="none" ${stroke('line')} class="s-line" stroke-width="6" stroke-dasharray="18 14" stroke-linecap="round"`)}`;
  } else if (p.person) {
    // Backdrop, the person, then the outline on top so the body ends cleanly at the tile's edge.
    const backdrop: Role = p.name === 'helper' && p.look === 'amber' ? 'tone1' : p.look === 'amber' ? 'amber' : 'tone1';
    out = `${box(`${fill(backdrop)} class="f-${backdrop}"`)}${bust(p, cx, y + s - 3, s, face)}${box(`fill="none" ${stroke('ink')} class="s-ink" stroke-width="6"`)}`;
  } else {
    const card: Role = p.look === 'amber' ? 'amber' : p.look === 'blue' ? 'blue' : 'paper';
    // Several of it: two more cards peek out behind, up and to the right, like a small stack.
    const behind = p.many
      ? [0.2, 0.1]
          .map((d) => `<rect x="${n(x + s * d)}" y="${n(y - s * d)}" width="${n(s)}" height="${n(s)}" rx="${n(rx)}" ${inked(card)}/>`)
          .join('')
      : '';
    out = behind + box(inked(card)) + icon(p.name, cx, cy, s * 0.54, p.look === 'amber' ? 'onamber' : 'ink');
  }
  if (p.mark) out += badge(x + s - s * 0.06, y + s * 0.06, Math.max(26, s * 0.2), p.mark);
  return out;
}

// ------------------------------------------------------------------------------------- layouts

/** One group that builds up in its turn (reading order) when the sheet opens. */
const step = (turn: number, body: string) => `<g class="dg-in dg-t${Math.min(turn, 9)}">${body}</g>`;

/** Where people in a row look: the first one at the next part, the last one back, the rest ahead. */
const faceOf = (i: number, count: number): -1 | 0 | 1 => (count === 1 ? 0 : i === count - 1 ? -1 : 1);

/** The one thing the explanation is about stands a little bigger than the rest. */
const grow = (p: Part, s: number) => (p.look === 'amber' && !p.person ? Math.round(s * 1.14) : s);

/** Between two parts: an arrow, or only its head where the gap is narrow. */
function link(x1: number, x2: number, y: number): string {
  if (x2 - x1 >= 64) return arrow(x1, y, x2, y);
  const mid = (x1 + x2) / 2 + 9;
  return `<path d="M${n(mid - 18)} ${n(y - 24)}L${n(mid)} ${n(y)}L${n(mid - 18)} ${n(y + 24)}" ${line('ink', 10)}/>`;
}

/** A flow is a single row: its canvas is wide and low, so the lines under it stay close on a phone. */
const FLOW_HEIGHT = 340;

function flow(list: Part[]): string {
  const count = list.length;
  const base = count === 2 ? 220 : count === 3 ? 184 : 150;
  const sizes = list.map((p) => grow(p, base));
  const total = sizes.reduce((a, b) => a + b, 0);
  const gap = Math.min(170, (744 - total) / (count - 1));
  const cy = FLOW_HEIGHT / 2 + 6;
  let x = (800 - total - (count - 1) * gap) / 2;
  let out = '';
  let turn = 1;
  list.forEach((p, i) => {
    const s = sizes[i] ?? base;
    out += step(turn++, tile(p, x + s / 2, cy, s, faceOf(i, count)));
    x += s;
    if (i < count - 1) out += step(turn++, link(x + 12, x + gap - 12, cy));
    x += gap;
  });
  return out;
}

function cycle(list: Part[]): string {
  const count = list.length;
  const s = 138;
  const [cx, cy, r] = count === 3 ? [400, 318, 196] : [400, 300, 206];
  const angles = list.map((_, i) => -Math.PI / 2 + (i * 2 * Math.PI) / count);
  const inset = (s * 0.5 + 34) / r;
  let out = '';
  let turn = 1;
  list.forEach((p, i) => {
    const a = angles[i] ?? 0;
    out += step(turn++, tile(p, cx + r * Math.cos(a), cy + r * Math.sin(a), s, 0));
    out += step(turn++, arcArrow(cx, cy, r, a + inset, a + (2 * Math.PI) / count - inset));
  });
  return out;
}

/** The size of the cards when `count` parts share a box `width` wide. */
const groupSize = (count: number, width: number) =>
  count === 1 ? Math.min(200, width - 100) : count === 2 ? Math.min(140, (width - 64) / 2) : Math.min(118, (width - 64) / 2);
/** How tall `count` parts stand in a box: one row, or two over one. */
const groupHeight = (count: number, width: number) => (count === 3 ? groupSize(3, width) * 2 + 24 : groupSize(count, width));

/** Up to three parts in a box: one big, two side by side, or two over one. */
function group(list: Part[], cx: number, cy: number, width: number): string {
  const s = groupSize(list.length, width);
  if (list.length === 1) return tile(list[0] as Part, cx, cy, s);
  if (list.length === 2) {
    return tile(list[0] as Part, cx - s / 2 - 12, cy, s, 1) + tile(list[1] as Part, cx + s / 2 + 12, cy, s, -1);
  }
  return (
    tile(list[0] as Part, cx - s / 2 - 12, cy - s / 2 - 12, s, 1) +
    tile(list[1] as Part, cx + s / 2 + 12, cy - s / 2 - 12, s, -1) +
    tile(list[2] as Part, cx, cy + s / 2 + 12, s, 0)
  );
}

type Side = ReturnType<typeof side>;
/** Two sides in panels: as high as the fuller side needs, the badge of each side on its top edge. */
const PANEL_TOP = 60;
const panelHeight = (a: Side, b: Side, width: number) =>
  Math.max(groupHeight(a.parts.length, width), groupHeight(b.parts.length, width)) + 120;
const sidesHeight = (a: Side, b: Side, width: number) => PANEL_TOP + panelHeight(a, b, width) + 40;

/** A soft panel behind one side, with the side's badge on its top edge. */
function panel(x: number, width: number, height: number, mark?: 'tick' | 'cross'): string {
  const out = `<rect x="${n(x)}" y="${PANEL_TOP}" width="${n(width)}" height="${n(height)}" rx="40" ${fill('tone1')} ${stroke('line')} class="f-tone1 s-line" stroke-width="4"/>`;
  return mark ? out + badge(x + width / 2, PANEL_TOP, 40, mark) : out;
}

function compare(left: Side, right: Side): string {
  const h = panelHeight(left, right, 344);
  const cy = PANEL_TOP + h / 2 + 12;
  return (
    step(1, panel(36, 344, h, left.mark) + group(left.parts, 208, cy, 344)) +
    step(2, panel(420, 344, h, right.mark) + group(right.parts, 592, cy, 344))
  );
}

function beforeAfter(before: Side, after: Side): string {
  const h = panelHeight(before, after, 300);
  const cy = PANEL_TOP + h / 2 + 12;
  return (
    step(1, panel(30, 300, h, before.mark) + group(before.parts, 180, cy, 300)) +
    step(2, arrow(354, cy, 446, cy, 12)) +
    step(3, panel(470, 300, h, after.mark) + group(after.parts, 620, cy, 300))
  );
}

function whatGoesWhere(rows: { thing: Part; place: Part; mark?: 'tick' | 'cross' }[]): string {
  const count = rows.length;
  const s = count === 2 ? 168 : 128;
  const ys = count === 2 ? [126, 354] : [100, 300, 500];
  let out = '';
  rows.forEach((row, i) => {
    const y = ys[i] ?? 300;
    const ps = s * 1.12; // a place is a little bigger than the thing that goes there
    const tx = 170;
    const px = 800 - 160;
    const x1 = tx + s / 2 + 22;
    const x2 = px - ps / 2 - 22;
    let body = tile(row.thing, tx, y, grow(row.thing, s), 1) + arrow(x1, y, x2, y) + tile(row.place, px, y, ps, -1);
    if (row.mark) body += badge((x1 + x2) / 2 - 6, y, 38, row.mark);
    out += step(i + 1, body);
  });
  return out;
}

function layers(list: Part[][]): string {
  const count = list.length;
  const h = count === 2 ? 190 : count === 3 ? 140 : 108;
  const gap = 18;
  const y0 = (600 - count * h - (count - 1) * gap) / 2;
  const x = 130;
  const w = 540;
  let out = '';
  // Built from the bottom up: the layer everything stands on comes first.
  list.forEach((layer, i) => {
    const y = y0 + i * (h + gap);
    const amber = layer.some((p) => p.look === 'amber');
    const blue = !amber && layer.some((p) => p.look === 'blue');
    const dashed = layer.every((p) => p.look === 'dashed');
    const role: Role = amber ? 'amber' : blue ? 'blue' : 'paper';
    let body = dashed
      ? `<rect x="${x}" y="${n(y)}" width="${w}" height="${h}" rx="28" fill="none" ${stroke('line')} class="s-line" stroke-width="6" stroke-dasharray="18 14" stroke-linecap="round"/>`
      : `<rect x="${x}" y="${n(y)}" width="${w}" height="${h}" rx="28" ${inked(role)}/>`;
    const size = h * 0.56;
    const step2 = w / (layer.length + 1);
    layer.forEach((p, j) => {
      const cx = x + step2 * (j + 1);
      if (p.person) {
        body += tile(p, cx, y + h / 2, h - 28, 0);
      } else {
        body += icon(p.name, cx, y + h / 2, size, dashed ? 'line' : amber ? 'onamber' : 'ink');
        if (p.mark) body += badge(cx + size * 0.55, y + h * 0.26, 26, p.mark);
      }
    });
    out += step(count - i, body);
  });
  return out;
}

// ---------------------------------------------------------------------------------------- entry

const escapeAttr = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** The body of a diagram (everything on its plate), or undefined for an explanation with a drawn scene. */
export function diagramBody(e: Explain): string | undefined {
  switch (e.diagram) {
    case 'flow':
      return flow((e.parts ?? []).map(part));
    case 'cycle':
      return cycle((e.parts ?? []).map(part));
    case 'compare':
      return compare(side(e.left ?? []), side(e.right ?? []));
    case 'before-after':
      return beforeAfter(side(e.before ?? []), side(e.after ?? []));
    case 'what-goes-where':
      return whatGoesWhere((e.rows ?? []).map((r) => ({ thing: part(r.thing), place: part(r.place), mark: r.mark })));
    case 'layers':
      return layers((e.layers ?? []).map((l) => l.map(part)));
    default:
      return undefined;
  }
}

/** The height of a layout's canvas: up to 600 (4:3, like the scenes); lower where the parts need less. */
export function diagramHeight(e: Explain): number {
  if (e.diagram === 'flow') return FLOW_HEIGHT;
  if (e.diagram === 'compare') return sidesHeight(side(e.left ?? []), side(e.right ?? []), 344);
  if (e.diagram === 'before-after') return sidesHeight(side(e.before ?? []), side(e.after ?? []), 300);
  if (e.diagram === 'what-goes-where' && (e.rows?.length ?? 0) < 3) return 480;
  return 600;
}

/**
 * The whole diagram as an inline SVG, named by `alt` (role="img"). `standalone` adds the
 * namespace and the dark palette, for a file or a data: URL of its own.
 */
export function diagramSvg(e: Explain, alt: string, opts: { standalone?: boolean; className?: string } = {}): string | undefined {
  const body = diagramBody(e);
  if (body === undefined) return undefined;
  const head = opts.standalone ? ` xmlns="http://www.w3.org/2000/svg"` : '';
  const cls = opts.className ? ` class="${escapeAttr(opts.className)}"` : '';
  const h = diagramHeight(e);
  return `<svg${head} viewBox="0 0 800 ${h}" width="800" height="${h}"${cls} role="img" aria-label="${escapeAttr(alt)}">${opts.standalone ? darkStyle : ''}<rect width="800" height="${h}" ${fill('plate')} class="f-plate"/>${body}</svg>`;
}
