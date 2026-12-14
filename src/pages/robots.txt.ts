/**
 * /robots.txt. Crawling is always allowed: a hidden test build (NOINDEX=true) keeps search
 * engines out with the robots <meta> on every page, which a crawler only reads when robots.txt
 * lets it in (a "Disallow: /" would let bare links still show up in results). A public build
 * names its sitemap.
 */
import type { APIRoute } from 'astro';
import { isNoindexBuild } from '../lib/context';
import { absolute, asset } from '../lib/urls';

export const GET: APIRoute = () => {
  const lines = ['User-agent: *', 'Allow: /'];
  if (!isNoindexBuild()) lines.push(`Sitemap: ${absolute(asset('sitemap.xml'))}`);
  return new Response(`${lines.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
