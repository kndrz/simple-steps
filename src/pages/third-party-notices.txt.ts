/**
 * /third-party-notices.txt: licence texts of the parts of this website made by others.
 * The built pages contain Lucide icons (inlined SVG), Radix colour values, the font files and uqr
 * (the QR code maker, in the progress card's script), and their licences ask for the notice to
 * travel with every copy. Texts are read from the installed packages at build time, so they always
 * match the versions in package.json.
 */
import { readFileSync } from 'node:fs';
import type { APIRoute } from 'astro';

const read = (path: string) => readFileSync(path, 'utf8').trim();
const version = (pkg: string) => JSON.parse(read(`node_modules/${pkg}/package.json`)).version as string;

const parts = [
  {
    name: `Lucide icons (@lucide/astro ${version('@lucide/astro')})`,
    url: 'https://lucide.dev',
    text: read('node_modules/@lucide/astro/LICENSE'),
  },
  {
    name: 'Radix Colors 3.0.0 (colour values)',
    url: 'https://www.radix-ui.com/colors',
    text: read('src/notices/radix-colors.LICENSE.txt'),
  },
  {
    name: `Atkinson Hyperlegible Next (font, @fontsource-variable/atkinson-hyperlegible-next ${version('@fontsource-variable/atkinson-hyperlegible-next')})`,
    url: 'https://www.brailleinstitute.org/freefont/',
    text: read('node_modules/@fontsource-variable/atkinson-hyperlegible-next/LICENSE'),
  },
  {
    name: `uqr ${version('uqr')} (QR codes)`,
    url: 'https://github.com/unjs/uqr',
    text: read('node_modules/uqr/LICENSE'),
  },
];

const line = '='.repeat(78);
const body = [
  'Third-party notices',
  '',
  'This website includes the following work by others. Each part is used under its own licence, printed in full below.',
  ...parts.flatMap((p) => ['', line, p.name, p.url, line, '', p.text]),
  '',
].join('\n');

export const GET: APIRoute = () => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
