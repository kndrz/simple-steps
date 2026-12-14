/** lesson: and page: links in content become real links with the base path and language. */
import { describe, expect, it } from 'vitest';
import { resolveContentLinks } from '../../src/lib/links';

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
});
