/**
 * A web app manifest per language (site-lt.webmanifest, site-en.webmanifest, …): when a learner
 * adds the site to the Home screen (lesson 52), the icon carries the site's name in their language
 * and the site's own icon (src/lib/site-icons.ts). Everything comes from site.config.yaml.
 *
 * No start_url (nor id): the icon opens the page that was added, as lesson 52 promises (its
 * practice adds a step page and goes on from there); a start_url would send every icon home.
 *
 * display "browser": on Android the icon opens the site in the browser like any link, with the
 * learner's ticked steps there, and Chrome does not offer to "install" it as an app, so lesson 52's
 * steps stay one way (menu, Add to Home screen, Add). An iPhone (iOS 26) opens it as a web app with
 * storage of its own unless the learner switches off "Open as Web App" on the Add screen.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { loadConfig } from '../lib/config';
import { makeT } from '../lib/i18n';
import { canDrawIcons } from '../lib/site-icons';
import { asset } from '../lib/urls';

export const getStaticPaths: GetStaticPaths = () => loadConfig().locales.map((lang) => ({ params: { manifest: `site-${lang}` } }));

export const GET: APIRoute = ({ params }) => {
  const config = loadConfig();
  const lang = String(params.manifest).replace(/^site-/, '');
  const name = config.siteName[lang] ?? config.siteName[config.defaultLocale];
  const manifest = {
    name,
    short_name: name,
    lang,
    dir: makeT(lang)('meta.dir'),
    scope: config.basePath,
    display: 'browser',
    // --paper of the light theme, as the theme-color <meta> of every page (src/layouts/Base.astro).
    background_color: '#f9f9f8',
    theme_color: '#f9f9f8',
    icons: [
      ...(canDrawIcons()
        ? [
            { src: asset('icon-192.png'), sizes: '192x192', type: 'image/png' },
            { src: asset('icon-512.png'), sizes: '512x512', type: 'image/png' },
          ]
        : []),
      { src: asset('favicon.svg'), sizes: 'any', type: 'image/svg+xml' },
    ],
  };
  return new Response(`${JSON.stringify(manifest, null, 2)}\n`, { headers: { 'Content-Type': 'application/manifest+json' } });
};
