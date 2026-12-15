/** Capture helpers: captions come from the lesson text (content/<lang>/ is the source of truth). */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { BROWSER_BAR, browserBarHtml, VIEWPORT } from '../../capture/lib/encode';
import { exampleLine, plain, readingTime, sentences, sentenceWith, timestamp, webvtt, wrap } from '../../capture/lib/text';
import { lightColors } from '../../capture/lib/tokens';

const text = 'At the bottom there are two keys.\n\nPress **Next** to go on. Press **Back** to read it again!';

describe('captions from step text', () => {
  it('splits sentences and paragraphs', () => {
    expect(sentences(text)).toEqual(['At the bottom there are two keys.', 'Press **Next** to go on.', 'Press **Back** to read it again!']);
  });

  it('finds the sentence that names a button in bold, as plain text', () => {
    expect(sentenceWith(text, 'Back')).toBe('Press Back to read it again!');
    expect(sentenceWith(text, 'Stuck?')).toBeUndefined();
  });

  it('keeps abbreviations with lower-case words together', () => {
    expect(sentences('Open the el. šio page. Then wait.')).toEqual(['Open the el. šio page.', 'Then wait.']);
  });

  it('strips Markdown', () => expect(plain('Press **Next** or [help](/x) _now_')).toBe('Press Next or help now'));
});

describe('WebVTT', () => {
  it('formats time stamps', () => {
    expect(timestamp(0)).toBe('00:00:00.000');
    expect(timestamp(83.5)).toBe('00:01:23.500');
  });

  it('wraps long captions into short lines', () => {
    for (const line of wrap('Press the button called Next when you want to go to the next step of the lesson.')) {
      expect(line.length).toBeLessThanOrEqual(42);
    }
  });

  it('writes numbered cues and escapes markup', () => {
    const vtt = webvtt([
      { start: 0.5, end: 4, text: 'Press Next.' },
      { start: 4, end: 4, text: 'empty, dropped' },
      { start: 4, end: 8, text: 'A <b> & --> c' },
    ]);
    expect(vtt).toBe(
      'WEBVTT\n\n1\n00:00:00.500 --> 00:00:04.000\nPress Next.\n\n2\n00:00:04.000 --> 00:00:08.000\nA &lt;b> &amp; --&gt; c\n',
    );
  });

  it('gives slow readers time', () => {
    expect(readingTime('Hi')).toBe(3);
    expect(readingTime('x'.repeat(120))).toBe(10);
  });
});

describe('annotation colours', () => {
  it('come from the design tokens (the marker is amber, ink is near-black)', () => {
    const c = lightColors();
    expect(c.marker).toMatch(/^#[0-9a-f]{6}$/i);
    expect(c.ink).toMatch(/^#[0-9a-f]{6}$/i);
    expect(c.marker).not.toBe(c.ink);
  });
});

describe('what a capture shows', () => {
  it('takes the example to type from the step text: the paragraph that is bold from end to end', () => {
    expect(exampleLine('Type your question.\n\n**How do I cook  rice?**\n\nThen press **Send**.')).toBe('How do I cook rice?');
    expect(exampleLine('Press **Send** and wait.')).toBeUndefined();
  });

  it('draws a plain browser bar with the address above the page, and nothing else in words', () => {
    const html = browserBarHtml(Buffer.from('x'), { address: 'claude.ai', lang: 'lt', colors: lightColors(), family: 'F' });
    expect(html).toContain('data-address');
    expect(html.replace(/<style[\s\S]*?<\/style>|<[^>]+>/g, '').trim()).toBe('claude.ai');
    expect(html).toContain('lang="lt"');
    expect(BROWSER_BAR).toBeLessThan(VIEWPORT.height / 6);
    // An address is escaped like any other text.
    expect(browserBarHtml(Buffer.from('x'), { address: '<b>', lang: 'en', colors: lightColors(), family: 'F' })).not.toContain('<b>');
  });

  it('refuses a picture without a mark, and keeps marks their size on a zoomed page', () => {
    const session = readFileSync('capture/lib/session.ts', 'utf8');
    expect(session).toMatch(/if \(!marks\.length && !browser\?\.mark && !unmarked\)\s+throw new Error/);
    expect(session).toContain('drawMarks(page, marks, this.colors, FONT, zoom)');
  });
});
