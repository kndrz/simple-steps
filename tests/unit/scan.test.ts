import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  cspProblems,
  drawingProblems,
  externalRequestsInHtml,
  externalUrlsInAsset,
  findLeaks,
  iconSpriteProblems,
  inlineScripts,
  linksLeavingTheTab,
  lookbehindsInScript,
  mailtoWithoutCopyKey,
  plainEmailAddresses,
  rangeMediaQueries,
  strangeFiles,
  unlinkedMedia,
  walk,
} from '../../scripts/lib/scan.mjs';
import { emailCopyHtml, emailWords } from '../../src/lib/email-copy';

describe('third-party request scanner', () => {
  it('flags resources from other servers', () => {
    const html = `
      <script src="https://cdn.example.com/x.js"></script>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css">
      <img src="//tracker.example/p.gif" alt="">
      <iframe src="https://www.youtube.com/embed/x"></iframe>
      <img srcset="/a.webp 1x, https://img.example/b.webp 2x" alt="">
      <form action="https://forms.example/post"></form>
      <video poster="https://img.example/p.jpg"></video>
      <div style="background:url('https://img.example/bg.png')"></div>
      <meta http-equiv="refresh" content="0; url=https://elsewhere.example/">`;
    expect(externalRequestsInHtml(html, 'https://example.org')).toHaveLength(9);
  });

  it('allows own resources, clicked links and own canonical links', () => {
    const html = `
      <a href="https://vdai.lrv.lt">x</a>
      <link rel="canonical" href="https://example.org/lt/">
      <link rel="alternate" hreflang="en" href="https://example.org/en/">
      <img src="/media/a.svg" alt="">
      <meta http-equiv="refresh" content="0; url=/lt/">`;
    expect(externalRequestsInHtml(html, 'https://example.org')).toEqual([]);
    expect(externalRequestsInHtml('<link rel="canonical" href="https://other.example/">', 'https://example.org')).toHaveLength(1);
  });

  it('reads a tag as the browser does: no space between attributes, a written-out character, a tab in an address', () => {
    for (const html of [
      "<meta/http-equiv='refresh'/content='6;url=//evil.example/login'>",
      '<meta http-equiv="refresh" content="0; url=&#47;&sol;evil.example">',
      '<img alt=""src="&#104;ttps://evil.example/x.png">',
      '<img src="/&#9;/evil.example/x.png" alt="">',
      '<script src="/\\evil.example/x.js"></script>',
      '<img alt="Settings > Wi-Fi" src="https://evil.example/x.png">',
      '<img alt="" src="&#0000047;&#x000002F;evil.example/x.png">',
    ])
      expect(externalRequestsInHtml(html, 'https://example.org'), html).toHaveLength(1);
    expect(externalRequestsInHtml('<img src="/media/a b.svg" alt="src=https://x.example">', 'https://example.org')).toEqual([]);
    // A lone quote in a script does not hide the tags after it.
    const page = `<script>if (a<b) say("it's")</script><img src="//evil.example/x.png"><p title="it's">x</p>`;
    expect(externalRequestsInHtml(page, 'https://example.org')).toHaveLength(1);
  });

  it('flags absolute URLs in bundles, ignores XML namespaces', () => {
    expect(externalUrlsInAsset('fetch("https://api.example.com/x")')).toEqual(['https://api.example.com/x']);
    expect(externalUrlsInAsset('"http://www.w3.org/2000/svg"')).toEqual([]);
  });
});

describe('outside links open in a new tab', () => {
  it('flags a link to another site without target=_blank and rel=noopener', () => {
    const html = `
      <a href="https://www.epolicija.lt">same tab</a>
      <a href="https://gmail.com" target="_blank">no rel</a>
      <a href='//x.example/' rel="noopener">no target</a>
      <a href="http://old.example" target="_self" rel="noopener">wrong target</a>`;
    expect(linksLeavingTheTab(html, 'https://example.org')).toEqual([
      '<a href="https://www.epolicija.lt">',
      '<a href="https://gmail.com" target="_blank">',
      '<a href="//x.example/" rel="noopener">',
      '<a href="http://old.example" target="_self" rel="noopener">',
    ]);
  });

  it('flags one written so that only a browser sees it leaves', () => {
    for (const href of [
      '/&#9;/evil.example/help',
      '/\\evil.example',
      '\\\\evil.example',
      'ht&Tab;tps://evil.example',
      '&sol;&sol;evil.example',
    ])
      expect(linksLeavingTheTab(`<a href="${href}">x</a>`, 'https://example.org'), href).toHaveLength(1);
    expect(linksLeavingTheTab("<a/class='button'/href='//evil.example/login'>x</a>", 'https://example.org')).toHaveLength(1);
  });

  it("passes the key's and the renderer's links, the site's own links, mailto: and anchors", () => {
    const html = `
      <a class="button" href="https://gmail.com" target="_blank" rel="noopener" data-open>Open gmail.com</a>
      <a href="https://www.epolicija.lt/" target="_blank" rel="noreferrer noopener">x</a>
      <a href="https://example.org/lt/pamokos/">own, absolute</a>
      <a href="/lt/">own</a> <a href="#main">skip</a> <a href="mailto:a@b.example">mail</a> <a>none</a>`;
    expect(linksLeavingTheTab(html, 'https://example.org')).toEqual([]);
    expect(linksLeavingTheTab('<a href="https://example.org.evil.example/">x</a>', 'https://example.org')).toHaveLength(1);
  });
});

describe('every email link comes with its Copy key', () => {
  const words = emailWords((key) => key);

  it('passes the markup of src/lib/email-copy.ts', () => {
    expect(mailtoWithoutCopyKey(`<p>Write ${emailCopyHtml('a.b+c@example.org', words)}.</p>`)).toEqual([]);
  });

  it('flags a bare mailto: link, one outside the markup, and a key for another address', () => {
    expect(mailtoWithoutCopyKey('<p>Write <a href="mailto:a@example.org">a@example.org</a>.</p>')).toHaveLength(1);
    expect(
      mailtoWithoutCopyKey(
        `<div>${emailCopyHtml('a@example.org', words).replace('<span class="email-copy" data-email-copy>', '<span>')}</div>`,
      ),
    ).toHaveLength(1);
    expect(
      mailtoWithoutCopyKey(
        emailCopyHtml('a@example.org', words).replace('data-copy-email="a@example.org"', 'data-copy-email="b@example.org"'),
      ),
    ).toHaveLength(1);
    expect(mailtoWithoutCopyKey("<a class='x' href='mailto:a@example.org'>write</a>")).toHaveLength(1);
  });
});

describe('email addresses as plain text', () => {
  const words = emailWords((key) => (key === 'email.copyName' ? 'Copy the email address {address}' : key));

  it('passes the copy markup, and addresses only in attributes, scripts or comments', () => {
    expect(plainEmailAddresses(`<footer><p>Contact: ${emailCopyHtml('hola@pasosfaciles.es', words)}</p></footer>`)).toEqual([]);
    expect(plainEmailAddresses('<img src="/a.webp" alt="A form with a@example.org in its field">')).toEqual([]);
    expect(plainEmailAddresses('<script type="application/ld+json">{"email":"a@example.org"}</script><!-- a@example.org -->')).toEqual([]);
    // A made-up address on a reserved name shows what an address looks like (the start question).
    expect(plainEmailAddresses('<p>like name@example.org, a@shop.example or b@x.test</p>')).toEqual([]);
    // Half an address is no address: the end of one, a handle.
    expect(plainEmailAddresses('<p>It ends in @gmail.com. Ask @someone.</p>')).toEqual([]);
  });

  it('finds an address typed into the text, once, written with an entity too', () => {
    expect(plainEmailAddresses('<p>Write to <strong>info@pasosfaciles.es</strong> or info@pasosfaciles.es.</p>')).toEqual([
      'info@pasosfaciles.es',
    ]);
    expect(plainEmailAddresses('<li>vardas.pavardė@paštas.lt</li>')).toEqual(['vardas.pavardė@paštas.lt']);
    expect(plainEmailAddresses('<p>a&#64;irasmoku.lt</p>')).toEqual(['a@irasmoku.lt']);
    // The copy markup's own address passes, an address beside it does not.
    expect(plainEmailAddresses(`<p>${emailCopyHtml('a@irasmoku.lt', words)} or b@irasmoku.lt</p>`)).toEqual(['b@irasmoku.lt']);
  });
});

describe('leak finder', () => {
  it('finds terms and patterns', () => {
    expect(findLeaks('Paprasti žingsniai', { terms: ['Paprasti'], patterns: [/ž/] })).toHaveLength(2);
    expect(findLeaks('Pasos sencillos', { terms: ['Paprasti'], patterns: [/ž/] })).toEqual([]);
    expect(findLeaks('we need your name', { terms: ['Your Name'] })).toEqual([]);
  });
});

describe('cspProblems', () => {
  const csp = (policy: string, body = '') =>
    `<html lang="en"><head><meta http-equiv="content-security-policy" content="${policy}"></head><body>${body}</body></html>`;
  const strict = "default-src 'self';require-trusted-types-for 'script';img-src 'self' data:;script-src 'self';style-src 'self'";

  it('accepts a strict policy with external module scripts and JSON data blocks', () => {
    const page = csp(strict, '<script type="module" src="/_astro/a.js"></script><script type="application/json">{"a":1}</script>');
    expect(cspProblems(page)).toEqual([]);
  });

  it('accepts an inline script whose hash is in the policy, rejects one without', () => {
    const code = 'console.log(1)';
    const hash = createHash('sha256').update(code).digest('base64');
    expect(cspProblems(csp(`${strict} 'sha256-${hash}'`, `<script>${code}</script>`))).toEqual([]);
    expect(cspProblems(csp(strict, `<script>${code}</script>`))[0]).toMatch(/without its hash/);
  });

  it.each([
    ['no policy', '<html><body></body></html>', /no Content-Security-Policy/],
    ['unsafe-inline', csp("default-src 'self';script-src 'self' 'unsafe-inline'"), /allows 'unsafe-inline'/],
    ['unsafe-eval', csp("default-src 'self';script-src 'self' 'unsafe-eval'"), /allows 'unsafe-eval'/],
    ['wildcard', csp("default-src 'self';img-src *"), /allows \*/],
    ['any https host', csp("default-src 'self';connect-src https:"), /allows https:/],
    ['no default-src', csp("script-src 'self'"), /default-src/],
    ['no Trusted Types', csp("default-src 'self';script-src 'self'"), /require-trusted-types-for/],
    ['onclick', csp(strict, '<button onclick="x()">a</button>'), /event handler onclick/],
    ['style attribute', csp(strict, '<p style="color:red">a</p>'), /style=""/],
    ['javascript: link', csp(strict, '<a href="javascript:void(0)">a</a>'), /javascript:/],
  ])('rejects %s', (_, html, problem) => {
    expect(cspProblems(html).join('\n')).toMatch(problem);
  });
});

describe('no lookbehind in a script the browser gets (Safari and iOS before 16.4 drop the file)', () => {
  it('finds a lookbehind written out and one built from a string', () => {
    expect(lookbehindsInScript('const p=a.split(/(?<=[./])(?=.)/u);')).toEqual(['(?<=[./])']);
    expect(lookbehindsInScript('new RegExp("(?<![\\\\p{L}])"+word,"u")')).toEqual(['(?<![\\\\p{L}])']);
    expect(lookbehindsInScript('x.match(/(?<=^|\\s)a/g);y.match(/(?<!b)c/)')).toHaveLength(2);
  });

  it('lets through what those browsers read: lookahead, named groups, a plain "<"', () => {
    expect(lookbehindsInScript('a.match(/[^./]*[./]|[^./]+$/gu)')).toEqual([]);
    expect(lookbehindsInScript('/x(?=y)/.test(a)&&/x(?!y)/.test(b)&&/(?<year>\\d{4})/.test(c)&&(d?e<=f:g<!h)')).toEqual([]);
  });

  it('reads the inline scripts a page runs, not its data blocks or script files', () => {
    const page =
      '<script type="application/json">{"hint":"(?<=a)"}</script><script type="module" src="/_astro/a.js"></script>' +
      '<p>(?<=text)</p><script>document.title.split(/(?<=-)/)</script><script type="module">go()</script>';
    expect(inlineScripts(page)).toEqual(['document.title.split(/(?<=-)/)', 'go()']);
    expect(inlineScripts(page).flatMap(lookbehindsInScript)).toEqual(['(?<=-)']);
  });
});

describe('no media query in range syntax (Safari and iOS before 16.4 drop the block)', () => {
  it('finds width and height written as ranges, as the build would rewrite them', () => {
    expect(rangeMediaQueries('@media (width<=33.99em){a{b:c}}@media (height>=40em) and (width<20em){d{e:f}}')).toEqual([
      '@media (width<=33.99em)',
      '@media (height>=40em) and (width<20em)',
    ]);
    expect(rangeMediaQueries('<style>@media (400px<width){x{y:z}}</style>')).toHaveLength(1);
  });

  it('lets through min-/max- queries, features and container queries', () => {
    const css =
      '@media (max-width:33.99em){a{b:c}}@media (min-height:40em) and (prefers-reduced-motion:reduce){d{e:f}}' +
      '@media (forced-colors:active){g{h:i}}@container (max-width:12rem){j{k:l}}a>b{c:d}';
    expect(rangeMediaQueries(css)).toEqual([]);
  });
});

describe('drawings: a document of the site without its policy when opened by its own address', () => {
  const svg = (inside: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">${inside}</svg>`;

  it('every drawing in public/ holds shapes, words and colours only', () => {
    const files = walk('public').filter((f: string) => f.endsWith('.svg'));
    expect(files.length).toBeGreaterThan(100);
    const bad = files.flatMap((f: string) => drawingProblems(readFileSync(join('public', f), 'utf8')).map((p) => `${f}: ${p}`));
    expect(bad).toEqual([]);
  });

  it('passes what a drawing program writes', () => {
    for (const inside of [
      '<!-- a <script> in a comment --><defs><linearGradient id="a"><stop offset="0" stop-color="#fff"/></linearGradient></defs><rect fill="url(#a)" width="10" height="10"/>',
      "<style>@media (prefers-color-scheme:dark){.a{fill:url('#a')}}</style><use href=\"#b\"/><use xlink:href='#b'/>",
      '<text x="1" y="2" style="font-weight:700">https://gmail.com &#38; 3 &lt; 4 <tspan>on</tspan></text>',
    ])
      expect(drawingProblems(`<?xml version="1.0" encoding="UTF-8"?>\n${svg(inside)}`), inside).toEqual([]);
  });

  it.each([
    '<script>alert(1)</script>',
    '<script href="#a"/>',
    '<x:script xmlns:x="http://www.w3.org/2000/svg">alert(1)</x:script>',
    '<h:script xmlns:h="http://www.w3.org/1999/xhtml" src="x.js"/>',
    '<rect onload="alert(1)"/>',
    '<rect ONCLICK="alert(1)"/>',
    '<a href="#a"><rect/></a>',
    '<foreignObject><p>Log in</p></foreignObject>',
    '<image href="https://evil.example/x.png"/>',
    '<use href="https://evil.example/x.svg#a"/>',
    '<use xlink:href="other.svg#a"/>',
    '<set attributeName="href" to="javascript:alert(1)"/>',
    '<rect fill="url(https://evil.example/x.svg#a)"/>',
    '<rect fill="u&#114;l(x.svg#a)"/>',
    '<rect style="background:url(//evil.example/x)"/>',
    '<style>@import "x.css";</style>',
    '<style>.a{fill:u\\72l(x)}</style>',
    '<style>.a{background:image-set("x.png" 1x)}</style>',
    '<style><![CDATA[.a{}]]></style>',
    '<![CDATA[<!--]]><script>1</script><!-- -->',
    '<rect/ onload="alert(1)">',
    '<rect id=a onload=alert(1) />',
  ])('refuses %s', (inside) => expect(drawingProblems(svg(inside))).not.toEqual([]));

  it('refuses a stylesheet, an entity and a script before the drawing', () => {
    for (const before of [
      '<?xml-stylesheet href="https://evil.example/x.css"?>',
      '<!DOCTYPE svg [<!ENTITY x "<script>1</script>">]>',
      '<?xml version="1.0"?><?xml-stylesheet href="x.css"?>',
    ])
      expect(drawingProblems(before + svg('<rect/>')), before).not.toEqual([]);
  });

  it('a kind of file that could be a page of its own is not published', () => {
    const dir = mkdtempSync(join(tmpdir(), 'dist-'));
    try {
      mkdirSync(join(dir, 'media/shared'), { recursive: true });
      for (const f of ['index.html', '_headers', 'sitemap.xml', 'media/shared/a.svg', 'media/shared/a.webp'])
        writeFileSync(join(dir, f), '');
      expect(strangeFiles(dir)).toEqual([]);
      for (const f of ['media/shared/a.xhtml', 'media/shared/b.pdf', 'other.xml', 'media/shared/c.svgz']) writeFileSync(join(dir, f), '');
      expect(strangeFiles(dir).sort()).toEqual(['media/shared/a.xhtml', 'media/shared/b.pdf', 'media/shared/c.svgz', 'other.xml']);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe('scripts/check-dist.mjs', () => {
  it('stops the build on a page without its policy (the script runs these checks, and exits 1)', () => {
    const dir = mkdtempSync(join(tmpdir(), 'check-dist-'));
    writeFileSync(join(dir, 'index.html'), '<html lang="en"><head></head><body></body></html>');
    const run = spawnSync(process.execPath, ['scripts/check-dist.mjs', dir], { encoding: 'utf8' });
    rmSync(dir, { recursive: true });
    expect(run.stderr).toContain('no Content-Security-Policy <meta> tag');
    expect(run.status).toBe(1);
  });
});

describe('media no page shows (finding 13 of the 2026-12-20 review)', () => {
  it('lists the pictures, clips and captions no built file names, with their .license sidecars', () => {
    const dist = mkdtempSync(join(tmpdir(), 'unlinked-'));
    const put = (path: string, text = '') => {
      mkdirSync(dirname(join(dist, path)), { recursive: true });
      writeFileSync(join(dist, path), text);
    };
    try {
      put(
        'lessons/00-how-to-use/1/index.html',
        '<img src="/base/media/en/00-how-to-use/1.webp" alt=""><track src="/base/media/en/00-how-to-use/1.vtt">' +
          '<img srcset="/base/third-party/en/17-gemini/1.webp 1x" alt=""><img src="/base/media/el/00-%CE%B1/1.webp" alt="">',
      );
      put('_astro/page.css', '.x{background:url(../media/shared/how-to-use/tick.svg)}');
      put('lessons/09-x/index.html', '<script type="application/json" id="d">{"pictures":["media/shared/phone/a.svg"]}</script>');
      for (const shown of [
        'media/en/00-how-to-use/1.webp',
        'media/en/00-how-to-use/1.vtt',
        'third-party/en/17-gemini/1.webp',
        'third-party/en/17-gemini/1.webp.license',
        'media/el/00-α/1.webp',
        'media/shared/how-to-use/tick.svg',
        'media/shared/phone/a.svg',
        'media/placeholder.svg',
      ])
        put(shown);
      // Lesson 2 with saving off: its page names none of its pictures; a sidecar of a picture not shown.
      for (const hidden of [
        'media/en/02-save-progress/5.webp',
        'media/es/02-save-progress/6.webp',
        'third-party/en/17-gemini/2.webp',
        'third-party/en/17-gemini/2.webp.license',
      ])
        put(hidden);
      expect(unlinkedMedia(dist).sort()).toEqual([
        'media/en/02-save-progress/5.webp',
        'media/es/02-save-progress/6.webp',
        'third-party/en/17-gemini/2.webp',
        'third-party/en/17-gemini/2.webp.license',
      ]);
    } finally {
      rmSync(dist, { recursive: true, force: true });
    }
  });

  it('the build leaves them out and check-dist fails on one left in', () => {
    const astro = readFileSync('astro.config.ts', 'utf8');
    expect(astro).toMatch(/for \(const file of unlinkedMedia\(out\)\) rmSync\(join\(out, file\)\)/);
    expect(readFileSync('scripts/check-dist.mjs', 'utf8')).toMatch(/\.\.\.unlinkedMedia\(dist\)\.map/);
  });
});

describe('icon sprite check', () => {
  it('passes a page whose icons all have their symbol, once', () => {
    const html =
      '<svg class="icon-sprite"><symbol id="icon-clock" viewBox="0 0 24 24"></symbol></svg><svg><use href="#icon-clock"/></svg><svg><use href="#icon-clock"></use></svg>';
    expect(iconSpriteProblems(html)).toEqual([]);
  });
  it('flags an icon without its symbol, and a symbol printed twice', () => {
    const html = '<symbol id="icon-a"></symbol><symbol id="icon-a"></symbol><svg><use href="#icon-b"/></svg>';
    expect(iconSpriteProblems(html)).toEqual([
      '<symbol id="icon-a"> twice on the page',
      '<use href="#icon-b"> without its <symbol> on the page (name the icon in <Base icons>)',
    ]);
  });
});
