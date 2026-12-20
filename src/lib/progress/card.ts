/**
 * The printable progress card (works without any backend):
 *  - the QR code holds the progress itself in the URL fragment (#p=…), which browsers never
 *    send to a server: /restore/#p=v3~0=1-4.2,4!~1=1-3,5 (other languages: /en/restore/#p=…).
 *    A lesson is named by the number its id starts with ("01-email" → 1), then the steps seen as
 *    ranges, after a "." the steps ticked "I did it" (its tasks done), "!" = end reached. A long
 *    card writes the lessons finished with every task done as one list, "f=0-21,30", so the
 *    progress of many hundred lessons still fits a QR code;
 *  - older cards still restore: "v2~0=1-4!" (no ticks: a card printed then lost them, finding 3 of
 *    the 2026-12-20 review; its "f=" list means "end reached") and "v1~00-how-to-use=1-4!"
 *    (lesson ids, before lesson numbers were used);
 *  - with the backend on, a word code ("apple-river-cloud-42") points to a stored copy of the
 *    same text (cardFromStore), for typing on a device without a camera.
 */
import { encode } from 'uqr';
import type { Variants } from './devices';
import { begun, type LessonState, lessonView } from './state';
import type { LessonProgress, ProgressData } from './types';

const LESSON_ID = /^[a-z0-9][a-z0-9-]{0,63}$/;
const MAX_STEP = 500;
/** Lesson ids start with a number of at most four digits (src/lib/schema.ts, LESSON_ID). */
const MAX_LESSON_NUMBER = 9999;

/** The number a lesson id starts with ("07-family-message" → 7), or null for anything else. */
function numberOf(id: string): number | null {
  const digits = id.match(/^(\d{1,4})-/)?.[1];
  return digits === undefined ? null : Number(digits);
}

function ranges(steps: Iterable<number>): string {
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

/** "1-3,5" → [[1, 3], [5, 5]]; null for anything that is not whole numbers from `min` to `max`. */
function parseRanges(text: string, min: number, max: number): [number, number][] | null {
  const out: [number, number][] = [];
  for (const r of text ? text.split(',') : []) {
    const [a = Number.NaN, b = a] = r.split('-').map((n) => (/^\d+$/.test(n) ? Number(n) : Number.NaN));
    if (!Number.isInteger(a) || !Number.isInteger(b) || a < min || b < a || b > max || r.split('-').length > 2) return null;
    out.push([a, b]);
  }
  return out;
}

/**
 * Up to here every lesson is written with its steps. A longer card would make a square too dense
 * for an old phone camera, so it writes finished lessons as one short list instead.
 */
export const CARD_EASY = 900;
/** The longest text the encoder makes: with the page address it still fits one QR code (2.3 KB). */
export const CARD_MAX = 1800;

/** The card's text, and how many lessons with progress it leaves out for lack of room. */
export interface CardText {
  text: string;
  /** Lessons started or finished that are not in the text at all (0 on almost every card). */
  leftOut: number;
}

/** How a card is written: `complete` tells the lessons finished with every task done (src/lib/progress/state.ts). */
export interface CardOptions {
  /**
   * Finished with every task done, so a long card may write it in its "f=" list (a lesson in it
   * comes back with every task ticked). The card page asks lessonView. Without it, no lesson is in
   * the list: every lesson is written out with its steps and ticks (a longer card).
   */
  complete?: (id: string) => boolean;
  easy?: number;
  max?: number;
}

/** Progress → compact text for the QR code and the word code (encodeCard without the count). */
export function encodeProgress(p: ProgressData, options: CardOptions = {}): string {
  return encodeCard(p, options).text;
}

/**
 * Progress → compact text for the QR code (no times, no names). Never longer than `max`: a long
 * card keeps every lesson finished with all its tasks (without its steps) and then as many other
 * lessons as fit, the ones touched last first. `leftOut` counts the lessons that did not fit, so
 * the card can say so.
 */
export function encodeCard(p: ProgressData, { complete, easy = CARD_EASY, max = CARD_MAX }: CardOptions = {}): CardText {
  const isComplete = complete ?? (() => false);
  // By lesson number: two ids with one number (a lesson whose name changed) are one lesson.
  type Entry = { steps: Set<number>; ticks: Set<number>; finished: boolean; complete: boolean; updatedAt: string };
  const byNumber = new Map<number, Entry>();
  for (const [id, l] of Object.entries(p.lessons)) {
    const n = numberOf(id);
    if (n === null || !l || (!l.seenSteps.length && !l.doneSteps?.length && !l.finishedAt)) continue;
    const entry = byNumber.get(n) ?? { steps: new Set<number>(), ticks: new Set<number>(), finished: false, complete: true, updatedAt: '' };
    for (const step of l.seenSteps) entry.steps.add(step);
    for (const step of l.doneSteps ?? []) entry.ticks.add(step);
    entry.finished ||= Boolean(l.finishedAt);
    entry.complete &&= isComplete(id);
    if (l.updatedAt > entry.updatedAt) entry.updatedAt = l.updatedAt;
    byNumber.set(n, entry);
  }
  const numbers = [...byNumber.keys()].sort((a, b) => a - b);
  const part = (n: number) => {
    const l = byNumber.get(n);
    return l ? `${n}=${ranges(l.steps)}${l.ticks.size ? `.${ranges(l.ticks)}` : ''}${l.finished ? '!' : ''}` : '';
  };
  const full = ['v3', ...numbers.map(part)].join('~');
  if (full.length <= easy) return { text: full, leftOut: 0 };

  const done = (n: number) => !!byNumber.get(n)?.complete;
  const kept: number[] = [];
  let list = '';
  for (const n of numbers.filter(done)) {
    const next = ranges([...kept, n]);
    if (next.length > max - 5) break; // "v3~f=" comes before it
    kept.push(n);
    list = next;
  }
  let length = 2 + (list ? 3 + list.length : 0);
  const others = numbers
    .filter((n) => !done(n))
    .sort((a, b) => (byNumber.get(b)?.updatedAt ?? '').localeCompare(byNumber.get(a)?.updatedAt ?? ''))
    .filter((n) => {
      const size = part(n).length + 1;
      if (length + size > max) return false;
      length += size;
      return true;
    })
    .sort((a, b) => a - b);
  return {
    text: ['v3', ...(list ? [`f=${list}`] : []), ...others.map(part)].join('~'),
    leftOut: numbers.length - kept.length - others.length,
  };
}

/** A QR code holds at most ~2.3 KB; anything much longer is not a real card. */
export const MAX_CARD_TEXT = 4096;
/** No card names more lessons than this (a lesson takes at least four characters of its text). */
const MAX_CARD_PARTS = 1024;

/**
 * Compact text → progress (times = now). Returns null for anything malformed or too long.
 * `ids` are the lessons of this site: a card names lessons by number, so only they can be
 * restored (a card from before lesson numbers, "v1~…", carries the ids itself). `tasks`: each
 * lesson's steps with the tick (src/lib/schema.ts › ticksOf), for the lessons a long card lists
 * as finished with every task done ("f=" of a v3 card).
 */
export function decodeProgress(
  text: string,
  ids: readonly string[] = [],
  now = new Date().toISOString(),
  tasks: Readonly<Record<string, readonly number[]>> = {},
): ProgressData | null {
  if (text.length > MAX_CARD_TEXT * 3) return null; // before decoding: %XX triples the length
  let plain: string;
  try {
    plain = decodeURIComponent(text.trim());
  } catch {
    return null; // "v1%" and other broken escapes
  }
  if (plain.length > MAX_CARD_TEXT) return null;
  const parts = plain.split('~');
  const version = parts[0];
  if ((version !== 'v1' && version !== 'v2' && version !== 'v3') || parts.length > MAX_CARD_PARTS) return null;
  const byNumber = new Map<number, string>();
  for (const id of ids) {
    const n = numberOf(id);
    if (n !== null && !byNumber.has(n)) byNumber.set(n, id);
  }
  const lessons: ProgressData['lessons'] = {};
  const add = (id: string, steps: number[], ticks: readonly number[], finished: boolean) => {
    const before = lessons[id];
    const lesson: LessonProgress = {
      seenSteps: [...new Set([...(before?.seenSteps ?? []), ...steps])].sort((x, y) => x - y),
      updatedAt: now,
    };
    const done = [...new Set([...(before?.doneSteps ?? []), ...ticks])].sort((x, y) => x - y);
    if (done.length) lesson.doneSteps = done;
    if (finished || before?.finishedAt) lesson.finishedAt = now;
    lessons[id] = lesson;
  };
  const expand = (spans: [number, number][]) => spans.flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i));
  const lessonPart = {
    v1: /^([a-z0-9][a-z0-9-]*)=([0-9,-]*)(!?)$/,
    v2: /^(\d{1,4})=([0-9,-]*)(!?)$/,
    v3: /^(\d{1,4})=([0-9,-]*)(?:\.([0-9,-]+))?(!?)$/,
  }[version];
  for (const part of parts.slice(1)) {
    // A long card: "f=0-21,30" lists lessons by number, without their steps: in a v3 card the ones
    // finished with every task done, in a v2 card the ones whose end was reached.
    const list = version !== 'v1' ? part.match(/^f=([0-9,-]*)$/)?.[1] : undefined;
    if (list !== undefined) {
      const finished = parseRanges(list, 0, MAX_LESSON_NUMBER);
      if (!finished) return null;
      for (const [n, id] of byNumber) {
        if (finished.some(([a, b]) => n >= a && n <= b)) add(id, [], version === 'v3' ? (tasks[id] ?? []) : [], true);
      }
      continue;
    }
    const m = part.match(lessonPart);
    const name = m?.[1];
    if (!m || name === undefined || (version === 'v1' && !LESSON_ID.test(name))) return null;
    const ticked = version === 'v3' ? m[3] : undefined;
    const spans = parseRanges(m[2] ?? '', 1, MAX_STEP);
    const tickSpans = ticked === undefined ? [] : parseRanges(ticked, 1, MAX_STEP);
    if (!spans || !tickSpans) return null;
    const id = version === 'v1' ? name : byNumber.get(Number(name));
    if (id === undefined) continue; // a lesson this site does not have
    add(id, expand(spans), expand(tickSpans), Boolean(version === 'v3' ? m[4] : m[3]));
  }
  return { version: 1, lessons, updatedAt: now };
}

/**
 * What the server keeps for a word code → progress, read like a card link (decodeProgress):
 * `{ card: "v3~…" }` (or "v2~…"), the card's QR text, or a copy stored before word codes kept that text,
 * `{ version: 1, lessons: { id: { seenSteps, finishedAt? } } }`. Null for anything else.
 */
export function cardFromStore(
  stored: unknown,
  ids: readonly string[] = [],
  now = new Date().toISOString(),
  tasks: Readonly<Record<string, readonly number[]>> = {},
): ProgressData | null {
  if (!stored || typeof stored !== 'object') return null;
  const { card, version, lessons } = stored as { card?: unknown; version?: unknown; lessons?: unknown };
  if (typeof card === 'string') return decodeProgress(card, ids, now, tasks);
  if (version !== 1 || !lessons || typeof lessons !== 'object' || Array.isArray(lessons)) return null;
  const out: ProgressData['lessons'] = {};
  for (const [id, l] of Object.entries(lessons as Record<string, unknown>)) {
    const { seenSteps, finishedAt } = (l ?? {}) as { seenSteps?: unknown; finishedAt?: unknown };
    if (!LESSON_ID.test(id) || !Array.isArray(seenSteps)) continue;
    const steps = seenSteps.filter((n): n is number => Number.isInteger(n) && n >= 1 && n <= MAX_STEP);
    const lesson: LessonProgress = { seenSteps: [...new Set(steps)].sort((a, b) => a - b), updatedAt: now };
    if (finishedAt) lesson.finishedAt = now;
    out[id] = lesson;
  }
  return { version: 1, lessons: out, updatedAt: now };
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
    const doneSteps = (l.doneSteps ?? []).filter((n) => n <= steps);
    if (!seenSteps.length && !doneSteps.length && !l.finishedAt) continue;
    const { doneSteps: _, ...rest } = l;
    lessons[id] = { ...rest, seenSteps, ...(doneSteps.length ? { doneSteps } : {}) };
  }
  return { ...p, lessons };
}

/** A lesson as the card page hands it to its script (src/pages/[...lang]/card.astro). */
export interface CardLesson {
  id: string;
  title: string;
  steps: number;
  variants?: Variants;
  /** Its tasks: the steps with the tick (src/lib/schema.ts › ticksOf). */
  ticks?: number[];
}

/** One line of the printed card: a lesson begun, counted over the learner's device (src/lib/progress/state.ts). */
export interface CardRow {
  id: string;
  title: string;
  state: LessonState;
  /** Finished: the end reached and every task done. */
  done: boolean;
  seen: number;
  total: number;
  /** Tasks done, of how many. */
  ticked: number;
  toDo: number;
}

/**
 * What the printed card lists: the lessons begun, in the order of the site, and how many lessons
 * are not started (one line on the card). So the card stays one sheet of paper however many
 * lessons the site has. "Finished" means what it means everywhere: every task done (lessonView).
 */
export function cardRows(lessons: readonly CardLesson[], progress: ProgressData): { rows: CardRow[]; notStarted: number } {
  const rows: CardRow[] = [];
  for (const l of lessons) {
    const p = Object.hasOwn(progress.lessons, l.id) ? progress.lessons[l.id] : undefined;
    if (!begun(p)) continue;
    const { status, view } = lessonView(p, { steps: l.variants ?? l.steps, ticks: l.ticks ?? [] });
    rows.push({
      id: l.id,
      title: l.title,
      state: status.state,
      done: status.state === 'finished',
      seen: view.seen,
      total: view.total,
      ticked: status.ticked,
      toDo: status.toDo,
    });
  }
  return { rows, notStarted: lessons.length - rows.length };
}

/**
 * A word as a code keeps it, in any alphabet: small letters, no accents (katė → kate, μήλο → μηλο,
 * ёж → еж), a Greek final ς as σ. The same folding as the server (server/pb_hooks/lib/core.js
 * normalizeWordCode); tests/unit/word-code.test.ts runs both on the same words.
 */
export const foldWord = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/ς/g, 'σ');

/** A typed word code as it is kept: folded words (letters and their marks, any alphabet) and digits joined by "-". */
export function normalizeWordCode(input: string): string | null {
  const folded = foldWord(input)
    .replace(/[^\p{L}\p{M}0-9]+/gu, '-')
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
  const byFolded = new Map(words.map((w) => [foldWord(w), w]));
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
