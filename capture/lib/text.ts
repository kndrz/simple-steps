/**
 * Text helpers for captures: pick a sentence out of a lesson step (content/<lang>/ is the
 * source of truth for captions) and write WebVTT. Pure functions, unit-tested.
 */

/** Markdown of a step text to plain text: no **bold**, no _italics_, no links, one line. */
export function plain(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/(^|\W)[*_]([^*_]+)[*_](?=\W|$)/g, '$1$2')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Sentences of a text, in order (Markdown kept). Paragraph breaks always end a sentence. */
export function sentences(markdown: string): string[] {
  return markdown
    .split(/\n\s*\n/)
    .flatMap((para) =>
      para
        .replace(/\s+/g, ' ')
        .trim()
        .split(/(?<=[.!?…])\s+(?=[^\s\p{Ll}])/u),
    )
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * The first sentence that names a button in bold (**Next**), as plain text. Lessons must use the
 * exact button word in bold (docs/TRANSLATING.md), so this survives rewrites of the copy.
 */
export function sentenceWith(markdown: string, buttonWord: string): string | undefined {
  const bold = `**${buttonWord}**`;
  const hit = sentences(markdown).find((s) => s.includes(bold));
  return hit && plain(hit);
}

/**
 * The example a step asks the learner to type: the first paragraph that is bold from start to end
 * (`**What can I cook from potatoes?**`), as plain text. Undefined when the step has none.
 */
export function exampleLine(markdown: string): string | undefined {
  for (const para of markdown.split(/\n\s*\n/)) {
    const m = para.trim().match(/^\*\*([^*]+)\*\*$/);
    if (m?.[1]) return m[1].replace(/\s+/g, ' ').trim();
  }
  return undefined;
}

export interface Cue {
  start: number; // seconds
  end: number;
  text: string;
}

/** 83.5 → "00:01:23.500" */
export function timestamp(seconds: number): string {
  const ms = Math.max(0, Math.round(seconds * 1000));
  const pad = (n: number, w = 2) => String(n).padStart(w, '0');
  return `${pad(Math.floor(ms / 3_600_000))}:${pad(Math.floor(ms / 60_000) % 60)}:${pad(Math.floor(ms / 1000) % 60)}.${pad(ms % 1000, 3)}`;
}

/** Break a caption into lines of at most `width` characters (words are never split). */
export function wrap(text: string, width = 42): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/).filter(Boolean)) {
    if (line && line.length + 1 + word.length > width) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  return lines;
}

/** A WebVTT file. Cues are wrapped into short lines; "-->" and "&<" are escaped. */
export function webvtt(cues: Cue[]): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/-->/g, '--&gt;');
  const body = cues
    .filter((c) => c.text.trim() && c.end > c.start)
    .map((c, i) => `${i + 1}\n${timestamp(c.start)} --> ${timestamp(c.end)}\n${wrap(esc(c.text)).join('\n')}`)
    .join('\n\n');
  return `WEBVTT\n\n${body}\n`;
}

/** Seconds a learner needs to read a caption (slow readers: ~12 characters a second, at least 3 s). */
export function readingTime(text: string): number {
  return Math.max(3, text.length / 12);
}
