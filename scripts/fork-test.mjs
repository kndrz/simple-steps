#!/usr/bin/env node
/**
 * The fork test (the project's hard rule): "a developer in Spain forks the project, adapts it to Spanish,
 * buys a domain, has a fully working Spanish website".
 *
 * Does what docs/FORKING.md says, with the same commands, in a scratch copy (.fork-test/):
 *   1. npm run new-locale -- es --from en      (Spanish from the English template, lessons as drafts,
 *      quotation marks and alphabet left empty for the translator)
 *   2. "translate": a few UI strings, publish every lesson and page except one of each (those must
 *      not be built from the draft; learners see the English version, marked "not translated yet");
 *      lessons:check must stop copied country facts, English screenshots and a language without its
 *      own quotation marks and alphabet: the country places are rewritten, the marks filled in, the
 *      lessons with screenshots wait in review
 *   3. a config copied by hand to the fork's address must not publish unverified lessons; then
 *      npm run setup -- --yes …                  (Spanish default, fake operator, other domain, under /pasos/)
 *   4. delete Lithuanian (content/lt/, locales/lt.json, its media: docs/FORKING.md says a fork may),
 *      then npm run lessons:check, npm run i18n:status (and --strict) and the unit tests, as the fork's own gate runs them
 *      (but two files that read nothing a fork changes: sameInFork below)
 *   5. build; checks of the public build (sitemap, no noindex, no "test site"), 6. a preview build with drafts
 * Then fails if anything from the original deployment leaks into the fork's build:
 * Lithuanian letters, /lt/ pages, the original site names, operator, domain or authority.
 */
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parse, parseDocument } from 'yaml';
import { externalRequestsInHtml, findLeaks, scanDist } from './lib/scan.mjs';

const root = resolve('.');
const work = join(root, '.fork-test');
const skip = new Set([
  'node_modules',
  'dist',
  'dist-sync',
  'dist-capture',
  '.cache',
  '.git',
  '.astro',
  '.fork-test',
  'test-results',
  'playwright-report',
]);

rmSync(work, { recursive: true, force: true });
mkdirSync(work);
for (const name of readdirSync(root)) {
  if (skip.has(name)) continue;
  cpSync(join(root, name), join(work, name), {
    recursive: true,
    filter: (src) => !src.startsWith(join(root, 'docs/screenshots')),
  });
}
// A fork is a git clone: new-locale records the commit each translation starts from
// (translatedFrom), and lessons:check and i18n:status read it. One commit of the copy stands in.
const git = (...args) =>
  execFileSync('git', ['-c', 'user.name=fork-test', '-c', 'user.email=fork-test@example.invalid', '-c', 'commit.gpgsign=false', ...args], {
    cwd: work,
    stdio: 'ignore',
  });
git('init', '-q');
git('add', '-A');
git('commit', '-qm', 'fork');
symlinkSync(join(root, 'node_modules'), join(work, 'node_modules'), 'dir');

const env = { ...process.env };
delete env.SITE_CONFIG;
delete env.SHOW_DRAFTS;
delete env.NOINDEX; // the fork is a public build: real operator, sitemap, no "test site" note
/** Run one of the project's own commands inside the fork, as a person would. */
const run = (script, args = [], stdio = 'ignore') =>
  execFileSync(process.execPath, [join(work, script), ...args], { cwd: work, env, stdio: ['ignore', stdio, 'inherit'] });

// --- 1. new language from the English template
run('scripts/new-locale.ts', ['es', '--from', 'en']);
// The quotation marks and the alphabet are the translator's to write (new-locale leaves them empty):
// copied from English, the quote and bracket rules of lessons:check would hold Spanish to English
// marks, or skip it without a word.
const esUi = join(work, 'locales/es.json');
const metaOf = (lang) => JSON.parse(readFileSync(join(work, 'locales', `${lang}.json`), 'utf8')).meta;
if (metaOf('es').quotes !== '' || metaOf('es').letters !== '') {
  console.error(`fork-test: new-locale copied meta.quotes / meta.letters from en: ${JSON.stringify(metaOf('es'))}`);
  process.exit(1);
}

// --- 2. the translator's work: some UI strings, every lesson and page published but one of each
// (and the lessons whose screenshots are not captured in Spanish yet: in review)
const exportAbout = 'Todo lo que esta web guarda sobre ti.';
writeFileSync(
  esUi,
  readFileSync(esUi, 'utf8')
    .replace('"home": "Home"', '"home": "Inicio"')
    .replace(/"exportAbout": "(?:[^"\\]|\\.)*"/, `"exportAbout": ${JSON.stringify(exportAbout)}`),
);
const stillDraft = '07-family-message';
const draftPage = 'terms';
const draftMark = 'BORRADOR SIN PUBLICAR';
const publish = (file) => writeFileSync(file, readFileSync(file, 'utf8').replace(/^status: draft$/m, 'status: published'));
for (const id of readdirSync(join(work, 'content/es/lessons'))) {
  const file = join(work, 'content/es/lessons', id, 'index.md');
  if (id !== stillDraft) publish(file);
  else writeFileSync(file, readFileSync(file, 'utf8').replace(/^title: .*$/m, `title: ${draftMark}`));
}
// A copied country fact may not go live (docs/LESSONS.md#country-facts): lessons:check stops it...
/** What lessons:check of the Spanish lessons says when it fails ('' when it passes). */
function lessonsCheckOutput(extraEnv = {}) {
  try {
    execFileSync(process.execPath, [join(work, 'scripts/lessons-check.ts'), '--quiet', '--lang', 'es'], {
      cwd: work,
      env: { ...env, ...extraEnv },
      stdio: 'pipe',
    });
    return '';
  } catch (e) {
    return String(e.stdout ?? '');
  }
}
const copied = lessonsCheckOutput();
// ...as it stops a language without its own quotation marks and alphabet...
if (!/es {2}locales\/es\.json: meta\.quotes is ""/.test(copied) || !/es {2}locales\/es\.json: meta\.letters is ""/.test(copied)) {
  console.error(`fork-test: lessons:check let a language without meta.quotes / meta.letters through:\n${copied.slice(0, 2000)}`);
  process.exit(1);
}
if (
  !/es\/04-scams .*step 2 tip is word for word the one of en .*\[country\]/.test(copied) ||
  !/es\/04-scams .*step 2 tip holds a fact of one country in en .*countryChecked.*\[country\]/.test(copied)
) {
  console.error(`fork-test: lessons:check let a published copy of an English country fact through:\n${copied.slice(0, 2000)}`);
  process.exit(1);
}
// ...and English screenshots: new-locale copied them as stand-ins (media/es/, third-party/es/).
// Until the translator captures them in Spanish, those lessons wait in review: Spanish visitors
// get the English lesson meanwhile.
const withCopies = readdirSync(join(work, 'content/es/lessons')).filter(
  (id) => existsSync(join(work, 'public/media/es', id)) || existsSync(join(work, 'public/third-party/es', id)),
);
if (!withCopies.length || !withCopies.every((id) => new RegExp(`es/${id} .*is the en file byte for byte.*\\[media-copy\\]`).test(copied))) {
  console.error(
    `fork-test: lessons:check let English screenshots through in ${withCopies.join(', ') || 'no lesson'}:\n${copied.slice(0, 2000)}`,
  );
  process.exit(1);
}
for (const id of withCopies) {
  const file = join(work, 'content/es/lessons', id, 'index.md');
  writeFileSync(file, readFileSync(file, 'utf8').replace(/^status: published$/m, 'status: review'));
}
// The translator writes Spanish quotation marks and alphabet, and puts the lessons' quotes in them.
writeFileSync(
  esUi,
  readFileSync(esUi, 'utf8')
    .replace(/"quotes": ""/, '"quotes": "«»"')
    .replace(/"letters": ""/, '"letters": "aábcdeéfghiíjklmnñoópqrstuúüvwxyz"'),
);
for (const id of readdirSync(join(work, 'content/es/lessons'))) {
  for (const name of readdirSync(join(work, 'content/es/lessons', id)).filter((f) => /\.(md|yaml)$/.test(f))) {
    const file = join(work, 'content/es/lessons', id, name);
    writeFileSync(file, readFileSync(file, 'utf8').replaceAll('“', '«').replaceAll('”', '»'));
  }
}
// ...so the translator rewrites every place a lesson lists under country:, here with one made-up fact,
// and says so for each place (countryChecked:).
const fact = 'En España: llama al 091 o denúncialo en la web de la Policía Nacional.';
for (const id of readdirSync(join(work, 'content/es/lessons'))) {
  const file = join(work, 'content/es/lessons', id, 'index.md');
  const [, front = '', body = ''] = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  const doc = parseDocument(front);
  const places = Object.keys(doc.toJS().country ?? {});
  for (const place of places) {
    const [, n, field] = place.match(/^(?:short|step) (\d+)(?: (tip|warning))?$/) ?? [];
    if (place === 'title' || place === 'summary') doc.set(place, fact);
    else if (field) doc.setIn(['steps', Number(n) - 1, field], fact);
    else if (n) doc.setIn(['short', Number(n) - 1], fact);
  }
  if (places.length) doc.set('countryChecked', doc.createNode(places, { flow: true }));
  writeFileSync(file, `---\n${doc.toString({ lineWidth: 0, flowCollectionPadding: false })}---\n${body}`);
}
for (const name of readdirSync(join(work, 'content/es/pages'))) {
  const file = join(work, 'content/es/pages', name);
  if (name !== `${draftPage}.md`) publish(file);
  else writeFileSync(file, readFileSync(file, 'utf8').replace(/^title: .*$/m, `title: ${draftMark}`));
}

// --- 3. the fork's own deployment config, through npm run setup
const original = parse(readFileSync(join(root, 'site.config.yaml'), 'utf8'));
// Upstream publishes its unverified lessons (allowUnverified: its own address)...
if (/es\/16-chatgpt .*\[unverified\]/.test(copied)) {
  console.error(`fork-test: the upstream config stops unverified lessons:\n${copied.slice(0, 2000)}`);
  process.exit(1);
}
// ...but a fork that copies site.config.yaml by hand and changes the address (no npm run setup)
// does not inherit that choice: allowUnverified names upstream's address, not the fork's.
const handCopy = parseDocument(readFileSync(join(work, 'site.config.yaml'), 'utf8'));
handCopy.set('url', 'https://pasos-fork.example');
handCopy.set('siteId', 'pasos-a-mano');
mkdirSync(join(work, '.cache'), { recursive: true });
writeFileSync(join(work, '.cache/hand-copied.site.config.yaml'), handCopy.toString());
const byHand = lessonsCheckOutput({ SITE_CONFIG: join(work, '.cache/hand-copied.site.config.yaml') });
if (!/es\/16-chatgpt .*\[unverified\]/.test(byHand)) {
  console.error(`fork-test: a config copied by hand to another address publishes unverified lessons:\n${byHand.slice(0, 2000)}`);
  process.exit(1);
}
const fork = {
  url: 'https://pasos-fork.example',
  basePath: '/pasos/',
  locales: ['es', 'en'],
  siteName: { es: 'Pasos Fáciles Prueba', en: 'Easy Steps Test' },
  operator: { name: 'Fork Test Operator S.L.', address: 'Calle Falsa 123, 28000 Madrid, España', email: 'hola@pasos-fork.example' },
  authority: 'ES',
  authorityUrl: 'https://www.aepd.es',
  start: original.start,
};
run('scripts/setup.ts', [
  '--yes',
  '--name',
  fork.siteName.es,
  '--name-en',
  fork.siteName.en,
  '--url',
  `${fork.url}${fork.basePath}`,
  '--langs',
  fork.locales.join(','),
  '--operator-name',
  fork.operator.name,
  '--operator-address',
  fork.operator.address,
  '--operator-email',
  fork.operator.email,
  '--company-code',
  'B00000000',
  '--operator-website',
  '',
  '--authority',
  fork.authority,
  '--host-name',
  'Hosting Ejemplo S.A.',
  '--host-country',
  'España',
  '--email-name',
  'Correo Ejemplo S.A.',
  '--email-country',
  'España',
]);
const written = parse(readFileSync(join(work, 'site.config.yaml'), 'utf8'));
if (written.siteId !== 'pasos-faciles-prueba' || written.defaultLocale !== 'es') {
  console.error(`fork-test: npm run setup wrote an unexpected config (siteId ${written.siteId}, defaultLocale ${written.defaultLocale})`);
  process.exit(1);
}
// A new site starts strict: lessons whose words nobody read off the real screen (unverified:) stop
// lessons:check. This fork accepts them with the note on their pages (allowUnverified: its address).
const unverified = lessonsCheckOutput();
if (written.allowUnverified !== false || !/es\/16-chatgpt .*\[unverified\]/.test(unverified)) {
  console.error(
    `fork-test: a new site publishes unverified lessons (allowUnverified: ${written.allowUnverified}):\n${unverified.slice(0, 2000)}`,
  );
  process.exit(1);
}
const configDoc = parseDocument(readFileSync(join(work, 'site.config.yaml'), 'utf8'));
configDoc.set('allowUnverified', written.url);
writeFileSync(join(work, 'site.config.yaml'), configDoc.toString());

// --- 4. the fork drops Lithuanian (docs/FORKING.md: "Delete content/lt/, locales/lt.json and
// public/media/lt/ if you like"), then runs its own gate: lesson checks, the translation to-do list
// (it must know the draft) and the unit tests, which must not need a language the fork deleted.
const originalLang = original.defaultLocale;
for (const p of [
  `content/${originalLang}`,
  `locales/${originalLang}.json`,
  `public/media/${originalLang}`,
  `public/third-party/${originalLang}`,
]) {
  rmSync(join(work, p), { recursive: true, force: true });
}
run('scripts/lessons-check.ts', ['--quiet'], 'pipe');
const status = JSON.parse(run('scripts/i18n-status.ts', ['--json', '--lang', 'es'], 'pipe').toString())[0];
if (
  status.lessons.unpublished
    .map((l) => l.id)
    .sort()
    .join() !== [stillDraft, ...withCopies].sort().join() ||
  status.pagesUnpublished.join() !== draftPage ||
  status.ui.missing.length
) {
  console.error(`fork-test: i18n:status does not match the fork (${JSON.stringify(status.lessons.unpublished)})`);
  process.exit(1);
}
// The fork's gate: every published translation names its source, though English's (lt) is gone.
try {
  run('scripts/i18n-status.ts', ['--strict'], 'pipe');
} catch (e) {
  console.error(`fork-test: i18n:status --strict fails in the fork:\n${e.stderr ?? e.message}`);
  process.exit(1);
}

// Two test files read nothing the fork changes, so the run before this one (npm run test) already
// gave their answer: lesson-tools builds its own scratch copies from content/en, locales/en.json
// and public/media/en (the fork leaves English as it is) and runs the tools there; cli only asks
// every tool for --help. Together over half of the suite's time. Every other test runs in the fork.
const sameInFork = ['lesson-tools', 'cli'];
for (const name of sameInFork) {
  const file = join(work, `tests/unit/${name}.test.ts`);
  if (!existsSync(file) || /site\.config|SITE_CONFIG/.test(readFileSync(file, 'utf8'))) {
    console.error(`fork-test: tests/unit/${name}.test.ts is gone or reads the site config a fork changes: take it out of sameInFork`);
    process.exit(1);
  }
}
try {
  const vitest = [join(root, 'node_modules/vitest/vitest.mjs'), 'run', '--config', 'tests/config/vitest.config.ts'];
  execFileSync(process.execPath, [...vitest, ...sameInFork.flatMap((name) => ['--exclude', `**/${name}.test.ts`])], {
    cwd: work,
    env,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
} catch (e) {
  const out = `${e.stdout ?? ''}${e.stderr ?? ''}`.split('\n').filter((l) => /FAIL|×|AssertionError|Error:/.test(l));
  console.error(`fork-test: the unit tests fail in a fork without ${originalLang}:\n${out.slice(0, 40).join('\n')}`);
  process.exit(1);
}

// --- 5. build
execFileSync(process.execPath, [join(root, 'node_modules/astro/bin/astro.mjs'), 'build'], {
  cwd: work,
  env,
  stdio: ['ignore', 'ignore', 'inherit'],
});

// --- checks
const dist = join(work, 'dist');
const problems = [];
const must = (ok, msg) => ok || problems.push(msg);

const read = (p) => readFileSync(join(dist, p), 'utf8');
// The default language (es) lives at the root of the base path, English under /en/.
must(existsSync(join(dist, 'index.html')), 'no home page at the root');
must(existsSync(join(dist, 'en/index.html')), 'no en/ home page');
must(!existsSync(join(dist, 'lt')), 'lt/ pages were built although lt is switched off');
must(!existsSync(join(dist, 'media/lt')), 'media/lt/ was copied although lt is switched off');
must(!existsSync(join(dist, 'en/lessons/900-device-test')), 'a test lesson of npm run devices-e2e was built');
must(/<html lang="es"/.test(read('index.html')), 'the root is not the Spanish home (lang="es")');
must(/<html lang="en"/.test(read('en/index.html')), 'en/ is not the English home');
must(/href="\/pasos\/lessons\/"/.test(read('index.html')), 'links do not use the /pasos/ base path');
must(!/href="\/pasos\/es\//.test(read('index.html') + read('lessons/index.html')), 'a link still has /es/ in it');
must(read('index.html').includes('<link rel="canonical" href="https://pasos-fork.example/pasos/">'), 'canonical of home is not the root');
must(read('index.html').includes('hreflang="en" href="https://pasos-fork.example/pasos/en/"'), 'no hreflang link to /pasos/en/');
must(
  read('en/lessons/index.html').includes('hreflang="es" href="https://pasos-fork.example/pasos/lessons/"'),
  'English page does not point to the Spanish one at the root',
);
// Old addresses with the default language in them forward to the root.
must(
  existsSync(join(dist, 'es/lessons/index.html')) && read('es/lessons/index.html').includes('url=/pasos/lessons/'),
  'old /pasos/es/lessons/ does not forward to /pasos/lessons/',
);
must(read('imprint/index.html').includes(fork.operator.name), 'imprint does not show the fork operator');
// A public build: sitemap with the fork's own addresses, robots.txt names it, no noindex, no test note.
must(existsSync(join(dist, 'sitemap.xml')), 'a public build has no sitemap.xml');
/** Lessons whose `needs:` switch is off on the fork: their page stays, no list or sitemap names them. */
const switchedOff = readdirSync(join(work, 'content/en/lessons')).filter((id) => {
  const md = join(work, 'content/en/lessons', id, 'index.md');
  const need = existsSync(md) ? readFileSync(md, 'utf8').match(/^needs:\s*(\w+)\s*$/m)?.[1] : undefined;
  return need !== undefined && !written.features?.[need];
});
if (existsSync(join(dist, 'sitemap.xml'))) {
  const sitemap = read('sitemap.xml');
  must(
    sitemap.includes('<loc>https://pasos-fork.example/pasos/lessons/00-how-to-use/</loc>'),
    'sitemap lacks a lesson at the fork address',
  );
  must(sitemap.includes('<loc>https://pasos-fork.example/pasos/en/</loc>'), 'sitemap lacks the English home');
  for (const path of ['lessons/topics/', 'levels/', 'where/']) {
    must(sitemap.includes(`<loc>https://pasos-fork.example/pasos/${path}</loc>`), `sitemap lacks /pasos/${path}`);
  }
  must(!sitemap.includes('/pasos/where/2/'), 'sitemap lists a question after the first of "Where do I start?"');
  must(!sitemap.includes('/progress/'), 'sitemap lists a device-only page');
  // A lesson whose switch is off on the fork (needs: emailCodeLogin without login) keeps its page, unlisted.
  for (const id of switchedOff) must(!sitemap.includes(`/${id}/`), `sitemap lists ${id}, whose switch is off`);
}
must(read('robots.txt').includes('Sitemap: https://pasos-fork.example/pasos/sitemap.xml'), 'robots.txt does not name the sitemap');
must(!read('index.html').includes('name="robots"'), 'a public build tells search engines to skip it');
must(!/test site|bandomoji/i.test(read('imprint/index.html') + read('privacy/index.html')), 'a public build says "test site"');
must(
  read('privacy/index.html').includes('We do not transfer data outside the European Economic Area'),
  'privacy: an EU host must say "no transfer outside the EEA"',
);
must(read('privacy/index.html').includes(fork.authorityUrl), 'privacy notice lacks the fork authority');
must(read('index.html').includes(fork.siteName.es), 'home does not show the fork site name');
must(/href="\/pasos\/start\/"/.test(read('index.html')), 'the big home button does not lead to the start question');
must(
  existsSync(join(dist, 'start/index.html')) &&
    read('start/index.html').includes(`href="/pasos/lessons/${fork.start.noEmail}/"`) &&
    read('start/index.html').includes(`href="/pasos/lessons/${fork.start.hasEmail}/"`),
  'start question does not lead to the two lessons named in the config',
);
must(/href="\/pasos\/lessons\/" data-skip/.test(read('start/index.html')), 'the start question cannot be skipped');
must(existsSync(join(dist, 'who/index.html')), 'no "who is learning" page');
// Levels, tracks and short versions come from content/es/ (copied from the English template). The
// lessons list and home go level by level, the list by topic track by track; a level or a track
// without lessons is not shown and has no page.
const frontMatter = (key) =>
  new Set(
    readdirSync(join(work, 'content/es/lessons')).map(
      (id) => readFileSync(join(work, 'content/es/lessons', id, 'index.md'), 'utf8').match(new RegExp(`^${key}: (\\S+)$`, 'm'))?.[1],
    ),
  );
const groups = parse(readFileSync(join(work, 'content/es/groups.yaml'), 'utf8')).groups;
const usedTracks = frontMatter('group');
must(
  groups.some((g) => usedTracks.has(g.id)),
  'no track of content/es/groups.yaml has lessons',
);
const topics = existsSync(join(dist, 'lessons/topics/index.html')) ? read('lessons/topics/index.html') : '';
must(topics, 'no list of lessons by topic (lessons/topics/)');
for (const g of groups) {
  const listed = topics.includes(`id="group-${g.id}"`);
  if (usedTracks.has(g.id)) must(listed, `the list by topic lacks the track "${g.id}"`);
  else must(!listed, `the list by topic shows the track "${g.id}", which has no lessons`);
}
const levels = parse(readFileSync(join(work, 'content/es/levels.yaml'), 'utf8')).levels;
const usedLevels = frontMatter('level');
must(
  levels.some((l) => usedLevels.has(l.id)),
  'no level of content/es/levels.yaml has lessons',
);
for (const l of levels) {
  const listed = read('lessons/index.html').includes(`id="level-${l.id}"`);
  const page = existsSync(join(dist, `levels/${l.id}/index.html`));
  if (usedLevels.has(l.id)) {
    must(listed, `lessons list lacks the level "${l.id}"`);
    must(page, `no page for the level "${l.id}"`);
    must(read('index.html').includes(l.title), `home does not name the level "${l.title}"`);
    must(read('levels/index.html').includes(`href="/pasos/levels/${l.id}/"`), `the levels page does not link to "${l.id}"`);
  } else {
    must(!listed && !page, `the level "${l.id}" has no lessons but is shown`);
  }
}
// "Where do I start?": one page per question, plain links to the next one and to the levels.
const questions = levels.reduce((n, l) => n + (l.questions?.length ?? 0), 0);
must(questions >= 2, 'content/es/levels.yaml has too few questions for "Where do I start?"');
for (let n = 1; n <= questions; n++) {
  const where = n === 1 ? 'where/index.html' : `where/${n}/index.html`;
  must(existsSync(join(dist, where)), `no "Where do I start?" page ${where}`);
  if (!existsSync(join(dist, where))) continue;
  must(/href="\/pasos\/levels\/[^"/]+\/" data-answer="no"/.test(read(where)), `${where}: "No" does not lead to a level of the fork`);
  const yes =
    n < questions ? `href="/pasos/where/${n + 1}/" data-answer="yes"` : `href="/pasos/levels/${levels.at(-1).id}/" data-answer="yes"`;
  must(read(where).includes(yes), `${where}: "Yes" does not lead on (${yes})`);
}
must(!existsSync(join(dist, `where/${questions + 1}`)), 'a "Where do I start?" page beyond the last question');
must(
  read('lessons/index.html').includes('href="/pasos/where/"') && read('index.html').includes('href="/pasos/where/"'),
  'the lessons list or home does not link to "Where do I start?"',
);
must(
  existsSync(join(dist, 'en/levels/index.html')) && existsSync(join(dist, 'en/where/index.html')),
  'English lacks the levels or "Where do I start?"',
);
must(
  existsSync(join(dist, 'es/levels/index.html')) && read('es/levels/index.html').includes('url=/pasos/levels/'),
  'old /pasos/es/levels/ does not forward to /pasos/levels/',
);
must(
  (read('index.html').match(/data-home-lesson/g) ?? []).length ===
    readdirSync(join(work, 'content/es/lessons')).filter((id) => !switchedOff.includes(id)).length,
  'home does not link to every lesson that is switched on',
);
must(/class="short-list"/.test(read('lessons/00-how-to-use/index.html')), 'a lesson does not start with its short version');
must(existsSync(join(dist, 'lessons/00-how-to-use/print/index.html')), 'no printable lesson page');
// The draft lesson and page: shown from English (lang="en", "not translated yet"), never from the draft.
for (const page of [`lessons/${stillDraft}/index.html`, `${draftPage}/index.html`]) {
  must(existsSync(join(dist, page)), `${page}: an untranslated page must fall back to English, not disappear`);
  if (existsSync(join(dist, page))) must(/<main id="main" lang="en"/.test(read(page)), `${page} is not marked as English text`);
}
must(!scanDist(dist, ['.html'], (html) => (html.includes(draftMark) ? ['draft text'] : [])).length, 'text of a draft was published');
must(existsSync(join(dist, `en/lessons/${stillDraft}/index.html`)), `en lost ${stillDraft} (only the es copy is a draft)`);
must(read('index.html').includes('Inicio'), 'the translated UI string is not used');
must(read('lessons/16-chatgpt/index.html').includes('data-unverified-note'), 'an unverified lesson has no note on its page');
// Each language of the fork has its own quotation marks and alphabet, not those of the language its
// lessons were translated from (a copy turns the quote and bracket rules off or wrong).
for (const lang of written.locales) {
  const dir = join(work, 'content', lang, 'lessons');
  const sources = existsSync(dir)
    ? readdirSync(dir).map((id) => readFileSync(join(dir, id, 'index.md'), 'utf8').match(/^translatedFrom: \{lang: ([\w-]+)/m)?.[1])
    : [];
  for (const from of new Set(sources.filter((l) => l && l !== lang && existsSync(join(work, 'locales', `${l}.json`))))) {
    const [mine, theirs] = [metaOf(lang), metaOf(from)];
    must(
      mine.quotes !== theirs.quotes || mine.letters !== theirs.letters,
      `locales/${lang}.json: meta.quotes and meta.letters are those of ${from}, its lessons' source: write ${lang}'s own`,
    );
  }
}
// The page tells its scripts the fork's default language (the backend's fallback), never a fixed one.
must(/"defaultLocale":"es"/.test(read('index.html')), 'the page settings lack defaultLocale "es"');

// The optional backend speaks the fork's languages: its texts come from the fork's files, and a
// request without a known language gets the fork's default (scripts/build-server.mjs, server/).
run('scripts/build-server.mjs', [join(work, '.cache/server')]);
const site = JSON.parse(readFileSync(join(work, '.cache/server/site.json'), 'utf8'));
must(site.defaultLocale === 'es', `server site.json: defaultLocale ${site.defaultLocale}, not es`);
must(site.locales.es?.exportAbout === exportAbout, `server: the export's about line in es is "${site.locales.es?.exportAbout}"`);
const serverCore = createRequire(import.meta.url)(join(work, 'server/pb_hooks/lib/core.js'));
must(
  serverCore.pickLang(undefined, site) === 'es' && serverCore.pickLang('de', site) === 'es',
  'server: an unknown language does not fall back to es',
);
must(
  !/Everything this website stores/.test(readFileSync(join(work, 'server/pb_hooks/lib/app.js'), 'utf8')),
  'server: app.js holds English text of its own',
);
must(
  !/class="unpublished"/.test(read('lessons/index.html') + read('lessons/00-how-to-use/index.html')),
  'a production page shows the draft band',
);

// Every string of the original deployment config is "owner data" for the fork
// (except `start`: those are lesson ids, shared by every translation; and dates: setup writes today's).
const leaves = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(leaves) : []);
const { start: _lessonIds, ...ownerData } = original;
const terms = [...new Set(leaves(ownerData))].filter(
  (s) => s.length >= 4 && !fork.locales.includes(s) && s !== '/' && !/^\d{4}-\d{2}-\d{2}$/.test(s),
);
const patterns = [/[ąčęėįšųūžĄČĘĖĮŠŲŪŽ]/, /lietuv/i, /lithuan/i, /\bVDAI\b/, /\blang="lt"/, /hreflang="lt"/, /\/lt\//];
problems.push(
  ...scanDist(dist, ['.html', '.js', '.css', '.xml', '.txt', '.vtt', '.json', '.svg'], (text) =>
    findLeaks(text, { terms, patterns }).map((h) => `leak: ${h}`),
  ),
  ...scanDist(dist, ['.html'], (html) => externalRequestsInHtml(html, fork.url).map((x) => `external request ${x}`)),
);

// --- 6. the preview build reviewers use (SHOW_DRAFTS=true, docs/LESSONS.md): the draft lesson is
// shown from its own draft text, with the band, and search engines are told to skip it.
execFileSync(process.execPath, [join(root, 'node_modules/astro/bin/astro.mjs'), 'build'], {
  cwd: work,
  env: { ...env, SHOW_DRAFTS: 'true', NOINDEX: 'true', ASTRO_OUT_DIR: 'dist-preview' },
  stdio: ['ignore', 'ignore', 'inherit'],
});
const previewPage = join(work, 'dist-preview', `lessons/${stillDraft}/index.html`);
const preview = existsSync(previewPage) ? readFileSync(previewPage, 'utf8') : '';
must(preview.includes(draftMark), 'preview build: the draft lesson is not shown from its draft');
must(/class="unpublished"/.test(preview), 'preview build: the draft lesson has no draft band');
must(preview.includes('<meta name="robots" content="noindex"'), 'preview build: the draft lesson is not noindex');
must(!existsSync(join(work, 'dist-preview/sitemap.xml')), 'preview build has a sitemap');

if (problems.length) {
  console.error(`fork-test: FAILED (${problems.length})\n${problems.slice(0, 50).join('\n')}`);
  process.exit(1);
}
rmSync(work, { recursive: true, force: true });
console.log(
  `fork-test: OK (new-locale + setup + lt deleted + lessons:check + i18n:status --strict + unit tests; es at /pasos/ + en at /pasos/en/, drafts fall back to en, preview build shows them, ${terms.length} original config strings and Lithuanian patterns absent)`,
);
