/**
 * Loads and checks the deployment config (site.config.yaml, or the file in $SITE_CONFIG).
 * Everything site-specific (names, operator, domain, languages, features) comes from here.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'yaml';
import { z } from 'astro/zod';
import { localeCodeProblem } from './locale-code.ts';

/** A language code (src/lib/locale-code.ts: "lt", "pt-BR", "es-419", "zh-Hant"). */
const localeCode = z.string().superRefine((code, ctx) => {
  const problem = localeCodeProblem(code);
  if (problem) ctx.addIssue({ code: 'custom', message: problem });
});

const lessonId = z.string().regex(/^\d{2,4}-[a-z0-9-]+$/, 'a lesson id like "01-email" (the file name in content/<lang>/lessons/)');

/** https in production; plain http only for local tests (localhost / 127.0.0.1). */
const BACKEND_URL = /^(https:\/\/[a-z0-9.-]+(:\d+)?|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)(\/[\w.-]+)*$/i;

/**
 * A company that handles visitor data for the site (hosting, email). Outside the EEA it needs a
 * named safeguard (GDPR Chapter V), so the privacy notice says the truth for every deployment.
 */
const provider = z.object({
  name: z.string().min(1),
  country: z.string().min(1),
  /** Is the company (or where it keeps the data) outside the European Economic Area? */
  outsideEEA: z.boolean().default(false),
  /** The legal ground for the transfer, e.g. "EU-US Data Privacy Framework". Needed when outsideEEA. */
  safeguard: z.string().default(''),
  /** How long it keeps its server logs, in days; 0 = it names no period (then `logRetention` says by which criteria). */
  logRetentionDays: z.number().int().min(0).max(3650).default(0),
  /**
   * With logRetentionDays 0: how long it keeps them, as its own terms say, one sentence per language
   * of the site (GDPR Art. 13(2)(a): the period, or the criteria that decide it). The privacy notice
   * prints it; a public build stops while a language of the site has none (publicBuildProblem).
   */
  logRetention: z.record(z.string(), z.string()).default({}),
  /** Its own privacy notice (shown when it handles data for its own purposes or does not state a log retention). */
  privacyUrl: z.union([z.url(), z.literal('')]).default(''),
});

const configSchema = z
  .object({
    siteId: z.string().regex(/^[a-z0-9-]+$/),
    url: z.url().refine((u) => !u.endsWith('/'), 'no trailing slash'),
    basePath: z
      .string()
      .regex(/^\/([a-zA-Z0-9._-]+\/)*$/, 'starts and ends with "/", e.g. "/" or "/lessons/"')
      .default('/'),
    defaultLocale: localeCode,
    locales: z.array(localeCode).min(1),
    /**
     * The language forks copy from (`npm run new-locale -- es --from en`): its UI strings are the
     * keys every language has, and `i18n:status --strict` fails while one of its published lessons
     * is behind the lesson it was translated from (outdated). Need not be in `locales`.
     */
    templateLocale: localeCode.default('en'),
    siteName: z.record(z.string(), z.string().min(1)),
    operator: z.object({
      name: z.string().min(1),
      address: z.string().min(1),
      email: z.email(),
      companyCode: z.string().default(''),
      website: z.string().default(''),
      /**
       * The site these details are for (`npm run setup` writes `url`). A public build stops when it
       * names another address: a config copied by hand to a new address kept someone else's
       * operator (publicBuildProblem). Left out: not checked.
       */
      forUrl: z
        .url()
        .transform((u) => u.replace(/\/+$/, ''))
        .optional(),
    }),
    legal: z.object({
      lastUpdated: z.union([z.string(), z.date()]).transform((d) => (d instanceof Date ? d.toISOString().slice(0, 10) : d)),
      dataProtectionAuthority: z.object({ name: z.string().min(1), url: z.url() }),
      hostingProvider: provider,
      emailProvider: provider,
      inactiveAccountMonths: z.number().int().min(1).max(120).default(24),
    }),
    features: z.object({
      progressSync: z.boolean().default(false),
      emailCodeLogin: z.boolean().default(false),
      /** Gone for good (docs/PRINCIPLES.md: no tracking). Still accepted as `false` so older configs load. */
      analytics: z.literal(false, { error: 'Simple Steps has no analytics and never will (docs/PRINCIPLES.md)' }).optional(),
    }),
    backend: z.object({ url: z.string().default('') }).default({ url: '' }),
    /**
     * Publish lessons marked `unverified:` (words not yet read off the real screen), with a note on
     * their pages: true, false, or the url of the site this was decided for (unverifiedAllowed in
     * lesson-check.ts: a config copied to another address then counts as false).
     */
    allowUnverified: z.union([z.boolean(), z.url()]).default(false),
    /** "Start here" asks "Do you have an email?"; each answer opens a lesson. Left out = first lesson. */
    start: z.object({ noEmail: lessonId, hasEmail: lessonId }).optional(),
    /** One lesson offered on home above the title, for those who came for it (lesson 5, a first AI question). Left out = none. */
    featured: lessonId.optional(),
  })
  .superRefine((c, ctx) => {
    if (!c.locales.includes(c.defaultLocale)) {
      ctx.addIssue({ code: 'custom', path: ['defaultLocale'], message: 'must be one of "locales"' });
    }
    if (new Set(c.locales).size !== c.locales.length) {
      ctx.addIssue({ code: 'custom', path: ['locales'], message: 'listed twice' });
    }
    for (const l of c.locales) {
      if (!c.siteName[l]) ctx.addIssue({ code: 'custom', path: ['siteName', l], message: 'missing name' });
    }
    if (c.features.emailCodeLogin && !c.features.progressSync) {
      ctx.addIssue({ code: 'custom', path: ['features', 'emailCodeLogin'], message: 'needs progressSync' });
    }
    for (const key of ['hostingProvider', 'emailProvider'] as const) {
      const p = c.legal[key];
      if (p.outsideEEA && !p.safeguard.trim()) {
        ctx.addIssue({
          code: 'custom',
          path: ['legal', key, 'safeguard'],
          message: 'outside the EEA: name the safeguard (e.g. "EU-US Data Privacy Framework" or "EU standard contractual clauses")',
        });
      }
    }
    if (c.features.progressSync && !BACKEND_URL.test(c.backend.url)) {
      ctx.addIssue({
        code: 'custom',
        path: ['backend', 'url'],
        message: 'progressSync needs an https backend url without a trailing slash (http only for localhost tests)',
      });
    }
  });

export type SiteConfig = z.infer<typeof configSchema>;

export function parseConfig(text: string, source = 'site.config.yaml'): SiteConfig {
  const result = configSchema.safeParse(parse(text));
  if (!result.success) {
    const lines = result.error.issues.map((i) => `  - ${i.path.join('.') || '(root)'}: ${i.message}`);
    throw new Error(`${source} is not valid:\n${lines.join('\n')}`);
  }
  return result.data;
}

export function configPath(): string {
  return resolve(process.cwd(), process.env.SITE_CONFIG || 'site.config.yaml');
}

let cached: SiteConfig | undefined;

/** The deployment config (read once per build). */
export function loadConfig(): SiteConfig {
  if (!cached) {
    const path = configPath();
    cached = parseConfig(readFileSync(path, 'utf8'), path);
  }
  return cached;
}
