import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse, stringify } from 'yaml';
import { COUNTRY_SITES, parseConfig } from '../../src/lib/config';
import { COUNTRY_SITE_KEYS, isTestSite, publicBuildProblem, siteContext, templateValues } from '../../src/lib/context';

/**
 * A config the rules below are tried on: fixed here, so the tests hold in any fork whatever its
 * site.config.yaml says (two languages, a host outside the EEA, the email sender not filled in).
 */
const base = parse(`
siteId: test-site
url: https://site.example
basePath: /
defaultLocale: lt
locales: [lt, en]
siteName: { lt: Bandymas, en: Test }
operator: { name: Ana Real, address: Street 1, email: ana@site.example }
legal:
  lastUpdated: 2026-12-14
  dataProtectionAuthority: { name: Authority, url: https://authority.example }
  hostingProvider: { name: Host, country: USA, outsideEEA: true, safeguard: EU-US Data Privacy Framework, logRetentionDays: 30 }
  emailProvider: { name: Your email provider, country: Your country, outsideEEA: false }
features: { progressSync: false, emailCodeLogin: false }
backend: { url: '' }
start:
  first: 23-type-text
  choices: [{ words: device, lesson: 23-type-text }, { words: email, lesson: 01-email }]
`);
const variant = (patch: (c: any) => void) => {
  const c = structuredClone(base);
  patch(c);
  return stringify(c);
};

describe('site config', () => {
  it('the shipped config is valid and static by default', () => {
    const c = parseConfig(readFileSync('site.config.yaml', 'utf8'));
    expect(c.locales).toContain(c.defaultLocale);
    expect(c.features.progressSync).toBe(false);
    expect(c.features.analytics).toBeUndefined();
  });

  it('the look back is on unless a site switches it off (features.lookBack)', () => {
    expect(parseConfig(stringify(base)).features.lookBack).toBe(true);
    expect(parseConfig(variant((c) => (c.features.lookBack = false))).features.lookBack).toBe(false);
    expect(() => parseConfig(variant((c) => (c.features.lookBack = 'yes')))).toThrow();
  });

  it('the deployment config has a real operator (no template values left)', () => {
    expect(templateValues(parseConfig(readFileSync('site.config.yaml', 'utf8')))).toEqual([]);
  });

  it("a country's own websites: {{countrySites.<key>.…}} is there for every key, empty when left out", () => {
    expect([...COUNTRY_SITE_KEYS]).toEqual([...COUNTRY_SITES]);
    const none = siteContext('lt', parseConfig(stringify(base)));
    expect(none.countrySites).toEqual({
      doctorBooking: { url: '', name: '', address: '' },
      publicTv: { url: '', name: '', address: '' },
      taxFiling: { url: '', name: '', address: '' },
    });
    const own = (site: object) =>
      siteContext('en', parseConfig(variant((c) => (c.countrySites = { doctorBooking: site })))).countrySites.doctorBooking;
    expect(own({ url: 'https://www.booking.example/visits', name: 'Booking' })).toEqual({
      url: 'https://www.booking.example/visits',
      name: 'Booking',
      address: 'booking.example',
    });
    expect(own({ url: 'https://ipr.booking.example', label: 'booking.example', name: 'Booking' }).address).toBe('booking.example');
    expect(() => parseConfig(variant((c) => (c.countrySites = { doctorBookng: { url: 'https://a.example', name: 'A' } })))).toThrow();
    expect(() => parseConfig(variant((c) => (c.countrySites = { doctorBooking: { url: 'http://a.example', name: 'A' } })))).toThrow();
  });

  it('the config the rules are tried on is valid', () => {
    expect(() => parseConfig(stringify(base))).not.toThrow();
  });

  it.each([
    ['default locale not enabled', (c: any) => (c.defaultLocale = 'es')],
    ['site name missing for a locale', (c: any) => delete c.siteName.en],
    ['bad email', (c: any) => (c.operator.email = 'nope')],
    ['url with trailing slash', (c: any) => (c.url = 'https://example.org/')],
    ['base path without slashes', (c: any) => (c.basePath = 'site')],
    ['sync without backend', (c: any) => (c.features.progressSync = true)],
    ['email login without sync', (c: any) => (c.features.emailCodeLogin = true)],
    [
      'http backend on the internet',
      (c: any) => {
        c.features.progressSync = true;
        c.backend.url = 'http://api.example.org';
      },
    ],
    [
      'backend url with trailing slash',
      (c: any) => {
        c.features.progressSync = true;
        c.backend.url = 'https://api.example.org/';
      },
    ],
    ['duplicate locale', (c: any) => (c.locales = ['lt', 'lt'])],
    ['host outside the EEA without a safeguard', (c: any) => (c.legal.hostingProvider = { name: 'H', country: 'US', outsideEEA: true })],
    ['analytics switched on (principles: never)', (c: any) => (c.features.analytics = true)],
    ['start.first that is not a lesson id', (c: any) => (c.start.first = '../privacy')],
    ['a start task pointing at something that is not a lesson id', (c: any) => (c.start.choices[1].lesson = '../privacy')],
    ['a start task without its words', (c: any) => delete c.start.choices[0].words],
    ['a start task whose words are not a locales key', (c: any) => (c.start.choices[0].words = 'Use my phone')],
    ['the start question with no task', (c: any) => (c.start.choices = [])],
    [
      'the start question with five tasks (a list, not a question)',
      (c: any) => (c.start.choices = ['a', 'b', 'c', 'd', 'e'].map((w, i) => ({ words: w, lesson: `0${i}-x` }))),
    ],
    ['the same lesson twice in the start question', (c: any) => (c.start.choices[1].lesson = '23-type-text')],
    ['the same words twice in the start question', (c: any) => (c.start.choices[1].words = 'device')],
  ])('rejects: %s', (_, patch) => {
    expect(() => parseConfig(variant(patch))).toThrow(/not valid/);
  });

  it('the start block is optional, each part of it too, and names lessons that exist in every language', () => {
    const c = parseConfig(readFileSync('site.config.yaml', 'utf8'));
    const ids = [c.start?.first, ...(c.start?.choices ?? []).map((choice) => choice.lesson)].filter((id) => id !== undefined);
    for (const id of ids) {
      for (const lang of c.locales) expect(existsSync(`content/${lang}/lessons/${id}/index.md`), `${lang}: ${id}`).toBe(true);
    }
    expect(parseConfig(variant((c) => delete c.start)).start).toBeUndefined();
    expect(parseConfig(variant((c) => delete c.start.first)).start).toEqual({ choices: base.start.choices });
    expect(parseConfig(variant((c) => delete c.start.choices)).start).toEqual({ first: '23-type-text' });
  });

  it('an older config with the email question (start.noEmail / hasEmail) stops with what to do, not in silence', () => {
    const old = variant((c) => (c.start = { noEmail: '01-email', hasEmail: '05-first-ai-question' }));
    expect(() => parseConfig(old)).toThrow(
      'site.config.yaml is not valid:\n  - start.noEmail, start.hasEmail: the start question no longer asks "Do you have an email address?". Delete start.noEmail and start.hasEmail (npm run setup does it for you)',
    );
    // One of them left beside the new keys is named too.
    expect(() => parseConfig(variant((c) => (c.start.hasEmail = '05-first-ai-question')))).toThrow(/start\.hasEmail: the start question/);
  });

  it('accepts sync with an https backend', () => {
    const c = parseConfig(
      variant((c) => {
        c.features.progressSync = true;
        c.backend.url = 'https://api.example.org';
      }),
    );
    expect(c.backend.url).toBe('https://api.example.org');
  });

  it('accepts a plain-http backend on localhost (browser tests)', () => {
    const c = parseConfig(
      variant((c) => {
        c.features.progressSync = true;
        c.backend.url = 'http://127.0.0.1:8091';
      }),
    );
    expect(c.backend.url).toBe('http://127.0.0.1:8091');
  });

  it("a public build stops when the operator is another site's (a config copied by hand to a new address)", () => {
    const own = parseConfig(variant((c) => (c.operator.forUrl = 'https://site.example/')));
    expect(own.operator.forUrl).toBe('https://site.example');
    expect(publicBuildProblem(own, {})).toBeNull();
    // A fork changed url and kept the original site's operator (name, email and forUrl).
    const copied = parseConfig(variant((c) => (c.operator.forUrl = 'https://original.example')));
    expect(publicBuildProblem(copied, {})).toBe(
      'site.config.yaml: the operator (Ana Real, ana@site.example) is the one of https://original.example (operator.forUrl), but this site is https://site.example. A public site names who runs it: write your own name, address and email under operator:, then set operator.forUrl: https://site.example (npm run setup asks for both; docs/FORKING.md step 3). A hidden test site builds without: NOINDEX=true npm run build',
    );
    // A hidden test build goes on, and its legal pages say "test site" instead of someone else's details.
    expect(publicBuildProblem(copied, { NOINDEX: 'true' })).toBeNull();
    expect(isTestSite(copied, { NOINDEX: 'true' })).toBe(true);
    expect(isTestSite(own, { NOINDEX: 'true' })).toBe(false);
    // Left out (a config from before the field): not checked.
    expect(publicBuildProblem(parseConfig(variant(() => {})), {})).toBeNull();
  });

  it('a public build stops while operator or host still hold template values (audit PR-1)', () => {
    const shipped = parseConfig(
      variant((c) => {
        c.operator = { name: 'Your Name', address: 'Your street 1, 00000 Your city, Your country', email: 'hello@example.org' };
      }),
    );
    expect(templateValues(shipped)).toEqual(['operator.name', 'operator.address', 'operator.email']);
    expect(publicBuildProblem(shipped, {})).toMatch(/operator\.name.*NOINDEX=true/s);
    expect(publicBuildProblem(shipped, { NOINDEX: 'true' })).toBeNull();
    expect(isTestSite(shipped, { NOINDEX: 'true' })).toBe(true);
    expect(isTestSite(shipped, {})).toBe(false);

    const filled = parseConfig(
      variant((c) => {
        c.operator = { name: 'Ana Real', address: 'Gatvė 1, Vilnius', email: 'ana@operator.test' };
      }),
    );
    expect(templateValues(filled)).toEqual([]);
    expect(publicBuildProblem(filled, {})).toBeNull();
    expect(isTestSite(filled, { NOINDEX: 'true' })).toBe(false);

    // The email sender counts only when saving progress is on.
    const sync = parseConfig(
      variant((c) => {
        c.operator = { name: 'Ana Real', address: 'Gatvė 1, Vilnius', email: 'ana@operator.test' };
        c.features.progressSync = true;
        c.backend.url = 'https://api.operator.test';
      }),
    );
    expect(templateValues(sync)).toEqual(['legal.emailProvider.name', 'legal.emailProvider.country']);
  });

  it('the privacy notice knows when data leaves the EEA (audit PR-2)', () => {
    const shipped = parseConfig(stringify(base));
    expect(shipped.legal.hostingProvider.outsideEEA).toBe(true);
    expect(shipped.legal.hostingProvider.safeguard).toMatch(/Data Privacy Framework/);
    expect(siteContext('en', shipped).legal.outsideEEA).toBe(true);
    const eu = parseConfig(variant((c) => (c.legal.hostingProvider = { name: 'EU Host', country: 'Lithuania' })));
    expect(siteContext('en', eu).legal.outsideEEA).toBe(false);
  });

  it("a provider's country as each language writes it (countryIn; review 2026-12-28: „USA“ on a Lithuanian page)", () => {
    const named = parseConfig(variant((c) => (c.legal.hostingProvider.countryIn = { lt: 'JAV' })));
    expect(siteContext('lt', named).legal.hostingProvider.country).toBe('JAV');
    expect(siteContext('en', named).legal.hostingProvider.country).toBe('USA');
    expect(siteContext('en', named).legal.emailProvider.country).toBe('Your country');
  });
});
