import { describe, expect, it } from 'vitest';
import { addFontPreloads, fontFaces, pageCodePoints, parseUnicodeRange } from '../../scripts/lib/font-preload.mjs';

const css = `@font-face{font-family:A;font-style:normal;src:url(/_astro/ext.woff2)format("woff2-variations");unicode-range:U+100-2BA,U+1E00-1E9F}
@font-face{font-family:A;font-style:normal;src:url(/_astro/latin.woff2)format("woff2-variations");unicode-range:U+??,U+2000-206F}
@font-face{font-family:A;font-style:italic;src:url(/_astro/it.woff2)format("woff2");unicode-range:U+??}`;
const page = (body: string) =>
  `<html><head><meta charset="utf-8"><link rel="stylesheet" href="/_astro/base.css"></head><body>${body}</body></html>`;

describe('font preloads', () => {
  it('reads unicode ranges, wildcards included', () => {
    expect(parseUnicodeRange('U+??, U+131, U+100-2BA')).toEqual([
      [0, 0xff],
      [0x131, 0x131],
      [0x100, 0x2ba],
    ]);
  });

  it('keeps upright woff2 faces only', () => {
    expect(fontFaces(css, '/_astro/base.css').map((f) => f.url)).toEqual(['/_astro/ext.woff2', '/_astro/latin.woff2']);
  });

  it('counts shown text, not scripts or tags', () => {
    const points = pageCodePoints('<script>ą</script><p title="č">a&#x17e;</p>');
    expect(points.has('a'.codePointAt(0) as number)).toBe(true);
    expect(points.has(0x17e)).toBe(true);
    expect(points.has('ą'.codePointAt(0) as number)).toBe(false);
  });

  it('preloads only the files the page text needs, before the stylesheet', () => {
    const en = addFontPreloads(page('<p>Hello</p>'), () => css);
    expect(en).toContain('<link rel="preload" as="font" type="font/woff2" href="/_astro/latin.woff2" crossorigin><link rel="stylesheet"');
    expect(en).not.toContain('ext.woff2');
    const lt = addFontPreloads(page('<p>Ačiū</p>'), () => css);
    expect(lt).toContain('href="/_astro/ext.woff2"');
    expect(lt).toContain('href="/_astro/latin.woff2"');
    expect(addFontPreloads(lt, () => css)).toBe(lt);
  });

  it('leaves a page without stylesheets or fonts alone', () => {
    expect(addFontPreloads('<p>x</p>', () => css)).toBe('<p>x</p>');
    expect(addFontPreloads(page('x'), () => 'p{color:red}')).toBe(page('x'));
  });
});
