/** lesson: and page: links in content become real links with the base path and language. */
import { describe, expect, it } from 'vitest';
import { reachable, resolveContentLinks } from '../../src/lib/links';
import { emailWords } from '../../src/lib/email-copy';
import { createMarkdown } from '../../src/lib/markdown';

const href = (...parts: (string | number)[]) => `/pasos/${parts.join('/')}/`;

describe('content links', () => {
  it('lessons, lesson steps and pages', () => {
    expect(resolveContentLinks('[a](lesson:02-save-progress) [b](lesson:03-x/4) [c](page:privacy)', 'es', href)).toBe(
      '[a](/pasos/es/lessons/02-save-progress/) [b](/pasos/es/lessons/03-x/4/) [c](/pasos/es/privacy/)',
    );
  });

  it('leaves other links alone', () => {
    const text = '[a](https://example.org) [b](mailto:a@b.c) lesson:01-a in plain text';
    expect(resolveContentLinks(text, 'es', href)).toBe(text);
  });

  it("tab: opens one of the site's own screens in a new tab, so the lesson keeps its own (review clear-r2, lesson 2)", () => {
    const md = resolveContentLinks('Press [**My progress**](tab:progress).', 'es', href);
    expect(md).toBe('Press [**My progress**](/pasos/es/progress/ "site:new-tab").');
    const html = createMarkdown(
      '(opens in a new tab)',
      emailWords((key) => key),
    ).parse(md, { async: false });
    expect(html).toContain('<a href="/pasos/es/progress/" target="_blank" rel="noopener"><strong>My progress</strong><svg');
    expect(html).toContain('(opens in a new tab)');
    expect(html).not.toContain('title=');
    // A plain page: link stays in this tab.
    expect(
      createMarkdown(
        'x',
        emailWords((key) => key),
      ).parse(resolveContentLinks('[a](page:privacy)', 'es', href), { async: false }),
    ).not.toContain('target=');
  });
});

describe('reachable', () => {
  // A fork's lesson 07 still a draft in Spanish: only the English one is live, and /es/lessons/07-…/ shows it.
  const live = [
    { lang: 'en', slug: '07-family-message' },
    { lang: 'es', slug: '355-ai-sympathy' },
  ];
  it('finds a lesson live in another language the site shows (the page falls back to it)', () => {
    expect(reachable(live, '07-family-message')).toBe(true);
  });
  it('finds none that no language has', () => {
    expect(reachable(live, '99-nowhere')).toBe(false);
  });
});
