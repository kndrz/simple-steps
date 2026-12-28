/**
 * Values content files may use as {{placeholders}}. No relative imports at runtime, so plain
 * Node scripts (scripts/build-server.mjs) can load it too.
 */
import type { SiteConfig } from './config';

/** A test build that search engines must skip: `NOINDEX=true npm run build` (the deploy sets it from vars.NOINDEX). */
export const isNoindexBuild = (env: Record<string, string | undefined> = process.env) => env.NOINDEX === 'true';

/** Values of site.config.yaml as it comes from the template ("Your Name", "hello@example.org" …). */
const TEMPLATE_VALUE = /^Your\b|@example\.(org|com|net)$|\bYour (street|city|country|hosting|email)\b/i;

/**
 * Fields that still hold the template's placeholder values. An indexable build fails on any of
 * them (nobody may publish a privacy notice with fake operator details, audit PR-1). The email
 * provider counts only when saving progress is on.
 */
export function templateValues(config: SiteConfig): string[] {
  const fields: [string, string][] = [
    ['operator.name', config.operator.name],
    ['operator.address', config.operator.address],
    ['operator.email', config.operator.email],
    ['legal.hostingProvider.name', config.legal.hostingProvider.name],
    ['legal.hostingProvider.country', config.legal.hostingProvider.country],
  ];
  if (config.features.progressSync) {
    fields.push(['legal.emailProvider.name', config.legal.emailProvider.name]);
    fields.push(['legal.emailProvider.country', config.legal.emailProvider.country]);
  }
  return fields.filter(([, value]) => TEMPLATE_VALUE.test(value.trim())).map(([path]) => path);
}

/**
 * The languages of the site whose privacy notice cannot say how long the host keeps its server logs:
 * the host names no period (logRetentionDays 0) and the config gives no sentence in that language
 * (legal.hostingProvider.logRetention). Nobody else's criteria are put in its mouth.
 */
export function missingLogRetention(config: SiteConfig): string[] {
  const host = config.legal.hostingProvider;
  if (host.logRetentionDays) return [];
  return config.locales.filter((lang) => !host.logRetention[lang]?.trim());
}

/** The host's log retention sentence in one language, without its full stop (the notice adds it), or ''. */
export function logRetentionIn(config: SiteConfig, lang: string): string {
  return (config.legal.hostingProvider.logRetention[lang] ?? '').trim().replace(/\.$/, '');
}

/**
 * The address whose operator these details are, when it is not this site's (operator.forUrl): a
 * config copied by hand to a new address that kept the original site's name and email.
 */
export function otherSitesOperator(config: SiteConfig): string | undefined {
  const forUrl = config.operator.forUrl;
  return forUrl && forUrl !== config.url ? forUrl : undefined;
}

/** Why a build must stop (a public build with template values, or another site's operator), or null when it may go on. */
export function publicBuildProblem(config: SiteConfig, env: Record<string, string | undefined> = process.env): string | null {
  if (isNoindexBuild(env)) return null;
  const left = templateValues(config);
  if (left.length) {
    return (
      `site.config.yaml still has template values in: ${left.join(', ')}.\n` +
      'Fill them in before the site goes public (docs/FORKING.md), or build a hidden test site that ' +
      'search engines skip: NOINDEX=true npm run build (npm run build:test)'
    );
  }
  const noRetention = missingLogRetention(config);
  if (noRetention.length) {
    return (
      `site.config.yaml: ${config.legal.hostingProvider.name} names no log period (logRetentionDays: 0), and the privacy ` +
      `notice must still say how long it keeps visitors' IP addresses, or by which criteria (GDPR Art. 13(2)(a)). ` +
      `Write it as the host's own terms say it, under legal.hostingProvider.logRetention: ${noRetention.join(', ')} ` +
      '(npm run setup -- --host-log-retention "…"), or the number of days in logRetentionDays (--host-log-days). ' +
      'A hidden test site builds without: NOINDEX=true npm run build'
    );
  }
  const other = otherSitesOperator(config);
  if (!other) return null;
  return (
    `site.config.yaml: the operator (${config.operator.name}, ${config.operator.email}) is the one of ${other} ` +
    `(operator.forUrl), but this site is ${config.url}. A public site names who runs it: write your own ` +
    `name, address and email under operator:, then set operator.forUrl: ${config.url} ` +
    '(npm run setup asks for both; docs/FORKING.md step 3). A hidden test site builds without: NOINDEX=true npm run build'
  );
}

/**
 * The build is a hidden test site whose operator is not filled in yet (or is another site's): legal
 * pages say so instead of showing fake or someone else's details.
 */
export function isTestSite(config: SiteConfig, env: Record<string, string | undefined> = process.env): boolean {
  return isNoindexBuild(env) && (templateValues(config).some((f) => f.startsWith('operator.')) || !!otherSitesOperator(config));
}

/** config.ts › COUNTRY_SITES, written out (no relative imports here); tests/unit/config.test.ts compares them. */
export const COUNTRY_SITE_KEYS = ['doctorBooking', 'publicTv', 'taxFiling'] as const;

/**
 * {{countrySites.<key>.url}}, `.name` and `.address` (the words on its Open key): every known key is
 * there, empty when site.config.yaml leaves it out, so `{{#if countrySites.doctorBooking.url}}` picks
 * the general text and a misspelt key still stops the build.
 */
type CountrySiteValues = Record<(typeof COUNTRY_SITE_KEYS)[number], { url: string; name: string; address: string }>;

function countrySitesOf(config: SiteConfig): CountrySiteValues {
  return Object.fromEntries(
    COUNTRY_SITE_KEYS.map((key) => {
      const site = config.countrySites?.[key];
      const address = site ? (site.label ?? new URL(site.url).hostname.replace(/^www\./, '')) : '';
      return [key, { url: site?.url ?? '', name: site?.name ?? '', address }];
    }),
  ) as CountrySiteValues;
}

export function siteContext(lang: string, config: SiteConfig) {
  const sync = config.features.progressSync;
  const { hostingProvider, emailProvider } = config.legal;
  return {
    lang,
    site: {
      id: config.siteId,
      name: config.siteName[lang] ?? config.siteName[config.defaultLocale],
      url: config.url + config.basePath.replace(/\/$/, ''),
      /** The site's home in this language, with a trailing slash ("https://…/en/"): emails link to its pages from here. */
      // (src/lib/locale-path.ts's rule, written out: setup.ts runs this file under Node's type stripping.)
      home: `${config.url}${config.basePath}${lang === config.defaultLocale ? '' : `${lang}/`}`,
      domain: new URL(config.url).host,
      /** {{#if site.testSite}}: a hidden test build without the operator's details (see isTestSite). */
      testSite: isTestSite(config),
    },
    /** address in this language when the config gives one (operator.addressIn), else as written. */
    operator: { ...config.operator, address: config.operator.addressIn[lang] ?? config.operator.address },
    legal: {
      ...config.legal,
      dataProtectionAuthority: {
        ...config.legal.dataProtectionAuthority,
        name: config.legal.dataProtectionAuthority.nameIn[lang] ?? config.legal.dataProtectionAuthority.name,
      },
      /** logRetention as this language's sentence ('' on a test site that has none yet); country as this language writes it (countryIn). */
      hostingProvider: {
        ...hostingProvider,
        country: hostingProvider.countryIn[lang] ?? hostingProvider.country,
        logRetention: logRetentionIn(config, lang),
      },
      emailProvider: { ...emailProvider, country: emailProvider.countryIn[lang] ?? emailProvider.country },
      /** Does any data leave the EEA in this deployment (hosting, or the email sender when saving is on)? */
      outsideEEA: hostingProvider.outsideEEA || (sync && emailProvider.outsideEEA),
    },
    features: config.features,
    countrySites: countrySitesOf(config),
  };
}
