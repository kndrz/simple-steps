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
/** Room for an unsafe edge: the edge's own --safe-* or, on a side, the gutter that includes it. */
const keeps = (value: string, side: string) => value.includes(`var(--safe-${side})`) || value.includes(`var(--gutter-${side})`);

/** Splits a value at its top-level spaces: "calc(a + b) 0" → ["calc(a + b)", "0"]. */
function words(value: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let word = '';
  for (const ch of value.trim()) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (/\s/.test(ch) && depth === 0) {
      if (word) out.push(word);
      word = '';
    } else word += ch;
  }
  if (word) out.push(word);
  return out;
}

/** What a rule sets one side to: its offset (top, inset) or its padding (padding, padding-block, …). */
function sideValues(body: string, side: (typeof SIDES)[number], family: 'offset' | 'padding') {
  const axis = side === 'top' || side === 'bottom' ? 'block' : 'inline';
  const first = side === 'top' || side === 'left';
  const four = { top: 0, right: 1, bottom: 2, left: 3 }[side];
  const props =
    family === 'offset' ? [side, 'inset'] : ['padding', `padding-${side}`, `padding-${axis}`, `padding-${axis}-${first ? 'start' : 'end'}`];
  const found: { prop: string; value: string }[] = [];
  for (const decl of body.split(';')) {
    const at = decl.indexOf(':');
    const prop = decl.slice(0, at).trim();
    if (at < 0 || !props.includes(prop)) continue;
    const w = words(decl.slice(at + 1));
    let value = w.join(' ');
    if (prop === 'padding' || prop === 'inset') value = [w[0], w[1] ?? w[0], w[2] ?? w[0], w[3] ?? w[1] ?? w[0]][four] ?? '';
    else if (prop === `padding-${axis}`) value = (first ? w[0] : (w[1] ?? w[0])) ?? '';
    found.push({ prop, value });
  }
  return found;
}

const stuck = rules.filter((r) => /position\s*:\s*(fixed|sticky)/.test(r.body));
/**
 * Parts stuck to the top of a sheet, not of the screen: the sheet itself stops under the clock (its
 * max-height: at the bottom of a phone the clock's room, in the middle of a wider screen that room
 * above and below; "the dialogs" below), so their top needs no room of its own. A sheet's bottom is
 * the screen's on a phone, so a part stuck there keeps the home bar's room (.explain-close). The
 * "Stuck?" sheet's key back to the step (live review 2026-12-24, F4): tests/e2e/safe-area.spec.ts
 * measures it under a faked clock, on phones and on a tablet.
 */
const SHEET_TOP = ['.help-close'];

describe('safe areas (viewport-fit=cover)', () => {
  it('the viewport asks for the whole screen, so the checks below apply', () => {
    // Dropping cover? Then iOS keeps the page out of the unsafe areas itself: update docs/DESIGN.md › Safe areas.
    expect(viewport).toContain('viewport-fit=cover');
  });

  it('the parser finds the parts stuck to the screen', () => {
    expect(stuck.map((r) => r.selector)).toEqual(expect.arrayContaining(['.player-nav', '.player-media', ...SHEET_TOP]));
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
      if (side === 'top' && SHEET_TOP.includes(rule.selector)) continue;
      // The side's own room: in its offset (top: calc(1rem + var(--safe-top))) or in its padding (a bar at the bottom).
      expect(rule.body, `${rule.selector} is stuck at ${side}`).toContain(`var(--safe-${side})`);
    }
  });

  it('a rule that sets a side again keeps its safe room (a short screen, a phone layout)', () => {
    const problems: string[] = [];
    for (const side of SIDES) {
      for (const family of ['offset', 'padding'] as const) {
        const values = (r: Rule) => sideValues(r.body, side, family);
        // Selectors with safe room on this side somewhere: every other rule that sets the side keeps it.
        const safe = new Set(rules.filter((r) => values(r).some((v) => keeps(v.value, side))).map((r) => r.selector));
        for (const r of rules.filter((x) => safe.has(x.selector))) {
          for (const v of values(r)) {
            if (v.value !== '0' && !keeps(v.value, side))
              problems.push(`${r.file} ${r.selector} { ${v.prop}: ${v.value} } drops --safe-${side}`);
          }
        }
      }
    }
    expect(problems).toEqual([]);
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
    // Every height a sheet may take keeps the clock's room (the parts pinned to its top count on it).
    const heights = rules.filter((r) => r.selector === '.sheet' && /max-height\s*:/.test(r.body));
    expect(heights.length).toBeGreaterThan(1);
    for (const r of heights)
      for (const decl of r.body.split(';').filter((d) => /^\s*max-height\s*:/.test(d))) expect(decl, r.file).toContain('var(--safe-top)');
  });

  it('the gutters make room for a notch held sideways', () => {
    for (const selector of ['main', '.site-header', '.site-footer-inner', '.player-bar', '.sheet-inner']) {
      const body = rules.find((r) => r.selector === selector && /padding/.test(r.body))?.body ?? '';
      expect(body, selector).toMatch(/var\(--gutter-right\)[^;]*var\(--gutter-left\)/);
    }
  });
});
