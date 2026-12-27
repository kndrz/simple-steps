#!/usr/bin/env node
/**
 * Write site.config.yaml for your own site: name, address, languages, who runs it, and the data
 * protection authority (built-in EU/EEA list). Keeps the comments and every other setting.
 *
 *   npm run setup                                    asks, with the current values as defaults
 *   npm run setup -- --yes --name "Pasos Fáciles" --domain pasosfaciles.es --langs es,en \
 *     --operator-name "Asociación Ejemplo" --operator-address "Calle Mayor 1, 28013 Madrid, España" \
 *     --operator-email hola@pasosfaciles.es --authority ES --host-name "Ejemplo Hosting" --host-country España
 *
 * Address: --domain example.org | --url https://example.org/sub | --github-pages owner/repo
 * Other flags: --default <lang> (first of --langs), --id <siteId>, --name-<lang> "<name>",
 * --company-code, --operator-website, --authority <country code> | --authority-name + --authority-url,
 * --same-operator (a new address, the same people: the operator and the authority stay),
 * --host-outside-eea y|n, --host-safeguard, --host-log-days <n>, --host-privacy-url,
 * --host-log-retention "<how long, as the host's terms say>" (when it names no period: in the main
 * language; --host-log-retention-<lang> for the others),
 * --email-name/--email-country (sender of login emails, only with progress sync),
 * --config <file> (default: $SITE_CONFIG or site.config.yaml), --dry-run (print, don't write).
 * --list-authorities prints the built-in list.
 *
 * At a new address the operator and the authority are never taken from the file without a word: they
 * are the old site's, and a public build prints them on the legal pages. With --yes, name them
 * (--operator-name, --operator-address, --operator-email, --authority) or say --same-operator;
 * with questions, setup asks whether the same people run the new site (missingOperatorFlags).
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { parseArgs } from 'node:util';
import { isMap, parseDocument, type Document } from 'yaml';
import { GONE_START_KEYS, parseConfig } from '../src/lib/config.ts';
import { missingLogRetention } from '../src/lib/context.ts';
import { LOCALE_PATTERN } from '../src/lib/locale-code.ts';
import { answerHelp, isMain } from './lib/cli.ts';

export interface Authority {
  country: string;
  countryName: string;
  name: string;
  url: string;
  note?: string;
}

export const AUTHORITIES: Authority[] = JSON.parse(
  readFileSync(new URL('./data/data-protection-authorities.json', import.meta.url), 'utf8'),
).authorities;

export function findAuthority(code: string): Authority | undefined {
  return AUTHORITIES.find((a) => a.country.toLowerCase() === code.trim().toLowerCase());
}

export interface SetupAnswers {
  siteId: string;
  /** Site name per language. */
  siteName: Record<string, string>;
  url: string;
  basePath: string;
  locales: string[];
  defaultLocale: string;
  operator: { name: string; address: string; email: string; companyCode: string; website: string };
  authority: { name: string; url: string };
  hosting: Provider;
  emailProvider: Provider;
  lastUpdated: string;
}

/** A company that handles visitor data (src/lib/config.ts `provider`). */
export interface Provider {
  name: string;
  country: string;
  outsideEEA?: boolean;
  safeguard?: string;
  logRetentionDays?: number;
  /** With logRetentionDays 0: how long it keeps its logs, as its terms say, per language of the site. */
  logRetention?: Record<string, string>;
  privacyUrl?: string;
}

/** GitHub Pages as the host: a US company, transfer under the EU-US Data Privacy Framework. */
export const GITHUB_PAGES_HOST: Provider = {
  name: 'GitHub, Inc. (GitHub Pages)',
  country: 'USA',
  outsideEEA: true,
  safeguard: 'EU-US Data Privacy Framework',
  logRetentionDays: 0,
  // Its privacy statement, "Security and Retention" (read 2026-12-20, docs/LEGAL-CHECKLIST.md ›
  // Hosting), in the template's language; a site writes its own languages' (site.config.yaml).
  logRetention: {
    en: 'GitHub names no fixed period. It keeps the logs as long as it needs them to keep its service secure, to meet its legal obligations and to settle disputes.',
  },
  privacyUrl: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
};

/** "Pasos Fáciles" -> "pasos-faciles" */
export function slugify(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * The identifier of a new site: its name as small Latin letters ("Pasos Fáciles" → "pasos-faciles"),
 * or, for a name with none (Greek, Cyrillic, Han: "Απλά Βήματα"), its own address
 * ("https://aplavimata.gr" → "aplavimata-gr"). Never the old site's: a fork that kept it would keep
 * the old site's names and its choice to publish unverified lessons (applySetup).
 */
export function newSiteId(name: string, where: { url: string; basePath: string }): string {
  return slugify(name) || slugify(`${new URL(where.url).host}${where.basePath}`) || 'site';
}

/** The site as its config names it now. */
interface CurrentSite {
  siteId?: string;
  siteName?: Record<string, string>;
  url?: string;
  basePath?: string;
}

/**
 * The identifier of the site after this run. The same site, by its name or its address, keeps the one
 * it has: a learner's progress is saved in their browser under it, so with another one everybody
 * starts from nothing. Any other site gets its own (newSiteId).
 */
export function siteIdFor(current: CurrentSite, name: string, where: { url: string; basePath: string }): string {
  const sameName = Object.values(current.siteName ?? {}).includes(name);
  const sameAddress = current.url === where.url && (current.basePath ?? '/') === where.basePath;
  return current.siteId && (sameName || sameAddress) ? current.siteId : newSiteId(name, where);
}

/** Where the site lives: a domain, a full address, or GitHub Pages without a domain. */
export function address(opts: { domain?: string; url?: string; githubPages?: string }): { url: string; basePath: string } {
  if (opts.githubPages) {
    const [owner, repo] = opts.githubPages.split('/');
    if (!owner || !repo) throw new Error('--github-pages needs owner/repo');
    // <owner>.github.io itself is served at the root; any other repo under /<repo>/.
    const root = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;
    return { url: `https://${owner.toLowerCase()}.github.io`, basePath: root ? '/' : `/${repo}/` };
  }
  const raw = opts.url ?? (opts.domain ? `https://${opts.domain.replace(/^https?:\/\//, '')}` : '');
  if (!raw) throw new Error('give --domain, --url or --github-pages');
  const u = new URL(raw);
  const path = u.pathname.replace(/\/+$/, '');
  return { url: u.origin, basePath: path ? `${path}/` : '/' };
}

/** Put the answers into the config document, keeping its comments and every other key. */
export function applySetup(doc: Document, a: SetupAnswers): Document {
  // A new site starts strict: it publishes no lesson nobody has checked on a real screen (unverified:).
  // The same site at a new address keeps its choice (given as its address: moved along).
  if (doc.get('siteId') !== a.siteId && doc.has('allowUnverified')) doc.set('allowUnverified', false);
  else if (typeof doc.get('allowUnverified') === 'string') doc.set('allowUnverified', a.url);
  // The old site's country websites (a booking site of its country) are not the new site's.
  if (doc.get('siteId') !== a.siteId && doc.has('countrySites')) doc.delete('countrySites');
  doc.set('siteId', a.siteId);
  doc.set('url', a.url);
  doc.set('basePath', a.basePath);
  doc.set('defaultLocale', a.defaultLocale);
  const locales = doc.createNode(a.locales, { flow: true });
  doc.set('locales', locales);
  doc.set('siteName', doc.createNode(a.siteName));
  // The old address in other languages is not the new address's (operator.addressIn).
  if (doc.getIn(['operator', 'address']) !== a.operator.address && doc.hasIn(['operator', 'addressIn']))
    doc.deleteIn(['operator', 'addressIn']);
  for (const [key, value] of Object.entries(a.operator)) doc.setIn(['operator', key], value);
  // The details are this site's: a public build stops if the address changes by hand without them.
  // main() gets here at a new address only with the operator named or confirmed (missingOperatorFlags).
  doc.setIn(['operator', 'forUrl'], a.url);
  doc.setIn(['legal', 'lastUpdated'], a.lastUpdated);
  doc.setIn(['legal', 'dataProtectionAuthority'], doc.createNode(a.authority));
  doc.setIn(['legal', 'hostingProvider'], doc.createNode(a.hosting));
  doc.setIn(['legal', 'emailProvider'], doc.createNode(a.emailProvider));
  dropGoneStartKeys(doc);
  return doc;
}

/**
 * An older config's start question ("Do you have an email address?", start.noEmail and
 * start.hasEmail) is gone: its keys go, the rest of `start` stays (a block left empty goes too).
 * Returns the keys it took out, for setup to say so. Nothing is guessed in their place: the new
 * question's tasks are the site's own choice (docs/FORKING.md, "The start question").
 */
export function dropGoneStartKeys(doc: Document): string[] {
  const gone = GONE_START_KEYS.filter((key) => doc.hasIn(['start', key]));
  for (const key of gone) doc.deleteIn(['start', key]);
  const start = doc.get('start');
  if (gone.length && (!start || (isMap(start) && start.items.length === 0))) doc.delete('start');
  return gone;
}

/** Things a fork still has to do for the languages it picked (files that don't exist yet). */
export function missingLanguageFiles(locales: string[], root = '.'): string[] {
  const out: string[] = [];
  for (const lang of locales) {
    if (!existsSync(`${root}/locales/${lang}.json`) || !existsSync(`${root}/content/${lang}`)) {
      out.push(`${lang}: no locales/${lang}.json or content/${lang}/ yet → npm run new-locale -- ${lang} --from en`);
    }
  }
  return out;
}

/** The operator flags of a run, as parseArgs gives them. */
type OperatorFlags = Partial<
  Record<'operator-name' | 'operator-address' | 'operator-email' | 'authority' | 'authority-name' | 'authority-url', string>
> & {
  'same-operator'?: boolean;
};

/**
 * What a run without questions (--yes) still has to name before it may write the operator for
 * `url`: the file's operator details are for `detailsFor` (operator.forUrl, else the old url).
 * At a new address they are the old site's, so they never stay by default: a fork that ran the
 * guide's command would otherwise publish the first owner's name, address and email on its legal
 * pages, and operator.forUrl, the guard against exactly that, would say they are the fork's.
 * Empty when nothing is missing: the same address, every detail given, or `--same-operator`.
 */
export function missingOperatorFlags(
  old: { name?: unknown; forUrl?: unknown },
  oldUrl: unknown,
  url: string,
  flags: OperatorFlags,
): string[] {
  const detailsFor = typeof old.forUrl === 'string' && old.forUrl ? old.forUrl : oldUrl;
  if (typeof old.name !== 'string' || !old.name.trim() || detailsFor === url || flags['same-operator']) return [];
  const missing = (['operator-name', 'operator-address', 'operator-email'] as const).filter((k) => !flags[k]?.trim());
  const authority = flags.authority?.trim() || (flags['authority-name']?.trim() && flags['authority-url']?.trim());
  return [...missing, ...(authority ? [] : ['authority'])].map((k) => `--${k}`);
}

// ---------------------------------------------------------------- command line

/** Pull "--<flag>-<lang> value" / "--<flag>-<lang>=value" out of the arguments (parseArgs can't know the languages). */
export function takeLocalized(argv: string[], flag: string): { values: Record<string, string>; rest: string[] } {
  const values: Record<string, string> = {};
  const rest: string[] = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i] ?? '';
    const m = arg.match(new RegExp(`^--${flag}-(${LOCALE_PATTERN})(?:=(.*))?$`));
    if (!m?.[1]) rest.push(arg);
    else values[m[1]] = m[2] ?? argv[++i] ?? '';
  }
  return { values, rest };
}

/** "--name-<lang>": the site's name in another language. */
export function takeLocalizedNames(argv: string[]): { names: Record<string, string>; rest: string[] } {
  const { values: names, rest } = takeLocalized(argv, 'name');
  return { names, rest };
}

async function main() {
  answerHelp(import.meta.url);
  const { names: localizedNames, rest: afterNames } = takeLocalizedNames(process.argv.slice(2));
  const { values: localizedRetention, rest: args } = takeLocalized(afterNames, 'host-log-retention');
  const { values: v } = parseArgs({
    args,
    options: {
      yes: { type: 'boolean', short: 'y' },
      'dry-run': { type: 'boolean' },
      'list-authorities': { type: 'boolean' },
      config: { type: 'string' },
      name: { type: 'string' },
      id: { type: 'string' },
      domain: { type: 'string' },
      url: { type: 'string' },
      'github-pages': { type: 'string' },
      langs: { type: 'string' },
      default: { type: 'string' },
      'operator-name': { type: 'string' },
      'operator-address': { type: 'string' },
      'operator-email': { type: 'string' },
      'company-code': { type: 'string' },
      'operator-website': { type: 'string' },
      'same-operator': { type: 'boolean' },
      authority: { type: 'string' },
      'authority-name': { type: 'string' },
      'authority-url': { type: 'string' },
      'host-name': { type: 'string' },
      'host-country': { type: 'string' },
      'host-outside-eea': { type: 'string' },
      'host-safeguard': { type: 'string' },
      'host-log-days': { type: 'string' },
      'host-log-retention': { type: 'string' },
      'host-privacy-url': { type: 'string' },
      'email-name': { type: 'string' },
      'email-country': { type: 'string' },
    },
  });
  const flags = v as Record<string, string | boolean | undefined>;
  const str = (k: string) => (typeof flags[k] === 'string' ? (flags[k] as string) : undefined);

  if (v['list-authorities']) {
    for (const a of AUTHORITIES) console.log(`${a.country}  ${a.countryName.padEnd(15)} ${a.name}  ${a.url}`);
    return;
  }

  const file = str('config') ?? process.env.SITE_CONFIG ?? 'site.config.yaml';
  const doc = parseDocument(readFileSync(file, 'utf8'));
  // The file as written (not validated yet): every value is only a default for a question.
  // biome-ignore lint/suspicious/noExplicitAny: untyped YAML, read defensively with ?. below
  const current = doc.toJS() as Record<string, any>;
  const interactive = !v.yes;
  const rl = interactive ? createInterface({ input: process.stdin, output: process.stdout, terminal: process.stdin.isTTY }) : null;
  // Read answers as a stream of lines: works the same typed or piped in (rl.question drops piped lines).
  const lines = rl?.[Symbol.asyncIterator]();

  /** A flag, else (interactive) a question with the current value as default, else the current value. */
  async function ask(question: string, flag: string | undefined, fallback = ''): Promise<string> {
    if (flag !== undefined) return flag;
    if (!lines) return fallback;
    process.stdout.write(`${question}${fallback ? ` [${fallback}]` : ''}: `);
    const next = await lines.next();
    if (next.done) throw new Error('no more answers (input ended)');
    const answer = String(next.value).trim();
    return answer || fallback;
  }
  /** ask(), again while the answer is empty (a question without a default that the site needs). */
  async function askNeeded(question: string, flag: string | undefined, fallback = ''): Promise<string> {
    let answer = await ask(question, flag, fallback);
    while (lines && !answer.trim()) answer = await ask(`${question} (needed)`, undefined, fallback);
    return answer;
  }
  const yes = (a: string) => /^(y|yes|true|1|t|taip|s[ií]|ja|oui)$/i.test(a.trim());

  try {
    if (rl) console.log(`Setting up ${file}. Press Enter to keep the value in [brackets].\n`);
    const name = await ask('Site name (in your main language)', str('name'), current.siteName?.[current.defaultLocale]);
    const langs = (await ask('Languages, main one first (e.g. es,en)', str('langs'), (current.locales ?? []).join(',')))
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const defaultLocale = str('default') ?? langs[0];
    if (!defaultLocale) throw new Error('give at least one language (e.g. es,en)');
    const where = str('github-pages')
      ? address({ githubPages: str('github-pages') })
      : address({
          url: str('url'),
          domain: str('url')
            ? undefined
            : await ask('Domain (e.g. pasosfaciles.es)', str('domain'), current.url ? new URL(current.url).host : ''),
        });
    const siteId = str('id') ?? siteIdFor(current, name, where);
    // A new site keeps none of the old site's names: its other languages start from its own name.
    const oldNames: Record<string, string> = siteId === current.siteId ? (current.siteName ?? {}) : {};
    const siteName: Record<string, string> = {};
    for (const lang of langs) {
      siteName[lang] =
        localizedNames[lang] ?? (lang === defaultLocale ? name : await ask(`Site name in "${lang}"`, undefined, oldNames[lang] ?? name));
    }

    const op = current.operator ?? {};
    const authorityName = str('authority-name');
    const authorityUrl = str('authority-url');
    if (!authorityName !== !authorityUrl) throw new Error('give both --authority-name and --authority-url (or --authority <country code>)');
    // A new address: the file's operator and authority are the old site's, never kept without a word.
    const missing = missingOperatorFlags(op, current.url, where.url, flags as OperatorFlags);
    if (missing.length && !lines) {
      throw new Error(
        `${where.url} is a new address, and its legal pages name who runs it: give ${missing.join(', ')}, ` +
          `or --same-operator if ${op.name} (${op.email}) runs this site too. Nothing was written.`,
      );
    }
    // The same people: the file's details are the defaults. Otherwise every needed answer is new.
    const keepOperator =
      !missing.length || yes(await ask(`Does ${op.name} (${op.email}) also run the site at ${where.url}? (y/n)`, undefined, 'n'));
    const kept = (value: unknown) => (keepOperator && typeof value === 'string' ? value : '');
    const operatorName = await askNeeded('Who runs the site (person or organisation)', str('operator-name'), kept(op.name));
    // A company code or website stays only with the operator it belongs to.
    const sameOperator = keepOperator && operatorName === op.name;
    const operator = {
      name: operatorName,
      address: await askNeeded('Their postal address', str('operator-address'), kept(op.address)),
      email: await askNeeded('Contact email', str('operator-email'), kept(op.email)),
      companyCode: await ask('Company / organisation code (optional)', str('company-code'), sameOperator ? (op.companyCode ?? '') : ''),
      website: await ask('Their website (optional)', str('operator-website'), sameOperator ? (op.website ?? '') : ''),
    };

    const oldAuthority = current.legal?.dataProtectionAuthority ?? { name: '', url: '' };
    let authority = oldAuthority;
    if (authorityName && authorityUrl) {
      authority = { name: authorityName, url: authorityUrl };
    } else {
      const question = 'Country of the data protection authority (2 letters, "?" lists them)';
      const code = keepOperator
        ? await ask(oldAuthority.name ? `${question}, Enter keeps ${oldAuthority.name}` : question, str('authority'), '')
        : await askNeeded(question, str('authority'), '');
      if (code === '?') {
        for (const a of AUTHORITIES) console.log(`  ${a.country}  ${a.countryName}`);
        const again = await ask('Country (2 letters)', undefined, '');
        if (again) authority = pick(again);
      } else if (code) {
        authority = pick(code);
      }
    }

    const legal = current.legal ?? {};
    // GitHub Pages without a host given: GitHub is the host (USA). Otherwise ask.
    const oldHost: Partial<Provider> = legal.hostingProvider ?? {};
    // A different host by flag: its other fields start empty (never keep the old host's transfer details).
    const otherHost = str('host-name') !== undefined && str('host-name') !== oldHost.name;
    const known: Partial<Provider> = str('github-pages') && !str('host-name') ? GITHUB_PAGES_HOST : otherHost ? {} : oldHost;
    const hostName = await ask('Hosting provider (who serves the files)', str('host-name'), known.name);
    const hosting: Provider = {
      name: hostName,
      country: await ask('Hosting provider country', str('host-country'), known.country),
      outsideEEA: yes(await ask('Is it outside the European Economic Area? (y/n)', str('host-outside-eea'), known.outsideEEA ? 'y' : 'n')),
    };
    if (hosting.outsideEEA) {
      hosting.safeguard = await ask(
        'Legal safeguard for the transfer (e.g. EU-US Data Privacy Framework)',
        str('host-safeguard'),
        known.safeguard ?? '',
      );
    }
    hosting.logRetentionDays =
      Number(
        await ask('How many days it keeps server logs (0 = it does not say)', str('host-log-days'), String(known.logRetentionDays ?? 0)),
      ) || 0;
    if (!hosting.logRetentionDays) {
      // No period: the criteria its own terms give, in each language of the site (nobody else's).
      const retention: Record<string, string> = {};
      for (const lang of langs) {
        const given = lang === defaultLocale ? (localizedRetention[lang] ?? str('host-log-retention')) : localizedRetention[lang];
        const text = await ask(
          `How long it keeps them, as its own terms say (one sentence in "${lang}")`,
          given,
          known.logRetention?.[lang] ?? '',
        );
        if (text.trim()) retention[lang] = text.trim();
      }
      hosting.logRetention = retention;
    }
    hosting.privacyUrl = await ask('Its privacy notice (web address, optional)', str('host-privacy-url'), known.privacyUrl ?? '');
    const emailProvider: Provider = {
      ...(legal.emailProvider ?? {}),
      name: str('email-name') ?? legal.emailProvider?.name ?? hosting.name,
      country: str('email-country') ?? legal.emailProvider?.country ?? hosting.country,
    };

    const answers: SetupAnswers = {
      siteId,
      siteName,
      ...where,
      locales: langs,
      defaultLocale,
      operator,
      authority,
      hosting,
      emailProvider,
      lastUpdated: new Date().toISOString().slice(0, 10),
    };
    const oldStart = GONE_START_KEYS.filter((key) => doc.hasIn(['start', key]));
    const text = applySetup(doc, answers).toString({ flowCollectionPadding: false });
    parseConfig(text, file); // same checks as the build; throws with a list of problems

    // With --dry-run the config alone goes to stdout, so it can be piped into a file.
    const say = v['dry-run'] ? console.error : console.log;
    if (v['dry-run']) {
      process.stdout.write(text);
    } else {
      writeFileSync(file, text);
      say(`\nsetup: wrote ${file} (${answers.siteName[defaultLocale]}, ${answers.url}${answers.basePath}, ${langs.join(' + ')})`);
    }
    if (siteId !== current.siteId) {
      say(`  note: a new site, siteId ${siteId}: progress learners saved on ${current.siteId ?? 'an older one'} does not show on it`);
    } else if (where.url !== current.url) {
      say(`  note: the same site at a new address (siteId ${siteId} stays). A site of your own: give it --name or --id`);
    }
    if (authority === oldAuthority && oldAuthority.name) {
      say(`  note: the data protection authority stays ${oldAuthority.name} (${oldAuthority.url}); another country: --authority <code>`);
    }
    if (oldStart.length) {
      say(
        `  note: took out start.${oldStart.join(' and start.')} (the old question "Do you have an email address?"). For the question "What do you want to do?", list its tasks under start.choices (docs/FORKING.md, "The start question")`,
      );
    }
    for (const line of missingLanguageFiles(langs)) say(`  next: ${line}`);
    const noRetention = missingLogRetention(parseConfig(text, file));
    if (noRetention.length) {
      say(
        `  next: how long ${hosting.name} keeps its server logs (${noRetention.join(', ')}): --host-log-days <n>, or --host-log-retention "…" as its terms say; a public build stops until then`,
      );
    }
    say('  next: check the legal pages for your country (docs/LEGAL-CHECKLIST.md), then npm run gate');
  } finally {
    rl?.close();
  }

  function pick(code: string) {
    const a = findAuthority(code);
    if (!a) throw new Error(`no built-in authority for "${code}": use --authority-name and --authority-url`);
    if (a.note) console.log(`  note: ${a.note}`);
    return { name: a.name, url: a.url };
  }
}

if (isMain(import.meta.url)) {
  main().catch((e) => {
    console.error(`setup: ${e instanceof Error ? e.message : e}`);
    process.exit(1);
  });
}
