/**
 * Loads and checks the deployment config (site.config.yaml, or the file in $SITE_CONFIG).
 * Everything site-specific (names, operator, domain, languages, features) comes from here.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'yaml';
import { z } from 'astro/zod';
import { localeCodeProblem } from './locale-code.ts';
import { openProblems } from './open-link.ts';

/** A language code (src/lib/locale-code.ts: "lt", "pt-BR", "es-419", "zh-Hant"). */
const localeCode = z.string().superRefine((code, ctx) => {
  const problem = localeCodeProblem(code);
  if (problem) ctx.addIssue({ code: 'custom', message: problem });
});

const lessonId = z.string().regex(/^\d{2,4}-[a-z0-9-]+$/, 'a lesson id like "01-email" (the file name in content/<lang>/lessons/)');

/** The start question offers at most this many tasks (docs/DESIGN.md, "Start question"). */
export const MAX_CHOICES = 4;

/**
 * The keys of the start question an older site.config.yaml still holds ("Do you have an email
 * address?", until 2026-12). Read with a clear error, not dropped in silence: the question page is
 * another one now, so the site's owner picks its tasks (docs/FORKING.md, "The start question").
 */
export const GONE_START_KEYS = ['noEmail', 'hasEmail'] as const;
const GONE_START =
  'the start question no longer asks "Do you have an email address?". Delete start.noEmail and start.hasEmail (npm run setup does it for you) and, for the question "What do you want to do?", list up to 4 tasks under start.choices, each with its words and its lesson (docs/FORKING.md, "The start question")';

/** Problems with keys that are gone, read from the YAML as written (zod would drop them unseen). */
function goneKeys(raw: unknown): string[] {
  const start = raw && typeof raw === 'object' ? (raw as Record<string, unknown>).start : undefined;
  if (!start || typeof start !== 'object') return [];
  const found = GONE_START_KEYS.filter((key) => key in start);
  return found.length ? [`  - start.${found.join(', start.')}: ${GONE_START}`] : [];
}

/**
 * The websites of this site's country that a lesson may open in place of its general one
 * (site.config.yaml › countrySites; a lesson's `open: {url, site: doctorBooking}`, src/lib/schema.ts).
 */
export const COUNTRY_SITES = ['doctorBooking', 'publicTv', 'taxFiling'] as const;
export type CountrySiteKey = (typeof COUNTRY_SITES)[number];

/** One such website: where its Open key goes, the address on the key (label) and its own name. */
const countrySite = z
  .object({ url: z.url({ protocol: /^https$/ }), label: z.string().min(1).optional(), name: z.string().min(1) })
  .strict()
  .superRefine((site, ctx) => {
    for (const m of openProblems(site)) ctx.addIssue({ code: 'custom', message: `countrySites: ${m}` });
  });

/** https in production; plain http only for local tests (localhost / 127.0.0.1). */
const BACKEND_URL = /^(https:\/\/[a-z0-9.-]+(:\d+)?|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)(\/[\w.-]+)*$/i;

/**
 * A company that handles visitor data for the site (hosting, email). Outside the EEA it needs a
 * named safeguard (GDPR Chapter V), so the privacy notice says the truth for every deployment.
 */
const provider = z.object({
  name: z.string().min(1),
  country: z.string().min(1),
  /** Its country in another language of the site (`en: Spain` beside `country: España`); a language left out shows `country`. */
  countryIn: z.record(z.string(), z.string().min(1)).default({}),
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
    /**
     * The picture a page shows when its link is shared (Open Graph og:image, in Messenger, Viber,
     * Facebook …): a file in public/, as "/share.png", about 1200 × 630. Empty: the site's logo on
     * its paper colour, drawn at build time (src/lib/site-icons.ts › drawShare), so a fork's own
     * logo gives its own picture with nothing more to do.
     */
    shareImage: z
      .string()
      .regex(/^(\/[\w./-]+\.(png|jpe?g|webp))?$/, 'a file in public/, e.g. "/share.png", or empty')
      .default(''),
    operator: z.object({
      name: z.string().min(1),
      address: z.string().min(1),
      /** The address as written in another language of the site ("en: Kaunas, Lithuania"); a language left out shows `address`. */
      addressIn: z.record(z.string(), z.string().min(1)).default({}),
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
      dataProtectionAuthority: z.object({
        name: z.string().min(1),
        /** Its name in another language of the site; a language left out shows `name`. */
        nameIn: z.record(z.string(), z.string().min(1)).default({}),
        url: z.url(),
      }),
      hostingProvider: provider,
      emailProvider: provider,
      inactiveAccountMonths: z.number().int().min(1).max(120).default(24),
    }),
    features: z.object({
      progressSync: z.boolean().default(false),
      emailCodeLogin: z.boolean().default(false),
      /**
       * The quick look back (src/lib/progress/look-back.ts): a day, a week and a month after a lesson's
       * end, one plain link offers its questions again, and the device keeps when a look back was
       * opened. Off: no link and nothing written; the Practise page stays.
       */
      lookBack: z.boolean().default(true),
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
    /**
     * How a newcomer starts (src/lib/start.ts). `first`: the lesson "Start here" opens at its first
     * step, a practice to try at once (it needs `practiceFirst: true`); left out = the first such
     * lesson of the walking order. `choices`: the start question "What do you want to do?", up to
     * four tasks, each the key of its words in locales/<lang>.json (`start.choices.<words>`) and the
     * lesson it opens; left out = no question page.
     */
    start: z
      .object({
        first: lessonId.optional(),
        choices: z
          .array(
            z.object({
              words: z.string().regex(/^[a-zA-Z][a-zA-Z0-9]*$/, 'a key of start.choices in locales/<lang>.json, like "email"'),
              lesson: lessonId,
            }),
          )
          .min(1)
          .max(MAX_CHOICES, `at most ${MAX_CHOICES} tasks: more is a list, not a question`)
          .optional(),
      })
      .optional(),
    /**
     * "Stuck?" on every step: take a picture of the screen, open this AI app, send the ready
     * question. `lesson`: the one that teaches taking the picture. Left out = no AI help there.
     */
    askAi: z.object({ url: z.url({ protocol: /^https$/ }), name: z.string().min(1), lesson: lessonId.optional() }).optional(),
    /**
     * This country's own websites for a task a lesson teaches: `doctorBooking`, the site that books
     * doctors' visits (lesson 32); `publicTv`, the public broadcaster's free video site (lesson 73); `taxFiling`, the tax office's filing site (lesson 135). Each lesson in every language opens it in place of its general
     * site (a search engine), and its text names it ({{countrySites.doctorBooking.name}}). Left
     * out = the lessons stay general. A new site starts without them (npm run setup).
     */
    countrySites: z
      .object({
        doctorBooking: countrySite.optional(),
        publicTv: countrySite.optional(),
        taxFiling: countrySite.optional(),
      } satisfies Record<CountrySiteKey, unknown>)
      .strict()
      .default({}),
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
    const choices = c.start?.choices ?? [];
    for (const key of ['words', 'lesson'] as const) {
      const twice = choices.map((choice) => choice[key]).filter((v, i, all) => all.indexOf(v) !== i);
      for (const v of new Set(twice)) {
        ctx.addIssue({ code: 'custom', path: ['start', 'choices'], message: `${key} "${v}" is listed twice: each task once` });
      }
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
  const raw: unknown = parse(text);
  const result = configSchema.safeParse(raw);
  const gone = goneKeys(raw);
  if (!result.success || gone.length) {
    const lines = [...(result.success ? [] : result.error.issues.map((i) => `  - ${i.path.join('.') || '(root)'}: ${i.message}`)), ...gone];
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
