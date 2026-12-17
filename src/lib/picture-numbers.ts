/**
 * The numbers on the marks of each screenshot (a badge "1" next to a field), written by the capture
 * tool to capture/picture-numbers.json when it saves the picture (capture/lib/session.ts). A
 * drawing's numbers are read from the drawing itself (src/lib/lesson-check.ts › drawingNumbers).
 * The lesson checks compare them with the "(1)" in the step text (docs/LESSONS.md, "Numbers in
 * pictures"). A picture that is not in the file has no numbers.
 */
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
