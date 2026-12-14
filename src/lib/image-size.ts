/**
 * Width and height of a picture file, read at build time. Pages give them to <img>, so the
 * text and the keys below a picture do not jump when it loads.
 * Knows SVG, PNG, WebP, JPEG and AVIF; anything else gives undefined (the page still works).
 */
import { closeSync, openSync, readFileSync, readSync } from 'node:fs';

export interface ImageSize {
  width: number;
  height: number;
}

export function imageSize(file: string): ImageSize | undefined {
  try {
    if (/\.svg$/i.test(file)) return svgSize(readFileSync(file, 'utf8'));
    const head = readHead(file, 256 * 1024);
    return pngSize(head) ?? webpSize(head) ?? jpegSize(head) ?? avifSize(head);
  } catch {
    return undefined;
  }
}

function readHead(file: string, bytes: number): Buffer {
  const fd = openSync(file, 'r');
  try {
    const buffer = Buffer.alloc(bytes);
    return buffer.subarray(0, readSync(fd, buffer, 0, bytes, 0));
  } finally {
    closeSync(fd);
  }
}

const whole = (size: ImageSize | undefined) =>
  size && size.width > 0 && size.height > 0 ? { width: Math.round(size.width), height: Math.round(size.height) } : undefined;

export function svgSize(text: string): ImageSize | undefined {
  const tag = text.match(/<svg\b[^>]*>/i)?.[0];
  if (!tag) return undefined;
  const box = tag.match(/\bviewBox\s*=\s*["']\s*[-\d.e]+[\s,]+[-\d.e]+[\s,]+([\d.e]+)[\s,]+([\d.e]+)\s*["']/i);
  if (box) return whole({ width: Number(box[1]), height: Number(box[2]) });
  const attr = (name: string) => Number(tag.match(new RegExp(`\\b${name}\\s*=\\s*["']([\\d.]+)(px)?["']`, 'i'))?.[1]);
  return whole({ width: attr('width'), height: attr('height') });
}

function pngSize(b: Buffer): ImageSize | undefined {
  if (b.length < 24 || b.readUInt32BE(0) !== 0x89504e47) return undefined;
  return whole({ width: b.readUInt32BE(16), height: b.readUInt32BE(20) });
}

function webpSize(b: Buffer): ImageSize | undefined {
  if (b.length < 30 || b.toString('latin1', 0, 4) !== 'RIFF' || b.toString('latin1', 8, 12) !== 'WEBP') return undefined;
  const kind = b.toString('latin1', 12, 16);
  if (kind === 'VP8X') return whole({ width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) });
  if (kind === 'VP8 ') return whole({ width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff });
  if (kind === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return whole({ width: 1 + (bits & 0x3fff), height: 1 + ((bits >>> 14) & 0x3fff) });
  }
  return undefined;
}

function jpegSize(b: Buffer): ImageSize | undefined {
  if (b.length < 4 || b[0] !== 0xff || b[1] !== 0xd8) return undefined;
  let at = 2;
  while (at + 9 < b.length) {
    if (b[at] !== 0xff) return undefined;
    const marker = b[at + 1] ?? 0;
    const isFrame = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isFrame) return whole({ width: b.readUInt16BE(at + 7), height: b.readUInt16BE(at + 5) });
    at += 2 + b.readUInt16BE(at + 2);
  }
  return undefined;
}

function avifSize(b: Buffer): ImageSize | undefined {
  if (b.toString('latin1', 4, 8) !== 'ftyp') return undefined;
  const at = b.indexOf('ispe', 0, 'latin1');
  if (at < 0 || at + 16 > b.length) return undefined;
  return whole({ width: b.readUInt32BE(at + 8), height: b.readUInt32BE(at + 12) });
}
