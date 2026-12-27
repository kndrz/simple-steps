/** lesson: and page: links in content become real links with the base path and language. */
import { describe, expect, it } from 'vitest';
import { resolveContentLink } from '../../src/lib/links';
import { emailWords } from '../../src/lib/email-copy';
import { createMarkdown } from '../../src/lib/markdown';

const href = (...parts: (string | number)[]) => `/pasos/${parts.join('/')}/`;
const md = createMarkdown(
  '(opens in a new tab)',
  emailWords((key) => key),
  (target) => resolveContentLink(target, 'es', href),
);

describe('content links', () => {
  it('normalizes step numbers and resolves titled, angle-bracket and reference links', () => {
    const html = md.parse('[a](lesson:02-save-progress "Practice") [b](<lesson:03-x/04>) [c][page]\n\n[page]: page:privacy', {
      async: false,
    });
    expect(html).toContain('<a href="/pasos/es/lessons/02-save-progress/" title="Practice">a</a>');
    expect(html).toContain('<a href="/pasos/es/lessons/03-x/4/">b</a>');
    expect(html).toContain('<a href="/pasos/es/privacy/">c</a>');
  });

  it('leaves other links and code alone', () => {
    for (const target of ['https://example.org', 'mailto:a@b.c']) expect(resolveContentLink(target, 'es', href)).toBeUndefined();
    expect(md.parseInline('`[a](lesson:01-a)`')).toBe('<code>[a](lesson:01-a)</code>');
  });

  it("tab: opens one of the site's own screens in a new tab, so the lesson keeps its own (review clear-r2, lesson 2)", () => {
    const html = md.parse('Press [**My progress**](tab:progress).', { async: false });
    expect(html).toContain('<a href="/pasos/es/progress/" target="_blank" rel="noopener"><strong>My progress</strong><svg');
    expect(html).toContain('(opens in a new tab)');
    expect(html).not.toContain('title=');
    expect(md.parse('[a](page:privacy)', { async: false })).not.toContain('target=');
  });
});
