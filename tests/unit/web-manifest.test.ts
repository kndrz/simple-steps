import { describe, expect, it } from 'vitest';
import { loadConfig } from '../../src/lib/config';
import { localeHref } from '../../src/lib/urls';
import { GET, getStaticPaths } from '../../src/pages/[manifest].webmanifest';
import { SITE_ICONS, drawIcon } from '../../src/lib/site-icons';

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

  it.each(config.locales)('%s: the site name from site.config.yaml, opening that language’s home in the browser', async (lang) => {
    const { type, body } = await manifestOf(lang);
    expect(type).toBe('application/manifest+json');
    expect(body.name).toBe(config.siteName[lang]);
    expect(body.short_name).toBe(config.siteName[lang]);
    expect(body.start_url).toBe(localeHref(lang));
    expect(body.scope).toBe(config.basePath);
    expect(body.lang).toBe(lang);
    // No app window with storage of its own: the learner's ticked steps stay in their browser.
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
