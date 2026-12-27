/**
 * Lucide icons drawn once per page (src/components/IconSprite.astro) and used many times
 * (src/components/Icon.astro): a list of 99 lessons repeats the same few icons on every card, and
 * printing each drawing in full made the list pages several times heavier than their text.
 *
 * A page that draws `<Icon>` names the icons in `<Base icons={...}>`; the layout prints each one
 * once as a `<symbol>`. check-dist fails on a `<use href="#…">` without its symbol on the page.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { GROUP_ICONS } from './schema';

export type IconNode = [string, Record<string, string>][];
export interface LucideIcon {
  name: string;
  node: IconNode;
  aliases: string[];
}

const cache = new Map<string, LucideIcon>();

/**
 * A Lucide icon's shapes and other names, read from the installed @lucide/astro (the same pinned
 * version the site's keys use). Only the plain shapes Lucide draws with are let through.
 */
export function lucideIcon(name: string): LucideIcon {
  const cached = cache.get(name);
  if (cached) return cached;
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error(`"${name}" is not an icon name`);
  const file = join(process.cwd(), 'node_modules', '@lucide', 'astro', 'src', 'icons', `${name}.ts`);
  const source = readFileSync(file, 'utf8');
  const data = source.match(/const iconData: LucideIconData = (\{.*\});/)?.[1];
  if (!data) throw new Error(`cannot read the shapes of the icon "${name}" (${file})`);
  const { node, aliases = [] } = JSON.parse(data) as { node: IconNode; aliases?: string[] };
  for (const [tag, attrs] of node) {
    if (!['path', 'circle', 'rect', 'line', 'ellipse', 'polyline', 'polygon'].includes(tag)) {
      throw new Error(`the icon "${name}" has a <${tag}>`);
    }
    for (const [k, v] of Object.entries(attrs)) {
      if (!/^[a-z][a-z0-9-]*$/.test(k) || /[<>"&]/.test(v)) throw new Error(`the icon "${name}" has an unexpected attribute ${k}`);
    }
  }
  const icon = { name, node, aliases: aliases.filter((a) => /^[a-z0-9-]+$/.test(a)) };
  cache.set(name, icon);
  return icon;
}

/** The id of an icon's `<symbol>` on the page. */
export const iconId = (name: string) => `icon-${name}`;

/** The classes Lucide's own component gives the icon, then the page's: `lucide lucide-clock icon`. */
export function iconClass(name: string, extra?: string): string {
  const { aliases } = lucideIcon(name);
  const all = ['lucide', `lucide-${name}`, ...aliases.map((a) => `lucide-${a}`), ...(extra ?? '').split(/\s+/)];
  return [...new Set(all.filter(Boolean))].join(' ');
}

/** The shapes of an icon as SVG text, for its `<symbol>`. */
export function iconShapes(name: string): string {
  return lucideIcon(name)
    .node.map(
      ([tag, attrs]) =>
        `<${tag} ${Object.entries(attrs)
          .map(([k, v]) => `${k}="${v}"`)
          .join(' ')}/>`,
    )
    .join('');
}

/** Every icon a lesson card (LessonCard.astro) may draw; with `tracks`, the track pictures too. */
export function cardIcons(tracks = false): string[] {
  const own = ['clock', 'footprints', 'chart-no-axes-column-increasing', 'monitor-smartphone', 'circle-check'];
  return tracks ? [...own, ...GROUP_ICONS] : own;
}

/** The state icons of a row on the progress page (progress.astro): CSS shows one. */
export const PROGRESS_ICONS = ['circle-check', 'flag', 'footprints', 'circle-question-mark', 'circle-dashed'];
