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

/** Why a build must stop (a public build with template values), or null when it may go on. */
export function publicBuildProblem(config: SiteConfig, env: Record<string, string | undefined> = process.env): string | null {
  if (isNoindexBuild(env)) return null;
  const left = templateValues(config);
  if (!left.length) return null;
  return (
    `site.config.yaml still has template values in: ${left.join(', ')}.\n` +
    'Fill them in before the site goes public (docs/FORKING.md), or build a hidden test site that ' +
    'search engines skip: NOINDEX=true npm run build (npm run build:test)'
  );
}

/** The build is a hidden test site whose operator is not filled in yet: legal pages say so instead of showing fake details. */
export function isTestSite(config: SiteConfig, env: Record<string, string | undefined> = process.env): boolean {
  return isNoindexBuild(env) && templateValues(config).some((f) => f.startsWith('operator.'));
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
      domain: new URL(config.url).host,
      /** {{#if site.testSite}}: a hidden test build without the operator's details (see isTestSite). */
      testSite: isTestSite(config),
    },
    operator: config.operator,
    legal: {
      ...config.legal,
      /** Does any data leave the EEA in this deployment (hosting, or the email sender when saving is on)? */
      outsideEEA: hostingProvider.outsideEEA || (sync && emailProvider.outsideEEA),
    },
    features: config.features,
  };
}
