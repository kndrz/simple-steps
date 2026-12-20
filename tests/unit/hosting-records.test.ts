/**
 * What the host keeps (finding 15 of the 2026-12-20 review): the privacy notice says how long the
 * host keeps its server logs, or, when the host names no period, by which criteria
 * (GDPR Art. 13(2)(a)); and upstream's own records (docs/LEGAL-CHECKLIST.md, docs/ROPA.md) name the
 * host site.config.yaml names, not the EU host with 90-day logs once planned.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { parseConfig, type SiteConfig } from '../../src/lib/config';
import { missingLogRetention, publicBuildProblem } from '../../src/lib/context';
import { templateContext } from '../../src/lib/i18n';
import { renderTemplate } from '../../src/lib/template';
import { UPSTREAM_SITE } from '../../scripts/lib/fork-steps.mjs';

const config = parseConfig(readFileSync('site.config.yaml', 'utf8'));
const langs = readdirSync('content', { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(`content/${d.name}/pages/privacy.md`))
  .map((d) => d.name);
const privacy = (lang: string, c: SiteConfig) => {
  const text = readFileSync(`content/${lang}/pages/privacy.md`, 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '');
  return renderTemplate(text, templateContext(lang, c));
};
const withHost = (host: Partial<SiteConfig['legal']['hostingProvider']>): SiteConfig => ({
  ...config,
  legal: { ...config.legal, hostingProvider: { ...config.legal.hostingProvider, ...host } },
});

/** The notice's "How long" line for the server logs: the last line of its section 1. */
const howLong = (text: string) => (text.split(/^### 1\./m)[1]?.split(/^### 2\./m)[0] ?? '').trim().split('\n').at(-1) ?? '';

/** The criteria, in the languages written here: the purpose (security), legal duties, disputes. */
const CRITERIA: Record<string, RegExp[]> = {
  en: [/secure/, /legal obligations/, /disputes/],
  lt: [/saugum/, /teisinė\w* prievol/, /ginč/],
};

describe('the privacy notice says how long the host keeps its logs', () => {
  it.each(langs)('%s: the days when the host names them, and no criteria of another host', (lang) => {
    const text = howLong(privacy(lang, withHost({ name: 'Hosting Ejemplo S.L.', logRetentionDays: 30, logRetention: {} })));
    expect(text).toMatch(/\b30\b/);
    for (const words of CRITERIA[lang] ?? []) expect(text, `${lang}: ${words}`).not.toMatch(words);
  });

  it.each(langs)("%s: else the host's own words from the config, with a link to its notice", (lang) => {
    const url = 'https://host.example/privacy';
    const said = `Host Example keeps them for one week (${lang})`;
    const text = howLong(
      privacy(lang, withHost({ name: 'Host Example', logRetentionDays: 0, logRetention: { [lang]: `${said}.` }, privacyUrl: url })),
    );
    expect(text).toContain(`${said} (`);
    expect(text).toContain(`](${url})`);
    for (const words of CRITERIA[lang] ?? []) expect(text, `${lang}: ${words}`).not.toMatch(words);
  });

  it('no period and no words for a language of the site: a public build stops and names it; a test site says so', () => {
    const silent = withHost({ name: 'Host Example', logRetentionDays: 0, logRetention: { en: 'One week.' } });
    const site = { ...silent, locales: ['lt', 'en'], defaultLocale: 'lt' };
    expect(missingLogRetention(site)).toEqual(['lt']);
    expect(publicBuildProblem(site, {})).toMatch(/logRetention: lt/);
    expect(publicBuildProblem(site, { NOINDEX: 'true' })).toBeNull();
    if (langs.includes('lt')) expect(howLong(privacy('lt', site))).toMatch(/bandomoji svetainė/);
    expect(missingLogRetention(withHost({ logRetentionDays: 14, logRetention: {} }))).toEqual([]);
  });
});

// The checklist and the record of processing are upstream's own (a fork fills in its own).
describe.runIf(config.url === UPSTREAM_SITE.url)("upstream's records name the host site.config.yaml names", () => {
  const host = config.legal.hostingProvider;
  const company = host.name.split(/[,(]/)[0]?.trim() ?? host.name;
  const checklist = readFileSync('docs/LEGAL-CHECKLIST.md', 'utf8');
  const ropa = readFileSync('docs/ROPA.md', 'utf8');

  it('the checklist and the record of processing name it', () => {
    expect(checklist).toContain(company);
    expect(ropa).toContain(company);
  });

  it('a host outside the EEA: no EU host still to pick, no log period the host does not give', () => {
    // The lines the review found (2026-12-20): "EU host + EU email sender … Open: pick providers",
    // "Choose the EU host", "matches the privacy notice (≤ 90 days)".
    if (host.outsideEEA) expect(checklist).not.toMatch(/EU host \+|choose the EU host|pick providers/i);
    if (!host.logRetentionDays)
      expect(`${checklist}\n${ropa}`).not.toMatch(/≤ ?\d+ days"?\)|keeps? (its )?logs? (for )?(at most )?\d+ days/i);
    expect(checklist).toContain(host.safeguard);
  });

  it('the privacy notice states the period or the criteria for every language of the site', () => {
    const shipped = parse(readFileSync('site.config.yaml', 'utf8')) as { legal: { hostingProvider: { logRetentionDays?: number } } };
    for (const lang of config.locales) {
      const text = privacy(lang, config);
      if (shipped.legal.hostingProvider.logRetentionDays) expect(text).toContain(String(shipped.legal.hostingProvider.logRetentionDays));
      else for (const words of CRITERIA[lang] ?? []) expect(text, `${lang}: ${words}`).toMatch(words);
    }
  });
});
