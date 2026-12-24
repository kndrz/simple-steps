import { describe, expect, it } from 'vitest';
import { namedSmallCopies, smallCopyOf } from '../../scripts/lib/small-pictures.mjs';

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
});
