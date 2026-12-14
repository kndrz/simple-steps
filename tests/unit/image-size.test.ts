import { mkdtempSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { imageSize, svgSize } from '../../src/lib/image-size';

const dir = mkdtempSync(join(tmpdir(), 'image-size-'));
const file = (name: string, bytes: Buffer) => {
  writeFileSync(join(dir, name), bytes);
  return join(dir, name);
};

describe('image size', () => {
  it('reads the viewBox of an SVG, or its width and height', () => {
    expect(svgSize('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect/></svg>')).toEqual({ width: 800, height: 600 });
    expect(svgSize('<?xml version="1.0"?><svg width="320px" height="200">')).toEqual({ width: 320, height: 200 });
    expect(svgSize('<svg>')).toBeUndefined();
  });

  it('reads PNG, JPEG, WebP and AVIF headers', () => {
    const png = Buffer.alloc(24);
    png.writeUInt32BE(0x89504e47, 0);
    png.writeUInt32BE(1200, 16);
    png.writeUInt32BE(900, 20);
    expect(imageSize(file('a.png', png))).toEqual({ width: 1200, height: 900 });

    // SOI, one APP0 segment of 16 bytes, then a baseline frame header 640 x 480
    const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 16, ...Array(14).fill(0), 0xff, 0xc0, 0, 17, 8, 0x01, 0xe0, 0x02, 0x80, 3, 0, 0]);
    expect(imageSize(file('a.jpg', jpeg))).toEqual({ width: 640, height: 480 });

    const webp = Buffer.alloc(30);
    webp.write('RIFF', 0, 'latin1');
    webp.write('WEBP', 8, 'latin1');
    webp.write('VP8X', 12, 'latin1');
    webp.writeUIntLE(1199, 24, 3);
    webp.writeUIntLE(799, 27, 3);
    expect(imageSize(file('a.webp', webp))).toEqual({ width: 1200, height: 800 });

    const avif = Buffer.alloc(64);
    avif.write('ftyp', 4, 'latin1');
    avif.write('ispe', 20, 'latin1');
    avif.writeUInt32BE(1024, 28);
    avif.writeUInt32BE(768, 32);
    expect(imageSize(file('a.avif', avif))).toEqual({ width: 1024, height: 768 });
  });

  it('gives undefined for a missing or unknown file instead of failing the build', () => {
    expect(imageSize(join(dir, 'missing.png'))).toBeUndefined();
    expect(imageSize(file('a.txt', Buffer.from('hello')))).toBeUndefined();
  });

  it('knows the size of every lesson 0 drawing', () => {
    const drawings = readdirSync('public/media/shared/how-to-use').filter((f) => f.endsWith('.svg'));
    expect(drawings.length).toBeGreaterThan(0);
    for (const f of drawings) expect(imageSize(`public/media/shared/how-to-use/${f}`), f).toBeTruthy();
  });
});
