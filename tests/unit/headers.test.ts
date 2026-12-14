/** public/_headers: the HTTP headers for hosts that read it (Netlify, Cloudflare Pages). */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const text = readFileSync('public/_headers', 'utf8');
const headers = new Map(
  text
    .split('\n')
    .filter((l) => /^\s+[A-Za-z-]+:/.test(l))
    .map((l) => {
      const [name = '', ...value] = l.trim().split(':');
      return [name.toLowerCase(), value.join(':').trim()] as const;
    }),
);

describe('public/_headers', () => {
  it('applies to every path', () => {
    expect(text).toMatch(/^\/\*$/m);
  });

  it('forbids framing, sniffing and referrers', () => {
    expect(headers.get('content-security-policy')).toContain("frame-ancestors 'none'");
    expect(headers.get('x-frame-options')).toBe('DENY');
    expect(headers.get('x-content-type-options')).toBe('nosniff');
    expect(headers.get('referrer-policy')).toBe('no-referrer');
  });

  it('switches off device features and ad topics', () => {
    const policy = headers.get('permissions-policy') ?? '';
    for (const feature of ['camera', 'microphone', 'geolocation', 'payment', 'browsing-topics']) {
      expect(policy).toContain(`${feature}=()`);
    }
  });

  it('never loosens the per-page policy (no script or style sources here)', () => {
    expect(headers.get('content-security-policy')).not.toMatch(/script-src|style-src|unsafe/);
  });
});
