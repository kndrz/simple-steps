import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  cspProblems,
  externalRequestsInHtml,
  externalUrlsInAsset,
  findLeaks,
  iconSpriteProblems,
  inlineScripts,
  linksLeavingTheTab,
  lookbehindsInScript,
  mailtoWithoutCopyKey,
  plainEmailAddresses,
  unlinkedMedia,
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
