import { chromium, devices } from '@playwright/test';
import http from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp':'image/webp' };
const srv = http.createServer((req, res) => { let p = join('dist', decodeURIComponent(req.url.split(/[?#]/)[0])); if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html'); if (!existsSync(p)) { res.statusCode = 404; return res.end(); } res.setHeader('content-type', types[extname(p)] || 'application/octet-stream'); createReadStream(p).pipe(res); }).listen(4979);
const b = await chromium.launch(); const ctx = await b.newContext({ ...devices['Pixel 7'], viewport: { width: 360, height: 640 } }); const pg = await ctx.newPage();
for (const path of process.argv.slice(2)) {
await pg.goto('http://localhost:4979/' + path); await pg.waitForTimeout(1500);
console.log(path, JSON.stringify(await pg.evaluate(() => { const r = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return Math.round(b.top)+'-'+Math.round(b.bottom)+(e.checkVisibility()?'':' hidden'); };
 const nav=document.querySelector('.player-nav'); return { nav: r('.player-nav'), more: nav.hasAttribute('data-more-below'), first: nav.hasAttribute('data-more-first'), cls: document.querySelector('.player').className, then: r('.open-site > .open-then'), back: r('.open-site > .open-back'), cookies: r('.open-site > .open-cookies'), open: r('.open-site > [data-open]'), copy: r('[data-prompt-copy]'), media: r('.player-media'), text: r('.step-text') }; })));
}
await b.close(); srv.close();
