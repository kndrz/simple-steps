/**
 * The site's icon as PNG pictures (src/pages/[icon].png.ts), drawn at build time from the logo,
 * public/favicon.svg, so a fork's own logo gives its own Home screen icons with nothing more to do.
 *
 * The drawing uses sharp, which Astro already installs for its own pictures (no new dependency,
 * as scripts/lib/small-pictures.mjs). Where it could not be installed there are no PNG icons: the
 * pages then name none, and phones fall back to the SVG logo or a letter tile. The site still works.
 */
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

/**
 * - apple-touch-icon: the icon an iPhone or iPad puts on its Home screen (180×180). iOS shows no
 *   transparency (the corners would turn black), so it stands on white; iOS rounds the corners.
 * - icon-192, icon-512: the web app manifest's icons, for Chrome on Android, which takes no SVG there.
 */
export const SITE_ICONS = { 'apple-touch-icon': 180, 'icon-192': 192, 'icon-512': 512 } as const;
export type SiteIcon = keyof typeof SITE_ICONS;

type Sharp = typeof import('sharp').default;

function loadSharp(): Sharp | null {
  try {
    return createRequire(import.meta.url)('sharp') as Sharp;
  } catch {
    return null;
  }
}

/** Whether this build can draw the PNG icons. */
export const canDrawIcons = (): boolean => loadSharp() !== null;

/** One icon as a PNG file. */
export async function drawIcon(name: SiteIcon): Promise<ArrayBuffer> {
  const sharp = loadSharp();
  if (!sharp) throw new Error('sharp is not installed');
  const size = SITE_ICONS[name];
  // Rendered sharp: the SVG is 64 units wide, so draw it at a density that gives at least the size.
  let picture = sharp(readFileSync(join(process.cwd(), 'public', 'favicon.svg')), { density: Math.ceil((72 * size) / 64) * 2 }).resize(
    size,
    size,
  );
  if (name === 'apple-touch-icon') picture = picture.flatten({ background: '#ffffff' });
  const png = await picture.png().toBuffer();
  return png.buffer.slice(png.byteOffset, png.byteOffset + png.byteLength) as ArrayBuffer;
}

/** The size of the drawn share picture (Open Graph's usual 1.91 : 1). */
export const SHARE_SIZE = { width: 1200, height: 630 } as const;

/**
 * The page's paper colour in light mode, as the stylesheets give it: the first (light) value of
 * --paper, following var() through src/styles/tokens.css and radix.css, so a fork that changes its
 * colours gets its share picture on its own paper. White when it can't be read.
 */
export function lightPaper(): string {
  const css = ['tokens.css', 'radix.css'].map((f) => readFileSync(join(process.cwd(), 'src', 'styles', f), 'utf8')).join('\n');
  const first = (name: string) => css.match(new RegExp(`${name}\\s*:\\s*([^;]+);`))?.[1]?.trim();
  let value = first('--paper');
  for (let hops = 0; value?.startsWith('var(') && hops < 5; hops++) value = first(value.slice(4, -1).trim());
  return value && /^#[0-9a-f]{3,8}$/i.test(value) ? value : '#ffffff';
}

/**
 * The picture a shared link shows (src/pages/share.png.ts), when site.config.yaml names none of its
 * own (`shareImage`): the logo, 400 px, in the middle of the page's paper colour (--paper, light).
 */
export async function drawShare(): Promise<ArrayBuffer> {
  const sharp = loadSharp();
  if (!sharp) throw new Error('sharp is not installed');
  const logoSize = 400;
  const logo = await sharp(readFileSync(join(process.cwd(), 'public', 'favicon.svg')), { density: Math.ceil((72 * logoSize) / 64) * 2 })
    .resize(logoSize, logoSize)
    .png()
    .toBuffer();
  const png = await sharp({ create: { ...SHARE_SIZE, channels: 3, background: lightPaper() } })
    .composite([{ input: logo, gravity: 'centre' }])
    .png()
    .toBuffer();
  return png.buffer.slice(png.byteOffset, png.byteOffset + png.byteLength) as ArrayBuffer;
}

let checkedShare: string | undefined;
/**
 * The picture a shared link names (Base.astro, og:image): site.config.yaml's own (`shareImage`, a file in
 * public/: the build stops when it is missing, checked once per build), else the one drawn from the logo,
 * or none where sharp is missing.
 */
export function shareImageOf(own: string): string {
  if (own && checkedShare !== own) {
    if (!existsSync(join(process.cwd(), 'public', own))) throw new Error(`site.config.yaml › shareImage: public${own} does not exist`);
    checkedShare = own;
  }
  return own || (canDrawIcons() ? '/share.png' : '');
}
