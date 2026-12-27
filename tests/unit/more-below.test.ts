import { afterEach, expect, it, vi } from 'vitest';
import { initMoreBelow } from '../../src/scripts/more-below';

afterEach(() => vi.unstubAllGlobals());

it.each([
  [768, '720px', 'words', true],
  [768, '720px', 'media', true],
  [1200, '500px 575px', 'media', false],
  [390, '350px', 'words', false],
] as const)('checks the visible area at %ipx (%s, %s)', (width, tracks, part, expected) => {
  const hidden = {
    getClientRects: () => [{}],
    getBoundingClientRect: () => ({ bottom: 740 }),
    closest: () => null,
    matches: () => false,
  };
  const player = {
    querySelectorAll: (selector: string) => (selector.includes('media') === (part === 'media') ? [hidden] : []),
  };
  const nav = {
    closest: () => player,
    getBoundingClientRect: () => ({ top: 700, bottom: 800 }),
    querySelector: () => null,
    hasAttribute: () => false,
    toggleAttribute: vi.fn(),
    removeAttribute: vi.fn(),
  };
  vi.stubGlobal('document', { querySelector: () => nav, addEventListener: vi.fn() });
  vi.stubGlobal('window', { innerWidth: width, innerHeight: 800, matchMedia: () => ({ matches: width < 640 }), addEventListener: vi.fn() });
  vi.stubGlobal('getComputedStyle', () => ({ gridTemplateColumns: tracks }));
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
    },
  );
  initMoreBelow();
  expect(nav.toggleAttribute.mock.calls.some(([, shown]) => shown)).toBe(expected);
});
