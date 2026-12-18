/**
 * iPhone safe areas (docs/DESIGN.md › Safe areas). Base.astro asks for the whole screen
 * (viewport-fit=cover), so the page itself must keep its parts out of the clock, a sideways notch and
 * the home bar. Chromium cannot draw a notch, so this reads the style sheets: every part stuck to an
 * edge of the screen (position: fixed or sticky) keeps out of that edge's unsafe area. The e2e test
 * (tests/e2e/safe-area.spec.ts) fakes the insets and measures.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const STYLES = 'src/styles';
const sheets = readdirSync(STYLES)
  .filter((f) => f.endsWith('.css'))
  .map((f) => ({ file: join(STYLES, f), css: readFileSync(join(STYLES, f), 'utf8') }));
const viewport = /<meta name="viewport" content="([^"]*)"/.exec(readFileSync('src/layouts/Base.astro', 'utf8'))?.[1] ?? '';

type Rule = { file: string; selector: string; body: string };

/** The innermost rules of a style sheet (those inside @media too), without comments. */
function rulesOf(file: string, css: string): Rule[] {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const rules: Rule[] = [];
  const stack: { selector: string; start: number; hasChild: boolean }[] = [];
  let from = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '{') {
      const head = text.slice(from, i);
      const selector = head.slice(head.lastIndexOf(';') + 1).trim();
      const parent = stack.at(-1);
      if (parent) parent.hasChild = true;
      stack.push({ selector, start: i + 1, hasChild: false });
      from = i + 1;
    } else if (text[i] === '}') {
      const open = stack.pop();
      if (open && !open.hasChild) rules.push({ file, selector: open.selector, body: text.slice(open.start, i) });
      from = i + 1;
    }
  }
  return rules;
}

const rules = sheets.flatMap(({ file, css }) => rulesOf(file, css));
const SIDES = ['top', 'right', 'bottom', 'left'] as const;
/** The sides a rule pins: top: …, bottom: …, inset: … (all four). */
const pinned = (body: string) => {
  if (/(^|[;\s])inset\s*:/.test(body)) return [...SIDES];
  return SIDES.filter((side) => new RegExp(`(^|[;\\s])${side}\\s*:`).test(body));
};
const stuck = rules.filter((r) => /position\s*:\s*(fixed|sticky)/.test(r.body));

describe('safe areas (viewport-fit=cover)', () => {
  it('the viewport asks for the whole screen, so the checks below apply', () => {
    // Dropping cover? Then iOS keeps the page out of the unsafe areas itself: update docs/DESIGN.md › Safe areas.
    expect(viewport).toContain('viewport-fit=cover');
  });

  it('the parser finds the parts stuck to the screen', () => {
    expect(stuck.map((r) => r.selector)).toEqual(expect.arrayContaining(['.player-nav', '.player-media']));
  });

  it('env(safe-area-inset-*) only in tokens.css (--safe-*), so a test can fake a notch', () => {
    const direct = sheets.filter(({ file, css }) => !file.endsWith('tokens.css') && css.includes('safe-area-inset')).map((s) => s.file);
    expect(direct).toEqual([]);
    const tokens = sheets.find((s) => s.file.endsWith('tokens.css'))?.css ?? '';
    for (const side of SIDES) expect(tokens).toContain(`--safe-${side}: env(safe-area-inset-${side}, 0px);`);
  });

  it.each(stuck.map((r) => [`${r.file} ${r.selector}`, r] as const))('%s keeps out of the unsafe edge it is stuck to', (_, rule) => {
    const sides = pinned(rule.body);
    expect(sides.length, 'a fixed or sticky part pins at least one side').toBeGreaterThan(0);
    for (const side of sides) {
      // The side's own room: in its offset (top: calc(1rem + var(--safe-top))) or in its padding (a bar at the bottom).
      expect(rule.body, `${rule.selector} is stuck at ${side}`).toContain(`var(--safe-${side})`);
    }
  });

  it('a later rule for a stuck part does not drop its safe padding', () => {
    for (const part of stuck) {
      const needs = pinned(part.body).filter((side) => !new RegExp(`(^|[;\\s])${side}\\s*:[^;]*var\\(--safe-${side}\\)`).test(part.body));
      for (const side of needs) {
        // The shorthand or the side's own padding sets that side again.
        const sets = new RegExp(`(^|[;\\s])padding(-${side}|-block)?\\s*:`);
        for (const other of rules.filter((r) => r.selector === part.selector && r !== part && sets.test(r.body))) {
          expect(other.body, `${other.file} ${other.selector} padding`).toContain(`var(--safe-${side})`);
        }
      }
    }
  });

  it('the dialogs (top layer, fixed to the screen) keep out of the clock and the home bar', () => {
    const body = (selector: string) =>
      rules
        .filter((r) => r.selector === selector)
        .map((r) => r.body)
        .join(';');
    expect(body('.zoom')).toContain('var(--safe-top)');
    expect(body('.zoom-bar')).toContain('var(--safe-bottom)');
    expect(body('.sheet')).toContain('var(--safe-top)');
    expect(body('.sheet-inner')).toContain('var(--safe-bottom)');
  });

  it('the gutters make room for a notch held sideways', () => {
    for (const selector of ['main', '.site-header', '.site-footer-inner', '.player-bar', '.sheet-inner']) {
      const body = rules.find((r) => r.selector === selector && /padding/.test(r.body))?.body ?? '';
      expect(body, selector).toMatch(/var\(--gutter-right\)[^;]*var\(--gutter-left\)/);
    }
  });
});
