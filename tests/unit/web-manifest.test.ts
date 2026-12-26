import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { loadConfig } from '../../src/lib/config';
import { GET, getStaticPaths } from '../../src/pages/[manifest].webmanifest';
import { SITE_ICONS, canDrawIcons, drawIcon, lightPaper, shareImageOf } from '../../src/lib/site-icons';

const config = loadConfig();

async function manifestOf(lang: string) {
  // The endpoint reads only params.
  const res = await GET({ params: { manifest: `site-${lang}` } } as never);
  return { type: res.headers.get('Content-Type'), body: JSON.parse(await res.text()) };
}

describe('web app manifest (a Home screen icon, lesson 52)', () => {
  it('has one per language', async () => {
    const paths = await getStaticPaths({} as never);
    expect(paths.map((p) => p.params.manifest)).toEqual(config.locales.map((l) => `site-${l}`));
  });

  it.each(config.locales)('%s: the site name from site.config.yaml, opening the page that was added, in the browser', async (lang) => {
    const { type, body } = await manifestOf(lang);
    expect(type).toBe('application/manifest+json');
    expect(body.name).toBe(config.siteName[lang]);
    expect(body.short_name).toBe(config.siteName[lang]);
    // No start_url: the icon opens the page that was added (lesson 52 goes on from there).
    expect(body.start_url).toBeUndefined();
    expect(body.id).toBeUndefined();
    expect(body.scope).toBe(config.basePath);
    expect(body.lang).toBe(lang);
    // On Android no app window with storage of its own: the learner's ticked steps stay in the browser.
    expect(body.display).toBe('browser');
    // Only this site's own files (manifest-src 'self', no third-party requests).
    for (const icon of body.icons) expect(icon.src.startsWith(config.basePath)).toBe(true);
  });
});

describe('Home screen icons drawn from the logo', () => {
  it.each(Object.entries(SITE_ICONS))('%s is a %d px PNG', async (name, size) => {
    const png = Buffer.from(await drawIcon(name as keyof typeof SITE_ICONS));
    expect(png.subarray(1, 4).toString()).toBe('PNG');
    expect(png.readUInt32BE(16)).toBe(size);
    expect(png.readUInt32BE(20)).toBe(size);
  });
});

describe('the share picture (site-icons › drawShare)', () => {
  it("stands on the page's light paper colour, read from the stylesheets", () => {
    const css = readFileSync('src/styles/radix.css', 'utf8');
    const sand2 = css.match(/--sand-2:\s*(#[0-9a-f]+);/i)?.[1];
    expect(sand2).toBeTruthy();
    expect(lightPaper()).toBe(sand2); // tokens.css: --paper: var(--sand-2)
  });
});

describe('the share picture named on pages (site-icons › shareImageOf)', () => {
  it('names the drawn picture by default, a fork its own file, and stops on a missing one', () => {
    expect(shareImageOf('')).toBe(canDrawIcons() ? '/share.png' : '');
    expect(shareImageOf('/favicon.svg')).toBe('/favicon.svg');
    expect(() => shareImageOf('/no-such-share.png')).toThrow(/shareImage: public\/no-such-share\.png does not exist/);
  });
});
