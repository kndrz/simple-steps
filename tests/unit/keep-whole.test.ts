/**
 * A short name or address joined by a hyphen or a dot stays on one line when it fits
 * (src/lib/markdown.ts › keepWhole; walkthrough round 10: "„Smart- / ID“", "bankas- / lt.example").
 */
import { describe, expect, it } from 'vitest';
import { keepWhole } from '../../src/lib/markdown';

describe('keepWhole', () => {
  it('wraps a hyphenated name and an address, not plain words or numbers', () => {
    expect(keepWhole('Atverkite „Smart-ID“ programėlę')).toBe('Atverkite <span class="whole">„Smart-ID“</span> programėlę');
    expect(keepWhole('puslapis bankas-lt.example')).toBe('puslapis <span class="whole">bankas-lt.example</span>');
    // A line never ends after a dot inside a word: an address or a company's name stays as written.
    expect(keepWhole('Go to chatgpt.com now')).toBe('Go to chatgpt.com now');
    expect(keepWhole('Hosting Ejemplo S.L.')).toBe('Hosting Ejemplo S.L.');
    expect(keepWhole('Open &quot;Smart-ID&quot;.')).toBe('Open <span class="whole">&quot;Smart-ID&quot;.</span>');
    expect(keepWhole('Kaina 25.50 eurų')).toBe('Kaina 25.50 eurų');
    expect(keepWhole('Just words. Then more.')).toBe('Just words. Then more.');
  });
  it('leaves entities alone and lets a very long joined word break as any long word', () => {
    expect(keepWhole('Tom &amp; Jerry &#39;x&#39;')).toBe('Tom &amp; Jerry &#39;x&#39;');
    const long = 'a-very-long-joined-word-that-goes-on';
    expect(keepWhole(long)).toBe(long);
  });
});
