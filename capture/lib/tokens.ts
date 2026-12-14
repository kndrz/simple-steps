/**
 * The light-theme colours of the design tokens (src/styles/tokens.css → radix.css), resolved to
 * values, so annotations look the same on our pages and on other companies' pages.
 */
import { readFileSync } from 'node:fs';

export interface Colors {
  marker: string;
  ink: string;
  paper: string;
  card: string;
  sunken: string;
  inkSoft: string;
}

function firstRootBlock(css: string): Map<string, string> {
  const block = css.match(/:root\s*\{([\s\S]*?)\n\}/)?.[1] ?? '';
  return new Map([...block.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1] ?? '', (m[2] ?? '').trim()]));
}

export function lightColors(dir = 'src/styles'): Colors {
  const radix = firstRootBlock(readFileSync(`${dir}/radix.css`, 'utf8'));
  const roles = firstRootBlock(readFileSync(`${dir}/tokens.css`, 'utf8'));
  const resolve = (name: string, depth = 0): string => {
    const v = roles.get(name) ?? radix.get(name);
    if (!v) throw new Error(`capture: colour token ${name} not found in ${dir}`);
    const ref = v.match(/^var\((--[\w-]+)\)$/)?.[1];
    return ref && depth < 5 ? resolve(ref, depth + 1) : v;
  };
  return {
    marker: resolve('--marker'),
    ink: resolve('--ink'),
    paper: resolve('--paper'),
    card: resolve('--card'),
    sunken: resolve('--sunken'),
    inkSoft: resolve('--ink-soft'),
  };
}
