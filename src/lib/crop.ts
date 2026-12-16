/**
 * The part of a step picture a phone shows (docs/DESIGN.md, "Lesson player": pictures on a phone).
 * A screenshot is 1200 pixels wide; on a phone it shrinks to about a third and its words become
 * 6-8 pixels tall. When the picture has marks (rings, arrows, numbers: docs/CAPTURE.md), a phone
 * shows a window around them instead, bigger; the zoom key still shows the whole picture.
 *
 * Marks come from capture/picture-marks.json (scripts/picture-marks.mjs finds them in the pixels).
 * Pure: used by the build (src/lib/picture-marks.ts), the phone's fitting (src/scripts/fit.ts) and
 * the unit tests.
 */

/** x, y, width, height in pixels of the picture file. */
export type MarkBox = readonly [number, number, number, number];

export interface Crop {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Room around the marks, as a share of the picture's width (24px of 1200): their outlines (an
 * arrow's head is wider than the box the marks file gives it) and a little of what is around.
 */
export const PAD = 0.02;
/** The window is never narrower than this share of the picture (some of what is around stays). */
const MIN_SHARE = 0.45;
/** A window wider than this share is hardly bigger than the whole picture: show it whole. */
const MAX_SHARE = 0.85;

/**
 * What a window must hold: the box around all the marks, with room around it (PAD), inside the
 * picture. Null without marks.
 */
export function keepFor(size: { width: number; height: number }, marks: readonly MarkBox[]): Crop | null {
  const { width: W, height: H } = size;
  if (!marks.length || W <= 0 || H <= 0) return null;
  const pad = PAD * W;
  const x0 = Math.max(0, Math.min(...marks.map((m) => m[0])) - pad);
  const y0 = Math.max(0, Math.min(...marks.map((m) => m[1])) - pad);
  const x1 = Math.min(W, Math.max(...marks.map((m) => m[0] + m[2])) + pad);
  const y1 = Math.min(H, Math.max(...marks.map((m) => m[1] + m[3])) + pad);
  return { x: Math.floor(x0), y: Math.floor(y0), width: Math.ceil(x1) - Math.floor(x0), height: Math.ceil(y1) - Math.floor(y0) };
}

/**
 * The window of a given shape (`aspect` = width / height) around `keep`: as small as it can be while
 * it holds all of `keep` and at least MIN_SHARE of the picture's width, centred on `keep` and moved
 * back inside the picture where it would stick out. Only when the shape asks for more than the
 * picture has (a very wide box) is it wider or taller than the picture; the picture then sits in its
 * middle. The phone's box decides the shape (src/scripts/fit.ts), so the window fills the box.
 */
export function windowAround(size: { width: number; height: number }, keep: Crop, aspect: number): Crop {
  const { width: W, height: H } = size;
  const width = Math.max(keep.width, keep.height * aspect, Math.min(MIN_SHARE * W, H * aspect));
  const height = width / aspect;
  const place = (len: number, room: number, start: number, kept: number) =>
    len <= room ? Math.min(Math.max(start + kept / 2 - len / 2, 0), room - len) : (room - len) / 2;
  return {
    x: Math.round(place(width, W, keep.x, keep.width)),
    y: Math.round(place(height, H, keep.y, keep.height)),
    width: Math.round(width),
    height: Math.round(height),
  };
}

/**
 * The window around all the marks, with the same shape as the picture (what a phone shows without
 * JavaScript, and the start for src/scripts/fit.ts), or null: no marks, or the marks spread over
 * nearly the whole picture.
 */
export function cropFor(size: { width: number; height: number }, marks: readonly MarkBox[]): Crop | null {
  const keep = keepFor(size, marks);
  if (!keep) return null;
  const crop = windowAround(size, keep, size.width / size.height);
  return crop.width > MAX_SHARE * size.width ? null : crop;
}
