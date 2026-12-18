/**
 * Where the marks are on a step picture, read at build time from capture/picture-marks.json
 * (written by scripts/picture-marks.mjs, docs/CAPTURE.md). Pictures are found by their content
 * (sha256), so a fork that copies or moves a picture keeps its marks. A picture that is not in the
 * file simply shows whole; tests/unit/picture-marks.test.ts makes sure every picture is in it.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { type Crop, cropFor, keepFor, type MarkBox } from './crop';

export const MARKS_FILE = 'capture/picture-marks.json';

export interface PictureMarks {
  /** Where it was first found (for people reading the file). */
  file: string;
  size: [number, number];
  marks: MarkBox[];
}

/** The id of a picture in the marks file: the first 16 hex digits of its sha256. */
export const pictureId = (bytes: Buffer): string => createHash('sha256').update(bytes).digest('hex').slice(0, 16);

let cache: Record<string, PictureMarks> | undefined;
export function allMarks(): Record<string, PictureMarks> {
  cache ??= existsSync(MARKS_FILE) ? JSON.parse(readFileSync(MARKS_FILE, 'utf8')).pictures : {};
  return cache ?? {};
}

/**
 * The window a phone shows of a picture file (public/<src>): `crop`, or null with `spread` when
 * the marks cover nearly the whole picture (it shows whole; the zoom key makes it bigger). `keep`
 * is what every window must hold (the marks with room around them): src/scripts/fit.ts reshapes
 * the window to the phone's box around it. `mark` is the size of its smallest mark (the longer side,
 * pixels of the file): fit.ts never makes the window so low that this mark shows under 24px.
 */
export function phoneCrop(file: string): { crop: Crop | null; keep: Crop | null; spread: boolean; mark?: number } {
  let entry: PictureMarks | undefined;
  try {
    entry = allMarks()[pictureId(readFileSync(file))];
  } catch {
    entry = undefined;
  }
  if (!entry) return { crop: null, keep: null, spread: false };
  const size = { width: entry.size[0], height: entry.size[1] };
  const crop = cropFor(size, entry.marks);
  const mark = entry.marks.length ? Math.min(...entry.marks.map(([, , w, h]) => Math.max(w, h))) : undefined;
  return { crop, keep: keepFor(size, entry.marks), spread: !crop && entry.marks.length > 0, mark };
}
