import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { cspProblems, externalRequestsInHtml, externalUrlsInAsset, findLeaks } from '../../scripts/lib/scan.mjs';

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
