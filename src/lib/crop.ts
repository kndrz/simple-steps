/**
 * The part of a step picture a phone shows (docs/DESIGN.md, "Lesson player": pictures on a phone).
 * A screenshot is 1200 pixels wide; on a phone it shrinks to about a third and its words become
 * 6-8 pixels tall. When the picture has marks (rings, arrows, numbers: docs/CAPTURE.md), a phone
 * shows a window around them instead, bigger; the zoom key still shows the whole picture.
 *
 * Marks come from capture/picture-marks.json (scripts/picture-marks.mjs finds them in the pixels).
 * Pure: used by the build (src/lib/picture-marks.ts) and the unit tests.
 */

/** x, y, width, height in pixels of the picture file. */
export type MarkBox = readonly [number, number, number, number];

export interface Crop {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Room around the marks, as a share of the picture's width. */
const PAD = 0.03;
/** The window is never narrower than this share of the picture (some of what is around stays). */
const MIN_SHARE = 0.45;
/** A window wider than this share is hardly bigger than the whole picture: show it whole. */
const MAX_SHARE = 0.85;

/**
 * The window around all the marks, with the same shape as the picture (so the page looks the
 * same with or without it), or null: no marks, or the marks spread over nearly the whole picture.
 */
export function cropFor(size: { width: number; height: number }, marks: readonly MarkBox[]): Crop | null {
  const { width: W, height: H } = size;
  if (!marks.length || W <= 0 || H <= 0) return null;
  const pad = PAD * W;
  const x0 = Math.max(0, Math.min(...marks.map((m) => m[0])) - pad);
  const y0 = Math.max(0, Math.min(...marks.map((m) => m[1])) - pad);
  const x1 = Math.min(W, Math.max(...marks.map((m) => m[0] + m[2])) + pad);
  const y1 = Math.min(H, Math.max(...marks.map((m) => m[1] + m[3])) + pad);
  const width = Math.max(x1 - x0, ((y1 - y0) * W) / H, MIN_SHARE * W);
  if (width > MAX_SHARE * W) return null;
  const height = (width * H) / W;
  // Centred on the marks, moved back inside the picture where it would stick out.
  const clamp = (v: number, max: number) => Math.min(Math.max(v, 0), max);
  const x = clamp((x0 + x1) / 2 - width / 2, W - width);
  const y = clamp((y0 + y1) / 2 - height / 2, H - height);
  return { x: Math.round(x), y: Math.round(y), width: Math.round(width), height: Math.round(height) };
}
