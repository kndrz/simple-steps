/**
 * What a step's picture must show of the control its text names (clarity round 3; review 2026-12-20,
 * finding 6: "press 2-Step Verification" beside a picture of a password and a phone):
 *
 * - rule `mark-on`: a step to do whose text names a control in **bold** shows a picture with a mark
 *   (a screenshot: its marks in capture/picture-marks.json; a drawing: the marker colour), and says
 *   what the marks are on, `marked:` beside the picture's `alt:`, in the words of the text. Every word
 *   there is a name the text gives in bold (or the look it gives an icon without a word, "sound
 *   waves"), so a text that renames the control, or a picture that marks another one, shows up as a
 *   difference a reviewer can see and a machine can count.
 * - rule `switch-state`: a step that switches something off (meta.offWords) shows the switch as the
 *   learner finds it, still on (docs/CAPTURE.md: a control is drawn before the press). A drawing's
 *   switch is a pill with a round knob; the knob on the right is on.
 *
 * Kept apart from lesson-check.ts so the rules can be read (and tested) on their own.
 */
import type { Step } from './schema';

type Level = 'error' | 'warning';
type Add = (level: Level, rule: string, where: string, message: string) => void;

const DOUBLE_QUOTES = /["„“”«»‘’‚‹›]/g;
const plain = (s: string) => s.replace(DOUBLE_QUOTES, '').replace(/\s+/g, ' ').trim().toLocaleLowerCase();
const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The names a text gives in bold: what the learner looks for on the screen. */
export function boldNames(text: string): string[] {
  return [...text.matchAll(/\*\*(.+?)\*\*/g)].map((m) => (m[1] ?? '').trim()).filter(Boolean);
}

/**
 * The controls a step's text names in bold: not its "Open …" key (on this website, not in the
 * picture), not a cookie window's key (`skip`, a window the picture does not show), not words to
 * type (a sentence, or over five words), as rule `label` reads them.
 */
export function boldControls(text: string, skip: readonly string[] = []): string[] {
  const names: string[] = [];
  for (const name of boldNames(text)) {
    if (/[.?!:]$/.test(name) || name.split(/\s+/).length > 5) continue;
    if (skip.some((k) => plain(k) === plain(name))) continue;
    if (!names.includes(name)) names.push(name);
  }
  return names;
}

/**
 * Does the text name a control by its look, in these words, outside bold ("press the button with
 * sound waves")? An icon with no word on it is named that way (docs/LESSONS.md#less-to-read), so
 * `marked:` may give those words of the text instead of a bold name.
 */
export function saysLook(text: string, words: string): boolean {
  const t = plain(text.replace(/\*\*[^*]+\*\*/g, ' '));
  const body = escapeRegExp(plain(words)).replace(/ /g, '\\s+');
  return body.length > 0 && new RegExp(`(^|[^\\p{L}])${body}([^\\p{L}]|$)`, 'u').test(t);
}

/** A step's text without the bold name of its Open key ("**Open gmail.com**"): `address` is the key's address. */
export function withoutKey(text: string, address: string | undefined): string {
  return address ? text.replace(new RegExp(`\\*\\*[^*]*${escapeRegExp(address)}[^*]*\\*\\*`, 'g'), '') : text;
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

const num = (attrs: string, name: string) => Number(new RegExp(`\\b${name}="(-?[\\d.]+)"`).exec(attrs)?.[1] ?? Number.NaN);

/** The rings of a drawing: rectangles, circles and ellipses drawn with the marker's amber line. */
export function ringsIn(svg: string): Box[] {
  const rings: Box[] = [];
  for (const m of svg.matchAll(/<(rect|circle|ellipse)\b([^>]*)\/?>/gi)) {
    const [, tag = '', attrs = ''] = m;
    if (!/stroke="#ffc53d"/i.test(attrs)) continue;
    if (tag.toLowerCase() === 'rect')
      rings.push({ x: num(attrs, 'x'), y: num(attrs, 'y'), w: num(attrs, 'width'), h: num(attrs, 'height') });
    else {
      const rx = tag.toLowerCase() === 'circle' ? num(attrs, 'r') : num(attrs, 'rx');
      const ry = tag.toLowerCase() === 'circle' ? num(attrs, 'r') : num(attrs, 'ry');
      rings.push({ x: num(attrs, 'cx') - rx, y: num(attrs, 'cy') - ry, w: 2 * rx, h: 2 * ry });
    }
  }
  return rings.filter((r) => [r.x, r.y, r.w, r.h].every(Number.isFinite));
}

/**
 * The verdict badges of a drawing (docs/DESIGN.md, colour roles): a round badge in the green of
 * "right, safe" or the red of "wrong, lost" with its tick or cross drawn right on it in the mark
 * colour. A green or red dot without a sign (a stone, a phone's call key) is not one. On a step
 * they say "do this, not that"; on a "Check yourself" picture they give the answer away.
 */
export function verdictMarks(svg: string): number {
  const badge =
    /<circle\b[^>]*(?:fill="#(?:218358|3dd68c|ce2c31|ec5d5e)"|class="[^"]*\bf-(?:green|red)\b)[^>]*>\s*<path\b[^>]*(?:stroke="#fdfdfc"|class="[^"]*\bs-mark\b)/gi;
  return [...svg.matchAll(badge)].length;
}

/**
 * The switches of a drawing: a pill (a rectangle as round at its ends as it is high, about twice as
 * wide) with a round knob inside it, as the drawings of shared/ draw them. `on`: the knob sits in
 * the right half. `marked`: a ring is around it.
 */
export function switchesIn(svg: string): (Box & { on: boolean; marked: boolean })[] {
  const knobs = [...svg.matchAll(/<circle\b([^>]*)\/?>/gi)].map((m) => ({
    cx: num(m[1] ?? '', 'cx'),
    cy: num(m[1] ?? '', 'cy'),
    r: num(m[1] ?? '', 'r'),
    ring: /stroke="#ffc53d"/i.test(m[1] ?? ''),
  }));
  const rings = ringsIn(svg);
  const found: (Box & { on: boolean; marked: boolean })[] = [];
  for (const m of svg.matchAll(/<rect\b([^>]*)\/?>/gi)) {
    const a = m[1] ?? '';
    if (/stroke="#ffc53d"/i.test(a) || !/\bfill="#(?!none)/i.test(a)) continue;
    const box = { x: num(a, 'x'), y: num(a, 'y'), w: num(a, 'width'), h: num(a, 'height') };
    const rx = num(a, 'rx');
    if (![box.x, box.y, box.w, box.h, rx].every(Number.isFinite) || box.h < 20) continue;
    if (Math.abs(rx - box.h / 2) > 1 || box.w / box.h < 1.5 || box.w / box.h > 2.4) continue;
    const knob = knobs.find(
      (k) =>
        !k.ring && Math.abs(k.cy - (box.y + box.h / 2)) <= 2 && k.cx > box.x && k.cx < box.x + box.w && k.r < box.h / 2 && k.r > box.h / 4,
    );
    if (!knob) continue;
    const cx = box.x + box.w / 2;
    const cy = box.y + box.h / 2;
    const marked = rings.some((r) => cx >= r.x && cx <= r.x + r.w && cy >= r.y && cy <= r.y + r.h);
    found.push({ ...box, on: knob.cx > cx, marked });
  }
  return found;
}

/** Does this text say to switch something off? `words`: meta.offWords of its language (`*` ends a stem). */
export function switchesOff(text: string, words: readonly string[]): boolean {
  const t = text.replace(/\*\*[^*]+\*\*/g, ' ').toLocaleLowerCase();
  return words.some((w) => {
    const stem = w.endsWith('*');
    const body = escapeRegExp(stem ? w.slice(0, -1) : w).replace(/\s+/g, '\\s+');
    return new RegExp(`(^|[^\\p{L}])${body}${stem ? '' : '(?![\\p{L}])'}`, 'u').test(t);
  });
}

/**
 * A step to do without `marked:`: an error since every lesson has it (clarity round 3, 2026-12-20); a
 * published lesson without it is not built.
 */
const MARKED_REQUIRED: Level = 'error';

/**
 * A control the text names that the picture neither marks nor lists in `unmarked:` (review of round
 * 3, 2026-12-20): an error, since every lesson has its marks.
 */
const UNMARKED_LEVEL: Level = 'error';

export interface PictureInput {
  step: Step;
  at: string;
  /** The text of the step's drawing (SVG), when its picture is one. */
  drawing?: string;
  /**
   * How many marks the step's screenshot (or clip poster) has in capture/picture-marks.json; null:
   * the picture is not listed there (new or changed since npm run marks); undefined: not checked.
   */
  marks?: number | null;
  /** The address on the step's Open key, if any. */
  keyAddress?: string;
  /** Keys of cookie windows (meta.cookieWindows), and on a clip the player's own keys: no control of the picture. */
  cookieKeys: readonly string[];
  /** meta.offWords of the language: "switch off", "išjunk*". */
  offWords: readonly string[];
  /**
   * Words that name a device in the language (meta.computerWords, meta.phoneWords and the device
   * names of locales/<lang>.json › platforms): a paragraph with one gives another device's route.
   */
  deviceWords?: readonly string[];
}

/** Does the text hold one of `words` (small letters, a `*` ends a stem), outside bold? */
export function saysAny(text: string, words: readonly string[]): boolean {
  const t = text.replace(/\*\*[^*]+\*\*/g, ' ').toLocaleLowerCase();
  return words.some((w) => {
    const stem = w.endsWith('*');
    const body = escapeRegExp(plain(stem ? w.slice(0, -1) : w)).replace(/ /g, '\\s+');
    return body.length > 0 && new RegExp(`(^|[^\\p{L}])${body}${stem ? '' : '(?![\\p{L}])'}`, 'u').test(t);
  });
}

/** Where the text first names `word`: in bold, else as the look of an icon (saysLook); -1: nowhere. */
function placeOf(text: string, word: string): number {
  for (const m of text.matchAll(/\*\*(.+?)\*\*/g)) if (plain(m[1] ?? '') === plain(word)) return m.index ?? -1;
  const body = escapeRegExp(plain(word)).replace(/ /g, '\\s+');
  if (!body) return -1;
  const found = new RegExp(`(^|[^\\p{L}])${body}([^\\p{L}]|$)`, 'iu').exec(text.replace(DOUBLE_QUOTES, ''));
  return found ? found.index : -1;
}

/**
 * A paragraph that opens a route of its own: its first sentence is a case ("Paper?", "Text on a
 * screen?") and none of the picture's marked controls is in it. "Later" says a control is pressed
 * after the screen pictured, on its route; a case after the marked route is another route, which
 * the picture does not show at all (outside review of clarity round 4: lesson 11 step 1, Paste
 * "later", the camera pictured). "Earlier" in a case is fine: "Camera closed? Press **+** again"
 * comes before the screen pictured (lessons 3.5, 8.3).
 */
function ownRoute(paragraph: string, marked: readonly string[]): boolean {
  const opener = /^\s*[^.!?\n]+\?(\s|$)/u.test(paragraph);
  const names = boldNames(paragraph).map(plain);
  return opener && !marked.some((m) => names.includes(plain(m)) || saysLook(paragraph, m));
}

/** The paragraph of the text (between blank lines) where it first names `word` in bold. */
function paragraphOf(text: string, word: string): string {
  return text.split(/\n\s*\n/).find((p) => boldNames(p).some((b) => plain(b) === plain(word))) ?? '';
}

/**
 * Rules `mark-on` and `switch-state` for one step (errors: a published lesson with one is not built).
 * Rule switch-state reads every step with a drawing, a step to read too (review of round 3: lesson
 * 15's step 6, to read, drew its switch already off and passed).
 */
export function checkPicture({ step, at, drawing, marks, keyAddress, cookieKeys, offWords, deviceWords = [] }: PictureInput, add: Add) {
  const picture = step.image ?? step.video;
  if (!picture) return;
  const src = step.image?.src ?? step.video?.poster;

  if (drawing !== undefined && switchesOff(step.text, offWords)) {
    const off = switchesIn(drawing).filter((s) => s.marked && !s.on);
    if (off.length) {
      add(
        'error',
        'switch-state',
        `${at} › image`,
        `the text says to switch it off, but public/${src} draws the marked switch already off: draw it as the learner finds it, on, with the ring on it (docs/CAPTURE.md#drawings-without-words)`,
      );
    }
  }
  // Every screenshot has its record, whatever the step asks and whether its text names a control in
  // bold (outside review of clarity round 4: lessons 2.7, 17.3-4 and 20.4 had none and passed).
  if (marks === null) {
    add(
      'error',
      'mark-on',
      `${at} › image`,
      `public/${src} is not in capture/picture-marks.json (a new or changed picture): run npm run marks, then look at the marks it found (docs/CAPTURE.md)`,
    );
  }
  if (step.kind !== 'do') return;

  const controls = boldControls(withoutKey(step.text, keyAddress), cookieKeys);
  const { marked, unmarked = {} } = picture as { marked?: string[]; unmarked?: Record<string, string> };

  if (controls.length && marks === 0) {
    add(
      'error',
      'mark-on',
      `${at} › image`,
      `the text names ${controls.map((c) => `**${c}**`).join(', ')}, but public/${src} has no mark in capture/picture-marks.json: capture it again with the spot marked (docs/CAPTURE.md), or run npm run marks`,
    );
  }
  if (controls.length && !marked?.length) {
    add(
      MARKED_REQUIRED,
      'mark-on',
      `${at} › image`,
      `say what the picture's marks are on, beside alt:, in the words the text gives in bold: marked: [${controls[0]}] (look at the picture: is the ring on ${controls.map((c) => `**${c}**`).join(' or ')}?) (docs/LESSONS.md#write)`,
    );
  }
  const names = boldNames(step.text).map(plain);
  // Nothing in bold to compare with ("the microphone (1)"): the numbers say which mark is which (rule numbers).
  for (const word of controls.length ? (marked ?? []) : []) {
    if (!names.includes(plain(word)) && !saysLook(step.text, word)) {
      add(
        'error',
        'mark-on',
        `${at} › image`,
        `marked: "${word}" is no name the text gives in bold (${controls.map((c) => `**${c}**`).join(', ') || 'none'}), nor the look it gives an icon without a word: the picture marks another control than the text names, or one of them was renamed. Make them the same, as the screen shows it`,
      );
    }
  }
  if (!marked?.length) return;

  // Every control the text names is marked, or says why not (review of round 3: lesson 17 step 5
  // marked only the plus sign, and Photos and Upload files went unshown).
  const places = marked.map((m) => placeOf(step.text, m)).filter((i) => i >= 0);
  const first = Math.min(...places);
  const last = Math.max(...places);
  for (const control of controls) {
    if (marked.some((m) => plain(m) === plain(control))) continue;
    const why = Object.entries(unmarked).find(([k]) => plain(k) === plain(control))?.[1];
    const place = placeOf(step.text, control);
    const wrong =
      why === undefined
        ? `the text names **${control}**, but the picture does not mark it: ring it and add it to marked:, or say why, unmarked: {${control}: earlier | later | device | shown}`
        : why === 'earlier' && !(place < first)
          ? `unmarked: ${control} is "earlier", but the text names it after a marked control: a control pressed between two marked ones is on the picture, so mark it`
          : why === 'later' && !(place > last)
            ? `unmarked: ${control} is "later", but the text names it before a marked control: a control pressed between two marked ones is on the picture, so mark it`
            : why === 'later' && ownRoute(paragraphOf(step.text, control), marked)
              ? `unmarked: ${control} is "later", but its paragraph is a route of its own ("…?"), with nothing of the picture marked in it: the picture does not show that way. Picture it (mark it), or give that route its own step`
              : why === 'device' && !saysAny(paragraphOf(step.text, control), deviceWords)
                ? `unmarked: ${control} is "device", but its paragraph names no device (meta.computerWords, meta.phoneWords, the device names of locales/<lang>.json › platforms): say whose route it is ("On a computer: …")`
                : why === 'shown' && drawing !== undefined
                  ? `unmarked: ${control} is "shown", but public/${src} is a drawing, which has no words: a learner cannot find **${control}** on it, so mark it`
                  : undefined;
    if (wrong) add(why === undefined ? UNMARKED_LEVEL : 'error', 'mark-on', `${at} › image`, `${wrong} (docs/LESSONS.md#write)`);
  }
  for (const word of Object.keys(unmarked)) {
    if (!controls.some((c) => plain(c) === plain(word))) {
      add(
        'error',
        'mark-on',
        `${at} › image`,
        `unmarked: "${word}" is no control the text names in bold (${controls.map((c) => `**${c}**`).join(', ') || 'none'})`,
      );
    }
  }
}

/** meta.offWords of a locale file: comma-separated, small letters, a `*` ends a stem; empty: rule switch-state stays silent. */
export function offWordsOf(meta: Record<string, unknown> | undefined): string[] {
  const value = meta?.offWords;
  return typeof value === 'string'
    ? value
        .split(',')
        .map((w) => w.trim().toLocaleLowerCase())
        .filter(Boolean)
    : [];
}

/** The clip player's own keys in a locale file (player.play, player.replay): a step with a clip names them, its poster never shows them. */
export function playerKeysOf(locale: { player?: Record<string, unknown> } | undefined): string[] {
  return [locale?.player?.play, locale?.player?.replay].filter((k): k is string => typeof k === 'string' && k.length > 0);
}

/**
 * The step page's own keys in a locale file: `tick` the keys that tick a task (player.didItNext,
 * didItFinish, didIt), `skip` the one that goes on without a tick (player.skip). They are this
 * website's, never a control of the app a picture shows (rules mark-on, label), and a step may
 * name them: "Signed in? Press **I did it, next**." (rule skip-unfinished).
 */
export function stepKeysOf(locale: { player?: Record<string, unknown> } | undefined): { tick: string[]; skip?: string } {
  const p = locale?.player;
  const words = (v: unknown): v is string => typeof v === 'string' && v.length > 0;
  return { tick: [p?.didItNext, p?.didItFinish, p?.didIt].filter(words), ...(words(p?.skip) ? { skip: p.skip } : {}) };
}

/** The device names of a locale file (platforms › name, "Android", "Mac"): a paragraph with one gives that device's route. */
export function platformNamesOf(locale: { platforms?: Record<string, unknown> } | undefined): string[] {
  return Object.values(locale?.platforms ?? {})
    .map((p) => (p as { name?: unknown } | undefined)?.name)
    .filter((n): n is string => typeof n === 'string' && n.length > 0)
    .map((n) => n.toLocaleLowerCase());
}

/** Folders of media/shared/ that draw one company's screen (docs/CAPTURE.md): a lesson with one is about that app. */
export const APP_DRAWINGS = ['chatgpt', 'claude', 'copilot', 'gemini', 'browser', 'email', 'search'] as const;

/**
 * Is this lesson about another company's app or site (docs/LESSONS.md#keeping-facts-fresh)? It shows
 * that company's screen (a screenshot with `credit:`, a drawing of one app's screen, APP_DRAWINGS), or
 * a step with an Open key names a control of that site in bold (presses on it). Such a lesson goes
 * stale when the company moves a button, so it says when its words were last checked: `reviewed:`.
 */
export function aboutOtherApps(lesson: { steps: Step[] }): boolean {
  const app = new RegExp(`^media/shared/(${APP_DRAWINGS.join('|')})/`);
  return lesson.steps.some((step) => {
    if ((step.image as { credit?: string } | undefined)?.credit || (step.image && app.test(step.image.src))) return true;
    if (!step.open) return false;
    const url = typeof step.open === 'string' ? step.open : step.open.url;
    const label = typeof step.open === 'string' ? undefined : step.open.label;
    const address = label ?? url.replace(/^https:\/\/(www\.)?/, '').replace(/\/.*$/, '');
    return boldControls(withoutKey(step.text, address)).length > 0;
  });
}
