/**
 * Lesson orders across open pull requests (scripts/lessons-orders.ts): the parts that need no
 * network. The command itself reads the open pull requests with the GitHub CLI.
 */
import { describe, expect, it } from 'vitest';
import { clashes, freeNear, merged, type OrderEntry, orderInPatch } from '../../scripts/lessons-orders';

const e = (lesson: string, order: number, where = 'here', lang = 'lt'): OrderEntry => ({ lang, lesson, order, where });

describe('lessons:orders', () => {
  it('reads the order a patch sets, and nothing from a patch that leaves it alone', () => {
    expect(orderInPatch('@@ -1,3 +1,3 @@\n id: 50-silent-mode\n-order: 118\n+order: 111\n group: device')).toBe(111);
    expect(orderInPatch('+---\n+id: 62-calendar\n+order: 113\n')).toBe(113);
    expect(orderInPatch('+order: 290   # after lesson 60\n')).toBe(290);
    expect(orderInPatch(' order: 118\n-title: Old\n+title: New')).toBeUndefined();
    expect(orderInPatch(undefined)).toBeUndefined();
    // "order" inside a step's text is not the lesson's order.
    expect(orderInPatch('+    text: Put them in order: 1, 2\n')).toBeUndefined();
  });

  it("a pull request's order replaces the lesson's order here", () => {
    const all = merged([e('49-screen-lock', 118), e('50-silent-mode', 118)], [e('50-silent-mode', 111, '#215')]);
    expect(clashes(all)).toEqual([]);
    expect(all).toContainEqual(e('50-silent-mode', 111, '#215'));
  });

  it('names a clash with a lesson here and one between two pull requests, per language', () => {
    const here = [e('43-block-number', 112), e('43-block-number', 112, 'here', 'en')];
    const prs = [e('59-call-sound', 112, '#196'), e('50-silent-mode', 113, '#215'), e('62-calendar', 113, '#200')];
    const found = clashes(merged(here, prs));
    expect(found.map((c) => `${c.lang} ${c.order} ${c.entries.map((x) => x.lesson).join('+')}`)).toEqual([
      'lt 112 43-block-number+59-call-sound',
      'lt 113 50-silent-mode+62-calendar',
    ]);
  });

  it('two pull requests that give one lesson two numbers clash too (the last merged wins)', () => {
    const found = clashes(merged([e('50-silent-mode', 118)], [e('50-silent-mode', 111, '#215'), e('50-silent-mode', 113, '#9')]));
    expect(found).toHaveLength(1);
    expect(found[0]?.entries.map((x) => x.where)).toEqual(['#215', '#9']);
  });

  it('suggests the nearest free numbers in that language, lower first on a tie', () => {
    const all = [e('a', 110), e('b', 112), e('c', 113), e('d', 114), e('x', 111, 'here', 'en')];
    expect(freeNear(all, 'lt', 112)).toEqual([111, 109, 115]);
    expect(freeNear(all, 'lt', 1, 2)).toEqual([2, 3]);
  });
});
