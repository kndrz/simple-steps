/**
 * /share.png: the picture a shared link shows (Open Graph), drawn at build time from the logo
 * (src/lib/site-icons.ts › drawShare). Not built when site.config.yaml names its own (`shareImage`)
 * or where sharp is missing: then pages name the config's picture, or none.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { loadConfig } from '../lib/config';
import { canDrawIcons, drawShare } from '../lib/site-icons';

export const getStaticPaths: GetStaticPaths = () => (!loadConfig().shareImage && canDrawIcons() ? [{ params: {} }] : []);

export const GET: APIRoute = async () => new Response(await drawShare(), { headers: { 'Content-Type': 'image/png' } });
