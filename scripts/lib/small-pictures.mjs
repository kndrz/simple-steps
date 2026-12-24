/**
 * Smaller copies of big step pictures, made at build time. A phone shows a step picture about
 * 360 to 420 px wide, so even at 2x it never needs more than about 800 px, while the files are
 * captured at 1200 px. src/components/Figure.astro names a copy in `srcset` (`1.webp` →
 * `1-800w.webp`); this writes every copy a built page names and that does not exist yet, so
 * nothing in public/ changes and new pictures need no extra step.
 *
 * The resizing uses sharp, which Astro already installs for its own pictures (no new dependency).
 * Where it could not be installed, the copy is the original file: the page still works.
 * A `.license` file beside the original is copied beside the copy too.
 */

/** sharp, or null where it is not installed. Loaded with require: Vite's runner is closed by then. */
function loadSharp() {
  try {
    return createRequire(import.meta.url)('sharp');
  } catch {
    return null;
  }
}
import { copyFileSync, existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { walk } from './scan.mjs';

/** `media/lt/x/1-800w.webp` → { source: 'media/lt/x/1.webp', width: 800 }, or null. */
export function smallCopyOf(path) {
  const m = path.match(/^(.*)-(\d+)w\.(webp|png|jpe?g)$/i);
  return m ? { source: `${m[1]}.${m[3]}`, width: Number(m[2]) } : null;
}

/** Paths (relative to the site root, base path removed) of every copy named in a `srcset`. */
export function namedSmallCopies(html, base) {
  const out = new Set();
  for (const [, set] of html.matchAll(/\ssrcset="([^"]+)"/g)) {
    for (const entry of set.split(',')) {
      const url = entry.trim().split(/\s+/)[0];
      const rel = url.startsWith(base) ? url.slice(base.length) : url.replace(/^\//, '');
      if (smallCopyOf(rel)) out.add(rel);
    }
  }
  return out;
}

/** Write the copies the built pages name, same format as the original: { made, resized }. */
export async function makeSmallCopies(dist, base) {
  const wanted = new Set();
  for (const file of walk(dist).filter((f) => f.endsWith('.html'))) {
    for (const rel of namedSmallCopies(readFileSync(join(dist, file), 'utf8'), base)) wanted.add(rel);
  }
  const todo = [...wanted].filter((rel) => !existsSync(join(dist, rel)));
  if (!todo.length) return { made: 0, resized: true };
  const sharp = loadSharp();
  for (const rel of todo) {
    const { source, width } = smallCopyOf(rel);
    const from = join(dist, source);
    if (!existsSync(from)) throw new Error(`small-pictures: ${rel} is named, but ${source} is missing`);
    // A third-party screenshot's licence travels with every copy of it.
    if (existsSync(`${from}.license`)) copyFileSync(`${from}.license`, `${join(dist, rel)}.license`);
    if (!sharp) {
      copyFileSync(from, join(dist, rel));
      continue;
    }
    const image = sharp(from).resize({ width, withoutEnlargement: true });
    const ext = rel.split('.').pop().toLowerCase();
    if (ext === 'webp') image.webp({ quality: 82, effort: 6 });
    else if (ext === 'png') image.png({ compressionLevel: 9, palette: false });
    else image.jpeg({ quality: 82, mozjpeg: true });
    await image.toFile(join(dist, rel));
  }
  return { made: todo.length, resized: Boolean(sharp) };
}
