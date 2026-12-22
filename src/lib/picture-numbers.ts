/**
 * The numbers on the marks of each screenshot (a badge "1" next to a field), written by the capture
 * tool to capture/picture-numbers.json when it saves the picture (capture/lib/session.ts). A
 * drawing's numbers are read from the drawing itself (src/lib/lesson-check.ts › drawingNumbers).
 * The lesson checks compare them with the "(1)" in the step text (docs/LESSONS.md, "Numbers in
 * pictures"). A picture that is not in the file has no numbers.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const NUMBERS_FILE = 'capture/picture-numbers.json';

export interface NumbersFile {
  about: string;
  /** Path under public/ → the numbers on its marks, smallest first. */
  pictures: Record<string, number[]>;
}

export const NUMBERS_ABOUT =
  'The numbers on the marks of each screenshot, by its path under public/. Written by the capture tool (capture/lib/session.ts); a picture made by hand gets its line by hand. Not listed: no numbers.';

export function readNumbers(root = '.'): NumbersFile {
  const file = join(root, NUMBERS_FILE);
  if (!existsSync(file)) return { about: NUMBERS_ABOUT, pictures: {} };
  const data = JSON.parse(readFileSync(file, 'utf8')) as Partial<NumbersFile>;
  return { about: NUMBERS_ABOUT, pictures: data.pictures ?? {} };
}

/** A reader for the lesson checks: the numbers on the marks of a screenshot under public/. */
export function pictureNumbers(root = '.'): (publicPath: string) => number[] {
  const { pictures } = readNumbers(root);
  return (publicPath) => pictures[publicPath] ?? [];
}

/**
 * A reader for the lesson checks (rule `mark-on`, src/lib/picture-checks.ts): how many marks a
 * picture under public/ has in capture/picture-marks.json (src/lib/picture-marks.ts, found by the
 * first 16 hex digits of its sha256); null when it is not listed there (a new or changed picture:
 * npm run marks), undefined when the file is missing (rule media reports that).
 */
export function pictureMarkCount(root = '.'): (publicPath: string) => number | null | undefined {
  const file = join(root, 'capture/picture-marks.json');
  const pictures: Record<string, { marks: unknown[] }> = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).pictures : {};
  return (publicPath) => {
    const path = join(root, 'public', publicPath);
    if (!existsSync(path)) return undefined;
    const id = createHash('sha256').update(readFileSync(path)).digest('hex').slice(0, 16);
    return pictures[id]?.marks.length ?? null;
  };
}
