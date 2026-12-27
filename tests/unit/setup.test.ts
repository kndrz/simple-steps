/**
 * npm run setup: writes a valid site.config.yaml for a fork and keeps everything else. Starts from a
 * pinned copy of upstream's config (tests/fixtures/config/), not the working tree's: in a fork that
 * ran setup, site.config.yaml is the fork's own (docs/FORKING.md), and these tests still hold there.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parseDocument } from 'yaml';
import { parseConfig } from '../../src/lib/config';
import { missingLogRetention, publicBuildProblem } from '../../src/lib/context';
import {
  address,
  AUTHORITIES,
  applySetup,
  dropGoneStartKeys,
  findAuthority,
  GITHUB_PAGES_HOST,
  missingOperatorFlags,
  newSiteId,
  siteIdFor,
  slugify,
  takeLocalizedNames,
} from '../../scripts/setup';

const shipped = readFileSync('tests/fixtures/config/upstream.site.config.yaml', 'utf8');
const spain = {
  siteId: 'pasos-faciles',
  siteName: { es: 'Pasos Fáciles', en: 'Easy Steps' },
  url: 'https://pasos.test',
  basePath: '/',
  locales: ['es', 'en'],
  defaultLocale: 'es',
  operator: { name: 'Asociación Ejemplo', address: 'Calle Mayor 1, Madrid', email: 'hola@pasos.test', companyCode: '', website: '' },
  authority: { name: findAuthority('es')!.name, url: findAuthority('es')!.url },
  hosting: { name: 'Hosting Ejemplo', country: 'España', logRetentionDays: 30 },
  emailProvider: { name: 'Correo Ejemplo', country: 'España' },
  lastUpdated: '2027-01-15',
};

describe('setup', () => {
  it('writes a config the build accepts, keeping comments and untouched settings', () => {
    const text = applySetup(parseDocument(shipped), spain).toString();
    const c = parseConfig(text);
    expect(c).toMatchObject({ siteId: 'pasos-faciles', defaultLocale: 'es', locales: ['es', 'en'], url: 'https://pasos.test' });
    expect(c.legal.dataProtectionAuthority.url).toBe('https://www.aepd.es');
    expect(c.siteName).toEqual(spain.siteName); // old names are gone, not merged
    expect(text).toContain('# The one deployment file');
    expect(text).not.toContain('upstream.test');
    expect(c.features).toEqual(parseConfig(shipped).features);
    expect(c.start).toEqual(parseConfig(shipped).start);
    // The operator details are this site's: they name its address, so a public build goes on.
    expect(c.operator.forUrl).toBe('https://pasos.test');
    expect(publicBuildProblem(c, {})).toBeNull();
  });

  it("the old address and authority in other languages do not stay with a new operator's", () => {
    const withNames = shipped
      .replace(/^( {2}address: .*\n)/m, '$1  addressIn:\n    en: Old Town, Oldland\n')
      .replace(/^( {4}name: .*\n)(?= {4}url:)/m, '$1    nameIn:\n      en: Old Authority\n');
    expect(parseConfig(withNames).operator.addressIn).toEqual({ en: 'Old Town, Oldland' });
    expect(parseConfig(withNames).legal.dataProtectionAuthority.nameIn).toEqual({ en: 'Old Authority' });
    const text = applySetup(parseDocument(withNames), spain).toString();
    expect(text).not.toContain('Old Town');
    expect(text).not.toContain('Old Authority');
  });

  it('an older config: the email question (start.noEmail / hasEmail) goes, nothing is guessed in its place', () => {
    // The block as upstream shipped it until 2026-12: the build stops on it (tests/unit/config.test.ts).
    const old = shipped.replace(/^start:\n(?:(?: {2}.*)?\n)*/m, 'start:\n  noEmail: 01-email\n  hasEmail: 05-first-ai-question\n\n');
    expect(old).toContain('noEmail');
    expect(() => parseConfig(old)).toThrow(/start\.noEmail, start\.hasEmail: the start question no longer asks/);
    const c = parseConfig(applySetup(parseDocument(old), spain).toString());
    expect(c.start).toBeUndefined();
    expect(c.features).toEqual(parseConfig(shipped).features); // the rest stays
    // Beside the new keys, only the old ones go, and setup is told which.
    const both = parseDocument(shipped.replace(/^start:\n/m, 'start:\n  hasEmail: 05-first-ai-question\n'));
    expect(dropGoneStartKeys(both)).toEqual(['hasEmail']);
    expect(parseConfig(both.toString()).start).toEqual(parseConfig(shipped).start);
    expect(dropGoneStartKeys(parseDocument(shipped))).toEqual([]);
  });

  it('a new site starts strict: no lesson marked unverified: goes live (allowUnverified: false)', () => {
    const shippedDoc = parseDocument(shipped.replace(/^allowUnverified: .*$/m, 'allowUnverified: true'));
    expect(parseConfig(applySetup(shippedDoc, spain).toString()).allowUnverified).toBe(false);
    // Run again on the same site (a new domain, say): its own choice stays.
    const again = parseDocument(
      applySetup(parseDocument(shipped), spain)
        .toString()
        .replace(/^allowUnverified: .*$/m, 'allowUnverified: true'),
    );
    expect(parseConfig(applySetup(again, spain).toString()).allowUnverified).toBe(true);
    // Given as the site's address, the choice moves with the site to its new address.
    const byAddress = parseDocument(
      applySetup(parseDocument(shipped), spain)
        .toString()
        .replace(/^allowUnverified: .*$/m, `allowUnverified: ${spain.url}`),
    );
    const moved = parseConfig(applySetup(byAddress, { ...spain, url: 'https://pasos.example' }).toString());
    expect(moved.allowUnverified).toBe('https://pasos.example');
    // The shipped config (the upstream site's address) gives a new site nothing.
    expect(parseConfig(applySetup(parseDocument(shipped), spain).toString()).allowUnverified).toBe(false);
  });

  it("a new site keeps none of the old site's country websites (countrySites)", () => {
    const withSites = `${shipped.replace(/^countrySites:[\s\S]*?(?=^\S|(?![\s\S]))/m, '')}\ncountrySites:\n  doctorBooking: {url: https://booking.example, name: Booking}\n`;
    expect(parseConfig(withSites).countrySites.doctorBooking?.name).toBe('Booking');
    const fresh = applySetup(parseDocument(withSites), spain).toString();
    expect(fresh).not.toContain('booking.example');
    expect(parseConfig(fresh).countrySites).toEqual({});
    // The same site again (a new domain, say) keeps them.
    const again = applySetup(parseDocument(withSites.replace(/^siteId: .*$/m, `siteId: ${spain.siteId}`)), spain).toString();
    expect(parseConfig(again).countrySites.doctorBooking?.url).toBe('https://booking.example');
  });

  it('a new site keeps none of the old names: its other languages start from its own name', () => {
    const fixture = 'tests/fixtures/config/upstream.site.config.yaml';
    const setup = (...args: string[]) =>
      parseConfig(
        execFileSync(process.execPath, ['scripts/setup.ts', '--yes', '--dry-run', '--config', fixture, ...args], {
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'pipe'],
        }).replace(/\nsetup: [\s\S]*$|\n {2}next: [\s\S]*$/, '\n'),
      );
    const answers = ['--domain', 'pasos.test', '--operator-name', 'Asociación Ejemplo', '--authority', 'ES'];
    answers.push('--operator-address', 'Calle Mayor 1, Madrid', '--operator-email', 'hola@pasos.test'); // a new address names all of them
    expect(setup('--name', 'Pasos Fáciles', '--langs', 'es,en', ...answers).siteName).toEqual({ es: 'Pasos Fáciles', en: 'Pasos Fáciles' });
    expect(setup('--name', 'Pasos Fáciles', '--name-en', 'Easy Steps', '--langs', 'es,en', ...answers).siteName.en).toBe('Easy Steps');
    // The same site (its siteId stays): its other names stay too.
    expect(setup('--name', 'Upstream LT', '--id', 'simple-steps', '--langs', 'lt,en', ...answers).siteName.en).toBe('Upstream EN');
  });

  it('the same site keeps its siteId, so its learners keep their progress; a new site gets its own', () => {
    const now = { siteId: 'own-id', siteName: { lt: 'Vardas', en: 'Name' }, url: 'https://a.test', basePath: '/' };
    const at = (url: string, basePath = '/') => ({ url, basePath });
    expect(siteIdFor(now, 'Vardas', at('https://a.test'))).toBe('own-id'); // nothing changed
    expect(siteIdFor(now, 'Name', at('https://b.test'))).toBe('own-id'); // moved to a new address
    expect(siteIdFor(now, 'New name', at('https://a.test'))).toBe('own-id'); // renamed at its address
    expect(siteIdFor(now, 'New name', at('https://b.test'))).toBe('new-name'); // a fork's first setup
    expect(siteIdFor(now, 'New name', at('https://a.test', '/other/'))).toBe('new-name'); // another site on the same host
    expect(siteIdFor({}, 'New name', at('https://a.test'))).toBe('new-name');
    // The whole command: run again without a change, the config keeps its id, names and own choices.
    const run = spawnSync(
      process.execPath,
      ['scripts/setup.ts', '--yes', '--dry-run', '--config', 'tests/fixtures/config/upstream.site.config.yaml'],
      { encoding: 'utf8' },
    );
    expect(run.status, run.stderr).toBe(0);
    const [before, after] = [parseConfig(shipped), parseConfig(run.stdout)]; // the config alone, the notes go to stderr
    expect({ ...after, legal: 0 }).toEqual({ ...before, legal: 0 }); // legal.lastUpdated is today
  });

  it('a host that names no period: its own terms per language, or a public build stops', () => {
    const run = (...args: string[]) =>
      parseConfig(
        execFileSync(
          process.execPath,
          [
            'scripts/setup.ts',
            '--yes',
            '--dry-run',
            '--config',
            'tests/fixtures/config/upstream.site.config.yaml',
            '--name',
            'Pasos Fáciles',
            '--langs',
            'es,en',
            '--operator-name',
            'Asociación Ejemplo',
            '--operator-address',
            'Calle Mayor 1, Madrid',
            '--operator-email',
            'hola@pasos.test',
            '--authority',
            'ES',
            ...args,
          ],
          { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
        ).replace(/\nsetup: [\s\S]*$|\n {2}next: [\s\S]*$/, '\n'),
      );
    // GitHub Pages: its English sentence is known; the Spanish one is the fork's to write.
    const github = run('--github-pages', 'lucia/pasos');
    expect(missingLogRetention(github)).toEqual(['es']);
    expect(publicBuildProblem(github, {})).toMatch(/logRetention: es/);
    const said = 'GitHub no fija un plazo: guarda los registros mientras los necesita para su seguridad.';
    const withEs = run('--github-pages', 'lucia/pasos', '--host-log-retention', said);
    expect(withEs.legal.hostingProvider.logRetention).toEqual({ es: said, en: GITHUB_PAGES_HOST.logRetention!.en });
    expect(publicBuildProblem(withEs, {})).toBeNull();
    // Another host: nothing of GitHub's carries over; its days, or its own words in each language.
    const other = run('--domain', 'pasos.test', '--host-name', 'Hosting Ejemplo S.L.', '--host-country', 'España');
    expect(other.legal.hostingProvider.logRetention).toEqual({});
    expect(missingLogRetention(other)).toEqual(['es', 'en']);
    expect(
      missingLogRetention(
        run('--domain', 'pasos.test', '--host-name', 'Hosting Ejemplo S.L.', '--host-country', 'España', '--host-log-days', '30'),
      ),
    ).toEqual([]);
    const words = run(
      '--domain',
      'pasos.test',
      '--host-name',
      'H S.L.',
      '--host-country',
      'España',
      '--host-log-retention',
      'Siete días.',
      '--host-log-retention-en',
      'Seven days.',
    );
    expect(words.legal.hostingProvider.logRetention).toEqual({ es: 'Siete días.', en: 'Seven days.' });
  });

  it("a new address never keeps the old operator or authority without a word (the guide's GitHub Pages command alone)", () => {
    const old = { name: 'Upstream Operator', forUrl: 'https://upstream.test' };
    const all = { 'operator-name': 'A', 'operator-address': 'B', 'operator-email': 'c@d.test', authority: 'ES' };
    const flags = ['--operator-name', '--operator-address', '--operator-email', '--authority'];
    const fork = 'https://lucia.github.io';
    expect(missingOperatorFlags(old, 'https://upstream.test', 'https://upstream.test', {})).toEqual([]); // the same address
    expect(missingOperatorFlags(old, 'https://upstream.test', fork, {})).toEqual(flags);
    expect(missingOperatorFlags(old, 'https://upstream.test', fork, all)).toEqual([]);
    expect(missingOperatorFlags(old, 'https://upstream.test', fork, { 'same-operator': true })).toEqual([]);
    expect(missingOperatorFlags(old, 'https://upstream.test', fork, { ...all, authority: undefined, 'authority-name': 'X' })).toEqual([
      '--authority',
    ]);
    expect(missingOperatorFlags(old, 'https://upstream.test', fork, { ...all, 'operator-email': ' ' })).toEqual(['--operator-email']);
    // A config copied by hand to the fork's url: its details are still for the address operator.forUrl names.
    expect(missingOperatorFlags(old, fork, fork, {})).toEqual(flags);
    // The template's empty operator: nothing to keep (a public build stops on the template values).
    expect(missingOperatorFlags({ name: '' }, 'https://upstream.test', fork, {})).toEqual([]);

    const setup = (...args: string[]) =>
      spawnSync(
        process.execPath,
        ['scripts/setup.ts', '--yes', '--dry-run', '--config', 'tests/fixtures/config/upstream.site.config.yaml', ...args],
        {
          encoding: 'utf8',
        },
      );
    const alone = setup('--github-pages', 'lucia/simple-steps', '--host-log-retention', 'GitHub no fija un plazo.');
    expect(alone.status).toBe(1);
    expect(alone.stdout).toBe(''); // nothing written
    expect(alone.stderr).toContain(
      `give ${flags.join(', ')}, or --same-operator if Upstream Operator (hello@upstream.test) runs this site too`,
    );
    const moved = setup('--github-pages', 'lucia/simple-steps', '--host-log-retention', 'GitHub no fija un plazo.', '--same-operator');
    expect(moved.status, moved.stderr).toBe(0);
    expect(parseConfig(moved.stdout).operator).toMatchObject({ name: 'Upstream Operator', forUrl: fork });
    expect(moved.stderr).toContain('the data protection authority stays Upstream Data Protection Authority');
    const half = setup('--github-pages', 'lucia/simple-steps', '--same-operator', '--authority-url', 'https://dpa.test');
    expect(half.status).toBe(1);
    expect(half.stderr).toContain('give both --authority-name and --authority-url');
  });

  it("a new operator keeps none of the old one's optional details; the same one at a new address keeps them", () => {
    const file = join(mkdtempSync(join(tmpdir(), 'setup-')), 'site.config.yaml');
    writeFileSync(
      file,
      shipped.replace(/^( {2}companyCode: )""/m, '$1"UP-123"').replace(/^( {2}website: )""/m, '$1https://upstream.test/about'),
    );
    const setup = (...args: string[]) =>
      spawnSync(process.execPath, ['scripts/setup.ts', '--yes', '--dry-run', '--config', file, ...args], { encoding: 'utf8' });
    expect(parseConfig(readFileSync(file, 'utf8')).operator.companyCode).toBe('UP-123');
    const fork = setup(
      '--domain',
      'pasos.test',
      '--operator-name',
      'Asociación Ejemplo',
      '--operator-address',
      'Calle Mayor 1, Madrid',
      '--operator-email',
      'hola@pasos.test',
      '--authority',
      'ES',
    );
    expect(fork.status, fork.stderr).toBe(0);
    expect(parseConfig(fork.stdout).operator).toMatchObject({
      name: 'Asociación Ejemplo',
      companyCode: '',
      website: '',
      forUrl: 'https://pasos.test',
    });
    const same = setup('--domain', 'new.upstream.test', '--same-operator');
    expect(same.status, same.stderr).toBe(0);
    expect(parseConfig(same.stdout).operator).toMatchObject({
      companyCode: 'UP-123',
      website: 'https://upstream.test/about',
      forUrl: 'https://new.upstream.test',
    });
  });

  it.each([
    [{ domain: 'pasosfaciles.es' }, { url: 'https://pasosfaciles.es', basePath: '/' }],
    [{ url: 'https://example.org/pasos/' }, { url: 'https://example.org', basePath: '/pasos/' }],
    [{ githubPages: 'Lucia/pasos' }, { url: 'https://lucia.github.io', basePath: '/pasos/' }],
    [{ githubPages: 'lucia/lucia.github.io' }, { url: 'https://lucia.github.io', basePath: '/' }],
  ])('address %o', (input, expected) => {
    expect(address(input)).toEqual(expected);
  });

  it('slugify makes a valid siteId', () => {
    expect(slugify('Pasos Fáciles!')).toBe('pasos-faciles');
    expect(slugify('Ir aš moku')).toBe('ir-as-moku');
  });

  it('a name in another alphabet gets a fresh siteId from the address, never the old one', () => {
    expect(newSiteId('Απλά Βήματα', { url: 'https://aplavimata.gr', basePath: '/' })).toBe('aplavimata-gr');
    expect(newSiteId('簡單步驟', { url: 'https://lucia.github.io', basePath: '/bu/' })).toBe('lucia-github-io-bu');
    expect(newSiteId('Pasos Fáciles', { url: 'https://aplavimata.gr', basePath: '/' })).toBe('pasos-faciles');
  });

  it('a whole Greek setup: its own id and names, strict about unverified lessons', () => {
    const text = execFileSync(
      process.execPath,
      [
        'scripts/setup.ts',
        '--yes',
        '--dry-run',
        '--config',
        'tests/fixtures/config/upstream.site.config.yaml',
        '--name',
        'Απλά Βήματα',
        '--langs',
        'el,en',
        '--domain',
        'aplavimata.gr',
        '--operator-name',
        'Σύλλογος Παράδειγμα',
        '--operator-address',
        'Οδός Αθηνάς 1, 105 51 Αθήνα',
        '--operator-email',
        'geia@aplavimata.gr',
        '--authority',
        'GR',
        '--host-name',
        'Φιλοξενία Παράδειγμα',
        '--host-country',
        'Ελλάδα',
        '--host-log-days',
        '14',
      ],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
    ).replace(/\nsetup: [\s\S]*$|\n {2}next: [\s\S]*$/, '\n');
    const c = parseConfig(text);
    expect(c.siteId).toBe('aplavimata-gr');
    expect(c.siteName).toEqual({ el: 'Απλά Βήματα', en: 'Απλά Βήματα' }); // not upstream's English name
    expect(c.allowUnverified).toBe(false);
    expect(c.legal.dataProtectionAuthority.url).toBe(findAuthority('GR')!.url);
    expect(text).not.toMatch(/Upstream|upstream\.test/);
    expect(publicBuildProblem(c, {})).toBeNull();
  });

  it('--name-<lang> flags are taken out before the other flags are read', () => {
    expect(takeLocalizedNames(['--name-en', 'Easy Steps', '--yes', '--name-pt-BR=Passos'])).toEqual({
      names: { en: 'Easy Steps', 'pt-BR': 'Passos' },
      rest: ['--yes'],
    });
  });

  it('the built-in authorities cover every EU country, with https addresses', () => {
    const eu = 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE'.split(' ');
    for (const code of eu) expect(findAuthority(code), code).toBeDefined();
    for (const a of AUTHORITIES) expect(a.url, a.country).toMatch(/^https:\/\/[^/]+$/);
    expect(new Set(AUTHORITIES.map((a) => a.country)).size).toBe(AUTHORITIES.length);
  });
});
