import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { makeSmallCopies, namedSmallCopies, smallCopyOf } from '../../scripts/lib/small-pictures.mjs';

/** A 1x1 transparent PNG. */
const PNG_1X1 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';

describe('small picture copies', () => {
  it('maps a copy to its original and width', () => {
    expect(smallCopyOf('media/lt/00-how-to-use/1-800w.webp')).toEqual({ source: 'media/lt/00-how-to-use/1.webp', width: 800 });
    expect(smallCopyOf('media/lt/00-how-to-use/1.webp')).toBeNull();
    expect(smallCopyOf('media/shared/x-800w.svg')).toBeNull();
  });

  it('finds the copies a page names in srcset, base path removed', () => {
    const html =
      '<img src="/sub/media/a/1.webp" srcset="/sub/media/a/1-800w.webp 800w, /sub/media/a/1.webp 1200w" sizes="100vw"><img srcset="/sub/media/b/2-800w.png 800w">';
    expect([...namedSmallCopies(html, '/sub/')]).toEqual(['media/a/1-800w.webp', 'media/b/2-800w.png']);
  });

  it('copies a licence file beside the copy of a third-party picture', async () => {
    const dist = mkdtempSync(join(tmpdir(), 'small-pictures-'));
    mkdirSync(join(dist, 'third-party/lt/x'), { recursive: true });
    writeFileSync(join(dist, 'third-party/lt/x/1.png'), Buffer.from(PNG_1X1, 'base64'));
    writeFileSync(join(dist, 'third-party/lt/x/1.png.license'), 'SPDX-FileCopyrightText: test\n');
    writeFileSync(join(dist, 'index.html'), '<img src="/third-party/lt/x/1.png" srcset="/third-party/lt/x/1-800w.png 800w">');
    const { made } = await makeSmallCopies(dist, '/');
    expect(made).toBe(1);
    expect(existsSync(join(dist, 'third-party/lt/x/1-800w.png'))).toBe(true);
    expect(readFileSync(join(dist, 'third-party/lt/x/1-800w.png.license'), 'utf8')).toContain('SPDX');
    rmSync(dist, { recursive: true, force: true });
  });
});
