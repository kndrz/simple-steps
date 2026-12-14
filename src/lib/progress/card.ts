/**
 * The printable progress card (works without any backend):
 *  - the QR code holds the progress itself in the URL fragment (#p=…), which browsers never
 *    send to a server: /restore/#p=v1~00-how-to-use=1-4!~01-email=1-3,5 (other languages:
 *    /en/restore/#p=…; "!" = lesson finished, steps as ranges);
 *  - with the backend on, a word code ("apple-river-cloud-42") points to a stored copy,
 *    for typing on a device without a camera.
 */
import { encode } from 'uqr';
import type { ProgressData } from './types';

const LESSON_ID = /^[a-z0-9][a-z0-9-]{0,63}$/;
const MAX_STEP = 500;

function ranges(steps: number[]): string {
  const out: string[] = [];
  const s = [...new Set(steps)].sort((a, b) => a - b);
  for (let i = 0; i < s.length; i++) {
    let j = i;
    while (j + 1 < s.length && s[j + 1] === (s[j] ?? 0) + 1) j++;
    out.push(j > i ? `${s[i]}-${s[j]}` : `${s[i]}`);
    i = j;
  }
  return out.join(',');
}

/** Progress → compact text for the QR code (no times, no names). */
export function encodeProgress(p: ProgressData): string {
  const parts = ['v1'];
  for (const id of Object.keys(p.lessons).sort()) {
    const l = p.lessons[id];
    if (!l || (!l.seenSteps.length && !l.finishedAt)) continue;
    parts.push(`${id}=${ranges(l.seenSteps)}${l.finishedAt ? '!' : ''}`);
  }
  return parts.join('~');
}

/** A QR code holds at most ~2.3 KB; anything much longer is not a real card. */
export const MAX_CARD_TEXT = 4096;

/** Compact text → progress (times = now). Returns null for anything malformed or too long. */
export function decodeProgress(text: string, now = new Date().toISOString()): ProgressData | null {
  if (text.length > MAX_CARD_TEXT * 3) return null; // before decoding: %XX triples the length
  let plain: string;
  try {
    plain = decodeURIComponent(text.trim());
  } catch {
    return null; // "v1%" and other broken escapes
  }
  if (plain.length > MAX_CARD_TEXT) return null;
  const parts = plain.split('~');
  if (parts[0] !== 'v1' || parts.length > 201) return null;
  const lessons: ProgressData['lessons'] = {};
  for (const part of parts.slice(1)) {
    const m = part.match(/^([a-z0-9][a-z0-9-]*)=([0-9,-]*)(!?)$/);
    const id = m?.[1];
    if (!m || !id || !LESSON_ID.test(id)) return null;
    const steps: number[] = [];
    for (const r of m[2] ? m[2].split(',') : []) {
      const [a = Number.NaN, b = a] = r.split('-').map(Number);
      if (!Number.isInteger(a) || !Number.isInteger(b) || a < 1 || b < a || b > MAX_STEP) return null;
      for (let n = a; n <= b; n++) steps.push(n);
    }
    const lesson: ProgressData['lessons'][string] = { seenSteps: [...new Set(steps)].sort((x, y) => x - y), updatedAt: now };
    if (m[3]) lesson.finishedAt = now;
    lessons[id] = lesson;
  }
  return { version: 1, lessons, updatedAt: now };
}

/**
 * Keep only lessons this site has, and only steps the lesson really has
 * (`known`: lesson id → number of steps). A card from another site or a crafted link
 * cannot fill the device with junk.
 */
export function onlyKnownLessons(p: ProgressData, known: Record<string, number>): ProgressData {
  const lessons: ProgressData['lessons'] = {};
  for (const [id, l] of Object.entries(p.lessons)) {
    const steps = Object.hasOwn(known, id) ? known[id] : undefined;
    if (steps === undefined) continue;
    const seenSteps = l.seenSteps.filter((n) => n <= steps);
    if (!seenSteps.length && !l.finishedAt) continue;
    lessons[id] = { ...l, seenSteps };
  }
  return { ...p, lessons };
}

/** Same folding as the server (server/pb_hooks/lib/core.js normalizeWordCode). */
const fold = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export function normalizeWordCode(input: string): string | null {
  const folded = fold(input)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (folded.length < 5 || folded.length > 80 || folded.split('-').length < 2) return null;
  return folded;
}

/**
 * Three words from the language's list plus a number 10-99, e.g. "obuolys-kate-saule-42".
 * The word list has ≥ 256 words, so there are ≥ 1.5 billion codes; the server rate-limits guesses.
 */
export function makeWordCode(words: string[], random: (n: number) => number = cryptoRandom): string {
  const pick = () => words[random(words.length)];
  return [pick(), pick(), pick(), String(10 + random(90))].join('-');
}

function cryptoRandom(n: number): number {
  const buf = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / n) * n;
  let value: number;
  do value = crypto.getRandomValues(buf)[0] ?? limit;
  while (value >= limit);
  return value % n;
}

/** The word code as shown on the card, with the language's own letters ("obuolys katė saulė 42"). */
export function displayWordCode(code: string, words: string[]): string {
  const byFolded = new Map(words.map((w) => [fold(w), w]));
  return code
    .split('-')
    .map((part) => byFolded.get(part) ?? part)
    .join(' ');
}

/** A QR code as an SVG string (black squares on white; prints sharp at any size). */
/** The QR code's dark squares as one SVG path ("M0 0h1v1h-1z…") on a size × size grid. */
export function qrPath(text: string): { size: number; d: string } {
  const { data, size } = encode(text, { ecc: 'M', border: 2 });
  let d = '';
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) if (data[y]?.[x]) d += `M${x} ${y}h1v1h-1z`;
  }
  return { size, d };
}

/**
 * The QR code as an accessible SVG element, built with createElementNS: no HTML string is
 * parsed, so the page works under Trusted Types (`require-trusted-types-for 'script'`).
 */
export function qrSvgElement(text: string, label: string, doc: Document = document): SVGSVGElement {
  const { size, d } = qrPath(text);
  const ns = 'http://www.w3.org/2000/svg';
  const el = <K extends keyof SVGElementTagNameMap>(name: K, attrs: Record<string, string>) => {
    const node = doc.createElementNS(ns, name);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    return node;
  };
  const svg = el('svg', { viewBox: `0 0 ${size} ${size}`, role: 'img', 'aria-label': label, 'shape-rendering': 'crispEdges' });
  svg.append(el('rect', { width: String(size), height: String(size), fill: '#fff' }), el('path', { d, fill: '#000' }));
  return svg;
}
