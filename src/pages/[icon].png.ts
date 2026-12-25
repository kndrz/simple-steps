/**
 * /apple-touch-icon.png, /icon-192.png, /icon-512.png: the site's icon for a Home screen, drawn
 * from public/favicon.svg at build time (src/lib/site-icons.ts). None where sharp is missing.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { SITE_ICONS, type SiteIcon, canDrawIcons, drawIcon } from '../lib/site-icons';

export const getStaticPaths: GetStaticPaths = () => (canDrawIcons() ? Object.keys(SITE_ICONS).map((icon) => ({ params: { icon } })) : []);

export const GET: APIRoute = async ({ params }) =>
  new Response(await drawIcon(params.icon as SiteIcon), { headers: { 'Content-Type': 'image/png' } });
