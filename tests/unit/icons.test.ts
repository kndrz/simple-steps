/** The page's icon sprite (src/lib/icons.ts): the same classes and shapes as Lucide's own component. */
import { describe, expect, it } from 'vitest';
import { cardIcons, iconClass, iconId, iconShapes, PROGRESS_ICONS } from '../../src/lib/icons';
import { GROUP_ICONS } from '../../src/lib/schema';

describe('icon sprite', () => {
  it("gives an icon Lucide's classes, its other names included, then the page's", () => {
    expect(iconClass('clock', 'icon')).toBe('lucide lucide-clock icon');
    expect(iconClass('circle-check', 'icon')).toBe('lucide lucide-circle-check lucide-check-circle-2 icon');
  });

  it('draws the shapes of the installed Lucide icon', () => {
    expect(iconShapes('clock')).toBe('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>');
    expect(iconId('clock')).toBe('icon-clock');
  });

  it('can draw every icon a card or a progress row asks for', () => {
    for (const name of new Set([...cardIcons(true), ...PROGRESS_ICONS])) expect(iconShapes(name)).toMatch(/^</);
    expect(cardIcons(true)).toEqual(expect.arrayContaining([...GROUP_ICONS]));
  });

  it('refuses a name that is not an icon name', () => {
    expect(() => iconShapes('../x')).toThrow(/not an icon name/);
  });
});
