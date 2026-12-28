/**
 * The rules a lesson must pass before it is published (docs/LESSONS.md), shared by
 * `npm run lessons:check` (every lesson, with hints) and the build (published lessons: errors stop it).
 * Pure functions: the caller says how to look at files, so tests need no disk.
 */
import { Lexer, marked, type Token, type Tokens } from 'marked';
import { goesAway, ownTabName, unplacedSteps, wayBackLines, webAddresses } from './come-back.ts';
import { SITE_SCREENS } from './links.ts';
import { isSensitive } from './stuck.ts';
import { forwardKeys, PHONES } from './progress/devices.ts';
import {
  BROWSER_WAYS,
  type BackWay,
  type BrowserWay,
  backFamily,
  openLabel,
  openLink,
  openProblems,
  showsHost,
  stepForWay,
} from './open-link.ts';
import { aboutOtherApps, checkPicture, verdictMarks } from './picture-checks.ts';
import { type Practice, type Screen, type Task, taskStates, traps, triesOf, variantTry } from './practice.ts';
import type { Explain, Lesson, Recipe, Step, StepKind } from './schema';

export type Level = 'error' | 'warning';

export interface Issue {
  rule: string;
  level: Level;
  /** "lesson", "step 3", "step 3 › video" … */
  where: string;
  message: string;
}

export interface CheckContext {
  /** Does this file exist under public/? */
  exists(publicPath: string): boolean;
  /** Text of a file under public/ (undefined when missing). */
  read(publicPath: string): string | undefined;
  /** Is there a lesson with this id that learners of `lang` can open? */
  lessonExists(lang: string, id: string): boolean;
  /**
   * How many steps the lesson has, as the player numbers them: every step of its file, a device's
   * own (`only:`) included, so `lesson:<id>/<n>` opens /lessons/<id>/<n>/ (src/lib/links.ts); left
   * out or undefined: not checked.
   */
  lessonSteps?(lang: string, id: string): number | undefined;
  /** Is there a page (privacy, terms …) with this slug for `lang`? */
  pageExists(lang: string, slug: string): boolean;
  /** The day of the check, for `reviewed:` (left out: now). */
  today?: Date;
  /** The quotation marks of `lang`, opening then closing: meta.quotes of locales/<lang>.json. */
  quotes?(lang: string): string | undefined;
  /** allowUnverified of site.config.yaml, for this site (unverifiedAllowed): lessons with `unverified:` may be published, with a note. */
  allowUnverified?: boolean;
  /** Are these two files under public/ the same, byte for byte (false when one is missing)? */
  sameFile?(a: string, b: string): boolean;
  /** The numbers on the marks of a screenshot under public/ (capture/picture-numbers.json); left out: not checked. */
  pictureNumbers?(publicPath: string): number[];
  /** Words of `lang` for where a control is and for the controls (meta.positionWords, meta.controlWords); left out: not checked. */
  positionWords?(lang: string): PositionWords | undefined;
  /** Words of `lang` for typing an address and the "Open …" key's words (meta.addressWords, meta.typeWords, open.button); left out: not checked. */
  openWords?(lang: string): OpenWords | undefined;
  /** The optional word lists of `lang` (meta.computerWords, meta.hardWords, meta.cookieWindows …); left out: not checked. */
  hintWords?(lang: string): HintWords;
  /** How many letters a step of `lang` shows in sight (meta.textBudget, meta.textBudgetStrict; textBudgetOf); left out: not checked. */
  textBudget?(lang: string): TextBudget | undefined;
  /** meta.patternStrict of `lang` (patternStrictOf): the hints of rule `pattern` are errors; left out: hints. */
  patternStrict?(lang: string): boolean;
  /** How many marks a screenshot under public/ has (capture/picture-marks.json, pictureMarkCount; null: not listed); left out: not checked. */
  pictureMarks?(publicPath: string): number | null | undefined;
  /** The device names of `lang` (locales/<lang>.json › platforms › name): words that say whose route a paragraph gives (rule mark-on). */
  platformNames?(lang: string): string[];
  /** meta.offWords of `lang`, the words that switch something off (rule switch-state); left out: not checked. */
  offWords?(lang: string): string[];
  /** The clip player's own keys of `lang` (player.play, player.replay): under a clip, never in its poster (rule mark-on). */
  playerKeys?(lang: string): string[];
  /** The step page's own keys of `lang` (stepKeysOf: the ticking keys): rules mark-on, label. */
  stepKeys?(lang: string): { tick: string[] };
}

/**
 * What a step may show in sight, by letters, in one language (docs/LESSONS.md, "Less to read"): its
 * text and its warning. The tip waits folded under "Help" and does not count; neither do the
 * site's own lines. Letters, not words: Lithuanian says in about 30% fewer words what English says
 * (DRIFT). locales/<lang>.json › meta.textBudget, a whole number written as text ("240"), set from
 * that language's own steps (the median in-sight step of 2026-12-18: lt 244, en 223). A hint while
 * the Clarity loop trims the steps to it; meta.textBudgetStrict "true" makes it an error, which
 * stops the build of a published lesson over it.
 */
export interface TextBudget {
  letters: number;
  strict: boolean;
}

/** The text budget a locale file's meta sets, or undefined when it sets none (or not a whole number above 0). */
export function textBudgetOf(meta: Record<string, unknown> | undefined): TextBudget | undefined {
  const value = typeof meta?.textBudget === 'string' ? meta.textBudget.trim() : '';
  if (!/^\d+$/.test(value) || Number(value) === 0) return undefined;
  return { letters: Number(value), strict: meta?.textBudgetStrict === 'true' };
}

/**
 * Does a locale file's meta make the lesson pattern a rule (rule `pattern`, PATTERN)? "true": a
 * lesson off the pattern is an error, and the build refuses it once published; "false" or left
 * out: hints, while the lessons are rewritten in batches.
 */
export const patternStrictOf = (meta: Record<string, unknown> | undefined): boolean => meta?.patternStrict === 'true';

/** The letters a step shows in sight: its text and its warning (TextBudget). */
export function lettersInSight(step: Pick<Step, 'text' | 'warning'>): number {
  return countLetters(step.text) + countLetters(step.warning);
}

/**
 * How a language tells the learner to type an address (locales/<lang>.json › meta.addressWords,
 * meta.typeWords: comma-separated, small letters, a word ending in * is a stem, as in PositionWords)
 * and what the "Open …" key says (open.button, "Open {address}"). A step to do whose sentence has
 * one of each ("In the address bar, type gmail.com") sends the learner out of the lesson's tab
 * unless the step has the key (rule `open`).
 */
export interface OpenWords {
  address: string[];
  type: string[];
  /** Words that send the learner to a place: "open", "go to", "visit" (meta.goWords; may be empty). */
  go: string[];
  /**
   * Words for a message from another app (meta.appWords: "text message, sms, notification*"; may
   * be empty): a step to do that names one sends the learner to that app, so it says `away: true`
   * and gets the way back from an app (rule `come-back`).
   */
  app: string[];
  /**
   * Words for work done by hand, away from any screen (meta.handWords: "pack", "the lid"; may be
   * empty or missing): a step to do whose text names one, with a drawing not marked
   * data-screen="none", gets a hint (rule `come-back`): left at away: true, the player shows it the
   * come-back card or a line about switching apps.
   */
  hand?: string[];
  /** The key's words with {address} in them: "Open {address}". */
  button: string;
}

/** The words of a locale file (its meta and open.button), or undefined when it lacks one of them. */
export function openWordsOf(locale: { meta?: Record<string, unknown>; open?: { button?: unknown } } | undefined): OpenWords | undefined {
  const list = metaWordList;
  const address = list(locale?.meta?.addressWords);
  const type = list(locale?.meta?.typeWords);
  const go = list(locale?.meta?.goWords);
  const app = list(locale?.meta?.appWords);
  const hand = list(locale?.meta?.handWords);
  const button = locale?.open?.button;
  return address.length && type.length && typeof button === 'string' && button.includes('{address}')
    ? { address, type, go, app, hand, button }
    : undefined;
}

/** A text cut into sentences, list items and paragraphs, without their list marks. */
const sentencesOf = (text: string) =>
  text
    .split(/(?<=[.!?…])\s+|\n\s*\n|\n\s*-\s/)
    .map((s) => s.replace(/^[-*]\s+/, '').trim())
    .filter(Boolean);

/** The sentences of a text that tell the learner to type an address or press the address bar. */
export function typedAddresses(text: string, words: Pick<OpenWords, 'address' | 'type'>): string[] {
  const address = words.address.map(wordPattern);
  const type = words.type.map(wordPattern);
  return sentencesOf(text).filter((s) => address.some((a) => a.test(s)) && type.some((t) => t.test(s)));
}

/**
 * The sentences of a text that send the learner to a real web address as plain words: the address
 * with a word that types, presses or opens (meta.typeWords, meta.goWords) in the same sentence,
 * "Open **chatgpt.com**". Not a link's words (a link opens in a new tab, src/lib/markdown.ts) and
 * not the name of an "Open …" key (**Open chatgpt.com**): the key is on the page.
 */
export function sentToAddresses(text: string, words: OpenWords): { sentence: string; addresses: string[] }[] {
  const [before = '', after = ''] = words.button.split('{address}');
  const keyName = new RegExp(`\\*\\*${escapeRegExp(before)}[^*]+${escapeRegExp(after)}\\*\\*`, 'g');
  const go = [...words.type, ...words.go].map(wordPattern);
  const read = text.replace(/\[[^\]]*\]\([^)]*\)/g, ' ').replace(keyName, ' ');
  return sentencesOf(read)
    .filter((s) => go.some((g) => g.test(s)))
    .map((sentence) => ({ sentence, addresses: webAddresses(sentence) }))
    .filter((s) => s.addresses.length);
}

/**
 * Words that place a control of the browser or the phone on the screen ("top left", "viršuje
 * kairėje") and the names of those controls ("address bar", "Back", "tab"), from
 * locales/<lang>.json › meta.positionWords and meta.controlWords: comma-separated, small letters; a
 * word ending in * is a stem ("skirtuk*": skirtukas, skirtuke, skirtukų), and one in ** only counts
 * as the screen word in bold ("**back**": "press **Back**", not "go on or back").
 */
export interface PositionWords {
  where: string[];
  controls: string[];
}

/** The two lists of a locale file's meta, or undefined when it has none (a hint nobody can give). */
export function positionWordsOf(meta: Record<string, unknown> | undefined): PositionWords | undefined {
  const list = metaWordList;
  const where = list(meta?.positionWords);
  const controls = list(meta?.controlWords);
  return where.length && controls.length ? { where, controls } : undefined;
}

/**
 * Optional word lists of locales/<lang>.json › meta (docs/TRANSLATING.md#the-sites-own-words); an
 * empty list keeps its rule silent, so a new language can fill them later:
 * - `computer`: the words that name a computer or what is done on one, "computer", "mouse", "ctrl"
 *   (meta.computerWords): with `phone` below, they mark a paragraph that gives one device's route.
 * - `hard`: words and phrases beginners of the language misread, each with a plainer way to say it
 *   after "=": "by default = unless you change it" (meta.hardWords, a hint: rule `plain`).
 * - `avoid`: words the language's style guide (docs/style/<lang>.md) has replaced, each with the word
 *   to write after "=": "atverk* = atidarykite", "tap = press" (meta.avoidWords, an error: rule
 *   `glossary`). Words in bold are left out: a screen's own label stays as the screen shows it.
 * - `cookies`: websites that show a stranger a window about cookies before anything else, each with
 *   the key the learner presses there, as the window says it in this language after "=":
 *   "google.com = Reject all" (meta.cookieWindows): the Open key to such a site names the key
 *   (src/components/OpenKey.astro). The host is compared without "www."; the key keeps its
 *   capitals. Keys pressed on the way to it in the same window follow after "+"
 *   ("gemini.google.com = Reject all + Read more"): rules label and mark-on skip them too, as no
 *   control of the step's picture.
 * - `phone`: words that name a phone, "phone", "telefon*" (meta.phoneWords): a paragraph with one,
 *   a computer word or a device name gives that device's route (rule `mark-on`, `unmarked: device`).
 * - `countryWords`: words that place a text in the language's own country, "jonas, cepelin*,
 *   vilni*" (meta.countryWords): first names, towns, dishes, shops, banks, national apps. No lesson
 *   rule reads it; the unit tests hold the template forks copy (content/en, locales/en.json) to
 *   every other language's list (countryWordsIn), so a word carried over in translation fails.
 * - `secret`: what a screen shows that nobody else may see, "password*", "pin", "card number*"
 *   (meta.secretWords): a step to do that names one says whether its screen holds a secret
 *   (`sensitive:`, rule `sensitive`), so "Stuck?" never tells the learner to photograph it for an
 *   AI app by mistake.
 * Same format as the other lists: comma-separated, small letters, a * ends a stem.
 */
/** The keys of the optional lists in locales/<lang>.json › meta (HintWords): new-locale leaves them empty. */
export const HINT_WORDS = [
  'computerWords',
  'hardWords',
  'avoidWords',
  'cookieWindows',
  'offWords',
  'phoneWords',
  'countryWords',
  'secretWords',
  'handWords',
  'rightWords',
  'wrongWords',
] as const;

export interface HintWords {
  computer: string[];
  hard: { word: string; plain?: string }[];
  /** Words the style guide replaced, each with the word to write (meta.avoidWords): rule glossary. */
  avoid?: { word: string; plain?: string }[];
  cookies: { host: string; key: string; more?: string[] }[];
  /** Words that name a phone, "phone", "telefon*" (meta.phoneWords): rule mark-on reads a phone's route by them. */
  phone?: string[];
  /** What a screen shows that nobody else may see, "password*", "pin" (meta.secretWords): rule sensitive. */
  secret?: string[];
  /**
   * Words that only say "right" or "wrong" ("right, yes", "no"; meta.rightWords, meta.wrongWords): Check yourself
   * already shows its verdict in front of an answer's why, so a why may not start with one (rule practice).
   */
  verdict?: { right: string[]; wrong: string[] };
}

/** A list of "word = plainer word" entries (meta.hardWords, meta.avoidWords). */
const wordPairs = (v: unknown): { word: string; plain?: string }[] =>
  metaWordList(v).map((entry) => {
    const [word = '', plain] = entry.split('=').map((w) => w.trim());
    return plain ? { word, plain } : { word };
  });

/** meta.secretWords as written: an entry in capitals counts only in capitals (`PIN*`, not "pinch" or a map's pin). */
const secretWordList = (v: unknown): string[] =>
  typeof v === 'string'
    ? v
        .split(',')
        .map((w) => w.trim())
        .filter(Boolean)
    : [];

export function hintWordsOf(meta: Record<string, unknown> | undefined): HintWords {
  const list = metaWordList;
  return {
    computer: list(meta?.computerWords),
    hard: wordPairs(meta?.hardWords),
    avoid: wordPairs(meta?.avoidWords),
    cookies: (typeof meta?.cookieWindows === 'string' ? meta.cookieWindows.split(',') : [])
      .map((entry) => entry.split('=').map((w) => w.trim()))
      .filter(([host, key]) => host && key)
      .map(([host = '', keys = '']) => {
        const [key = '', ...more] = keys.split('+').map((k) => k.trim());
        return { host: host.toLowerCase().replace(/^www\./, ''), key, ...(more.length ? { more } : {}) };
      }),
    phone: list(meta?.phoneWords),
    secret: secretWordList(meta?.secretWords),
    verdict: { right: list(meta?.rightWords), wrong: list(meta?.wrongWords) },
  };
}

/**
 * The hard words (meta.hardWords) a text uses, in the list's order. Words in bold are left out:
 * they are what a screen shows (Chrome's **Share current tab by default**), not ours to change.
 */
export function hardWordsIn(text: string, hard: HintWords['hard']): HintWords['hard'] {
  const ours = text.replace(/\*\*[^*]+\*\*/g, ' ');
  return hard.filter((h) => h.word && wordPattern(h.word).test(ours));
}

/**
 * The secret words (meta.secretWords) a text names, in the list's order. Bold counts too: **PIN1**
 * on the learner's screen is the very secret.
 */
export function secretWordsIn(text: string, secret: readonly string[]): string[] {
  return secret.filter((w) => w && wordPattern(w).test(text));
}

/**
 * An entry of a meta word list as a pattern (docs/TRANSLATING.md): whole words, any case; a word
 * ending in `*` is a stem, inside a phrase too (`kod* iš banko`: a Lithuanian noun changes its
 * ending, the words after it stay); `**…**` only in bold; written in capitals, only in capitals
 * (`PIN*`: "the PIN", never "pinch"; only meta.secretWords keeps capitals, metaWordList lowers the rest).
 */
const wordPattern = (w: string) => {
  const flags = w !== w.toLocaleLowerCase() && w === w.toLocaleUpperCase() ? 'u' : 'iu';
  const bold = /^\*\*(.+)\*\*$/.exec(w);
  if (bold) return new RegExp(`\\*\\*${escapeRegExp(bold[1] ?? '')}\\*\\*`, flags);
  const words = w.split(' ');
  // A stem before the phrase's last word takes the rest of its word; the last one needs nothing.
  const part = (word: string, i: number) =>
    word.endsWith('*') ? `${escapeRegExp(word.slice(0, -1))}${i < words.length - 1 ? '[\\p{L}\\p{N}]*' : ''}` : escapeRegExp(word);
  const body = words.map(part).join(' ');
  return new RegExp(`(?<![\\p{L}\\p{N}])${body}${w.endsWith('*') ? '' : '(?![\\p{L}\\p{N}])'}`, flags);
};

/**
 * The sentences of a text that say where a browser's or phone's control is: "Press **Back**, the
 * arrow at the top left". That place differs between phones and browsers (Safari on an iPhone has
 * its address bar and tabs at the bottom; Android has a Back key of its own), so it is right on
 * some devices only (a hint: rule `position`).
 */
export function placedControls(text: string, words: PositionWords): string[] {
  const where = words.where.map(wordPattern);
  const controls = words.controls.map(wordPattern);
  // Sentences as written, bold marks kept (sentences() drops them).
  return text
    .split(/(?<=[.!?…])\s+|\n\s*\n/)
    .map((s) => s.trim())
    .filter((s) => controls.some((c) => c.test(s)) && where.some((w) => w.test(s)));
}

export interface LessonInput {
  lang: string;
  /** The folder name: content/<lang>/lessons/<folder>/index.md */
  folder: string;
  lesson: Lesson;
  /** Markdown under the front matter (the lesson's introduction). */
  body: string;
  /** Its practice.yaml ("Try it" and "Check yourself"), when it has one. */
  practice?: Practice;
}

/**
 * A "picture coming" card stands in for a picture nobody could capture yet. The capture tool writes
 * an empty mark file next to it: <picture>.placeholder. A published lesson may not have any.
 */
export const PLACEHOLDER_MARK = '.placeholder';

/** `reviewed:` older than this many months gets a hint: other companies' apps change that fast. */
export const REVIEW_MONTHS = 6;

/**
 * Plain-language limits (hints, not errors). `readWords`: a step to read (kind: read) with its tip
 * and warning; it has no action to break the reading, so it holds one idea. What a step shows in
 * sight has a budget per language, in letters (TextBudget, rule `text-budget`).
 */
export const READABILITY = { sentenceWords: 20, stepWords: 80, altChars: 200, readWords: 100 };

/**
 * The lesson pattern on a phone's first screen (docs/LESSONS.md, "See, Do, Your own, Test"), as
 * characters a learner reads (shownLength); hints while the batches rework the lessons.
 * DO_TEXT: a step with a Do block (`prompt:`, `open:`, `field:`, `proof:`) says it in one short line,
 * so Copy, the Open key and the box stand on the first screen (live review 2026-12-24: under Back /
 * Next learners pressed Next past the task; rule `do-step`).
 * tests/e2e/fold.spec.ts holds the player to it for the steps within it.
 */
export const DO_TEXT = 100;
/**
 * Line 3 under the Open key (`there:`) in at most three lines on a 360px phone (live review
 * 2026-12-24: 127 characters took four, under Back / Next; rule `there`). A device whose way
 * differs gets its own step (`only:`), as lessons 12 and 26 do.
 */
export const THERE_MAX = 90;

/** The characters a learner reads of a text: no bold or code marks, a link by its words, spaces as one. */
export function shownLength(text: string | undefined): number {
  return (text ?? '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*`]/g, '')
    .replace(/\s+/g, ' ')
    .trim().length;
}

/**
 * What marks the spot in a drawing: the marker colour (ring, arrow, number), the tick and the
 * cross (docs/DESIGN.md, "Pointing in screenshots"). Screenshots get their marks from the capture tool,
 * which refuses a picture without one.
 */
export const MARK_COLOURS = ['#ffc53d', '#218358', '#ce2c31'];
/** A drawing with nothing to press (an idea, a thing done away from the screen) says so itself. */
export const NO_MARK = 'data-mark="none"';
/**
 * A drawing of a thing done away from any screen (a sheet of paper, a notebook, a label to clean)
 * says so itself: a step to do that shows it says `away: none`, so the player shows it no come-back
 * card and no line about tabs or apps (review round clear-r1: the card stood on "make up a
 * password" and "cover a line of the letter").
 */
export const NO_SCREEN_MARK = 'data-screen="none"';
const NO_SCREEN = /<svg\b[^>]*\bdata-screen="none"/;

/** Does this drawing (SVG text) mark a spot: a ring, an arrow, a number, a tick or a cross? */
export function marksSpot(svg: string): boolean {
  const s = svg.toLowerCase();
  return MARK_COLOURS.some((c) => s.includes(c));
}

/** Does this drawing (SVG text) show where to look or press, or say that there is nothing to press? */
export function hasMark(svg: string): boolean {
  return marksSpot(svg) || new RegExp(`<svg\\b[^>]*\\b${NO_MARK}`).test(svg.toLowerCase());
}

/**
 * The numbers on a drawing's marks: a number in a marker-coloured circle. A number in a white
 * circle is part of what is drawn (the numbered lines of a recipe), not a mark.
 */
export function drawingNumbers(svg: string): number[] {
  const found = [...svg.matchAll(/<circle\b([^>]*)\/>\s*<text\b[^>]*>\s*(\d{1,2})\s*<\/text>/gi)]
    .filter((m) => new RegExp(`\\bfill="${MARK_COLOURS[0]}"`, 'i').test(m[1] ?? ''))
    .map((m) => Number(m[2]));
  return [...new Set(found)].sort((a, b) => a - b);
}

/**
 * The numbers a text points at: `pointed`, written after a thing, "(2)", "(1, 2)", "(1 and 2)";
 * `listed`, the items of a numbered list ("1. They hurry you."), one per number of the picture.
 */
export function numberRefs(text: string): { pointed: number[]; listed: number[] } {
  const pointed = [...text.matchAll(/\((\d{1,2}(?:\s*(?:,|–|\p{L}{1,4})\s*\d{1,2})*)\)/gu)].flatMap((m) =>
    (m[1]?.match(/\d+/g) ?? []).map(Number),
  );
  const listed = [...text.matchAll(/^\s*(\d{1,2})[.)]\s/gm)].map((m) => Number(m[1]));
  const tidy = (ns: number[]) => [...new Set(ns)].sort((a, b) => a - b);
  return { pointed: tidy(pointed), listed: tidy(listed) };
}

/** A written link, for its words (`sentences`): `[words](target)`. Where links go: `linksIn`. */
const LINK = /\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
/** Allowed ways out of the site: https only (no plain http), email and phone. */
const EXTERNAL = /^(https:\/\/|mailto:|tel:)/i;
/** What a browser could take for a tag or a comment (the build shows it as text; lessons are Markdown only). */
const RAW_HTML = /<[a-z/!?][^\s<>]*(?:[^<>]*>)?/i;

/**
 * The pieces of a Markdown text, read by the reader that builds the page (marked, src/lib/markdown.ts):
 * patterns of our own missed shapes it makes links of (`**https://…**`, `<https://…>`, `[a [b]](…)`,
 * `[x][r]`). Read as a block and as one line, since a field is rendered either way: four spaces in
 * front are code in a block, not in a line.
 */
function eachPiece(markdown: string, see: (piece: Token) => void): void {
  if (!/[<[@]|:\/\/|www\./i.test(markdown)) return; // no link and no tag starts without one of these
  const text = markdown.replace(/\{\{\s*([^{}]*?)\s*\}\}/g, '{{$1}}'); // `[x]({{ site.url }})` is a link once filled
  marked.walkTokens([...marked.lexer(text), ...Lexer.lexInline(text)], see);
}

/** Every link and picture of a text: where it goes and its words. A bare email address is text with a Copy key, no link. */
function linksIn(markdown: string): { target: string; words: string }[] {
  const found = new Map<string, { target: string; words: string }>();
  eachPiece(markdown, (piece) => {
    if (piece.type !== 'link' && piece.type !== 'image') return;
    const { href: target, text: words, raw } = piece as Tokens.Link | Tokens.Image;
    if (target && !(raw === words && /^mailto:/i.test(target))) found.set(`${target}\n${words}`, { target, words });
  });
  return [...found.values()];
}

/** Every link target in a Markdown text (bare `https://…` / `www.…` addresses included). */
export function linkTargets(markdown: string): string[] {
  return [...new Set(linksIn(markdown).map((l) => l.target))];
}

/** The first raw HTML tag in a Markdown text (outside `code`), or undefined. */
export function rawHtml(markdown: string): string | undefined {
  let tag: string | undefined;
  eachPiece(markdown, (piece) => {
    if (piece.type === 'html') tag ??= piece.raw.trim();
    else if (piece.type === 'text' && !('tokens' in piece && piece.tokens)) tag ??= piece.raw.match(RAW_HTML)?.[0];
  });
  return tag;
}

/**
 * A fact still to write for this site's country (docs/LESSONS.md, "Country facts"): the mark
 * `{{country}}`, the same in every language, or the English note the template once carried
 * ("Adapt for your country"). Allowed while a lesson is a draft (src/lib/template.ts leaves the
 * mark as it is); a published lesson never has one.
 */
export const COUNTRY_MARK = '{{country}}';
export const TEMPLATE_TEXT = /\{\{\s*country\s*\}\}|adapt (this )?for your country/i;

/**
 * Two-letter top-level domains that are used like .com, not as a country's: an outside link to
 * claude.ai or example.io is not a fact of one country.
 */
const GENERIC_CC = new Set(['ai', 'io', 'co', 'me', 'tv', 'fm', 'gg', 'ly', 'to', 'sh', 'so', 'cc', 'ws']);

/**
 * Is this the web address of one country or its government: a country domain (.lt, .es, .co.uk;
 * .eu counts as one region), or a government one (.gov, .gov.uk, .gouv.fr, .gob.es, admin.ch,
 * europa.eu)? Such a link is a country fact and belongs in a country place.
 */
export function isNationalHost(host: string): boolean {
  const h = host.toLowerCase().replace(/\.$/, '');
  const labels = h.split('.');
  const tld = labels.at(-1) ?? '';
  if (/^(gov|mil)$/.test(tld) || /(^|\.)europa\.eu$/.test(h)) return true;
  if (labels.slice(0, -1).some((l) => /^(gov|gouv|gob|govt|gv|go|mil|admin|bund|lrv)$/.test(l))) return true;
  return /^[a-z]{2}$/.test(tld) && !GENERIC_CC.has(tld);
}

/** The text at a country place of a lesson (as schema.ts countryPlaceText; no value import here, see the top). */
export function placeText(
  lesson: {
    title: string;
    summary: string;
    short?: readonly string[];
    steps: readonly { tip?: string; warning?: string; open?: unknown }[];
  },
  place: string,
): string | undefined {
  if (place === 'title' || place === 'summary') return lesson[place];
  const short = place.match(/^short (\d+)$/);
  if (short) return lesson.short?.[Number(short[1]) - 1];
  const step = place.match(/^step (\d+) (tip|warning|open)$/);
  if (step?.[2] === 'open') return openLink(lesson.steps[Number(step[1]) - 1]?.open as Step['open'])?.url;
  if (step) return lesson.steps[Number(step[1]) - 1]?.[step[2] as 'tip' | 'warning'];
  return undefined;
}

/** Host names of every outside web link in a text ("www.example.org"), for reviewers. */
export function externalHosts(markdown: string): string[] {
  const hosts = new Set<string>();
  for (const target of linkTargets(markdown)) {
    // `//host` and `/\host` open another site too (the link rule refuses them).
    const url = /^[/\\]{2}/.test(target) ? `https:${target}` : target;
    if (/^https?:/i.test(url) && URL.canParse(url)) hosts.add(new URL(url).host);
  }
  return [...hosts];
}

/** What the link rule asks of the site: does the lesson, its step or the page exist? */
type LinkContext = Pick<CheckContext, 'lessonExists' | 'lessonSteps' | 'pageExists'>;

/**
 * What is wrong with the links of a text (rule link), one line each: an outside link is whole, https,
 * and never names one site while it opens another; the site's own lessons, pages and screens are
 * written so the link works in every fork and language.
 */
export function linkProblems(markdown: string, lang: string, ctx: LinkContext): string[] {
  return linksIn(markdown).flatMap((link) => linkProblem(link, lang, ctx) ?? []);
}

function linkProblem({ target, words }: { target: string; words: string }, lang: string, ctx: LinkContext): string | undefined {
  // marked writes http:// before a bare www.… address.
  if (/^http:\/\//i.test(target)) return `${target}: write outside links in full with https:// (never plain http)`;
  if (/^https:\/\//i.test(target)) {
    const url = URL.canParse(target) ? new URL(target) : undefined;
    if (!url || url.username || url.password || url.port) return `${target}: not a valid web address (no user name, no port)`;
    const other = webAddresses(words.toLowerCase()).find((address) => !showsHost(address, url.hostname));
    return other && `${target}: the link says ${other} but opens ${url.hostname}: name the site it opens`;
  }
  if (EXTERNAL.test(target) || target.startsWith('{{') || target.startsWith('#')) return undefined;
  const lesson = target.match(/^lesson:([^/#]+)(?:\/(\d+))?$/);
  if (lesson?.[1]) {
    const [, id, step] = lesson;
    if (!ctx.lessonExists(lang, id)) return `${target}: there is no lesson "${id}"`;
    // Its step, numbered as the player numbers them: past the last one the link leads to no page.
    const total = step === undefined ? undefined : ctx.lessonSteps?.(lang, id);
    if (total === undefined || (Number(step) >= 1 && Number(step) <= total)) return undefined;
    return `${target}: lesson "${id}" has steps 1 to ${total}, so there is no step ${Number(step)}`;
  }
  const screen = target.match(/^tab:([a-z0-9-]+)$/)?.[1];
  if (screen) {
    if ((SITE_SCREENS as readonly string[]).includes(screen)) return undefined;
    return `${target}: tab: opens one of the site's own screens in a new tab: ${SITE_SCREENS.join(', ')}`;
  }
  const pageSlug = target.match(/^page:([a-z0-9-]+)$/)?.[1];
  if (pageSlug) return ctx.pageExists(lang, pageSlug) ? undefined : `${target}: there is no page "${pageSlug}"`;
  return `${target}: link to the site's own lessons as lesson:<id> (or lesson:<id>/<step>), pages as page:<slug> and its screens in a new tab as tab:<screen>, so the link works in every fork and language`;
}

/** Sentences of a Markdown text (rough: split at . ! ? … followed by a space or a line end). */
export function sentences(markdown: string): string[] {
  const plain = markdown
    .replace(LINK, (whole) => whole.replace(/^\[([^\]]*)\].*$/, '$1'))
    .replace(/\{\{\s*(?:#if\b[^}]*|else|\/if)\s*\}\}/g, '\n\n') // each branch of an {{#if}} is a text of its own
    .replace(/[*_`#>]/g, ' ')
    .replace(/\{\{[^}]*\}\}/g, 'X');
  return plain
    .split(/(?<=[.!?…])\s+|\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export const wordCount = (text: string) => text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/** Every double quotation mark: straight, English, German and Lithuanian, French and others. */
const DOUBLE_QUOTES = /["“”„‟«»]/gu;

/**
 * What is wrong with the double quotes of a text, for a language whose marks are `quotes`
 * (opening, then closing: “” in English, „“ in Lithuanian): a straight quote or a mark of another
 * language, or one that opens without closing. Code (`…`) and link targets are left out.
 */
export function quoteProblem(value: string, quotes: string): string | undefined {
  const [open, close] = [...quotes];
  if (!open || !close) return undefined;
  const plain = value.replace(/`[^`]*`/g, '').replace(/\]\([^)]*\)/g, ']');
  const marks = plain.match(DOUBLE_QUOTES) ?? [];
  const wrong = marks.find((m) => m !== open && m !== close);
  if (wrong) return `${wrong === '"' ? 'a straight quote "' : `the quotation mark ${wrong}`}: write ${open}…${close}`;
  if (open === close) return marks.length % 2 ? `a ${open} without its pair` : undefined;
  let depth = 0;
  for (const m of marks) {
    depth += m === open ? 1 : -1;
    if (depth < 0) return `a ${close} that closes nothing: write ${open}…${close}`;
  }
  return depth ? `a ${open} that is never closed: write ${open}…${close}` : undefined;
}

/**
 * The word lists of a locale's `meta` that lesson rules read, and what each one holds: comma-separated,
 * small letters, a word ending in * is a stem, one in ** counts only in bold (PositionWords, OpenWords).
 * Copied from another language, a list never matches a lesson's words, so its rules (`position`,
 * `control`, `open`, `come-back`, `way-back`) would say nothing about the new language.
 */
export const META_WORDS = {
  positionWords: 'where a control is on the screen ("at the top", "top left")',
  controlWords: 'the browser\'s controls ("address bar", "tab", "**back**")',
  addressWords: 'the address bar and a web address ("address bar", "web address")',
  typeWords: 'typing and pressing ("type", "enter", "press")',
  appWords: 'a message from another app ("text message", "sms", "notification*")',
  goWords: 'going to a place ("open", "go to", "visit")',
} as const;
export type MetaWordList = keyof typeof META_WORDS;

/** A word list of a locale's meta as the rules read it: trimmed, small letters, no empty words. */
export const metaWordList = (v: unknown): string[] =>
  typeof v === 'string'
    ? v
        .split(',')
        .map((w) => w.trim().toLowerCase())
        .filter(Boolean)
    : [];

/** A word as countryWordsIn compares it: small letters, no accents ("Šiauliai" and "Siauliai" are one word). */
const foldAccents = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC').toLowerCase();

/**
 * The entries of a meta.countryWords list (metaWordList) that `text` uses. A * at the end or at the
 * start of an entry makes it a stem ("vilni*": Vilnius, Vilniaus; "*auskas": any name that ends so);
 * anything else is a whole word. Accents count on neither side: an English text writes "Siauliai",
 * so an entry whose letters without accents spell an English word ("bitė", "bite") does not belong
 * on the list.
 */
export function countryWordsIn(text: string, words: readonly string[]): string[] {
  // One space for any run of white space: a two-word entry may break over a line.
  const folded = foldAccents(text).replace(/\s+/g, ' ');
  return words.filter((entry) => {
    const w = foldAccents(entry);
    const [head, tail] = [w.startsWith('*'), w.endsWith('*') && w.length > 1];
    const core = w.slice(head ? 1 : 0, tail ? -1 : undefined);
    if (!core) return false;
    const [before, after] = [head ? '' : '(?<![\\p{L}\\p{N}])', tail ? '' : '(?![\\p{L}\\p{N}])'];
    return new RegExp(`${before}${escapeRegExp(core)}${after}`, 'u').test(folded);
  });
}

/**
 * meta.sameWords: the words a language shares with the template's lists on purpose ("sms" in
 * Lithuanian and Spanish as in English). Any other word a list shares with the template's same list
 * is an English leftover: it never matches a sentence of the language, so the rule that reads the
 * list goes quiet without a word. Not one of META_WORDS: it may be empty.
 */
export const SAME_WORDS = 'sameWords';

/** The language of a code without its region: pt-BR → pt. */
const baseLang = (lang: string) => lang.toLowerCase().split('-')[0] ?? lang;

/**
 * What is wrong with the `meta` of locales/<lang>.json for the lesson checks, which hold every
 * lesson of the language to it: `quotes`, its two quotation marks (opening, then closing: “” in
 * English, „“ in Lithuanian, «» in Spanish), `letters`, its alphabet in small letters (the
 * short-version rule needs the letters English lacks), and the word lists of META_WORDS, never empty.
 * new-locale leaves them all empty for the translator to fill: copied from the source language, the
 * checks would hold the new language to the source's marks, or (letters a to z, English words) skip
 * it without a word. Each list has at least two words (a list cut down to one rarely covers the
 * language's forms). `copy`: the language is not the template forks copy (templateLocale, en), so
 * a list equal to the template's is one nobody translated, and a word it shares with the
 * template's list is a leftover, unless meta.sameWords names it (SAME_WORDS; and unless both are the
 * same language, en-GB beside en). Entries compare in small letters, marks and all: the stem
 * "visit*" (Spanish visitar) is not the English word "visit".
 */
export function localeMetaProblems(
  meta: Record<string, unknown> | undefined,
  copy?: { lang: string; template: string; templateMeta?: Record<string, unknown> },
): string[] {
  const problems: string[] = [];
  const quotes = typeof meta?.quotes === 'string' ? [...meta.quotes] : [];
  if (quotes.length !== 2 || quotes.some((c) => /[\p{L}\p{N}\s]/u.test(c))) {
    problems.push(
      `meta.quotes is "${typeof meta?.quotes === 'string' ? meta.quotes : ''}": write the language's two quotation marks, opening then closing ("“”", "„“", "«»")`,
    );
  }
  const letters = typeof meta?.letters === 'string' ? [...meta.letters] : [];
  const wrong = letters.filter((c) => !/\p{L}/u.test(c) || c !== c.toLowerCase());
  if (!letters.length || wrong.length || new Set(letters).size !== letters.length) {
    problems.push(
      `meta.letters is "${typeof meta?.letters === 'string' ? meta.letters : ''}": write the language's alphabet in small letters, each once (English: "abcdefghijklmnopqrstuvwxyz")`,
    );
  }
  if (meta?.textBudget !== undefined && !textBudgetOf(meta)) {
    problems.push(
      `meta.textBudget is "${String(meta.textBudget)}": write how many letters a step may show in sight, a whole number as text ("240"), from your language's own steps (docs/TRANSLATING.md#the-sites-own-words)`,
    );
  }
  if (meta?.textBudgetStrict !== undefined && meta.textBudgetStrict !== 'true' && meta.textBudgetStrict !== 'false') {
    problems.push(
      `meta.textBudgetStrict is "${String(meta.textBudgetStrict)}": "true" (a step over meta.textBudget is an error) or "false" (a hint)`,
    );
  }
  if (meta?.patternStrict !== undefined && meta.patternStrict !== 'true' && meta.patternStrict !== 'false') {
    problems.push(
      `meta.patternStrict is "${String(meta.patternStrict)}": "true" (a lesson off See, Do, Your own, Test is an error) or "false" (hints)`,
    );
  }
  const translated = copy && baseLang(copy.lang) !== baseLang(copy.template);
  const same = new Set(metaWordList(meta?.[SAME_WORDS]));
  for (const [key, what] of Object.entries(META_WORDS) as [MetaWordList, string][]) {
    const words = metaWordList(meta?.[key]);
    const template = translated ? metaWordList(copy.templateMeta?.[key]) : [];
    const theirs = new Set(template);
    const leftovers = words.filter((w) => theirs.has(w) && !same.has(w));
    const help = `comma-separated, small letters, a * ends a stem (docs/TRANSLATING.md#the-sites-own-words)`;
    if (!words.length) {
      problems.push(`meta.${key} is empty: write your language's words for ${what}, ${help}`);
    } else if (translated && [...words].sort().join() === [...template].sort().join()) {
      problems.push(
        `meta.${key} is the ${copy.template} words ("${words.join(', ')}"): write ${copy.lang}'s own words for ${what}, ${help}; ${copy.template} words never match a ${copy.lang} lesson, so the rules that read them say nothing`,
      );
    } else if (leftovers.length) {
      problems.push(
        `meta.${key} has ${copy!.template} words ("${leftovers.join(', ')}"): write ${copy!.lang}'s own words for ${what} instead; a word ${copy!.lang} really shares with ${copy!.template} (sms) goes in meta.${SAME_WORDS} too`,
      );
    } else if (words.length < 2) {
      problems.push(`meta.${key} has one word ("${words[0]}"): write every form your language uses for ${what}, ${help}`);
    }
  }
  return problems;
}

/**
 * Does site.config.yaml allow lessons marked `unverified:` on this site? `allowUnverified` is
 * false, true, or the address of the site it was decided for (`https://example.org`, the config's
 * `url`). The address form keeps the choice with its site: a config copied by hand to another
 * address (a fork that skipped `npm run setup`) publishes no unverified lesson until its owner
 * decides for it.
 */
export function unverifiedAllowed(allow: unknown, url: unknown): boolean {
  if (allow === true) return true;
  return typeof allow === 'string' && typeof url === 'string' && sameSite(allow, url);
}

/** Why `allowUnverified` does not count here (an address that is not this site's url), or undefined. */
export function allowUnverifiedProblem(allow: unknown, url: unknown): string | undefined {
  if (typeof allow !== 'string' || (typeof url === 'string' && sameSite(allow, url))) return undefined;
  return `allowUnverified names ${allow}, but this site's url is ${String(url)}: a config copied from another site. Set allowUnverified: false, or this site's url once you accept unverified lessons with a note (docs/FORKING.md)`;
}

const sameSite = (a: string, b: string) => {
  const origin = (u: string) => (URL.canParse(u) ? new URL(u).origin : u.replace(/\/+$/, '').toLowerCase());
  return origin(a) === origin(b);
};

/** A date as it is written in a lesson: 2026-12-14. */
const isoDay = (d: Date) => d.toISOString().slice(0, 10);

/**
 * Why a lesson's `reviewed:` day needs a look, or undefined: it is over REVIEW_MONTHS old (apps,
 * menus, prices and age rules change), or it is a day that has not come yet (a typo).
 */
export function reviewProblem(reviewed: Date | undefined, today = new Date()): string | undefined {
  if (!reviewed) return undefined;
  if (isoDay(reviewed) > isoDay(today)) return `reviewed: ${isoDay(reviewed)} is a day that has not come yet`;
  const due = new Date(reviewed);
  due.setUTCMonth(due.getUTCMonth() + REVIEW_MONTHS);
  if (isoDay(today) <= isoDay(due)) return undefined;
  return `facts last checked on ${isoDay(reviewed)}, over ${REVIEW_MONTHS} months ago: check them against the real apps and pages, then set reviewed: to that day`;
}

export function checkLesson({ lang, folder, lesson, body, practice }: LessonInput, ctx: CheckContext): Issue[] {
  const issues: Issue[] = [];
  const add = (level: Level, rule: string, where: string, message: string) => issues.push({ rule, level, where, message });
  const id = lesson.id;

  if (id !== folder) add('error', 'id', 'lesson', `id is "${id}" but the folder is "${folder}": they must be the same`);

  // Words not yet read off the real screen: its steps go live only where the site allows it (with a
  // note); elsewhere the build shows its short version only (shownAs in lesson-versions.ts).
  if (lesson.unverified) {
    add(
      'warning',
      'unverified',
      'lesson',
      `unverified: ${lesson.unverified}. Check every name in bold against the real screen, then drop unverified:${ctx.allowUnverified ? ' (published with a note: allowUnverified is on in site.config.yaml)' : ". Until then this site shows only its short version; set allowUnverified: in site.config.yaml to this site's url (or true) to publish its steps with a note"}`,
    );
  }

  // `phone:`: a lesson for computers only names the lesson that does it on a phone (DevicePicker.astro).
  if (lesson.phone) {
    if (lesson.platforms?.some((p) => PHONES.includes(p)) ?? true)
      add('error', 'phone', 'lesson', 'phone: is for a lesson for computers only: list only computers in platforms:');
    if (lesson.phone === id || !ctx.lessonExists(lang, lesson.phone))
      add('error', 'link', 'lesson › phone', `there is no other lesson "${lesson.phone}"`);
  }

  // A hint, never an error: a day passing must not break a build that was green the day before.
  const stale = reviewProblem(lesson.reviewed, ctx.today);
  if (stale) add('warning', 'reviewed', 'lesson', stale);
  if (!lesson.reviewed && !lesson.draft && aboutOtherApps(lesson)) {
    add(
      'warning',
      'reviewed',
      'lesson',
      "it shows or presses another company's app, which moves its buttons now and then: compare its words with the real app and its help pages, then say on which day, reviewed: <that day> (docs/LESSONS.md#keeping-facts-fresh)",
    );
  }

  // Media: present, in this language's folders, within the conventions, not a copy of the source's.
  const from = lesson.translatedFrom?.lang !== lang ? lesson.translatedFrom?.lang : undefined;
  const own = new RegExp(`^(media/(${escapeRegExp(lang)}|shared)/|media/[^/]+$|third-party/${escapeRegExp(lang)}/)`);
  const media = (where: string, path: string | undefined) => {
    if (!path) return;
    if (!ctx.exists(path)) add('error', 'media-missing', where, `public/${path} does not exist`);
    if (!own.test(path)) {
      add('error', 'media-folder', where, `${path} is not in media/${lang}/, media/shared/ or third-party/${lang}/`);
    } else if (path.startsWith(`media/${lang}/`) && !path.startsWith(`media/${lang}/${id}/`)) {
      add('warning', 'media-folder', where, `${path}: this lesson's own pictures go in media/${lang}/${id}/`);
    }
    // A translation's own pictures show its own language: new-locale copies the source's into
    // media/<lang>/ and third-party/<lang>/ as stand-ins, to be captured again.
    const theirs = from && path.replace(new RegExp(`^(media|third-party)/${escapeRegExp(lang)}/`), `$1/${from}/`);
    if (theirs && theirs !== path && ctx.sameFile?.(path, theirs)) {
      add(
        'error',
        'media-copy',
        where,
        `public/${path} is the ${from} file byte for byte (public/${theirs}): the screen in ${from}. Capture it in ${lang} (docs/CAPTURE.md), or for a picture without words use one file in media/shared/`,
      );
    }
  };

  // Every string learners read: TODO markers, links, readability. `place`: its country place
  // (title, summary, short 2, step 4 tip …), where a fact of one country may stand.
  const countryPlaces = new Set(Object.keys(lesson.country ?? {}));
  const quotes = ctx.quotes?.(lang);
  const hints = ctx.hintWords?.(lang);
  // A cookie window's keys (meta.cookieWindows) are no control of a step's drawing (rule label).
  const cookieKeys = [...new Set((hints?.cookies ?? []).flatMap((c) => [c.key, ...(c.more ?? [])]))];
  // Nor are this website's own keys under the step ("Signed in? Press **I did it, next**.").
  const stepKeys = ctx.stepKeys?.(lang);
  const siteKeys = stepKeys?.tick ?? [];
  const text = (where: string, value: string | undefined, kind: 'block' | 'inline' = 'inline', place?: string) => {
    if (!value) return;
    if (/\bTODO\b/.test(value)) add('error', 'todo', where, 'still has a TODO');
    for (const h of hardWordsIn(value, hints?.hard ?? [])) {
      add(
        'warning',
        'plain',
        where,
        `"${h.word}" is a phrase beginners of this language often misread (meta.hardWords in locales/${lang}.json)${h.plain ? `: write "${h.plain}"` : ': say it in plainer words'}`,
      );
    }
    for (const h of hardWordsIn(value, hints?.avoid ?? [])) {
      add(
        'error',
        'glossary',
        where,
        `"${h.word}" is a word this language's style guide replaced (meta.avoidWords in locales/${lang}.json, docs/style/${lang}.md)${h.plain ? `: write "${h.plain}"` : ''}`,
      );
    }
    const quoted = quotes && quoteProblem(value, quotes);
    if (quoted) add('error', 'quotes', where, `${quoted} (meta.quotes in locales/${lang}.json)`);
    if (TEMPLATE_TEXT.test(value)) {
      add(
        'error',
        'country',
        where,
        `${COUNTRY_MARK} (or "Adapt for your country") marks a fact still to write: write the fact for this site's country, or a general one, and list the place under country: (docs/LESSONS.md#country-facts)`,
      );
    }
    // A site of one country is a country fact: only in a place a fork knows to rewrite.
    for (const host of externalHosts(value).filter(isNationalHost)) {
      if (place && countryPlaces.has(place)) continue;
      add(
        'error',
        'country',
        where,
        `a link to ${host}, a site of one country, outside the places listed under country:: put it in a tip or warning and list that place there (docs/LESSONS.md#country-facts)`,
      );
    }
    const tag = rawHtml(value);
    if (tag) add('error', 'html', where, `raw HTML "${clip(tag)}": lessons are Markdown only (the site would show it as text)`);
    for (const message of linkProblems(value, lang, ctx)) add('error', 'link', where, message);
    if (kind === 'block') {
      for (const s of sentences(value)) {
        const n = wordCount(s);
        if (n > READABILITY.sentenceWords) {
          add('warning', 'readability', where, `a sentence of ${n} words (aim for ≤ ${READABILITY.sentenceWords}): "${clip(s)}"`);
        }
      }
    }
  };

  // "Explain it simply": the drawing exists (a diagram is drawn from its parts), its description and
  // its lines are as plain as the rest.
  const explain = (where: string, e: Explain | undefined) => {
    if (!e) return;
    media(`${where} › drawing`, e.image);
    text(`${where} › alt`, e.alt);
    if (e.alt.length > READABILITY.altChars) {
      add('warning', 'alt', `${where} › drawing`, `alt text has ${e.alt.length} characters (aim for ≤ ${READABILITY.altChars})`);
    }
    for (const [i, line] of e.lines.entries()) text(`${where}, line ${i + 1}`, line, 'block');
  };

  // The end of the lesson says what the learner can do now, from the names of these skills.
  if (!lesson.teaches.length) {
    add(
      'error',
      'teaches',
      'lesson',
      'no teaches: list the skills this lesson teaches (ids of content/skills.yaml); its end page says "You can now: …" with their names (docs/LESSONS.md#levels-tracks-and-skills)',
    );
  }
  text('title', lesson.title, 'inline', 'title');
  text('summary', lesson.summary, 'inline', 'summary');
  for (const [i, line] of ((lesson as { short?: string[] }).short ?? []).entries()) {
    text(`short version, line ${i + 1}`, line, 'block', `short ${i + 1}`);
  }
  explain('explanation', lesson.explain);
  text('introduction', body, 'block');

  // Rule open beyond the steps' own texts (checkOpenText); the short version's key (open:).
  const openWords = ctx.openWords?.(lang);
  const goesOut = (where: string, value: string | undefined, keyed = false) =>
    checkOpenText(where, value, { words: openWords, keyed }, add);
  const short = (lesson as { short?: string[] }).short ?? [];
  goesOut('title', lesson.title);
  goesOut('summary', lesson.summary);
  for (const [i, line] of short.entries()) goesOut(`short version, line ${i + 1}`, line, lesson.open !== undefined);
  for (const [i, line] of (lesson.explain?.lines ?? []).entries()) goesOut(`explanation, line ${i + 1}`, line);
  goesOut('introduction', body);
  if (lesson.open !== undefined) {
    for (const problem of openProblems(lesson.open)) add('error', 'open', 'short version', problem);
  }

  const budget = ctx.textBudget?.(lang);
  // Every step, then each of its versions for a browser (`browsers:`): checked as the learner reads it.
  const versions = lesson.steps.flatMap((step, i) => [
    { step, i, at: `step ${i + 1}`, own: true },
    ...(Object.keys(step.browsers ?? {}) as BackWay[]).map((way) => ({
      step: stepForWay(step, way),
      i,
      at: `step ${i + 1} › browsers › ${way}`,
      own: false,
    })),
  ]);
  for (const { step, i, at, own } of versions) {
    if (own) {
      text(`${at} › title`, step.title);
      text(`${at} › warning`, step.warning, 'block', `step ${i + 1} warning`);
      explain(`${at} › explanation`, step.explain);
      goesOut(`${at} › warning`, step.warning, step.open !== undefined);
      for (const [n, line] of (step.explain?.lines ?? []).entries()) goesOut(`${at} › explanation, line ${n + 1}`, line);
    }
    text(`${at} › text`, step.text, 'block');
    if (own) {
      text(`${at} › prompt`, step.prompt);
      text(`${at} › example › got`, step.example?.got?.text);
      for (const [n, turn] of (step.example?.turns ?? []).entries())
        text(`${at} › example, turn ${n + 1}`, 'me' in turn ? turn.me : turn.ai, 'block');
      for (const [n, turn] of (step.example?.turns ?? []).entries())
        if ('me' in turn && turn.image) text(`${at} › example, turn ${n + 1} › alt`, turn.image.alt);
      for (const [n, line] of (step.example?.call ?? []).entries())
        text(`${at} › example, call line ${n + 1}`, 'me' in line ? line.me : line.them);
      for (const [n, c] of (step.compare ?? []).entries()) {
        text(`${at} › compare ${n + 1}`, c.text);
        text(`${at} › compare ${n + 1} › why`, c.why);
      }
      text(`${at} › field`, step.field);
      // The words already in the box (lesson 23: one wrong word to fix) need the box: without
      // `field:` the page shows neither, and the step asks to fix words nobody sees.
      if (step.fieldText !== undefined && step.field === undefined)
        add(
          'error',
          'field',
          at,
          'fieldText: without field:: the words to fix stand in the box field: puts on the page; add field: with its label ("Fix the word here"), or drop fieldText:',
        );
      // A step for some devices only (`only:`) shows that device's screen in a picture of its own
      // (rule devices), and may keep the example the step works on next to it: lesson 25 copies the
      // message on the page, and the phone's way and the computer's way each have their picture.
      const pictures = [step.example, step.compare, step.image || step.video].filter(Boolean).length;
      const exampleAndScreen = step.only && step.example && (step.image || step.video) && !step.compare;
      if (pictures > 1 && !exampleAndScreen) {
        add(
          'error',
          'example',
          at,
          'example:, compare: and a picture each stand in the place of the picture: keep one on a step (a step with only: may keep example: next to its picture)',
        );
      }
      if (step.compare && !step.compare.some((c) => c.good))
        add('error', 'example', `${at} › compare`, 'compare: needs at least one good: true');
    }
    text(`${at} › tip`, step.tip, 'block', `step ${i + 1} tip`);
    goesOut(`${at} › tip`, step.tip, step.open !== undefined);
    const words = wordCount(step.text);
    if (words > READABILITY.stepWords) {
      add('warning', 'readability', at, `${words} words: split it into two steps (aim for ≤ ${READABILITY.stepWords})`);
    }
    const inSight = budget && lettersInSight(step);
    if (budget && inSight && inSight > budget.letters) {
      add(
        budget.strict ? 'error' : 'warning',
        'text-budget',
        at,
        `${inSight} letters in sight (text and warning), over the ${budget.letters} of this language (meta.textBudget in locales/${lang}.json): say the one action and let the picture show the rest; a side remark can go into the tip, which waits folded under "Help" (docs/LESSONS.md#less-to-read)`,
      );
    }

    const tryHere = Boolean(triesOf(practice).some((t) => t.step === i + 1));
    // The lesson pattern on a phone's first screen (DO_TEXT, THERE_MAX): hints.
    const shown = shownLength(step.text);
    const acts = step.prompt !== undefined || step.open !== undefined || step.field !== undefined || Boolean(step.proof);
    if (acts && !tryHere && shown > DO_TEXT) {
      add(
        'warning',
        'do-step',
        at,
        `${shown} characters of text before its Do block (aim for ≤ ${DO_TEXT}, one short line): on a phone Copy, the Open key or the box stand under Back / Next, and learners press Next past the task`,
      );
    }
    const there = shownLength(step.there);
    if (there > THERE_MAX) {
      add(
        'warning',
        'there',
        `${at} › there`,
        `line 3 has ${there} characters (aim for ≤ ${THERE_MAX}, three lines on a phone): say the one action; a device whose way differs gets its own step (only:)`,
      );
    }
    const drawing = step.image?.src.endsWith('.svg') ? ctx.read(step.image.src) : undefined;
    checkKind(step, { at, tryHere, drawing, cookieKeys: [...cookieKeys, ...siteKeys] }, add);
    checkAway(step, at, ctx.openWords?.(lang), add);
    if (own) checkAfterOpen(lesson.steps, i, { at, tryHere, drawing }, add);
    if (step.kind === 'do' && drawing !== undefined && NO_SCREEN.test(drawing) && step.away !== 'none') {
      add(
        'error',
        'come-back',
        `${at} › image`,
        `public/${step.image!.src} shows no screen (${NO_SCREEN_MARK}): the step is done on paper or by hand, so it says away: none; without it the player shows it the come-back card ("do it in a new tab or in the app") or a line about switching tabs (docs/LESSONS.md#doing-it-on-the-same-device)`,
      );
    }
    const byHand = handWordIn(step, ctx.openWords?.(lang)?.hand);
    if (byHand && step.kind === 'do' && step.away !== 'none' && !(drawing && NO_SCREEN.test(drawing))) {
      add(
        'warning',
        'come-back',
        at,
        `"${byHand}" reads as work done by hand (meta.handWords): if nothing on a screen is pressed in this step, mark its drawing ${NO_SCREEN_MARK} and say away: none; otherwise the player shows it the come-back card or a line about switching apps (docs/LESSONS.md#doing-it-on-the-same-device)`,
      );
    }
    checkOpen(step, { at, tryHere, words: ctx.openWords?.(lang), lang }, add);
    // The key opens a site of one country (a cinema chain): a fork rewrites it, as a link to one.
    const opened = openLink(step.open)?.url;
    const openedHost = opened && URL.canParse(opened) ? new URL(opened).host : '';
    if (openedHost && isNationalHost(openedHost) && !countryPlaces.has(`${at} open`)) {
      add(
        'error',
        'country',
        `${at} › open`,
        `opens ${openedHost}, a site of one country: list "${at} open" under country: (docs/LESSONS.md#country-facts)`,
      );
    }
    if (step.detour) {
      text(`${at} › detour`, step.detour.label);
      if (step.detour.lesson === lesson.id || !ctx.lessonExists(lang, step.detour.lesson)) {
        add('error', 'link', `${at} › detour`, `there is no other lesson "${step.detour.lesson}" to learn it in`);
      }
    }
    if (step.tabOf !== undefined && lesson.steps.slice(0, i)[step.tabOf - 1]?.open === undefined) {
      add(
        'error',
        'way-back',
        at,
        `tabOf: ${step.tabOf} names no earlier step with an "Open …" key (docs/LESSONS.md#doing-it-on-the-same-device)`,
      );
    }
    const raster = step.image && !step.image.src.endsWith('.svg') ? step.image.src : step.video?.poster;
    checkPicture(
      {
        step,
        at,
        drawing,
        marks: raster ? ctx.pictureMarks?.(raster) : undefined,
        keyAddress: openLink(step.open)?.address,
        cookieKeys: [...cookieKeys, ...siteKeys, ...(step.video ? (ctx.playerKeys?.(lang) ?? []) : [])],
        offWords: ctx.offWords?.(lang) ?? [],
        deviceWords: [...(hints?.computer ?? []), ...(hints?.phone ?? []), ...(ctx.platformNames?.(lang) ?? [])],
      },
      add,
    );
    const picture = step.image?.src ?? step.video?.poster;
    const numbers =
      drawing !== undefined ? drawingNumbers(drawing) : picture && !picture.endsWith('.svg') ? ctx.pictureNumbers?.(picture) : undefined;
    if (picture && numbers) checkNumbers(step, at, picture, numbers, add);
    if (step.kind === 'read' && !step.image && !step.video && !step.example && !step.compare && !step.only && !tryHere) {
      add('warning', 'step-media', at, 'no picture or video: beginners need to see where to press');
    }
    if (step.image) {
      media(`${at} › image`, step.image.src);
      text(`${at} › image alt`, step.image.alt);
      if (step.image.alt.length > READABILITY.altChars) {
        add('warning', 'alt', `${at} › image`, `alt text has ${step.image.alt.length} characters (aim for ≤ ${READABILITY.altChars})`);
      }
      if (step.kind === 'read' && drawing !== undefined && !hasMark(drawing)) {
        add(
          'warning',
          'mark',
          `${at} › image`,
          `public/${step.image.src} marks nothing: a step picture shows where to look or press (ring, arrow, number, tick or cross). Nothing to press in it? Say so in the drawing: <svg … ${NO_MARK}> (docs/CAPTURE.md)`,
        );
      }
      if (step.image.src.startsWith('third-party/') && !(step.image as { credit?: string }).credit) {
        add('error', 'credit', `${at} › image`, "another company's screenshot needs a credit: line (trademark owner)");
      }
      if (ctx.exists(`${step.image.src}${PLACEHOLDER_MARK}`)) {
        add(
          'error',
          'placeholder',
          `${at} › image`,
          `public/${step.image.src} is a "picture coming" card: run the capture again or make the picture by hand (capture/manual/README.md)`,
        );
      }
    }
    if (step.video) {
      const v = step.video;
      for (const p of [v.mp4, v.webm, v.poster]) media(`${at} › video`, p);
      media(`${at} › captions`, v.captions);
      if (ctx.exists(v.captions) && !/^﻿?WEBVTT/.test(ctx.read(v.captions) ?? '')) {
        add('error', 'captions', `${at} › captions`, `public/${v.captions} is not a WebVTT file (first line must be WEBVTT)`);
      }
      if (!v.poster) add('error', 'poster', `${at} › video`, 'a video needs a poster picture (nothing blank before Play)');
    }
  }
  checkDevices(lesson, add);
  checkBrowsers(lesson, add);
  checkWayBack(lesson, practice?.try?.step, add);
  checkLinkMidTask(lesson, add);
  checkRecipe(lesson, add, practice?.try?.step);
  checkPattern(lesson, practice, ctx.patternStrict?.(lang) ?? false, add);
  checkOneWarning(lesson, add);
  checkSensitive(lesson, hints?.secret ?? [], lang, add);
  const places = ctx.positionWords?.(lang);
  if (places) checkPositions(lesson, practice, places, add);
  if (practice) {
    checkPractice(lesson, practice, {
      media,
      text,
      add,
      goesOut,
      read: ctx.read,
      budget,
      go: ctx.openWords?.(lang)?.go,
      verdict: hints?.verdict,
    });
  }
  // Every lesson ends with a few questions (decision 010): retrieval practice is what makes it stay.
  if (!practice?.check?.length) {
    add(
      'warning',
      'practice',
      'practice › check',
      lesson.draft
        ? `${id} has no Check yourself questions yet: write 2 or 3 in practice.yaml › check before draft: true goes (docs/LESSONS.md#try-it-and-check-yourself)`
        : `${id} has no Check yourself questions: add 2 or 3 to practice.yaml › check, at least one a situation from the lesson (docs/LESSONS.md#try-it-and-check-yourself)`,
    );
  }
  return issues;
}

/**
 * What each recipe's steps look like (docs/LESSONS.md, "Recipes"), as hints. Each check returns what
 * is off. The lesson pattern (rule `pattern`) took over the shape: See (a read step) and Do, Your own
 * (two do steps) is a lesson of three, so the old counts ("at least 3 do steps" in a how-to and an
 * app tour) went; what is left does not pull against it.
 */
export const RECIPE_SHAPES: Record<Recipe, (count: Record<StepKind, number>, total: number, lesson: Lesson, tryStep?: number) => string[]> =
  {
    // With a Try it screen: look at each part first (read, spot), practise on the screen, then do it for real.
    'how-to': (n, total, lesson, tryStep) =>
      tryStep
        ? [
            lesson.steps.slice(tryStep).some((s) => s.kind === 'do')
              ? ''
              : `after the Try it screen (step ${tryStep}) comes "do it for real": a do step after it`,
          ]
        : [
            n.do * 2 < total ? `most steps of a how-to are do steps: ${n.do} of ${total} here (is it recipe understand or stay-safe?)` : '',
            n.do > 8 ? `${n.do} do steps: a how-to of more than 8 is two tasks, so make it two lessons` : '',
          ],
    'stay-safe': (_, _total, lesson) => [
      lesson.steps[0]?.kind === 'do' ? 'a stay-safe lesson first shows the danger: start with a read or spot step' : '',
    ],
    understand: (n, total, lesson) => [
      lesson.explain ? '' : 'an understand lesson carries one everyday comparison: add explain: (docs/LESSONS.md#explain-it-simply)',
      n.read * 2 < total ? `most steps of an understand lesson are read steps: ${n.read} of ${total} here (is it a how-to?)` : '',
    ],
    'app-tour': () => [],
  };

/**
 * Recipes whose steps to do are each a task of their own (decision 009): an app tour (open it, sign
 * in, ask, its privacy switch) and a stay-safe lesson (save the bank's number, check the maker). Their
 * Try it practises the step it sits on, so steps to do before it are other tasks. A how-to (and any
 * other lesson) is one task from start to end: its Try it comes before any step to do.
 */
export const TASK_PER_STEP: readonly Recipe[] = ['app-tour', 'stay-safe'];

/**
 * The lesson's recipe and its steps' kinds: hints, and one error. Nobody does a task for real before
 * practising that task: in a lesson with a Try it screen that is one task (a how-to), the learner
 * first looks (read, spot), then practises, then does it for real, so a step to do before the
 * practice has them do the task for real first (twice, or in the lesson's own tab). Counted along
 * each device's own steps (`only:`), as the learner walks them.
 */
function checkRecipe(lesson: Lesson, add: Add, tryStep?: number) {
  // Try it first (decision 008): the practice is step 1, so nothing comes before it, not even a step to read.
  if (lesson.practiceFirst && tryStep !== 1) {
    add(
      'error',
      'practice',
      'lesson',
      tryStep
        ? `practiceFirst: true opens the lesson with its Try it, but practice.yaml puts it on step ${tryStep}: move that step to step 1 (and try: step: 1), or drop practiceFirst (docs/LESSONS.md#recipes)`
        : 'practiceFirst: true opens the lesson with its Try it: add a practice.yaml with try: on step 1, or drop practiceFirst (docs/LESSONS.md#try-it-and-check-yourself)',
    );
  }
  if (tryStep && !lesson.draft && !(lesson.recipe && TASK_PER_STEP.includes(lesson.recipe))) {
    const devices = lesson.steps.some((s) => s.only) ? (lesson.platforms ?? []) : [undefined];
    const early = new Set<number>();
    for (const device of devices) {
      const walk = lesson.steps.flatMap((s, i) => (!device || !s.only || s.only.includes(device) ? [i + 1] : []));
      if (!walk.includes(tryStep)) continue;
      for (const n of walk.slice(0, walk.indexOf(tryStep))) if (lesson.steps[n - 1]!.kind === 'do') early.add(n);
    }
    for (const n of [...early].sort((a, b) => a - b)) {
      add(
        'error',
        'recipe',
        `step ${n}`,
        `a do step before the Try it screen (step ${tryStep}): in a ${lesson.recipe ?? 'how-to'} the learner would do the task for real before practising it. Make it a step to look at (read, or spot with marks), put it after the practice, or (if each step to do is a task of its own) use recipe: app-tour or stay-safe (docs/LESSONS.md#recipes)`,
      );
    }
  }
  if (!lesson.recipe) {
    add(
      'warning',
      'recipe',
      'lesson',
      'no recipe: set recipe: how-to, stay-safe, understand or app-tour, the shape it follows (docs/LESSONS.md#recipes)',
    );
  }
  if (lesson.draft || lesson.steps.length === 0) return;
  // A step in another app without a Try it before it is no longer a hint: in the lesson pattern the
  // learner does it for real after See has shown it done once (rule `pattern`).
  // Counted as a learner walks the lesson: with steps per device (only:), the device with the most steps.
  const walks = lesson.steps.some((s) => s.only)
    ? (lesson.platforms ?? []).map((d) => lesson.steps.filter((s) => !s.only || s.only.includes(d)))
    : [];
  const walk = walks.reduce((most, w) => (w.length > most.length ? w : most), walks[0] ?? lesson.steps);
  const count: Record<StepKind, number> = { do: 0, read: 0, spot: 0 };
  for (const step of walk) count[step.kind]++;
  if (count.do === 0 && lesson.recipe !== 'understand') {
    add(
      'warning',
      'kind',
      'lesson',
      'no do step: nothing for the learner to try on their phone, computer or paper. Add one (they act on the advice once), or, for an idea only, set recipe: understand',
    );
  }
  if (!lesson.recipe) return;
  for (const problem of RECIPE_SHAPES[lesson.recipe](count, walk.length, lesson, tryStep)) {
    if (problem) add('warning', 'recipe', 'lesson', `recipe: ${lesson.recipe}: ${problem}`);
  }
}

type Add = (level: Level, rule: string, where: string, message: string) => void;

/**
 * The lesson pattern, See, Do, Your own, Test (docs/LESSONS.md#see-do-your-own-test; the owner,
 * 2026-12-23): the whole thing done once with real words, the learner does the same, then their own
 * case, then a short test. What rule `pattern` holds a lesson to:
 * - `steps`: how many steps a learner walks (a step written once per device counts once).
 * - `stepWords`: words of instruction a step: its text and its line for the opened tab (`there:`).
 *   The example, the copy box, the folded tip and the one warning do not count.
 * - `cases`: questions in a step's text that open a case of their own ("No message? …", caseQuestions):
 *   one action a step, the main path; the rare cases go in the tip, which "Stuck?" shows.
 * - `screens`: the Try it screens the pattern keeps: `ask-ai`, the AI loop on a made-up ticket site
 *   (lesson 26). Any other practice gives way to the real thing: the Do block (`prompt:`, `open:`,
 *   `there:`), or a box on the page itself (`field:`, `proof:`).
 * The Test has CHECK_QUESTIONS questions. No `practiceFirst` (the lesson opens with See) and no `own:`
 * (Your own is a step of the lesson, not a task on the done page).
 */
export const PATTERN: { steps: { min: number; max: number }; stepWords: number; cases: number; screens: readonly Screen[] } = {
  steps: { min: 3, max: 5 },
  stepWords: 40,
  cases: 1,
  screens: ['ask-ai'],
};

/**
 * The questions of a step's text that open a case of their own: "No message? Call them." Not
 * counted: words in bold or in quotes (what to type, what a screen says) and the items of a list
 * (questions to ask, as examples).
 */
export function caseQuestions(text: string): string[] {
  const prose = text
    .split('\n')
    .filter((line) => !/^\s*([-*+]|\d{1,2}[.)])\s/.test(line))
    .join('\n')
    .replace(/\*\*[^*]+\*\*/g, ' ')
    .replace(/„[^“”]*[“”]|“[^”]*”|«[^»]*»|"[^"]*"/g, ' ');
  return sentencesOf(prose).filter((s) => s.endsWith('?'));
}

/**
 * Rule `pattern`: the lesson against PATTERN, as hints while the lessons are rewritten in batches;
 * errors where the language's meta.patternStrict is "true". A lesson whose steps are not written
 * yet (`draft: true`) has nothing to hold.
 */
function checkPattern(lesson: Lesson, practice: Practice | undefined, strict: boolean, add: Add) {
  if (lesson.draft || lesson.steps.length === 0) return;
  const off = (where: string, message: string) =>
    add(strict ? 'error' : 'warning', 'pattern', where, `${message} (docs/LESSONS.md#see-do-your-own-test)`);
  // Counted as a learner walks the lesson: with steps per device (only:), each device's own walk.
  const perDevice = lesson.steps.some((s) => s.only)
    ? (lesson.platforms ?? []).map((device) => ({ device, steps: lesson.steps.filter((s) => !s.only || s.only.includes(device)).length }))
    : [];
  const walks: { device?: string; steps: number }[] = perDevice.length ? perDevice : [{ steps: lesson.steps.length }];
  const most = walks.reduce((a, b) => (b.steps > a.steps ? b : a));
  const least = walks.reduce((a, b) => (b.steps < a.steps ? b : a));
  const on = (w: { device?: string; steps: number }) => (w.device && walks.some((x) => x.steps !== w.steps) ? ` on ${w.device}` : '');
  const { min, max } = PATTERN.steps;
  if (most.steps > max) {
    off(
      'lesson',
      `${most.steps} steps${on(most)} as a learner walks them: the pattern has ${min} to ${max}, one action each. Cut what the learner can do without, or make it two lessons`,
    );
  }
  if (least.steps < min) {
    off(
      'lesson',
      `${least.steps} step${least.steps === 1 ? '' : 's'}${on(least)}: the pattern has ${min} to ${max}: See it done once, Do the same, Your own case`,
    );
  }
  for (const [i, step] of lesson.steps.entries()) {
    const words = wordCount(step.text) + wordCount(step.there ?? '');
    if (words > PATTERN.stepWords) {
      off(
        `step ${i + 1}`,
        `${words} words of instruction (text and there:): the pattern keeps about ${PATTERN.stepWords} a step. Say the one action; the picture shows the rest, a side remark goes in the tip`,
      );
    }
    const cases = caseQuestions(step.text);
    if (cases.length > PATTERN.cases) {
      off(
        `step ${i + 1}`,
        `${cases.length} questions open cases of their own (${cases.map((c) => `"${clip(c)}"`).join(', ')}): one action a step. Write the main path; the rare cases go in the tip, which Stuck? shows`,
      );
    }
  }
  if (lesson.practiceFirst) {
    off(
      'lesson',
      'practiceFirst: true opens the lesson with a Try it: the pattern opens with See, the whole thing done once with real words (example: or compare:)',
    );
  }
  const lookAlike = [...new Set(triesOf(practice).map((t) => t.screen))].filter((s) => !PATTERN.screens.includes(s));
  if (lookAlike.length) {
    off(
      'practice › try',
      `a Try it on the look-alike ${lookAlike.join(', ')} screen: in the pattern the learner does it for real, with the Do block (prompt:, open:, there:), or on the page itself (field:, proof:). Only the ${PATTERN.screens.join(', ')} practice stays`,
    );
  }
  if (practice?.own) {
    off(
      'practice › own',
      'own: puts a task on the done page: in the pattern, Your own case is a step of the lesson, before the Test, and the done page has none',
    );
  }
  const questions = practice?.check?.length ?? 0;
  if (questions && (questions < CHECK_QUESTIONS.min || questions > CHECK_QUESTIONS.max)) {
    off(
      'practice › check',
      `${questions} question${questions === 1 ? '' : 's'}: the Test has ${CHECK_QUESTIONS.min} or ${CHECK_QUESTIONS.max}, each a new example to judge`,
    );
  }
}

/**
 * What a step's kind demands (docs/LESSONS.md, "Step kinds"). A `do` step shows where to act: a
 * picture or clip (or the "Try it" screen) whose drawing marks the spot. A `spot` step shows the
 * example: a picture whose drawing marks each sign. A `read` step stays short. Screenshots get
 * their marks from the capture tool, which refuses one without; drawings are checked here, and
 * `data-mark="none"` (nothing to press) is no mark for a step that asks to act or to look. A drawing
 * that shows several of the controls the text names numbers them, and the text writes each number
 * after its name (rule label, an error: a published lesson may not leave the learner guessing).
 */
function checkKind(step: Step, s: { at: string; tryHere: boolean; drawing: string | undefined; cookieKeys: string[] }, add: Add) {
  const src = step.image?.src;
  if (step.kind === 'read') {
    const words = wordCount(step.text) + wordCount(step.tip ?? '') + wordCount(step.warning ?? '');
    if (words > READABILITY.readWords) {
      add(
        'warning',
        'kind',
        s.at,
        `a step to read of ${words} words with its tip and warning (aim for ≤ ${READABILITY.readWords}): keep one idea, cut the rest or split it into two steps`,
      );
    }
    return;
  }
  const act = step.kind === 'do';
  // A step with the box that shows the learner's own screenshot acts on this very page: the box is where.
  if (act && step.proof) return;
  // A step that has the learner act on its own example, here on the page (a screenshot of it, lesson 28):
  // the example is where.
  if (act && step.example && step.away === 'none') return;
  if (!step.image && !step.video && !(act && s.tryHere)) {
    // A step for some devices only already gets its own error for this (rule devices).
    if (!step.only) {
      add(
        'error',
        'kind',
        s.at,
        act
          ? 'a do step shows where to act: add a picture or a clip with the spot marked (or put the Try it screen on this step)'
          : 'a spot step shows the example to recognise: add a picture with its signs marked',
      );
    }
    return;
  }
  if (s.drawing !== undefined && !marksSpot(s.drawing)) {
    add(
      'error',
      'kind',
      `${s.at} › image`,
      act
        ? `public/${src} marks nothing: on a do step the picture rings, points at or numbers where to act (${NO_MARK} is for steps to read)`
        : `public/${src} marks nothing: on a spot step the picture marks each sign to notice, with numbers when there are several`,
    );
  }
  const unlabeled = s.drawing === undefined ? [] : unlabeledControls(withoutOpenKey(step), s.drawing, s.cookieKeys);
  if (unlabeled.length >= 2) {
    add(
      'error',
      'label',
      `${s.at} › image`,
      `the text names ${unlabeled.map((n) => `**${n}**`).join(', ')}, but public/${src} labels none of them: which shape is which? Number them in the drawing and write each number after its name, **Settings** (2) (docs/CAPTURE.md), or use a screenshot`,
    );
  }
}

/**
 * The numbers on a picture's marks and the "(n)" in the step text tell the learner which mark is
 * which (docs/LESSONS.md, "Numbers in pictures"): every number in the picture is in the text (after
 * the thing it marks, or as the item of a numbered list), every "(n)" of the text is in the picture,
 * and the picture's numbers run 1, 2, 3 with none left out.
 */
function checkNumbers(step: Step, at: string, src: string, numbers: number[], add: Add) {
  const { pointed, listed } = numberRefs([step.text, step.there, step.tip, step.warning].filter(Boolean).join('\n'));
  const say = (ns: number[]) => ns.map((n) => `(${n})`).join(', ');
  const unsaid = numbers.filter((n) => !pointed.includes(n) && !listed.includes(n));
  if (unsaid.length) {
    add(
      'error',
      'numbers',
      `${at} › image`,
      `public/${src} numbers its marks, but the text never says ${say(unsaid)}: write each number right after what it marks, **Next** (2), or make the text a numbered list (docs/LESSONS.md#numbers-in-pictures)`,
    );
  }
  // The learner counts along: 1, 2, 3. A picture whose numbers skip one (1 and 3) leaves them looking for 2.
  const own = [...new Set(numbers)].sort((a, b) => a - b);
  const missing = own.length ? Array.from({ length: own.at(-1)! }, (_, i) => i + 1).filter((n) => !own.includes(n)) : [];
  if (missing.length) {
    add(
      'error',
      'numbers',
      `${at} › image`,
      `public/${src} numbers its marks ${own.join(', ')}: no ${say(missing)}. Number the marks 1 to ${own.length} with no gaps, and the text with them (docs/LESSONS.md#numbers-in-pictures)`,
    );
  }
  const unmarked = pointed.filter((n) => !numbers.includes(n));
  if (unmarked.length) {
    add(
      'error',
      'numbers',
      at,
      `the text says ${say(unmarked)}, but public/${src} has no mark with that number: number the mark in the picture, or take the number out of the text (docs/LESSONS.md#numbers-in-pictures)`,
    );
  }
}

/**
 * A learner never leaves the lesson's tab (docs/LESSONS.md, "Doing it on the same device"): a real
 * website opens with the step's "Open …" key (`open:`) in a new tab, and typing an address is
 * practised on a Try it screen. So a step to do that names a web address, or tells the learner to
 * type into the address bar, has the key (it stands right under the step's words, so they need not
 * repeat its label).
 */
function checkOpen(
  step: Step,
  { at, tryHere, words }: { at: string; tryHere: boolean; words: OpenWords | undefined; lang: string },
  add: Add,
) {
  const help = 'docs/LESSONS.md#doing-it-on-the-same-device';
  if (step.open !== undefined) {
    if (step.kind !== 'do')
      add('error', 'open', at, `open: on a ${step.kind} step: only a step to do sends the learner to a website (${help})`);
    for (const problem of openProblems(step.open)) add('error', 'open', at, problem);
    if (tryHere) typingOutsidePractice(step, at, words, add);
    return;
  }
  if (tryHere || step.kind !== 'do') {
    typingOutsidePractice(step, at, words, add, tryHere);
    return;
  }
  // What the learner reads: a link's own address is not read (and is checked by the link rules).
  const named = webAddresses(step.text.replace(/\]\([^)]*\)/g, ']'));
  if (named.length) {
    add(
      'error',
      'open',
      at,
      `names ${named.join(', ')}: typed into the lesson's own address bar, it takes the lesson away. Give the step the key that opens it in a new tab, open: https://${named[0]} (and name the key in the text), or leave the address out (${help})`,
    );
    return;
  }
  for (const sentence of words ? typedAddresses(step.text, words) : []) {
    add(
      'error',
      'open',
      at,
      `"${clip(sentence)}" tells the learner to type into the address bar: in the lesson's own tab that takes the lesson away. Open the website with the step's key (open:) and practise typing on a Try it screen (${help})`,
    );
  }
}

/**
 * Rule `open` on a Try it step and on a step to read (review clear-r2, lessons 5 and 22): what to type
 * into the address bar is asked by the practice itself, on its screen, and an explanation describes
 * the address bar without telling the learner to type into it. Told "type **chatgpt.com** in the
 * address bar" in the step's text, or "Type at once" under a picture, beginners type into the
 * lesson's own address bar, and the lesson is gone.
 */
function typingOutsidePractice(step: Step, at: string, words: OpenWords | undefined, add: Add, tryHere = true) {
  for (const sentence of words ? typedAddresses(step.text, words) : []) {
    add(
      'error',
      'open',
      at,
      tryHere
        ? `"${clip(sentence)}" tells the learner to type into the address bar in the text of the Try it step: the practice asks for the typing on its own screen (practice.yaml, tasks); the text says only to finish the practice, then names the key (docs/LESSONS.md#doing-it-on-the-same-device)`
        : `"${clip(sentence)}" tells the learner to type into the address bar on a step to ${step.kind}: they do it at once, in the lesson's own tab. Say what goes there without asking for it ("What you look for goes in the address bar"), and leave the typing to Try it or to the step with the key (docs/LESSONS.md#doing-it-on-the-same-device)`,
    );
  }
}

/**
 * Rule `open` beyond a step's own text: every other text a learner reads (title, summary, short
 * version, introduction, explanations, tips and warnings, Check yourself, the end of Try it). None
 * of them sends the learner to a real website as plain words ("Open **chatgpt.com**": typed into
 * this tab, it takes the lesson away) or tells them to type into the address bar. A link is fine
 * (it opens in a new tab, src/lib/markdown.ts), and so is naming a key (**Open chatgpt.com**).
 * `keyed`: the text stands beside a key that opens the site in a new tab (a step with `open:`, the
 * short version of a lesson with `open:`), where the typing happens in that new tab. Left out: a
 * step's text (checkOpen), Try it's own screen (typing is practised there), alt texts (they
 * describe a screen).
 */
function checkOpenText(
  where: string,
  value: string | undefined,
  { words, keyed, page = false }: { words: OpenWords | undefined; keyed: boolean; page?: boolean },
  add: Add,
) {
  if (!value || !words || keyed) return;
  const help = 'docs/LESSONS.md#doing-it-on-the-same-device';
  for (const { sentence, addresses } of sentToAddresses(value, words)) {
    const [first] = addresses;
    add(
      'error',
      'open',
      where,
      `"${clip(sentence)}" sends the learner to ${addresses.join(', ')} as plain words: typed into this tab, it takes the lesson away. Make it a link, [${first}](https://${first}) (it opens in a new tab)${page ? '' : `, name a step's key (**${openLabel(words.button, first ?? '')}**), or give the short version its own key (open:)`} (${help})`,
    );
  }
  for (const sentence of typedAddresses(value, words)) {
    add(
      'error',
      'open',
      where,
      `"${clip(sentence)}" tells the learner to type into the address bar: in the lesson's own tab that takes the lesson away. Point to the step with the key (open:), or to a new tab; typing is practised on a Try it screen (${help})`,
    );
  }
}

/** Rule open on a page of content/<lang>/pages (legal pages): the same as on a lesson's other texts. */
export function checkPageText(where: string, text: string, words: OpenWords | undefined): Issue[] {
  const issues: Issue[] = [];
  checkOpenText(where, text, { words, keyed: false, page: true }, (level, rule, at, message) =>
    issues.push({ rule, level, where: at, message }),
  );
  return issues;
}

/**
 * The come-back card and the one way back (src/lib/come-back.ts) are found from the step's data.
 * Here: the derivation can read the web address the text names (written in small letters, as the
 * address bar shows it); `away:` stands only on a step to do; and a step to do that names a
 * message from another app (a text message, a notification: meta.appWords) says `away:`, so after
 * its text it says how to come back from an app if one opened. `away: none` (done on paper or by
 * hand) and `away: browser` (in the browser's own settings) go to no website: no web address and
 * no key in their text.
 */
function checkAway(step: Step, at: string, words: OpenWords | undefined, add: Add) {
  if (step.away && step.kind !== 'do') {
    add(
      'error',
      'come-back',
      at,
      step.away === 'none'
        ? `away: none on a ${step.kind} step: it says a step to do is done on paper or by hand; a ${step.kind} step is read here anyway, so drop the line`
        : `away: ${step.away} on a ${step.kind} step: only a step to do sends the learner to another app or website`,
    );
  }
  if (step.kind !== 'do') return;
  if ((step.away === 'none' || step.away === 'browser') && (step.open !== undefined || webAddresses(step.text).length)) {
    add(
      'error',
      'come-back',
      at,
      `away: ${step.away} says the step is done ${step.away === 'none' ? 'on paper or by hand' : "in the browser's own settings"}, but it ${step.open !== undefined ? 'has an Open key (open:)' : `names a web address (${webAddresses(step.text).join(', ')})`}: drop away: ${step.away}, the step goes to that website`,
    );
  }
  const app = (words?.app ?? []).map(wordPattern);
  const named = sentencesOf(step.text).find((s) => app.some((w) => w.test(s)));
  if (named && (!step.away || step.away === 'none')) {
    add(
      'error',
      'come-back',
      at,
      `"${clip(named)}" sends the learner to another app (meta.appWords): add away: notice when they read it in its notice and stay on the site (tell them to read it without opening it), or away: true when the step happens in that app; then the step says how to come back from an app (docs/LESSONS.md#doing-it-on-the-same-device)`,
    );
  }
  const read = new Set(webAddresses(step.text));
  for (const written of webAddresses(step.text.toLowerCase())) {
    if (read.has(written)) continue;
    add(
      'error',
      'come-back',
      at,
      `write the web address ${written} in small letters, as the address bar shows it: the come-back card is found from it (docs/LESSONS.md#doing-it-on-the-same-device)`,
    );
  }
}

/**
 * A step whose Open key sends the learner to a site with something to do there (`there:`) leaves
 * them in that site's tab, and the steps to do after it on the same devices happen there too
 * (lesson 51 attaches and sends in Gmail, lesson 114 searches it). Such a step says no `away: none`:
 * that line means paper or this page, so the player would give it no way back to the site's tab
 * (PRs 327 and 329). A drawing that shows no screen, a step on its own example, a field or Try it on
 * this page, and an Open key with no `there:` (lesson 103 closes the site and comes back) keep it.
 */
function checkAfterOpen(
  steps: readonly Step[],
  i: number,
  { at, tryHere, drawing }: { at: string; tryHere: boolean; drawing: string | undefined },
  add: Add,
) {
  const step = steps[i];
  if (step?.kind !== 'do' || step.away !== 'none' || tryHere || step.example || step.field || step.proof) return;
  if (drawing !== undefined && NO_SCREEN.test(drawing)) return;
  const meets = (a?: readonly string[], b?: readonly string[]) => !a || !b || a.some((p) => b.includes(p));
  let k = i - 1;
  // The nearest Open key on these devices decides: without there: the learner may be back here.
  const opens = (s: Step | undefined) => s?.open !== undefined && meets(s.only, step.only);
  while (k >= 0 && !opens(steps[k])) k--;
  if (k < 0 || !steps[k]?.there) return;
  add(
    'error',
    'come-back',
    at,
    `away: none, but step ${k + 1}'s Open key left the learner in a site to work in (there:): this step is done in that tab, so drop away: none and the player gives it the way back (a key to open the site again); away: none is for paper, this page or its example (docs/LESSONS.md#doing-it-on-the-same-device)`,
  );
}

/** The first of meta.handWords that a step's own words (text, there:) use, or undefined. */
export function handWordIn(step: Pick<Step, 'text' | 'there'>, hand: readonly string[] | undefined): string | undefined {
  const said = [step.text, step.there ?? ''].join(' ');
  return hand?.find((w) => wordPattern(w).test(said));
}

/**
 * The one way back (src/lib/come-back.ts › wayBackLines): after an "Open …" key, each step to do
 * says how to switch to the site's tab and back, how to come back from another app, or nothing
 * (back here). The reading uses the step's picture: a step to do with none, no web address and no
 * `away:`, that is not the Try it step, cannot be placed (rule `way-back`, an error in a published
 * lesson). The line names the site ("Switch to the Gmail tab"): its name comes from the key
 * (`open: {name: Gmail}`, else its address), and the step with the key names it too, so the learner
 * knows which tab that is. Read once per device of a lesson with steps per device, as the learner
 * walks it.
 */
function checkWayBack(lesson: Lesson, tryStep: number | undefined, add: Add) {
  const devices = lesson.steps.some((s) => s.only) ? (lesson.platforms ?? []) : [undefined];
  const seen = new Set<number>();
  const named = new Set<number>();
  const isHome = lesson.steps.some((s) => s.comeBack);
  for (const device of devices) {
    const numbers = lesson.steps.flatMap((s, i) => (!device || !s.only || s.only.includes(device) ? [i + 1] : []));
    const steps = numbers.map((n) => lesson.steps[n - 1]!);
    const tryAt = tryStep === undefined ? undefined : numbers.indexOf(tryStep) + 1 || undefined;
    let key: number | undefined;
    const lines = wayBackLines(steps, isHome, lesson.steps);
    steps.forEach((step, k) => {
      if (step.open !== undefined) key = numbers[k];
      if (step.tabOf !== undefined) key = step.tabOf;
      const site = lines[k]?.site;
      if (site === undefined || key === undefined || named.has(key)) return;
      named.add(key);
      const keyStep = lesson.steps[key - 1]!;
      const where = `step ${numbers[k]}`;
      if (!site.trim()) {
        add(
          'error',
          'way-back',
          where,
          `goes on in the tab the key of step ${key} opened, but no site's name comes from its open: (${JSON.stringify(keyStep.open)}): the line "Switch to the … tab" needs one. Write open: {url: …, name: Gmail} (docs/LESSONS.md#doing-it-on-the-same-device)`,
        );
      } else if (!plainWords(`${keyStep.title}\n${keyStep.text}`).includes(plainWords(site))) {
        add(
          'error',
          'way-back',
          `step ${key}`,
          `the steps after it say "Switch to the ${site} tab", but this step never names ${site}: say it in its title or text, so the learner knows which tab that is, or give open: the name it does use (name: …) (docs/LESSONS.md#doing-it-on-the-same-device)`,
        );
      }
    });
    for (const k of unplacedSteps(steps, tryAt)) {
      const n = numbers[k - 1]!;
      if (seen.has(n)) continue;
      seen.add(n);
      add(
        'error',
        'way-back',
        `step ${n}`,
        `after the "Open …" key, this step to do has no picture: the player cannot tell whether it goes on in the site's tab (a picture of the site), back here (a picture of this website, the Try it screen) or in another app (away: true), so it cannot say how to come back (docs/LESSONS.md#doing-it-on-the-same-device)`,
      );
    }
  }
}

/**
 * A link to another lesson (`lesson:`) opens it in the lesson's own tab. Once a step has sent the
 * learner to another site, app or tab (an Open key, `away:`, `inTab:`, a `tab:` link), that tab is
 * where they come back to: the link there replaces it, and the way back leads to another lesson
 * (outside review of clarity round 5: lesson 2 step 4, "Make one first"; lesson 12 step 3). So from
 * then on, up to the last step of each device, a step names another lesson in words, "the lesson
 * “Create an email address”" (docs/LESSONS.md#2-write). Rule `link-mid-task`, an error.
 */
function checkLinkMidTask(lesson: Lesson, add: Add) {
  let out = false;
  for (const [i, step] of lesson.steps.entries()) {
    out ||= Boolean(step.open || step.inTab || goesAway(step) || ownTabName(step.text));
    if (!out || !forwardKeys(lesson, i).next) continue;
    for (const [field, value] of [
      ['', step.text],
      [' › tip', step.tip],
      [' › warning', step.warning],
    ] as const) {
      for (const m of (value ?? '').matchAll(/\[([^\]]*)\]\(\s*lesson:([a-z0-9-]+)[^)]*\)/g)) {
        if (m[2] === lesson.id) continue;
        add(
          'error',
          'link-mid-task',
          `step ${i + 1}${field}`,
          `"${m[0]}" opens another lesson in this lesson's tab, in the middle of a task the learner comes back to: name the lesson in words instead (its title in quotes) (docs/LESSONS.md#2-write)`,
        );
      }
    }
  }
}

/**
 * One key's name, written twice: the same whatever the capitals (**Reject all** = **Reject All**).
 * Rule label compares a cookie window's key (meta.cookieWindows) with this, so a name written with
 * other capitals still counts as the same key.
 */
export const sameKey = (a: string, b: string) => a.trim().toLocaleLowerCase() === b.trim().toLocaleLowerCase();

/** The Stay-safe lessons' track: the same id as SAFETY_TRACK in curriculum.ts (no value imports here). */
const STAY_SAFE_TRACK = 'safe';

/**
 * Rule `sensitive`: a step to do whose text names a secret (meta.secretWords: a password, a PIN, a
 * code to confirm with, a card or a bank, an app that lets a stranger in) says whether the
 * learner's screen holds one there. `sensitive: true` (on the step or the lesson): "Stuck?"
 * offers a person, never a screenshot for an AI app (src/components/HelpPanel.astro).
 * `sensitive: false` on the step: checked, its screen shows none (the learner writes a password on
 * paper). Its text, line 3, prompt and warning count (a warning not to send the card's page stands
 * on the step that shows it); a tip may name a secret freely.
 */
function checkSensitive(lesson: Lesson, secret: readonly string[], lang: string, add: Add) {
  if (!secret.length) return;
  for (const [i, step] of lesson.steps.entries()) {
    if (step.kind !== 'do' || step.sensitive !== undefined || isSensitive(lesson, step)) continue;
    // A warning counts too: a step that warns against sending a card's page shows that page (review of
    // PR 71: lesson 26's paying step). A tip may name a secret freely.
    const named = secretWordsIn([step.text, step.there ?? '', step.prompt ?? '', step.warning ?? ''].join('\n'), secret);
    if (!named.length) continue;
    add(
      'error',
      'sensitive',
      `step ${i + 1}`,
      `names ${named.map((w) => `"${w}"`).join(', ')} (meta.secretWords in locales/${lang}.json): does the learner's screen hold a secret here? Write "sensitive: true" on the step (or the lesson), so "Stuck?" offers a person instead of a screenshot for an AI app; or "sensitive: false" when it shows none`,
    );
  }
}

/**
 * Rule `one-warning` (owner 2026-12-21: "easy lessons, not a hyper paranoid doomsday scenario"):
 * outside the Stay-safe lessons (track `safe`, or recipe `stay-safe`) a learner meets at most one
 * `warning:` in a lesson, counted per device (a step for one device, `only:`, counts on that one).
 * Safety where an action is truly risky is one calm line; anything else goes into the text, a tip,
 * or out (docs/LESSONS.md#simple-first). An error in a published lesson.
 */
function checkOneWarning(lesson: Lesson, add: Add) {
  if (lesson.group === STAY_SAFE_TRACK || lesson.recipe === 'stay-safe') return;
  for (const device of lesson.platforms?.length ? lesson.platforms : [undefined]) {
    const warned = lesson.steps.flatMap((step, i) =>
      step.warning && (!device || !step.only || step.only.includes(device)) ? [i + 1] : [],
    );
    if (warned.length < 2) continue;
    add(
      'error',
      'one-warning',
      `step ${warned[1]}`,
      `${warned.length} warnings (steps ${warned.join(', ')}): a lesson outside the Stay-safe lessons keeps at most one, for what is truly risky; say the rest in the text or a tip, or leave it out (docs/LESSONS.md#simple-first)`,
    );
    return;
  }
}

/**
 * Rule `devices`, a step's versions for a browser (`browsers:`, src/lib/open-link.ts › BROWSER_WAYS):
 * only on a step for that browser's device, written with `only:` (lesson 0's iPhone step has one for
 * Chrome, Firefox and Edge on an iPhone). Each version is checked as a step of its own in checkLesson.
 */
function checkBrowsers(lesson: Lesson, add: Add) {
  for (const [i, step] of lesson.steps.entries()) {
    for (const way of Object.keys(step.browsers ?? {}) as BrowserWay[]) {
      const family = BROWSER_WAYS[way];
      if (step.only?.length && step.only.every((d) => backFamily(d) === family)) continue;
      add(
        'error',
        'devices',
        `step ${i + 1}`,
        `browsers: ${way} is a browser on ${family === 'iphone' ? 'an iPhone' : 'Android'}: only on a step for those devices (only: [${family}]) (docs/LESSONS.md, "One lesson, several devices")`,
      );
    }
  }
}

/** Words to compare a name with: small letters, no quotation marks („Chrome“ internetinė parduotuvė names Chrome internetinė parduotuvė). */
const plainWords = (text: string) => text.replace(DOUBLE_QUOTES, '').toLowerCase();

/** A step's text without the name of its "Open …" key: the key is on this website's page, not in the picture. */
function withoutOpenKey(step: Step): string {
  const link = openLink(step.open);
  return link ? step.text.replace(new RegExp(`\\*\\*[^*]*${escapeRegExp(link.address)}[^*]*\\*\\*`, 'g'), '') : step.text;
}

/**
 * The controls a step names in **bold** that its drawing (SVG text) does not label. A name is
 * labelled when the drawing shows it as text (chatgpt.com, +) or when the text puts a number of the
 * drawing after it ("**Settings** (2)"). Words to type (a sentence, over five words) are no control.
 * Empty when the drawing labels any of them: then it does number its spots. One unlabelled name is
 * fine: the ring shows it. Several are an error (rule label): the learner cannot tell them apart.
 * `skip`: keys of a window the drawing does not show (a cookie window's, meta.cookieWindows).
 */
export function unlabeledControls(text: string, drawing: string, skip: readonly string[] = []): string[] {
  const shown = new Set([...drawing.matchAll(/<text\b[^>]*>([^<]*)<\/text>/g)].map((m) => (m[1] ?? '').trim()));
  const names: string[] = [];
  for (const m of text.matchAll(/\*\*(.+?)\*\*/g)) {
    const name = m[1] ?? '';
    if (/[.?!:]$/.test(name) || name.split(/\s+/).length > 5 || skip.some((k) => sameKey(k, name))) continue;
    // Its number: the first "(n)" after it, before the next name in bold or the end of the sentence.
    const after = text.slice((m.index ?? 0) + m[0].length).split(/\*\*|[.!?](?:\s|$)|\n/)[0] ?? '';
    const n = after.match(/\((\d+)\)/)?.[1];
    if (shown.has(name) || (n && shown.has(n))) return [];
    if (!names.includes(name)) names.push(name);
  }
  return names;
}

/** The checks checkLesson hands to checkPractice. */
interface Checks {
  media(where: string, path: string | undefined): void;
  text(where: string, value: string | undefined, kind?: 'block' | 'inline'): void;
  /** Rule open on a text beyond a step's own (checkOpenText). */
  goesOut(where: string, value: string | undefined): void;
  /** Text of a file under public/ (CheckContext.read). */
  read(publicPath: string): string | undefined;
  /** The letters a step of this language shows in sight (rule text-budget), when the language sets it. */
  budget?: TextBudget;
  /** Words that send the learner to a place, "open" (meta.goWords): opening a screen is no skipped press. */
  go?: string[];
  /** Words that only say "right" or "wrong" (meta.rightWords, meta.wrongWords): a why may not start with one. */
  verdict?: HintWords['verdict'];
  add: Add;
}

/**
 * The first word of a Check yourself why when it only repeats the verdict the page shows in front of
 * it ("Right. The code …", "No, the code …"): one of `words` (whole words, any case), then a full stop,
 * a comma or an exclamation mark. Undefined when the why starts with its reason.
 */
export function verdictEcho(why: string | undefined, words: readonly string[] | undefined): string | undefined {
  if (!why || !words?.length) return undefined;
  const word = /^\s*([\p{L}]+)[.,!](?=\s|$)/u.exec(why)?.[1];
  return word && words.includes(word.toLowerCase()) ? word : undefined;
}

/** Questions of "Check yourself", the Test of the lesson pattern (rule `pattern`: a hint outside, until meta.patternStrict). */
export const CHECK_QUESTIONS = { min: 2, max: 3 };

/**
 * practice.yaml ("Try it" and "Check yourself", docs/LESSONS.md). The schema (src/lib/practice.ts)
 * already knows the screens, their parts and states. Here: the step exists and has steps around
 * it, the words are as plain as the lesson's (and hold no links: a practice screen never leads
 * anywhere), and the pictures of the questions follow the rules of step pictures.
 */
function checkPractice(lesson: Lesson, practice: Practice, { media, text, goesOut, read, budget, go, verdict, add }: Checks) {
  for (const t of triesOf(practice)) {
    const host = lesson.steps[t.step - 1];
    if (lesson.draft) add('warning', 'practice', 'practice › try', 'the lesson has draft: true, so no step shows the screen yet');
    else if (!host) {
      add('error', 'practice', 'practice › try', `step: ${t.step}, but the lesson has ${lesson.steps.length} steps`);
    } else if (host.kind !== 'do') {
      add(
        'error',
        'practice',
        'practice › try',
        `step: ${t.step} is a ${host.kind} step: Try it goes on a do step, where the learner acts (docs/LESSONS.md#step-kinds)`,
      );
    }
    const plain = (where: string, value: string | undefined, kind: 'block' | 'inline' = 'inline') => {
      if (value && linkTargets(value).length) add('error', 'practice', where, 'no links in a practice screen: it never leads anywhere');
      text(where, value, kind);
    };
    plain('practice › try › intro', t.intro, 'block');
    const shown = screenWords(t);
    for (const [where, value] of shown) plain(`practice › try › words › ${where}`, value);
    const known = new Set(shown.map(([where, value]) => `${where}\n${value}`));
    /** The words of a task (or of its variant) and the traps on view while it is asked. */
    const taskWords = (task: Task | NonNullable<Task['variant']>, at: string, screen: NonNullable<Practice['try']>, n: number) => {
      plain(`${at} › ask`, task.ask, 'block');
      for (const key of ['right', 'again', 'hint', 'close'] as const) plain(`${at} › ${key}`, task.feedback[key], 'block');
      const wrong = 'wrong' in task ? task.wrong : undefined;
      for (const [id, words] of Object.entries(wrong ?? {})) plain(`${at} › wrong › ${id}`, words, 'block');
      // An ad or a look-alike of the target on view: the mistake a beginner makes, so it says what gave it away.
      for (const trap of traps(screen, n).filter((x) => !wrong?.[x.id])) {
        add(
          'error',
          'practice',
          `${at} › wrong`,
          `"${trap.id}" is on view and ${trap.why === 'ad' ? 'marked as an ad' : 'looks like the target (the same icon)'}: a beginner presses it, so it needs words of its own, wrong: { ${trap.id}: … } (what gives it away and where to look instead; docs/LESSONS.md#try-it-and-check-yourself)`,
        );
      }
      if ('accept' in task) for (const a of task.accept) plain(`${at} › accept`, a);
      if ('accept' in task) plain(`${at} › start`, task.start || undefined);
      if ('options' in task) for (const o of task.options) plain(`${at} › options`, o.text);
    };
    for (const [i, task] of t.tasks.entries()) {
      const at = `practice › try › task ${i + 1}`;
      taskWords(task, at, t, i);
      // A second example, asked when the task comes back (decision 010): checked as a task, on its
      // own screen (the screen's words with the ones it changes).
      const other = variantTry(t, i);
      if (!task.variant || !other) continue;
      taskWords(task.variant, `${at} › variant`, other, 0);
      for (const [where, value] of screenWords(other)) {
        if (!known.has(`${where}\n${value}`)) plain(`${at} › variant › words › ${where}`, value);
      }
    }
    // Recognise or press first, type later (decision 010): typing is the hardest part for a
    // beginner, so the first task of a practice is not typing. After it the real screen's order wins.
    if (t.tasks[0]?.do === 'type') {
      add(
        'warning',
        'practice',
        'practice › try › task 1',
        'the first task asks to type: let the learner recognise or press something first (press the field, pick an answer), then type (docs/LESSONS.md#try-it-and-check-yourself)',
      );
    }
    plain('practice › try › done', t.done.text, 'block');
    goesOut('practice › try › done', t.done.text);
    if (host?.kind === 'do') checkPracticeLabels(t, lesson, add, go ?? []);
    // The end hands over to the real task: "Now do it for real: in your own browser, type **chatgpt.com**."
    const targets = webAddresses(host?.text);
    const named = webAddresses(t.done.text);
    if (targets.length && !targets.some((a) => named.includes(a))) {
      add(
        'error',
        'practice',
        'practice › try › done',
        `the end text hands over to the real task, so it names where to go: ${targets.map((a) => `**${a}**`).join(' or ')} (docs/LESSONS.md#try-it-and-check-yourself)`,
      );
    }
  }
  // How many questions: the Test of the lesson pattern (rule pattern, checkPattern).
  const questions = practice.check ?? [];
  if (practice.check && lesson.draft)
    add('warning', 'practice', 'practice › check', 'the lesson has draft: true, so the questions are not shown yet');
  if (questions.length && questions.every((q) => !q.image)) {
    add(
      'warning',
      'practice',
      'practice › check › pictures',
      'no question has a picture: one of the screen or the situation is easier to answer (never one that shows the answer)',
    );
  }
  for (const [i, q] of questions.entries()) {
    const at = `practice › check › question ${i + 1}`;
    text(`${at} › question`, q.question, 'block');
    goesOut(`${at} › question`, q.question);
    for (const [n, a] of q.answers.entries()) {
      if (!a.why) {
        add(
          'error',
          'practice',
          `${at} › answer ${n + 1}`,
          `no why: every answer says why it is ${a.right ? 'right' : 'not'}, in one line (the right ones too: the learner may have guessed; docs/LESSONS.md#try-it-and-check-yourself)`,
        );
      }
      // The page shows "Right." or "Not this one." in front of the why: "Right. Right. …" says it twice.
      const echo = verdictEcho(a.why, a.right ? verdict?.right : verdict?.wrong);
      if (echo) {
        add(
          'error',
          'practice',
          `${at} › answer ${n + 1}`,
          `the why starts with "${echo}", but the page already says ${a.right ? 'Right.' : 'Not this one.'} in front of it: start with the reason (meta.${a.right ? 'rightWords' : 'wrongWords'}, docs/LESSONS.md#try-it-and-check-yourself)`,
        );
      }
      text(`${at} › answer`, a.text);
      text(`${at} › why`, a.why, 'block');
      goesOut(`${at} › answer`, a.text);
      goesOut(`${at} › why`, a.why);
    }
    for (const tell of answerTells(q.answers)) add('warning', 'practice', at, tell);
    // A question may go without a picture (none fits, or every one would answer it); a lesson
    // whose questions all do is a hint, once.
    if (!q.image) continue;
    media(`${at} › image`, q.image.src);
    // A tick or a cross on the picture answers the question before the learner does.
    const marks = q.image.src.endsWith('.svg') ? verdictMarks(read(q.image.src) ?? '') : 0;
    if (marks) {
      add(
        'error',
        'practice',
        `${at} › image`,
        `public/${q.image.src} shows ${marks === 1 ? 'a green tick or a red cross' : `${marks} green ticks or red crosses`}: on a question it gives the answer away. Use a picture without them (numbers and rings are fine), or none (docs/LESSONS.md#try-it-and-check-yourself)`,
      );
    }
    text(`${at} › image alt`, q.image.alt);
    if (q.image.alt.length > READABILITY.altChars) {
      add('warning', 'alt', `${at} › image`, `alt text has ${q.image.alt.length} characters (aim for ≤ ${READABILITY.altChars})`);
    }
    if (q.image.src.startsWith('third-party/') && !q.image.credit) {
      add('error', 'credit', `${at} › image`, "another company's screenshot needs a credit: line (trademark owner)");
    }
  }
  if (practice.own) checkOwn(practice.own, { text, goesOut, budget, add });
}

/** The right answer is "much longer" than the longest wrong one: both this many times and this many letters longer. */
export const ANSWER_TELL = { times: 1.5, letters: 15 };

/**
 * What gives a question's right answer away before the learner thinks (rule practice): it is much
 * longer than every wrong one (careful, full, explained, while the wrong ones are a word or two), or
 * it is the only one that names a key in bold. Measured without the ** marks, on questions with one
 * right answer. Fix it in the words, not the order: the page mixes the order itself (answerOrder).
 */
export function answerTells(answers: readonly { text: string; right?: boolean }[]): string[] {
  const right = answers.filter((a) => a.right);
  const wrong = answers.filter((a) => !a.right);
  if (right.length !== 1 || !wrong.length) return [];
  const plainLength = (t: string) => t.replace(/\*\*/g, '').trim().length;
  const tells: string[] = [];
  const r = plainLength(right[0]!.text);
  const w = Math.max(...wrong.map((a) => plainLength(a.text)));
  if (r >= ANSWER_TELL.times * w && r - w >= ANSWER_TELL.letters) {
    tells.push(
      `the right answer has ${r} characters, the longest wrong one ${w}: the longest answer gives itself away. Shorten the right one or give a wrong one a reason of its own (docs/LESSONS.md#see-do-your-own-test)`,
    );
  }
  const bold = (t: string) => /\*\*[^*]+\*\*/.test(t);
  if (bold(right[0]!.text) && !wrong.some((a) => bold(a.text))) {
    tells.push(
      'only the right answer names a key in **bold**: a wrong one should press a real key too, the wrong one (docs/LESSONS.md#see-do-your-own-test)',
    );
  }
  return tells;
}

/** Sentences a task on your own (`own:`) may have. */
export const OWN_SENTENCES = 2;

/**
 * "Try it on your own" (`own:`, decision 010): one task of the same kind with another example,
 * done without the steps. As short as a step's text (its letter budget), one or two sentences, no
 * links (the learner does it on their own, from memory), and never "type the address" (rule open).
 */
function checkOwn(own: string, { text, goesOut, budget, add }: Pick<Checks, 'text' | 'goesOut' | 'budget' | 'add'>) {
  const where = 'practice › own';
  text(where, own, 'block');
  goesOut(where, own);
  if (linkTargets(own).length)
    add('error', 'practice', where, 'no links in a task on your own: the learner finds the way without the lesson');
  const n = sentences(own).length;
  if (n > OWN_SENTENCES)
    add('warning', 'practice', where, `${n} sentences: say the task in one or two (docs/LESSONS.md#try-it-and-check-yourself)`);
  const letters = countLetters(own);
  if (budget && letters > budget.letters) {
    add(
      budget.strict ? 'error' : 'warning',
      'text-budget',
      where,
      `${letters} letters, over the ${budget.letters} a step of this language shows (meta.textBudget): one task, said in one or two short sentences (docs/LESSONS.md#less-to-read)`,
    );
  }
}

/**
 * A label the practice names in bold is one the step itself uses: the learner presses **Settings**
 * in the practice and then **Settings** on the real screen, not a translation the step never says.
 * Checked where it matters: the name of the part a task presses, bold in its ask; every bold name
 * of the end text (it hands over to the real step); and a key a later step teaches (**Add to
 * Chrome**, after reading the reviews), which the practice must not press ahead of its step.
 * A bold name is the step's whole name: **vertėjas** where the step says **Google vertėjas** is
 * another search; and the tasks press the parts in the order the step's text names them.
 */
function checkPracticeLabels(t: NonNullable<Practice['try']>, lesson: Lesson, add: Add, go: string[]) {
  const steps = lesson.steps;
  if (!steps[t.step - 1]) return;
  // A how-to practises its one task from start to end, so the steps after it are its words too;
  // in an app tour or a stay-safe lesson the practice is its own step's task only (decision 009).
  const own = TASK_PER_STEP.includes(lesson.recipe ?? 'how-to') ? steps.slice(t.step - 1, t.step) : steps.slice(t.step - 1);
  const texts = (list: Lesson['steps']) => list.flatMap((s) => (s.kind === 'do' ? [s.text ?? '', s.tip ?? ''] : []));
  const words = texts(own).join('\n');
  const later = new Set(boldNames(texts(steps.slice(t.step - 1 + own.length))));
  /** What a screen calls the parts a task presses, by id: rows, links, apps, the copy and paste words. */
  const namesOf = (screen: NonNullable<Practice['try']>) => {
    const names = new Map<string, string>();
    if (screen.screen === 'settings') for (const r of screen.words.pages.flatMap((p) => p.rows)) names.set(r.id, r.name);
    if (screen.screen === 'browser') for (const l of screen.words.pages.flatMap((p) => p.links)) names.set(l.id, l.text);
    if (screen.screen === 'app-store' || screen.screen === 'phone-home') for (const a of screen.words.apps) names.set(a.id, a.name);
    if (screen.screen === 'messages') {
      if (screen.words.copy) names.set('copy', screen.words.copy);
      if (screen.words.paste) names.set('paste', screen.words.paste);
    }
    if (screen.screen === 'ask-ai') {
      for (const p of screen.words.pages) {
        for (const x of p.films.flatMap((f) => f.times)) names.set(x.id, x.text);
        if (p.button) names.set(p.button.id, p.button.text);
      }
      if (screen.words.shot) names.set('shot', screen.words.shot);
      if (screen.words.back) names.set('site', screen.words.back);
    }
    return names;
  };
  /** The step's own names in bold, by their lower-case form. */
  const stepBolds = new Map(boldNames(texts(own)).map((b) => [b.toLowerCase(), b]));
  /** `part` stands in `whole` as whole words. */
  const within = (whole: string, part: string) =>
    new RegExp(`(?<![\\p{L}\\p{N}])${part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'u').test(whole);
  /**
   * A bold name that is a piece of one of the step's bold names, or holds one, without being it:
   * **vertėjas** for the step's **Google vertėjas**. A web address is left out: the practice types
   * **chatgpt.com**, the step's key says **Open chatgpt.com**.
   */
  const partOf = (name: string) => {
    const key = name.toLowerCase();
    if (stepBolds.has(key) || webAddresses(name).length || !/\p{L}/u.test(key)) return undefined;
    return [...stepBolds].find(([k]) => /\p{L}/u.test(k) && (within(k, key) || within(key, k)))?.[1];
  };
  const notWhole = (where: string, name: string, theirs: string) =>
    add(
      'error',
      'practice',
      where,
      `**${name}** is not what step ${t.step} names, **${theirs}**: the practice names it as the step does, word for word (docs/LESSONS.md#try-it-and-check-yourself)`,
    );
  const odd = (where: string, name: string) =>
    add(
      'error',
      'practice',
      where,
      `**${name}** is not in the words of step ${t.step}${own.length > 1 ? ' or the steps after it' : ''}: the practice names what the step names, in the step's own words (docs/LESSONS.md#try-it-and-check-yourself)`,
    );
  // Each task, and its variant on its own screen (the names of the variant's words).
  const asks = t.tasks.flatMap((task, i) => {
    const at = `practice › try › task ${i + 1}`;
    const other = variantTry(t, i);
    return [
      { task, at: `${at} › ask`, names: namesOf(t) },
      ...(other?.tasks[0] ? [{ task: other.tasks[0], at: `${at} › variant › ask`, names: namesOf(other) }] : []),
    ];
  });
  for (const { task, at, names } of asks) {
    for (const bold of boldNames([task.ask])) {
      const theirs = partOf(bold);
      if (theirs) notWhole(at, bold, theirs);
    }
    if (task.do !== 'tap') continue;
    const pressed = [task.target].flat().map((id) => names.get(id));
    for (const bold of boldNames([task.ask])) {
      if (words.includes(bold)) continue;
      if (pressed.includes(bold)) odd(at, bold);
      else if (later.has(bold)) {
        add(
          'error',
          'practice',
          at,
          `**${bold}** belongs to a later step, not to step ${t.step}: the practice does what its own step does, in its order (docs/LESSONS.md#try-it-and-check-yourself)`,
        );
      }
    }
  }
  for (const name of boldNames([t.done.text])) {
    const theirs = partOf(name);
    if (theirs) notWhole('practice › try › done', name, theirs);
    else if (!words.includes(name)) odd('practice › try › done', name);
  }
  const said = own
    .map((s) => (s.kind === 'do' ? s.text : ''))
    .join('\n')
    .toLowerCase();
  // A part the step's text names in bold is named so in the task that presses it, word for word: the
  // learner looks for that word on the real screen (Lithuanian lesson 21 asked for "the settings with
  // a gear" where its step says **Nustatymai**). A name in plain words in the step may be said freely.
  for (const { task, at, names } of asks) {
    if (task.do !== 'tap') continue;
    const bolds = new Set(boldNames([task.ask]).map((b) => b.toLowerCase()));
    const named = [task.target]
      .flat()
      .map((id) => names.get(id))
      .filter((name): name is string => Boolean(name) && said.includes(`**${name!.toLowerCase()}**`));
    if (named.length && !named.some((name) => bolds.has(name.toLowerCase()))) {
      add(
        'error',
        'practice',
        at,
        `step ${t.step} names **${named[0]}** in bold, the task that presses it does not: name it in bold, word for word (docs/LESSONS.md#try-it-and-check-yourself)`,
      );
    }
  }
  // The same order as the step: a part a task presses, found by its name in the step's text (not
  // the tip: other cases, in their own order), comes after the parts the tasks before it pressed.
  const names = namesOf(t);
  let before: { at: number; name: string } | undefined;
  for (const [i, task] of t.tasks.entries()) {
    if (task.do !== 'tap') continue;
    const found = [task.target]
      .flat()
      .map((id) => names.get(id))
      .filter((name): name is string => Boolean(name))
      .map((name) => ({ name, at: said.indexOf(name.toLowerCase()) }))
      .find((x) => x.at >= 0);
    if (!found) continue;
    if (before && found.at < before.at) {
      add(
        'error',
        'practice',
        `practice › try › task ${i + 1} › ask`,
        `the practice presses **${found.name}** after **${before.name}**, but step ${t.step} names **${found.name}** first: the tasks follow the step's order (docs/LESSONS.md#try-it-and-check-yourself)`,
      );
      continue;
    }
    before = found;
  }
  const step = steps[t.step - 1]!;
  const marked = [...(step.image?.marked ?? []), ...(step.video?.marked ?? [])];
  checkSkippedPresses(t, { said, names, go, marked }, add);
}

/**
 * The practice skips no press its step names. Ways a press goes missing while the order still
 * holds: the screen starts on a page the step's own sentence presses its way into (lesson 19 began
 * on the menu behind your name, the step says "Press your name, then **Settings**"; "Open the
 * settings and press **Display**" opens that page, meta.goWords); a row the step names in bold
 * between two presses is on the screen, but no task presses it; a part the step's picture marks
 * (`marked:`) is on the screen, but no task presses it (the first or the last press, which no
 * press after or before it gives away); a page of the screen no task and not the end shows (the
 * press that leads there is gone, the page with it).
 */
function checkSkippedPresses(
  t: NonNullable<Practice['try']>,
  { said, names, go, marked }: { said: string; names: Map<string, string>; go: string[]; marked: string[] },
  add: Add,
) {
  const pressedIds = new Set(t.tasks.flatMap((task) => (task.do === 'tap' ? [task.target].flat() : [])));
  const pressedNames = new Set([...pressedIds].map((id) => names.get(id)?.toLowerCase()).filter(Boolean));
  // The step's picture marks what the learner presses there: a marked part the screen has is pressed.
  const rings = new Set(marked.map((m) => m.toLowerCase()));
  const unpressed = new Set<string>();
  for (const name of new Set(names.values())) {
    if (pressedNames.has(name.toLowerCase()) || !rings.has(name.toLowerCase())) continue;
    unpressed.add(name.toLowerCase());
    add(
      'error',
      'practice',
      'practice › try',
      `step ${t.step}'s picture marks **${name}**, and the practice's screen has it, but no task presses it: the practice does every press of its step (docs/LESSONS.md#try-it-and-check-yourself)`,
    );
  }
  // Every page of a screen of pages is on view for a task or at the end.
  if (t.screen === 'settings' || t.screen === 'browser' || t.screen === 'ask-ai') {
    const shown = new Set([...taskStates(t), t.done.show]);
    for (const page of t.words.pages) {
      if (shown.has(page.id)) continue;
      add(
        'error',
        'practice',
        `practice › try › words › ${page.id}`,
        `no task and not the end shows the page "${page.title ?? page.id}": the press that leads there is missing, or the page is not needed (docs/LESSONS.md#try-it-and-check-yourself)`,
      );
    }
  }
  /** Where `name` first stands in the step's text as whole words, or -1. */
  const at = (name: string) => {
    if (!/\p{L}/u.test(name)) return -1;
    const m = new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(name.toLowerCase())}(?![\\p{L}\\p{N}])`, 'u').exec(said);
    return m ? m.index : -1;
  };
  const spots = [...pressedIds]
    .map((id) => names.get(id))
    .filter((name): name is string => Boolean(name))
    .map((name) => ({ name, at: at(name) }))
    .filter((x) => x.at >= 0)
    .sort((a, b) => a.at - b.at);
  const first = spots[0];
  const last = spots.at(-1);
  if (!first || !last) return;
  const skipped = (where: string, name: string, next: string) =>
    add(
      'error',
      'practice',
      where,
      `step ${t.step} presses **${name}** before **${next}**, but no task of the practice presses it: the practice does every press of its step (docs/LESSONS.md#try-it-and-check-yourself)`,
    );
  // The page the screen starts on, entered by a press the same sentence names before the first one.
  const start = t.screen === 'settings' ? t.words.pages[0]?.title : undefined;
  if (start && !pressedNames.has(start.toLowerCase())) {
    const p = at(start);
    const sentence = Math.max(said.lastIndexOf('\n', first.at), ...['. ', '! ', '? ', ': '].map((end) => said.lastIndexOf(end, first.at)));
    const opens = go.some((word) => wordPattern(word).test(said.slice(sentence + 1, p)));
    if (p >= 0 && p < first.at && p > sentence && !opens) skipped('practice › try › task 1 › ask', start, first.name);
  }
  // A row on the screen the step names in bold between two presses, not pressed (a word of its prose,
  // "No account?", is no press).
  for (const name of new Set(names.values())) {
    if (pressedNames.has(name.toLowerCase()) || unpressed.has(name.toLowerCase())) continue;
    const p = said.indexOf(`**${name.toLowerCase()}**`);
    if (p <= first.at || p >= last.at) continue;
    const next = spots.find((x) => x.at > p);
    if (next) skipped('practice › try', name, next.name);
  }
}

/** Every word written on a look-alike screen, with where it is. */
function screenWords(t: NonNullable<Practice['try']>): [string, string | undefined][] {
  const out: [string, string | undefined][] = [];
  const page = (at: string, p: { title?: string; lines: string[] } | undefined) => {
    out.push([`${at} › title`, p?.title]);
    for (const line of p?.lines ?? []) out.push([`${at} › lines`, line]);
  };
  switch (t.screen) {
    case 'browser':
      for (const p of t.words.pages) {
        out.push([`${p.id} › address`, p.address || undefined]);
        page(p.id, p);
        for (const l of p.links) out.push([`${p.id} › ${l.id}`, l.text]);
      }
      break;
    case 'search':
      out.push(['address', t.words.address], ['placeholder', t.words.placeholder], ['button', t.words.button]);
      for (const r of t.words.results) {
        out.push([`${r.id} › title`, r.title], [`${r.id} › address`, r.address], [`${r.id} › line`, r.line], [`${r.id} › ad`, r.ad]);
        page(`${r.id} › page`, r.page);
      }
      break;
    case 'app-store':
      for (const key of ['store', 'placeholder', 'install', 'open', 'installing'] as const) out.push([key, t.words[key]]);
      for (const a of t.words.apps)
        out.push([`${a.id} › name`, a.name], [`${a.id} › maker`, a.maker], [`${a.id} › line`, a.line], [`${a.id} › ad`, a.ad]);
      break;
    case 'phone-home':
      for (const a of t.words.apps) out.push([`${a.id} › name`, a.name]);
      break;
    case 'settings':
      for (const p of t.words.pages) {
        out.push([`${p.id} › title`, p.title]);
        for (const r of p.rows) out.push([`${p.id} › ${r.id}`, r.name], [`${p.id} › ${r.id} › value`, r.value]);
      }
      break;
    case 'messages':
      out.push(
        ['title', t.words.title],
        ['placeholder', t.words.placeholder],
        ['copy', t.words.copy],
        ['paste', t.words.paste],
        ['reply', t.words.reply],
        ['draft', t.words.draft],
        ['note', t.words.note],
      );
      for (const m of t.words.messages) out.push([`${m.id} › text`, m.text]);
      break;
    case 'ask-ai':
      for (const key of ['site', 'address', 'shot', 'back', 'chat', 'note'] as const) out.push([key, t.words[key]]);
      for (const p of t.words.pages) {
        page(p.id, p);
        for (const f of p.films) {
          out.push([`${p.id} › film`, f.title], [`${p.id} › film › line`, f.line]);
          for (const x of f.times) out.push([`${p.id} › ${x.id}`, x.text]);
        }
        out.push([`${p.id} › hall`, p.hall?.front]);
        for (const row of p.hall?.rows ?? []) out.push([`${p.id} › row`, row.name]);
        out.push([`${p.id} › button`, p.button?.text]);
        out.push([`${p.id} › ask`, p.ask], [`${p.id} › answer`, p.answer]);
      }
      break;
    case 'tabs':
      out.push(['allTabs', t.words.allTabs]);
      for (const x of t.words.tabs) {
        out.push([`${x.id} › address`, x.address || undefined]);
        page(x.id, x);
      }
      break;
  }
  return out;
}

/**
 * What a practice.yaml is made of, apart from its words: the screen, its step, the ids of its
 * parts and states, each task's kind, target, state and right answers, and per question the
 * picture's file name and which answers are right. The same in every language.
 */
export function practiceShape(practice: Practice | undefined): string {
  if (!practice) return 'no practice.yaml';
  const parts: string[] = [];
  for (const t of triesOf(practice)) {
    const details = t.screen === 'app-store' && t.words.details ? ' details' : '';
    parts.push(`try: step ${t.step}, screen ${t.screen}${details} [${screenShape(t).join(', ')}]`);
    for (const [i, task] of t.tasks.entries()) {
      // A variant: its kind is the task's; its words, when it changes some, by their ids.
      const other = task.variant && variantTry(t, i)?.tasks[0];
      const words = task.variant?.words
        ? ` [${Object.keys(task.variant.words).sort().join(' ')}: ${screenShape(variantTry(t, i) ?? t).join(', ')}]`
        : '';
      const variant = other ? `; variant: ${taskShape(other)}${task.variant?.show ? ` on ${task.variant.show}` : ''}${words}` : '';
      parts.push(`task ${i + 1}: ${task.do} ${taskShape(task)}${task.show ? ` on ${task.show}` : ''}${variant}`);
    }
    parts.push(`done${t.done.show ? ` on ${t.done.show}` : ''}`);
  }
  for (const [i, q] of (practice.check ?? []).entries()) {
    parts.push(
      `question ${i + 1}: ${q.image ? `picture ${fileName(q.image.src)}` : 'no picture'}, ${q.answers.map((a) => (a.right ? 'right' : 'other')).join(' ')}`,
    );
  }
  if (practice.own) parts.push('own');
  return parts.join('; ');
}

/** The items of a screen's words by id, with what is not words about them (an ad, a switch, a tick box, a key, an icon). */
function screenShape(t: NonNullable<Practice['try']>): string[] {
  switch (t.screen) {
    case 'browser':
      return t.words.pages.map((p) => `${p.id}(${p.links.map((l) => l.id).join(' ')})`);
    case 'settings':
      return t.words.pages.map(
        (p) =>
          `${p.id}(${p.rows
            .map(
              (r) =>
                `${r.id}${r.icon ? `:${r.icon}` : ''}${r.switch === undefined ? '' : r.switch ? ':on' : ':off'}${r.tick === undefined ? '' : r.tick ? ':ticked' : ':unticked'}${r.key ? ':key' : ''}`,
            )
            .join(' ')})`,
      );
    case 'search':
      return t.words.results.map((r) => `${r.id}${r.ad ? ':ad' : ''}${r.page ? ':page' : ''}`);
    case 'messages':
      return [
        ...t.words.messages.map((m) => `${m.id}${m.mine ? ':mine' : ''}`),
        ...(t.words.copy ? ['copy'] : []),
        ...(t.words.paste ? ['paste'] : []),
      ];
    case 'app-store':
      return t.words.apps.map((a) => `${a.id}:${a.icon}${a.ad ? ':ad' : ''}`);
    case 'phone-home':
      return t.words.apps.map((a) => `${a.id}:${a.icon}`);
    case 'ask-ai':
      return t.words.pages.map((p) => {
        const films = p.films.map((f) => `${f.icon}: ${f.times.map((x) => x.id).join(' ')}`);
        const rows = p.hall?.rows.map((row) => row.seats.map((s) => s.id ?? 'taken').join(' ')) ?? [];
        return `${p.id}(${[...films, ...rows].join('; ')})${p.button ? `:${p.button.id}` : ''}${p.ask ? ':ask' : ''}`;
      });
    case 'tabs':
      return [`form:${t.words.form}`, ...t.words.tabs.map((x) => x.id)];
  }
}

/** A task apart from its words: what it presses (and its wrong parts), the field it types into, or which answers are right. */
function taskShape(task: Task): string {
  const close = task.feedback.close ? ' +close' : '';
  if (task.do === 'tap')
    return `${[task.target].flat().join('|')}${task.wrong ? ` wrong:${Object.keys(task.wrong).sort().join('|')}` : ''}${task.hold ? ' hold' : ''}${close}`;
  if (task.do === 'type') return `${task.target}${task.typos ? '' : ' no typos'}${task.start === undefined ? '' : ' +start'}${close}`;
  return `${task.options.map((o) => (o.right ? 'right' : 'other')).join(' ')}${close}`;
}

/**
 * Steps for some devices only (`only:`, docs/LESSONS.md "One lesson, several devices"). The schema
 * already checks that `only:` names devices of `platforms:` and that every device keeps steps.
 * Here: such a step exists because that device's screen differs, so it shows it in a picture of
 * its own. Two steps for the same device that look alike are fine (a device may need more steps).
 */
function checkDevices(lesson: Lesson, add: Add) {
  const devices = lesson.platforms ?? [];
  const pictures = new Map<string, { n: number; only: readonly string[] }>();
  for (const [i, step] of lesson.steps.entries()) {
    const only = step.only;
    if (!only) continue;
    const at = `step ${i + 1}`;
    const picture = step.image?.src ?? step.video?.poster ?? step.video?.mp4 ?? step.video?.webm;
    if (!picture) {
      add(
        'error',
        'devices',
        at,
        `a step for ${only.join(', ')} only needs a picture or clip of its own: it is there because that device's screen differs`,
      );
    }
    if (devices.length > 0 && devices.every((d) => only.includes(d))) {
      add('warning', 'devices', at, `only: names every device of the lesson (${devices.join(', ')}): leave the line out`);
    }
    const twin = picture ? pictures.get(picture) : undefined;
    if (picture && twin && [...twin.only].sort().join() !== [...only].sort().join()) {
      add(
        'warning',
        'devices',
        at,
        `shows the same picture as step ${twin.n} (public/${picture}), which is for ${twin.only.join(', ')}: each device's step shows that device's screen`,
      );
    }
    if (picture && !twin) pictures.set(picture, { n: i + 1, only });
  }
  checkControls(lesson, add);
}

/**
 * "The address bar at the top", "Back, the arrow at the top left": true on some phones and browsers
 * only. A step written once per device (`only:`) may say it, and so may a lesson for computers
 * only; anywhere else (a step for every device, the short version, the task of a Try it screen) the
 * text says what the control looks like, or points at the picture, or the step is written once per
 * device (a hint, rule `position`).
 */
function checkPositions(lesson: Lesson, practice: Practice | undefined, words: PositionWords, add: Add) {
  // A lesson for computers only: their browsers keep the address bar, the tabs and Back at the top.
  if (lesson.platforms && !lesson.platforms.some((p) => PHONES.includes(p))) return;
  const hint = (where: string, value: string | undefined) => {
    for (const s of value ? placedControls(value, words) : []) {
      add(
        'warning',
        'position',
        where,
        `"${clip(s)}" says where a control of the browser or phone is: that place differs between devices (Safari on an iPhone has the address bar and the tabs at the bottom, Android phones have their own Back key). Say what it looks like or point at the picture, or write the step once per device (docs/LESSONS.md#one-lesson-several-devices)`,
      );
    }
  };
  hint('summary', lesson.summary);
  for (const [i, line] of ((lesson as { short?: string[] }).short ?? []).entries()) hint(`short version, line ${i + 1}`, line);
  for (const [i, step] of lesson.steps.entries()) {
    if (step.only) continue;
    for (const key of ['title', 'text', 'tip', 'warning'] as const) hint(`step ${i + 1} › ${key}`, step[key]);
  }
  for (const t of triesOf(practice)) for (const [i, task] of t.tasks.entries()) hint(`practice › try › task ${i + 1} › ask`, task.ask);
}

/** What a step teaches that sits in another place on each device: its `control:`; a `comeBack:` step teaches the tabs. */
const taughtControl = (step: Step): string | undefined => step.control ?? (step.comeBack ? 'tabs' : undefined);

/**
 * A step that teaches a control of the browser or the phone (`control:`, or the come-back step of
 * lesson 0) says where it is and draws it: Chrome on Android has the tabs at the top right, Safari
 * on an iPhone at the bottom, a computer has a row of tabs. One picture is wrong on most devices, so
 * such a step comes once per device (`only:`), next to each other, and together they cover every
 * device the lesson lists (an error: a learner on the missing device gets no way to do it).
 */
function checkControls(lesson: Lesson, add: Add) {
  const devices = lesson.platforms ?? [];
  const steps = lesson.steps;
  for (let i = 0; i < steps.length; i++) {
    const control = taughtControl(steps[i]!);
    if (!control) continue;
    const at = `step ${i + 1}`;
    const what = `teaches ${control === 'address-bar' ? 'the address bar' : control === 'back' ? 'the way back' : 'the tabs'} (control: ${control})`;
    if (!devices.length || !steps[i]!.only) {
      add(
        'error',
        'devices',
        at,
        `${what}, which sits in another place on each device: ${devices.length ? '' : 'list the devices in platforms: and '}write this step once per device, with only: and a picture of that device (docs/LESSONS.md#one-lesson-several-devices)`,
      );
      continue;
    }
    // Its versions: the steps right after it for other devices that teach the same control.
    let end = i;
    while (end + 1 < steps.length && steps[end + 1]!.only && taughtControl(steps[end + 1]!) === control) end++;
    const covered = new Set(steps.slice(i, end + 1).flatMap((st) => st.only ?? []));
    const missing = devices.filter((d) => !covered.has(d));
    if (missing.length) {
      add(
        'error',
        'devices',
        at,
        `${what} on ${[...covered].join(', ')}, but not on ${missing.join(', ')}: add a version of this step for ${missing.join(', ')} right after it (only:, its own picture)`,
      );
    }
    i = end;
  }
}

/** File name of a media path: "media/lt/01-email/3.webp" → "3.webp". */
const fileName = (path: string | undefined) => path?.split('/').pop() ?? '';

/**
 * What a step is made of, apart from its words: its kind (do, read, spot: it decides the "I did it"
 * tick), the kind of media and its file names (without the language folder). The same in every
 * language, so a translator only translates text (docs/LESSONS.md, "Translation-ready checklist").
 */
export function stepShape(step: Step): { kind: string; media: string; notes: string; explain: string; devices: string; marks: string } {
  const v = step.video;
  const media = step.image
    ? `picture ${fileName(step.image.src)}`
    : v
      ? `video ${[v.mp4, v.webm, v.captions, v.poster].map(fileName).filter(Boolean).join(' + ')}`
      : 'no picture';
  const notes = [step.tip ? 'tip' : '', step.warning ? 'warning' : ''].filter(Boolean).join(' + ') || 'no tip or warning';
  const devices = step.only ? `only: [${step.only.join(', ')}]` : 'no only:';
  const marks =
    [
      step.away ? `away: ${step.away}` : '',
      step.open !== undefined ? 'open:' : '',
      step.comeBack ? 'comeBack: true' : '',
      step.control ? `control: ${step.control}` : '',
      step.detour ? `detour: ${step.detour.lesson}` : '',
      step.tabOf ? `tabOf: ${step.tabOf}` : '',
      step.browsers ? `browsers: ${Object.keys(step.browsers).join(', ')}` : '',
    ]
      .filter(Boolean)
      .join(' + ') || 'no away:, open:, comeBack: or control:';
  return { kind: step.kind, media, notes, explain: explainShape(step.explain), devices, marks };
}

/**
 * The lesson's place in the curriculum (docs/LESSONS.md, "Levels, tracks and skills"): its level,
 * AI stage, skills, devices and recipe. Ids, not words, so they are the same in every language.
 */
export function curriculumShape(
  lesson: Lesson,
): Record<'level' | 'ai-stage' | 'teaches' | 'uses' | 'platforms' | 'recipe' | 'practiceFirst', string> {
  const ids = (list: readonly string[] | undefined) => (list ? `[${list.join(', ')}]` : 'none');
  return {
    level: lesson.level,
    'ai-stage': lesson['ai-stage'] ?? 'none',
    teaches: ids(lesson.teaches),
    uses: ids(lesson.uses),
    platforms: ids(lesson.platforms),
    recipe: lesson.recipe ?? 'none',
    practiceFirst: lesson.practiceFirst ? 'true' : 'false',
  };
}

/**
 * The picture of an "Explain it simply" panel: a drawn scene (a shared file, so the whole path
 * counts) or a diagram of the kit (its layout and parts, which are the same in every language).
 */
function explainShape(e: Explain | undefined): string {
  if (!e) return 'no explanation';
  if (e.image) return `the explanation drawing ${e.image}`;
  const { diagram, parts, left, right, before, after, rows, layers } = e;
  return `the explanation diagram ${JSON.stringify({ diagram, parts, left, right, before, after, rows, layers })}`;
}

/**
 * Rules across languages for one lesson id: the source of a translation exists, every language
 * puts the lesson in the same place (level, AI stage, skills, devices), and every language has the
 * same steps (count, order, kinds, media file names, `only:`) as the reference language (the
 * default one when it has the lesson). A version with `draft: true` has no final steps yet and its
 * steps are not compared.
 */
export function checkAcrossLanguages(
  versions: { lang: string; lesson: Lesson; practice?: Practice }[],
  referenceLang?: string,
  /** The alphabet of a language (meta.letters in locales/<lang>.json), small letters. */
  letters: (lang: string) => string = () => '',
  /** The languages with a content/<lang>/ folder (left out: any). A fork may delete a source language. */
  languages?: string[],
): Issue[] {
  const issues: Issue[] = [];
  const byLang = new Map(versions.map((v) => [v.lang, v.lesson]));
  for (const { lang, lesson } of versions) {
    const from = lesson.translatedFrom;
    // A language deleted whole (a fork dropped it, docs/FORKING.md) leaves translations without a
    // source to compare: no error. A language that lacks only this lesson is a mistake.
    if (from && !byLang.has(from.lang) && (!languages || languages.includes(from.lang))) {
      issues.push({
        rule: 'translation',
        level: 'error',
        where: `${lang}`,
        message: `translatedFrom.lang is "${from.lang}", but content/${from.lang}/lessons/${lesson.id}/ does not exist`,
      });
    }
    if (from && from.lang === lang) {
      issues.push({ rule: 'translation', level: 'error', where: `${lang}`, message: 'translatedFrom.lang names its own language' });
    }
  }
  const orders = new Set(versions.map((v) => v.lesson.order));
  if (orders.size > 1) {
    issues.push({
      rule: 'order',
      level: 'warning',
      where: 'all languages',
      message: `order differs between languages (${versions.map((v) => `${v.lang}: ${v.lesson.order}`).join(', ')})`,
    });
  }

  // "Explain it simply" on the lesson's first page: every language has it, with the same drawing
  // (a draft lesson shows its first page too, so drafts are compared as well).
  const first = versions.find((v) => v.lang === referenceLang) ?? versions[0];
  for (const { lang, lesson } of versions) {
    if (!first || lang === first.lang) continue;
    const mine = explainShape(lesson.explain);
    const theirs = explainShape(first.lesson.explain);
    if (mine !== theirs) {
      issues.push({
        rule: 'structure',
        level: 'error',
        where: lang,
        message: `the lesson has ${mine}, but ${first.lang} has ${theirs}: every language keeps explain: with the same drawing and translates alt and lines`,
      });
    }
  }

  // A screen that holds a secret (sensitive:) holds it in every language: "Stuck?" offers a person
  // there, never a screenshot for an AI app (src/lib/stuck.ts).
  for (const { lang, lesson } of versions) {
    if (!first || lang === first.lang) continue;
    const marks = (l: Lesson) =>
      [
        l.sensitive === undefined ? 'none' : `lesson ${l.sensitive}`,
        ...l.steps.map((s, i) => (s.sensitive === undefined ? '' : `step ${i + 1} ${s.sensitive}`)),
      ]
        .filter(Boolean)
        .join(', ');
    if (marks(lesson) !== marks(first.lesson)) {
      issues.push({
        rule: 'structure',
        level: 'error',
        where: lang,
        message: `sensitive: ${marks(lesson)}, but ${first.lang} has ${marks(first.lesson)}: a screen that holds a secret holds it in every language`,
      });
    }
  }

  // The short version's "Open …" key (open:): every language has it, or none does (the address on
  // the key may differ: lt.wikipedia.org, www.wikipedia.org).
  for (const { lang, lesson } of versions) {
    if (!first || lang === first.lang) continue;
    const has = (l: Lesson) => (l.open !== undefined ? 'open: (the key under the short version)' : 'no open:');
    if (has(lesson) !== has(first.lesson)) {
      issues.push({
        rule: 'structure',
        level: 'error',
        where: lang,
        message: `the lesson has ${has(lesson)}, but ${first.lang} has ${has(first.lesson)}: every language keeps the short version's key (docs/LESSONS.md#doing-it-on-the-same-device)`,
      });
    }
  }

  // A translation rewrites the facts of one country: each country place of its source (country:)
  // is checked by the translator (countryChecked:, which new-locale leaves out of a copy), and one
  // it still has word for word was copied, not adapted (a fork's es copy of the en template).
  for (const { lang, lesson } of versions) {
    const from = lesson.translatedFrom?.lang;
    const source = from && from !== lang ? versions.find((v) => v.lang === from)?.lesson : undefined;
    if (!source) continue;
    const checked = new Set(lesson.countryChecked ?? []);
    for (const [place, about] of Object.entries(source.country ?? {})) {
      if (!checked.has(place)) {
        issues.push({
          rule: 'country',
          level: 'error',
          where: lang,
          message: `${place} holds a fact of one country in ${from} (${about}): rewrite it for this site's country, or in general words, then add "${place}" to countryChecked: (docs/LESSONS.md#country-facts)`,
        });
      }
      const mine = placeText(lesson, place)?.trim();
      if (!mine || mine !== placeText(source, place)?.trim()) continue;
      issues.push({
        rule: 'country',
        level: 'error',
        where: lang,
        message: `${place} is word for word the one of ${from} (${about}): a fact of one country, so write the one for this site's country`,
      });
    }
  }

  // The short version is read alone: a screen word copied from another language's version
  // ("**Settings**") gets this language's word in brackets next to it, as the steps do.
  for (const { lang, lesson } of versions) {
    // Its own letters: those of its alphabet beyond the a to z of the English template (ą, č, ė …;
    // every letter of an alphabet that is not Latin). English itself has none, so it is not asked.
    const own = [...letters(lang)].filter((c) => !/[a-z]/.test(c)).join('');
    if (!own) continue;
    const theirs = new Set(versions.filter((v) => v.lang !== lang).flatMap((v) => boldNames(lessonStrings(v.lesson))));
    for (const [i, line] of lesson.short.entries()) {
      const bare = bareForeignNames(line, theirs, own);
      if (!bare.length) continue;
      issues.push({
        rule: 'translation',
        level: 'warning',
        where: lang,
        message: `short version, line ${i + 1}: ${bare.map((n) => `**${n}**`).join(', ')} as another language writes it, with nothing in ${lang} next to it: write the ${lang} word, then the screen word in brackets, as the steps do: <your word> (**${bare[0]}**)`,
      });
    }
    // The learner's own words come first, the other language's screen word in brackets after
    // them: "nustatymai (**Settings**)", never "**Settings** (nustatymai)".
    for (const [where, text] of placesOf(lesson)) {
      for (const { name, gloss } of foreignFirst(text, theirs, own)) {
        issues.push({
          rule: 'translation',
          level: 'error',
          where: lang,
          message: `${where}: **${name}** (${gloss}) puts another language's screen word first: write the ${lang} words, then the screen word in brackets: ${gloss} (**${name}**)`,
        });
      }
    }
  }

  // Level, AI stage, skills, devices and recipe: the same in every language (drafts too: they sit in the lists).
  for (const { lang, lesson } of versions) {
    if (!first || lang === first.lang) continue;
    const mine = curriculumShape(lesson);
    const theirs = curriculumShape(first.lesson);
    for (const key of Object.keys(mine) as (keyof typeof mine)[]) {
      if (mine[key] === theirs[key]) continue;
      issues.push({
        rule: 'structure',
        level: 'error',
        where: lang,
        message: `${key}: ${mine[key]}, but ${first.lang} has ${theirs[key]}: level, ai-stage, teaches, uses, platforms, recipe and practiceFirst are the same in every language`,
      });
    }
  }

  // "Try it" and "Check yourself": the same screen, tasks and questions in every language; only words differ.
  for (const v of versions) {
    if (!first || v.lang === first.lang) continue;
    const mine = practiceShape(v.practice);
    const theirs = practiceShape(first.practice);
    if (mine === theirs) continue;
    issues.push({
      rule: 'structure',
      level: 'error',
      where: v.lang,
      message: `practice.yaml differs from ${first.lang}'s: ${diffShape(mine, theirs)}. Every language keeps the same screen, ids, tasks and answers, and translates the words`,
    });
  }

  // Same structure in every language.
  const written = versions.filter((v) => !v.lesson.draft);
  const ref = written.find((v) => v.lang === referenceLang) ?? written[0];
  for (const { lang, lesson } of written) {
    if (!ref || lang === ref.lang) continue;
    const add = (level: Level, message: string) => issues.push({ rule: 'structure', level, where: lang, message });
    const same = 'every language keeps the same steps, in the same order, with the same media file names';
    if (lesson.steps.length !== ref.lesson.steps.length) {
      add('error', `${lesson.steps.length} steps, but ${ref.lang} has ${ref.lesson.steps.length}: ${same}`);
      continue;
    }
    if ((lesson.needs ?? '') !== (ref.lesson.needs ?? '')) {
      add('error', `needs: "${lesson.needs ?? ''}", but ${ref.lang} has "${ref.lesson.needs ?? ''}": keep this line as it is`);
    }
    for (const [i, step] of lesson.steps.entries()) {
      const mine = stepShape(step);
      const theirs = stepShape(ref.lesson.steps[i] as Step);
      if (mine.media !== theirs.media) {
        add('error', `step ${i + 1} has ${mine.media}, but ${ref.lang} has ${theirs.media}: ${same} (only the language folder differs)`);
      }
      if (mine.kind !== theirs.kind) {
        add('error', `step ${i + 1} has kind: ${mine.kind}, but ${ref.lang} has kind: ${theirs.kind}: keep this line as it is`);
      }
      if (mine.devices !== theirs.devices) {
        add('error', `step ${i + 1} has ${mine.devices}, but ${ref.lang} has ${theirs.devices}: keep this line as it is`);
      }
      if (mine.marks !== theirs.marks) {
        add('error', `step ${i + 1} has ${mine.marks}, but ${ref.lang} has ${theirs.marks}: keep these lines as they are`);
      }
      if (mine.explain !== theirs.explain) {
        add(
          'error',
          `step ${i + 1} has ${mine.explain}, but ${ref.lang} has ${theirs.explain}: every language keeps explain: with the same drawing and translates alt and lines`,
        );
      }
      if (mine.notes !== theirs.notes) {
        // A warning stands only where a step can cost money, an account or a code (docs/LESSONS.md): one lost is an error.
        const lost = Boolean(step.warning) !== Boolean((ref.lesson.steps[i] as Step).warning);
        add(
          lost ? 'error' : 'warning',
          `step ${i + 1} has ${mine.notes}, but ${ref.lang} has ${theirs.notes}: translate tips and warnings, do not add or drop them`,
        );
      }
    }
    for (const n of driftedSteps(lesson, ref.lesson)) {
      issues.push({
        rule: 'drift',
        level: 'warning',
        where: lang,
        message: `step ${n.step} is ${Math.abs(n.percent)}% ${n.percent > 0 ? 'longer' : 'shorter'} than in ${ref.lang}, measured against the other steps of this lesson in these two languages: did a sentence get lost, or added, in one of them?`,
      });
    }
  }
  return issues;
}

/**
 * Translations drift: one language gets a sentence cut or added and the other does not. Languages
 * differ in length (Lithuanian says in about 30% fewer words what English says), so a step is
 * compared with the lesson's own ratio between the two languages (the median over its steps), in
 * letters (steadier than words between languages), tips and warnings included, the places of
 * country facts left out (they differ on purpose). A step more than DRIFT.ratio longer or shorter
 * than that ratio, by at least DRIFT.minLetters (about a sentence), is a hint.
 */
export const DRIFT = { ratio: 1.25, minLetters: 60 };

const letters = (text: string | undefined) => countLetters(text);
/** The letters of a text: a function declaration, so the rules above can use it too (TextBudget). */
function countLetters(text: string | undefined): number {
  return text?.match(/\p{L}/gu)?.length ?? 0;
}

/** A step's letters, without the places its lesson lists under country:. */
function stepLetters(lesson: Lesson, n: number): number {
  const step = lesson.steps[n - 1];
  if (!step) return 0;
  const mine = (field: 'tip' | 'warning') => (lesson.country?.[`step ${n} ${field}`] ? 0 : letters(step[field]));
  return letters(step.text) + mine('tip') + mine('warning');
}

/** Steps (1-based) whose length drifted from the reference lesson's, with the gap in %. */
export function driftedSteps(mine: Lesson, theirs: Lesson): { step: number; percent: number }[] {
  const pairs = mine.steps.map((_, i) => ({ step: i + 1, mine: stepLetters(mine, i + 1), theirs: stepLetters(theirs, i + 1) }));
  const judged = pairs.filter((p) => p.mine > 0 && p.theirs > 0);
  if (judged.length < 3) return [];
  const ratios = judged.map((p) => p.mine / p.theirs).sort((a, b) => a - b);
  const mid = ratios.length >> 1;
  const at = (i: number) => ratios[i] ?? 1;
  const median = ratios.length % 2 ? at(mid) : (at(mid - 1) + at(mid)) / 2;
  return judged
    .filter((p) => Math.abs(p.mine - p.theirs * median) >= DRIFT.minLetters)
    .map((p) => ({ step: p.step, gap: p.mine / p.theirs / median }))
    .filter((p) => p.gap > DRIFT.ratio || p.gap < 1 / DRIFT.ratio)
    .map((p) => ({ step: p.step, percent: Math.round((p.gap - 1) * 100) }));
}

/** The texts learners read in a lesson, each with where it is ("short version, line 2", "step 4"). */
function placesOf(l: Lesson): [string, string][] {
  const out: [string, string][] = [
    ['title', l.title],
    ['summary', l.summary],
  ];
  for (const [i, line] of l.short.entries()) out.push([`short version, line ${i + 1}`, line]);
  for (const [i, line] of (l.explain?.lines ?? []).entries()) out.push([`explanation, line ${i + 1}`, line]);
  for (const [i, s] of l.steps.entries()) {
    for (const [key, text] of [
      ['', s.text],
      [' tip', s.tip],
      [' warning', s.warning],
    ] as const)
      if (text) out.push([`step ${i + 1}${key}`, text]);
  }
  return out;
}

/**
 * Screen words of another language put before the learner's own words: "**Saved memories**
 * (išsaugoti prisiminimai)". A name in **bold** as `theirs` writes it, with none of the letters only
 * this language has (`own`), and words in brackets right after it (not a number "(2)", not a bold
 * name). The order this language reads in is its own words first: "išsaugoti prisiminimai
 * (**Saved memories**)".
 */
export function foreignFirst(text: string, theirs: Set<string>, own: string): { name: string; gloss: string }[] {
  const mine = new Set([...own.toLowerCase()]);
  const out: { name: string; gloss: string }[] = [];
  for (const m of text.matchAll(/\*\*([^*]+?)\*\*[ \u00a0]*\(([^()]*)\)/g)) {
    const [, name = '', gloss = ''] = m;
    if (!theirs.has(name) || /[.?!:]$/.test(name) || /^\S+\.\S+$/.test(name)) continue;
    if ((name.match(/\p{L}/gu) ?? []).length < 2 || [...name.toLowerCase()].some((c) => mine.has(c))) continue;
    if (!/\p{L}/u.test(gloss) || gloss.includes('**')) continue;
    out.push({ name, gloss: gloss.trim() });
  }
  return out;
}

/** Names in **bold** in these texts. */
const boldNames = (texts: string[]) => texts.flatMap((t) => [...t.matchAll(/\*\*(.+?)\*\*/g)].map((m) => m[1] ?? ''));

/** The texts learners read in a lesson: title, summary, short version, explanation, steps. */
function lessonStrings(l: Lesson): string[] {
  const steps = l.steps.flatMap((s) => [s.title, s.text, s.tip ?? '', s.warning ?? '']);
  return [l.title, l.summary, ...l.short, ...(l.explain?.lines ?? []), ...steps];
}

/**
 * Screen words of another language in a line, left bare: in **bold** as `theirs` writes them, with
 * none of the letters only this language has (`own`), and no brackets next to them
 * ("(**Settings**)", "**Settings** (…)"). Addresses, symbols and words to type (ending in . ? ! :)
 * are left out.
 */
export function bareForeignNames(line: string, theirs: Set<string>, own: string): string[] {
  const mine = new Set([...own.toLowerCase()]);
  const out: string[] = [];
  for (const m of line.matchAll(/\*\*(.+?)\*\*/g)) {
    const name = m[1] ?? '';
    if (!theirs.has(name) || /[.?!:]$/.test(name) || /^\S+\.\S+$/.test(name)) continue;
    if ((name.match(/\p{L}/gu) ?? []).length < 2 || [...name.toLowerCase()].some((c) => mine.has(c))) continue;
    const start = m.index ?? 0;
    if (/\(\s*$/.test(line.slice(0, start)) || /^\s*\(/.test(line.slice(start + m[0].length))) continue;
    if (!out.includes(name)) out.push(name);
  }
  return out;
}

/** The first part where two shapes differ: "task 2: … here, … there". */
function diffShape(mine: string, theirs: string): string {
  const a = mine.split('; ');
  const b = theirs.split('; ');
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i] !== b[i]) return `"${a[i] ?? 'nothing'}" here, "${b[i] ?? 'nothing'}" there`;
  }
  return 'they differ';
}

/** For a draft or review lesson errors are reminders: they block publishing, not the build. */
export function forStatus(issues: Issue[], status: Lesson['status']): Issue[] {
  return status === 'published' ? issues : issues.map((i) => ({ ...i, level: 'warning' as const }));
}

/** One line per issue: "error  lt/01-email  step 3 › image  public/… does not exist [media-missing]" */
export function formatIssue(issue: Issue, lesson: string): string {
  return `${issue.level === 'error' ? 'error  ' : 'warning'}  ${lesson}  ${issue.where}: ${issue.message} [${issue.rule}]`;
}

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const clip = (s: string) => (s.length > 70 ? `${s.slice(0, 67)}…` : s);
