#!/usr/bin/env node
/**
 * The fork test (the project's hard rule): "a developer in Spain forks the project, adapts it to Spanish,
 * buys a domain, has a fully working Spanish website".
 *
 * docs/FORKING.md is its script. In a clean copy of the repository (.fork-test/, a git repository with
 * this one's history, as a clone has), it runs:
 *   1. every command block of docs/FORKING.md tagged ```sh fork-step, in order and as written (Spanish
 *      from the English template, npm run setup with Lucía's answers), and nothing else. Then the
 *      fork's own checks: lessons:check, i18n:status --strict, the unit tests and a public build, and
 *      that build: Spanish at the root, English under /en/, every lesson in English marked "not
 *      translated yet", Lithuanian kept in the tree but not built; and four of the gate's browser
 *      tests on it (text twice as big, the first screen on the smallest phone, since only a new fork
 *      shows that note on every lesson; and the pictures of this website: lesson 0's against the
 *      pages in the language they show, none with upstream's name).
 *   2. on the same copy, the rest of the doc: every ```sh fork-option block (GitHub Pages without a
 *      domain, Lithuanian deleted), then the translator's work that "After the 10 minutes" describes
 *      in words (translate UI strings, publish every lesson and page but one of each, rewrite each
 *      country place, keep lessons with English screenshots in review); lessons:check must stop a
 *      copied country fact and an English screenshot first. The checks again, a public build under
 *      the base path, the backend's texts, and a preview build with drafts.
 * Each build fails if anything of the original deployment leaks into it: Lithuanian letters, /lt/
 * pages, the original site names, operator, domain or authority. And a config edited by hand to the
 * fork's address that kept upstream's operator must stop the public build (operator.forUrl).
 *
 * Anything more the copy needs to pass is a step missing from docs/FORKING.md: add it there (in a
 * fork-step block), never here.
 *
 * It always runs on upstream's own tree (site.config.yaml with upstream's address or languages,
 * forkTestSkip in scripts/lib/fork-steps.mjs), even one that has the doc's language already: then
 * the steps fail, loudly, rather than the test switching itself off; in upstream's own CI
 * (GITHUB_REPOSITORY) it runs whatever site.config.yaml says. A fork (its own address and
 * languages) has done the steps: the test says so in one line and passes; the rest of the fork's
 * gate checks its own site. `--keep` leaves .fork-test/ in place after a run that passed.
 */
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parse, parseDocument } from 'yaml';
import { forkBlocks, forkTestSkip, UPSTREAM_SITE } from './lib/fork-steps.mjs';
import { externalRequestsInHtml, findLeaks, scanDist } from './lib/scan.mjs';

const root = resolve('.');
const work = join(root, '.fork-test');
const keep = process.argv.includes('--keep');

/** Stop with a message, never a stack trace. */
function fail(message) {
  console.error(`fork-test: ${message}`);
  process.exit(1);
}
// A build lists every page it writes: with drafts shown that passed Node's 1 MiB default on 2026-12-26 and killed it
// without a word of its own, so room to spare, and the reason (e.message) always at the end.
const BUFFER = 64 * 1024 * 1024;
/** The end of what a failed command printed. */
const tail = (e, lines = 40) =>
  `${`${e.stdout ?? ''}${e.stderr ?? ''}`.trim().split('\n').slice(-lines).join('\n')}\n${e.message ?? e}`.trim();

let blocks;
try {
  blocks = forkBlocks(readFileSync(join(root, 'docs/FORKING.md'), 'utf8'));
} catch (e) {
  fail(`docs/FORKING.md: ${e.message}`);
}
const steps = blocks.filter((b) => b.tag === 'fork-step');
const options = blocks.filter((b) => b.tag === 'fork-option');
const lang = steps.map((b) => b.code.match(/npm run new-locale -- ([\w-]+)/)?.[1]).find(Boolean);
if (!lang) fail('docs/FORKING.md has no ```sh fork-step block with "npm run new-locale -- <lang>": nothing to run');

// A fork has done the steps already (its own address and languages): say so and pass. Upstream's
// own tree always runs them, even when it has the doc's language itself (then they fail loudly).
const skip = forkTestSkip(parse(readFileSync(join(root, 'site.config.yaml'), 'utf8')), UPSTREAM_SITE, process.env.GITHUB_REPOSITORY);
if (skip) {
  console.log(`fork-test: skipped: ${skip}`);
  process.exit(0);
}

// --- the clean copy
const notCopied = new Set([
  'node_modules',
  'dist',
  'dist-sync',
  'dist-capture',
  'dist-preview',
  '.cache',
  '.git',
  '.astro',
  '.claude',
  '.fork-test',
  'test-results',
  'playwright-report',
]);
rmSync(work, { recursive: true, force: true });
mkdirSync(work);
for (const name of readdirSync(root)) {
  if (notCopied.has(name)) continue;
  cpSync(join(root, name), join(work, name), {
    recursive: true,
    filter: (src) => !src.startsWith(join(root, 'docs/screenshots')),
  });
}
// A fork is a git clone: new-locale records the commit each translation starts from (translatedFrom),
// and lessons:check and i18n:status read the history. The copy borrows this repository's objects and
// commits the working tree on top of its HEAD. Where git cannot reach this repository (a container
// run of a worktree), the copy is one commit marked shallow, as a `git clone --depth 1` would be.
const gitAt = (cwd, ...args) =>
  execFileSync('git', ['-c', 'user.name=fork-test', '-c', 'user.email=fork-test@example.invalid', '-c', 'commit.gpgsign=false', ...args], {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  }).trim();
const gitHere = (...args) => {
  try {
    return gitAt(root, ...args);
  } catch {
    return undefined;
  }
};
const git = (...args) => gitAt(work, ...args);
git('init', '-q');
const head = gitHere('rev-parse', '--verify', 'HEAD');
const objects = head && gitHere('rev-parse', '--path-format=absolute', '--git-path', 'objects');
if (head && objects) {
  writeFileSync(join(work, '.git/objects/info/alternates'), `${objects}\n`);
  const shallow = gitHere('rev-parse', '--path-format=absolute', '--git-path', 'shallow');
  if (shallow && existsSync(shallow)) cpSync(shallow, join(work, '.git/shallow'));
  git('update-ref', 'HEAD', head);
}
git('add', '-A');
git('commit', '-qm', 'fork', '--allow-empty');
if (!head || !objects) writeFileSync(join(work, '.git/shallow'), `${git('rev-parse', 'HEAD')}\n`);
// Without the whole history the fork's i18n:status --strict cannot check a stamp that needs it (a
// real fork is a whole clone): only then does the copy's gate let those through, as a shallow clone may.
const shallowCopy = existsSync(join(work, '.git/shallow'));
symlinkSync(join(root, 'node_modules'), join(work, 'node_modules'), 'dir');

const env = { ...process.env };
for (const name of ['SITE_CONFIG', 'SHOW_DRAFTS', 'NOINDEX', 'ASTRO_OUT_DIR']) delete env[name];
const original = parse(readFileSync(join(root, 'site.config.yaml'), 'utf8'));
const configNow = () => parse(readFileSync(join(work, 'site.config.yaml'), 'utf8'));

/** A command block of docs/FORKING.md, run as written in the copy (bash, stops at the first error). */
function runBlock(block) {
  const first = block.code.split('\n')[0] + (block.code.includes('\n') ? ' …' : '');
  try {
    execFileSync('bash', ['-euo', 'pipefail', '-c', block.code], { cwd: work, env, stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: BUFFER });
  } catch (e) {
    fail(`docs/FORKING.md:${block.line} fails in a fresh copy:\n$ ${block.code}\n${tail(e)}`);
  }
  console.log(`fork-test: docs/FORKING.md:${block.line}  $ ${first}  ok`);
}

/** One of the fork's own checks, as its gate runs it; the test stops with its output when it fails. */
function check(name, args, extraEnv = {}) {
  try {
    const out = execFileSync(process.execPath, args, {
      cwd: work,
      env: { ...env, ...extraEnv },
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      maxBuffer: BUFFER,
    });
    console.log(`fork-test:   ${name}  ok`);
    return out;
  } catch (e) {
    fail(`${name} fails in the fork:\n${tail(e)}`);
  }
}

// Two test files read nothing the fork changes, so the run before this one (npm run test) already
// gave their answer: lesson-tools builds its own scratch copies from content/en, locales/en.json and
// public/media/en (the fork leaves English as it is) and runs the tools there; cli only asks every
// tool for --help. Together over half of the suite's time. Every other test runs in the fork.
const sameInFork = ['lesson-tools', 'cli'];
for (const name of sameInFork) {
  const file = join(work, `tests/unit/${name}.test.ts`);
  // Reading the working tree's site.config.yaml (not one a test writes into its own scratch copy).
  if (!existsSync(file) || /readFileSync\(\s*['"`]site\.config\.yaml|loadConfig(File)?\(|SITE_CONFIG/.test(readFileSync(file, 'utf8'))) {
    fail(`tests/unit/${name}.test.ts is gone or reads the site config a fork changes: take it out of sameInFork`);
  }
}

/** The fork's gate, the parts that read what the fork changed. */
function forkGate(when) {
  const checked = check(`lessons:check (${when})`, [join(work, 'scripts/lessons-check.ts'), '--quiet']);
  check(`i18n:status --strict (${when})`, [join(work, 'scripts/i18n-status.ts'), '--strict', ...(shallowCopy ? ['--allow-shallow'] : [])]);
  check(`unit tests (${when})`, [
    join(root, 'node_modules/vitest/vitest.mjs'),
    'run',
    '--config',
    'tests/config/vitest.config.ts',
    ...sameInFork.flatMap((name) => ['--exclude', `**/${name}.test.ts`]),
  ]);
  return checked;
}

/** A build of the copy; `extraEnv` for the preview build. */
function build(name, extraEnv = {}) {
  try {
    execFileSync(process.execPath, [join(root, 'node_modules/astro/bin/astro.mjs'), 'build'], {
      cwd: work,
      env: { ...env, ...extraEnv },
      stdio: ['ignore', 'pipe', 'pipe'],
      maxBuffer: BUFFER,
    });
  } catch (e) {
    fail(`${name} fails in the fork:\n${tail(e)}`);
  }
  console.log(`fork-test:   ${name}  ok`);
}

/**
 * Screens only a new fork has: every lesson "not translated yet", a note in every list and on every
 * step, which upstream's own pages never show. Four checks of the gate's browser tests (tests/e2e),
 * on the fork's build: text twice as big cuts nothing off; the first screen of every step on the
 * smallest phone keeps its title and first line above Back / Next; and the pictures of
 * this website: lesson 0's match the pages as the fork builds them (in the language each page
 * actually shows), and none shows upstream's name (desktop only, they skip themselves on the phone).
 */
function layout(when) {
  const grep = `text twice as big: nothing is cut off|phone 320x568, ${lang}: |lesson 0 pictures: taken from the pages as they are built now|pictures that show a site's name show this site's`;
  try {
    execFileSync(
      process.execPath,
      [join(root, 'node_modules/@playwright/test/cli.js'), 'test', '--config', 'tests/config/playwright.config.ts', '--grep', grep],
      { cwd: work, env: { ...env, PW_PORT: '' }, stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: BUFFER },
    );
  } catch (e) {
    fail(`layout (${when}) fails in the fork (browser tests "${grep}"; they need Playwright's browsers):\n${tail(e, 60)}`);
  }
  console.log(`fork-test:   layout: text twice as big, first screen on a 320x568 phone, lesson 0's pictures (${when})  ok`);
}

const problems = [];
const must = (ok, msg) => ok || problems.push(msg);
const dist = join(work, 'dist');
const read = (p) => (existsSync(join(dist, p)) ? readFileSync(join(dist, p), 'utf8') : '');
/** A page's words without its tags: a filled-in name may sit in a span that keeps it on one line ("EU-US", src/lib/markdown.ts › keepWhole). */
const readText = (p) => read(p).replace(/<[^>]+>/g, '');
const lessonIdsOf = (l) => (existsSync(join(work, 'content', l, 'lessons')) ? readdirSync(join(work, 'content', l, 'lessons')) : []);
/** Lessons of the English template marked unverified: (lessons 16, 18 and 19). */
const unverifiedIds = lessonIdsOf('en').filter((id) =>
  /^unverified:/m.test(readFileSync(join(work, 'content/en/lessons', id, 'index.md'), 'utf8')),
);
/** Lessons whose `needs:` switch is off on the fork: their page stays, no list or sitemap names them. */
const switchedOff = (config) =>
  lessonIdsOf('en').filter((id) => {
    const need = readFileSync(join(work, 'content/en/lessons', id, 'index.md'), 'utf8').match(/^needs:\s*(\w+)\s*$/m)?.[1];
    return need !== undefined && !config.features?.[need];
  });

/**
 * Nothing of the original deployment in a build: every string of its config that the fork's own
 * config does not hold as well (a fork on GitHub Pages names the same host; its repository keeps the
 * project's name, /simple-steps/), and Lithuanian letters and pages.
 */
function noLeaks(config, out = dist) {
  const leaves = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(leaves) : []);
  // `start` names lesson ids, shared by every translation; setup writes today's date.
  const { start: _lessonIds, ...ownerData } = original;
  const own = leaves(config);
  const terms = [...new Set(leaves(ownerData))].filter(
    (s) => s.length >= 4 && !own.some((v) => v.includes(s)) && !config.locales.includes(s) && s !== '/' && !/^\d{4}-\d{2}-\d{2}$/.test(s),
  );
  const patterns = [/[ąčęėįšųūžĄČĘĖĮŠŲŪŽ]/, /lietuv/i, /lithuan/i, /\bVDAI\b/, /\blang="lt"/, /hreflang="lt"/, /\/lt\//];
  problems.push(
    ...scanDist(out, ['.html', '.js', '.css', '.xml', '.txt', '.vtt', '.json', '.svg'], (text) =>
      findLeaks(text, { terms, patterns }).map((h) => `leak: ${h}`),
    ),
    ...scanDist(out, ['.html'], (html) => externalRequestsInHtml(html, config.url).map((x) => `external request ${x}`)),
  );
  return terms.length;
}

/** What a public build of any fork must be: its languages, addresses, operator, sitemap, no test note. */
function publicBuild(config) {
  const base = config.basePath;
  const site = `${config.url}${base}`;
  const [main, ...others] = config.locales;
  must(main === config.defaultLocale && others.includes('en'), `the config's languages are ${config.locales}, not ${lang} first, then en`);
  must(existsSync(join(dist, 'index.html')), 'no home page at the root');
  must(existsSync(join(dist, 'en/index.html')), 'no en/ home page');
  must(!existsSync(join(dist, 'lt')), 'lt/ pages were built although lt is switched off');
  must(!existsSync(join(dist, 'media/lt')), 'media/lt/ was copied although lt is switched off');
  must(!existsSync(join(dist, 'en/lessons/900-device-test')), 'a test lesson of npm run devices-e2e was built');
  must(read('index.html').includes(`<html lang="${lang}"`), `the root is not the ${lang} home (lang="${lang}")`);
  must(/<html lang="en"/.test(read('en/index.html')), 'en/ is not the English home');
  must(read('index.html').includes(`href="${base}lessons/"`), `links do not use the base path ${base}`);
  must(!(read('index.html') + read('lessons/index.html')).includes(`href="${base}${lang}/`), `a link still has /${lang}/ in it`);
  must(read('index.html').includes(`<link rel="canonical" href="${site}">`), 'canonical of home is not the root');
  must(read('index.html').includes(`hreflang="en" href="${site}en/"`), `no hreflang link to ${base}en/`);
  must(
    read('en/lessons/index.html').includes(`hreflang="${lang}" href="${site}lessons/"`),
    'English page does not point to the one at the root',
  );
  // Old addresses with the default language in them forward to the root.
  must(
    read(`${lang}/lessons/index.html`).includes(`url=${base}lessons/`),
    `old ${base}${lang}/lessons/ does not forward to ${base}lessons/`,
  );
  must(readText('imprint/index.html').includes(config.operator.name), "imprint does not show the fork's operator");
  must(read('privacy/index.html').includes(config.legal.dataProtectionAuthority.url), "privacy notice lacks the fork's authority");
  must(readText('privacy/index.html').includes(config.legal.hostingProvider.name), "privacy notice lacks the fork's host");
  // How long the fork's host keeps its logs: its days, or its own words (never another host's criteria).
  const host = config.legal.hostingProvider;
  const said = Object.values(host.logRetention ?? {}).map((t) => t.trim().replace(/\.$/, ''));
  must(
    host.logRetentionDays
      ? new RegExp(`\\b${host.logRetentionDays}\\b`).test(read('privacy/index.html'))
      : said.length > 0 && said.some((t) => readText('privacy/index.html').includes(t)),
    `privacy notice does not say how long ${host.name} keeps its logs as site.config.yaml says (logRetentionDays / logRetention)`,
  );
  must(
    host.name.startsWith('GitHub') || !/settle disputes|ginčams spręsti/.test(read('privacy/index.html')),
    `privacy notice gives GitHub's log criteria for ${host.name}`,
  );
  must(read('index.html').includes(config.siteName[lang]), "home does not show the fork's site name");
  must(read('en/index.html').includes(config.siteName.en), "the English home does not show the fork's English site name");
  // A public build: sitemap with the fork's own addresses, robots.txt names it, no noindex, no test note.
  const sitemap = read('sitemap.xml');
  must(sitemap, 'a public build has no sitemap.xml');
  must(sitemap.includes(`<loc>${site}lessons/00-how-to-use/</loc>`), 'sitemap lacks a lesson at the fork address');
  must(sitemap.includes(`<loc>${site}en/</loc>`), 'sitemap lacks the English home');
  for (const path of ['lessons/topics/', 'levels/', 'where/'])
    must(sitemap.includes(`<loc>${site}${path}</loc>`), `sitemap lacks ${base}${path}`);
  must(!sitemap.includes(`${base}where/2/`), 'sitemap lists a question after the first of "Where do I start?"');
  must(!sitemap.includes('/progress/'), 'sitemap lists a device-only page');
  // The Practise page: in the sitemap, linked from the lists and My progress; the quick look back
  // waits in home, My progress and the Practise page (features.lookBack, on unless switched off).
  must(sitemap.includes(`<loc>${site}practice/</loc>`), `sitemap lacks ${base}practice/`);
  must(
    read('lessons/index.html').includes(`href="${base}practice/" data-practice-link`),
    'the lessons list does not link the Practise page',
  );
  must(read('progress/index.html').includes(`href="${base}practice/" data-practice-link`), 'My progress does not link the Practise page');
  if (config.features?.lookBack !== false)
    for (const [page, from] of [
      ['index.html', 'home'],
      ['progress/index.html', 'progress'],
      ['practice/index.html', 'practice'],
    ])
      must(read(page).includes(`data-look-back="${from}"`), `${page} has no quick look back (features.lookBack is on)`);
  for (const id of switchedOff(config)) must(!sitemap.includes(`/${id}/`), `sitemap lists ${id}, whose switch is off`);
  must(read('robots.txt').includes(`Sitemap: ${site}sitemap.xml`), 'robots.txt does not name the sitemap');
  must(!read('index.html').includes('name="robots"'), 'a public build tells search engines to skip it');
  must(!/test site|bandomoji/i.test(read('imprint/index.html') + read('privacy/index.html')), 'a public build says "test site"');
  must(read('index.html').includes(`"defaultLocale":"${lang}"`), `the page settings lack defaultLocale "${lang}"`);
  must(
    !/class="unpublished"/.test(read('lessons/index.html') + read('lessons/00-how-to-use/index.html')),
    'a production page shows the draft band',
  );
  // Lessons whose words nobody read off a real screen: on a site that does not allow them, the short
  // version only (with its note), no steps.
  for (const id of unverifiedIds) {
    const page = read(`lessons/${id}/index.html`);
    if (config.allowUnverified === false) {
      must(
        page.includes('data-draft-note') && page.includes('data-unverified-note'),
        `${id} (unverified:) is not shown short, with its note`,
      );
      must(
        !existsSync(join(dist, `lessons/${id}/print/index.html`)),
        `${id} (unverified:) has its steps on a site that does not allow them`,
      );
    }
  }
}

/**
 * site.config.yaml edited by hand instead of npm run setup: the fork's address, upstream's operator
 * left in (its name, email and operator.forUrl). A public build must stop and say why, so nobody's
 * site goes live with our name and email on its imprint and privacy pages.
 */
function handEditedOperatorStops() {
  const doc = parseDocument(readFileSync(join(work, 'site.config.yaml'), 'utf8'));
  doc.set('operator', doc.createNode(original.operator));
  const file = join(work, '.cache/hand-edited.site.config.yaml');
  mkdirSync(join(work, '.cache'), { recursive: true });
  writeFileSync(file, doc.toString());
  const { name, email, forUrl } = original.operator;
  try {
    execFileSync(process.execPath, [join(root, 'node_modules/astro/bin/astro.mjs'), 'build'], {
      cwd: work,
      env: { ...env, SITE_CONFIG: file, ASTRO_OUT_DIR: 'dist-hand-edited' },
      stdio: ['ignore', 'pipe', 'pipe'],
      maxBuffer: BUFFER,
    });
  } catch (e) {
    if (tail(e, 80).includes(`the operator (${name}, ${email}) is the one of ${forUrl} (operator.forUrl)`)) {
      console.log("fork-test:   a public build with upstream's operator at the fork's address stops  ok");
      return;
    }
    fail(`a hand-edited config with upstream's operator stopped the build, but not with the operator message:\n${tail(e)}`);
  }
  fail(
    "a hand-edited config (the fork's url, upstream's operator) built a public site: operator.forUrl in site.config.yaml and publicBuildProblem (src/lib/context.ts) must stop it",
  );
}

// ============================================================ 1. The 10 minutes, word for word
console.log(`fork-test: a fresh copy runs docs/FORKING.md (${steps.length} steps, then ${options.length} options)`);
for (const block of steps) runBlock(block);
const tenMinutes = configNow();
must(tenMinutes.defaultLocale === lang, `npm run setup wrote defaultLocale ${tenMinutes.defaultLocale}, not ${lang}`);
must(tenMinutes.allowUnverified === false, `a new site starts strict (allowUnverified: false), not ${tenMinutes.allowUnverified}`);
const firstCheck = forkGate('after the 10 minutes');
// Lithuanian stays in the tree (the doc says it may), and the checks say they skip it.
must(/^skipped {2}lt is not in locales/m.test(firstCheck), `lessons:check does not say it skips lt:\n${firstCheck.slice(0, 800)}`);
build('public build (after the 10 minutes)');
publicBuild(tenMinutes);
// Nothing is translated yet: every lesson is the English one, marked so.
for (const id of lessonIdsOf(lang).filter((x) => !switchedOff(tenMinutes).includes(x))) {
  must(/<main id="main" lang="en"/.test(read(`lessons/${id}/index.html`)), `lessons/${id}: not the English lesson, marked as English text`);
}
must(
  readText('privacy/index.html').includes('We do not transfer data outside the European Economic Area'),
  'privacy: an EU host must say "no transfer outside the EEA"',
);
const terms = noLeaks(tenMinutes);
if (problems.length) fail(`FAILED after the 10 minutes (${problems.length})\n${problems.slice(0, 50).join('\n')}`);
handEditedOperatorStops();
layout('after the 10 minutes');

// ============================================================ 2. The options, then the translator's work
for (const block of options) runBlock(block);
const forked = configNow();
must(!existsSync(join(work, 'content/lt')), 'an option of docs/FORKING.md was to delete Lithuanian; content/lt/ is still there');
must(forked.basePath !== '/', `the GitHub Pages option of docs/FORKING.md left the site at ${forked.basePath}, not under a path`);

// "1. UI strings: translate the values in locales/es.json"
const esUi = join(work, `locales/${lang}.json`);
const exportAbout = 'Todo lo que esta web guarda sobre ti.';
writeFileSync(
  esUi,
  readFileSync(esUi, 'utf8')
    .replace('"home": "Home"', '"home": "Inicio"')
    .replace(/"exportAbout": "(?:[^"\\]|\\.)*"/, `"exportAbout": ${JSON.stringify(exportAbout)}`),
);
// "3. Lessons: translate one, … set status: published": every lesson but one; that one stays a
// draft, and its draft text must never be published (learners see the English one).
const stillDraft = '07-family-message';
const draftPage = 'terms';
const draftMark = 'BORRADOR SIN PUBLICAR';
const publish = (file) => writeFileSync(file, readFileSync(file, 'utf8').replace(/^status: draft$/m, 'status: published'));
const lessonFile = (id, name = 'index.md') => join(work, 'content', lang, 'lessons', id, name);
for (const id of lessonIdsOf(lang)) {
  if (id !== stillDraft) publish(lessonFile(id));
  else writeFileSync(lessonFile(id), readFileSync(lessonFile(id), 'utf8').replace(/^title: .*$/m, `title: ${draftMark}`));
}
/** What lessons:check of the Spanish lessons says when it fails ('' when it passes). */
function lessonsCheckOutput() {
  try {
    execFileSync(process.execPath, [join(work, 'scripts/lessons-check.ts'), '--quiet', '--lang', lang], { cwd: work, env, stdio: 'pipe' });
    return '';
  } catch (e) {
    return String(e.stdout ?? '');
  }
}
const copied = lessonsCheckOutput();
// "Rewrite … every place a lesson lists under country:": lessons:check stops a published copy...
if (
  !new RegExp(`${lang}/04-scams .*step 4 tip is word for word the one of en .*\\[country\\]`).test(copied) ||
  !new RegExp(`${lang}/04-scams .*step 4 tip holds a fact of one country in en .*countryChecked.*\\[country\\]`).test(copied)
) {
  fail(`lessons:check let a published copy of an English country fact through:\n${copied.slice(0, 2000)}`);
}
// ..."5. Pictures": and the English screenshots new-locale copied as stand-ins (media/es/,
// third-party/es/). Until they are captured in Spanish, those lessons wait in review.
const withCopies = lessonIdsOf(lang).filter(
  (id) => existsSync(join(work, `public/media/${lang}`, id)) || existsSync(join(work, `public/third-party/${lang}`, id)),
);
if (
  !withCopies.length ||
  !withCopies.every((id) => new RegExp(`${lang}/${id} .*is the en file byte for byte.*\\[media-copy\\]`).test(copied))
) {
  fail(`lessons:check let English screenshots through in ${withCopies.join(', ') || 'no lesson'}:\n${copied.slice(0, 2000)}`);
}
for (const id of withCopies)
  writeFileSync(lessonFile(id), readFileSync(lessonFile(id), 'utf8').replace(/^status: published$/m, 'status: review'));
// The translation's quotes in the language's own marks (meta.quotes, given in step 2).
for (const id of lessonIdsOf(lang)) {
  for (const name of readdirSync(join(work, 'content', lang, 'lessons', id)).filter((f) => /\.(md|yaml)$/.test(f))) {
    writeFileSync(lessonFile(id, name), readFileSync(lessonFile(id, name), 'utf8').replaceAll('“', '«').replaceAll('”', '»'));
  }
}
// Every country place rewritten (here with one made-up fact), and listed under countryChecked:.
const fact = 'En España: llama al 091 o denúncialo en la web de la Policía Nacional.';
for (const id of lessonIdsOf(lang)) {
  const [, front = '', body = ''] = readFileSync(lessonFile(id), 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  const doc = parseDocument(front);
  const places = Object.keys(doc.toJS().country ?? {});
  for (const place of places) {
    const [, n, field] = place.match(/^(?:short|step) (\d+)(?: (tip|warning))?$/) ?? [];
    if (place === 'title' || place === 'summary') doc.set(place, fact);
    else if (field) doc.setIn(['steps', Number(n) - 1, field], fact);
    else if (n) doc.setIn(['short', Number(n) - 1], fact);
  }
  if (places.length) doc.set('countryChecked', doc.createNode(places, { flow: true }));
  writeFileSync(lessonFile(id), `---\n${doc.toString({ lineWidth: 0, flowCollectionPadding: false })}---\n${body}`);
}
// "2. Legal pages: translate and adapt, then set status: published on each": all but one.
for (const name of readdirSync(join(work, 'content', lang, 'pages'))) {
  const file = join(work, 'content', lang, 'pages', name);
  if (name !== `${draftPage}.md`) publish(file);
  else writeFileSync(file, readFileSync(file, 'utf8').replace(/^title: .*$/m, `title: ${draftMark}`));
}

// "6. Progress: npm run i18n:status shows what is still missing, draft or outdated": it knows the draft.
const status = JSON.parse(check('i18n:status --json', [join(work, 'scripts/i18n-status.ts'), '--json', '--lang', lang]))[0];
if (
  status.lessons.unpublished
    .map((l) => l.id)
    .sort()
    .join() !== [stillDraft, ...withCopies].sort().join() ||
  status.pagesUnpublished.join() !== draftPage ||
  status.ui.missing.length
) {
  fail(`i18n:status does not match the fork (${JSON.stringify(status.lessons.unpublished)})`);
}
forkGate('translated, without Lithuanian');
build('public build (translated, on GitHub Pages)');
publicBuild(forked);
must(
  // Short names sit in a span (src/lib/markdown.ts › keepWhole) and short hyphenated words carry a
  // word joiner (src/lib/hyphens.ts): "EU-US" stays on one line. Neither is in the words looked for.
  readText('privacy/index.html').replaceAll('\u2060', '').includes(forked.legal.hostingProvider.safeguard),
  'privacy: a host outside the EEA must name its safeguard',
);
const levelsFile = parse(readFileSync(join(work, `content/${lang}/levels.yaml`), 'utf8')).levels;
const groups = parse(readFileSync(join(work, `content/${lang}/groups.yaml`), 'utf8')).groups;
const base = forked.basePath;
must(/class="short-list"/.test(read('lessons/00-how-to-use/index.html')), 'a lesson does not start with its short version');
must(existsSync(join(dist, 'lessons/00-how-to-use/print/index.html')), 'no printable lesson page');
// "Start here" opens the start flow (decision 014): which device, which level, what first, then the
// lessons to start with. The third question offers the tasks of site.config.yaml › start.choices;
// the answer page opens the first lesson and links the list.
must(read('index.html').includes(`href="${base}start/" data-start`), 'the big home button does not open the start flow (/start/)');
must(read('start/index.html').includes(`href="${base}start/phone/"`), 'the start flow does not ask for the device');
const firstLevel = levelsFile[0].id;
must(read('start/phone/index.html').includes(`href="${base}start/phone/${firstLevel}/"`), 'the start flow does not ask for the level');
for (const choice of forked.start?.choices ?? []) {
  must(
    read(`start/phone/${firstLevel}/index.html`).includes(`href="${base}start/phone/${firstLevel}/${choice.lesson}/"`),
    `the start flow does not offer ${choice.lesson} (start.choices)`,
  );
}
const startAnswer = read(`start/phone/${firstLevel}/any/index.html`);
must(
  new RegExp(`href="${base}lessons/[^"/]+/(1/)?"[^>]*\\sdata-start-go\\b`).test(startAnswer),
  '"Start with these lessons" has no key to its first lesson',
);
must(startAnswer.includes(`href="${base}lessons/" data-all-link`), '"Your start" has no way to the list of lessons');
must(existsSync(join(dist, 'who/index.html')), 'no "who is learning" page');
// Levels, tracks and short versions come from content/es/ (copied from the English template). The
// lessons list and home go level by level, the list by topic track by track; a level or a track
// without lessons is not shown and has no page.
const frontMatter = (key) =>
  new Set(lessonIdsOf(lang).map((id) => readFileSync(lessonFile(id), 'utf8').match(new RegExp(`^${key}: (\\S+)$`, 'm'))?.[1]));
const usedTracks = frontMatter('group');
must(
  groups.some((g) => usedTracks.has(g.id)),
  `no track of content/${lang}/groups.yaml has lessons`,
);
const topics = read('lessons/topics/index.html');
must(topics, 'no list of lessons by topic (lessons/topics/)');
for (const g of groups) {
  const listed = topics.includes(`id="group-${g.id}"`);
  if (usedTracks.has(g.id)) must(listed, `the list by topic lacks the track "${g.id}"`);
  else must(!listed, `the list by topic shows the track "${g.id}", which has no lessons`);
}
const usedLevels = frontMatter('level');
must(
  levelsFile.some((l) => usedLevels.has(l.id)),
  `no level of content/${lang}/levels.yaml has lessons`,
);
for (const l of levelsFile) {
  const listed = read('lessons/index.html').includes(`id="level-${l.id}"`);
  const page = existsSync(join(dist, `levels/${l.id}/index.html`));
  if (usedLevels.has(l.id)) {
    must(listed, `lessons list lacks the level "${l.id}"`);
    must(page, `no page for the level "${l.id}"`);
    must(read('index.html').includes(l.title), `home does not name the level "${l.title}"`);
    must(read('levels/index.html').includes(`href="${base}levels/${l.id}/"`), `the levels page does not link to "${l.id}"`);
  } else {
    must(!listed && !page, `the level "${l.id}" has no lessons but is shown`);
  }
}
// "Where do I start?": one page per question, plain links to the next one and to the levels.
const questions = levelsFile.reduce((n, l) => n + (l.questions?.length ?? 0), 0);
must(questions >= 2, `content/${lang}/levels.yaml has too few questions for "Where do I start?"`);
for (let n = 1; n <= questions; n++) {
  const where = n === 1 ? 'where/index.html' : `where/${n}/index.html`;
  must(existsSync(join(dist, where)), `no "Where do I start?" page ${where}`);
  if (!existsSync(join(dist, where))) continue;
  must(
    new RegExp(`href="${base}levels/[^"/]+/" data-answer="no"`).test(read(where)),
    `${where}: "No" does not lead to a level of the fork`,
  );
  const yes =
    n < questions ? `href="${base}where/${n + 1}/" data-answer="yes"` : `href="${base}levels/${levelsFile.at(-1).id}/" data-answer="yes"`;
  must(read(where).includes(yes), `${where}: "Yes" does not lead on (${yes})`);
}
must(!existsSync(join(dist, `where/${questions + 1}`)), 'a "Where do I start?" page beyond the last question');
// The levels page links it ("Which level fits me?"); the lessons list links the start flow when the
// site has one, else this (design council 2026-12-30: one name, one flow).
must(read('levels/index.html').includes(`href="${base}where/"`), 'the levels page does not link to "Which level fits me?"');
must(
  read('lessons/index.html').includes(existsSync(join(dist, 'start/index.html')) ? `href="${base}start/"` : `href="${base}where/"`),
  'the lessons list does not link to "Where do I start?"',
);
must(
  existsSync(join(dist, 'en/levels/index.html')) && existsSync(join(dist, 'en/where/index.html')),
  'English lacks the levels or "Where do I start?"',
);
must(read(`${lang}/levels/index.html`).includes(`url=${base}levels/`), `old ${base}${lang}/levels/ does not forward to ${base}levels/`);
must(
  (read('index.html').match(/data-home-lesson/g) ?? []).length ===
    lessonIdsOf(lang).filter((id) => !switchedOff(forked).includes(id)).length,
  'home does not link to every lesson that is switched on',
);
// The draft lesson and page: shown from English (lang="en", "not translated yet"), never from the draft.
for (const page of [`lessons/${stillDraft}/index.html`, `${draftPage}/index.html`]) {
  must(existsSync(join(dist, page)), `${page}: an untranslated page must fall back to English, not disappear`);
  must(/<main id="main" lang="en"/.test(read(page)), `${page} is not marked as English text`);
}
must(!scanDist(dist, ['.html'], (html) => (html.includes(draftMark) ? ['draft text'] : [])).length, 'text of a draft was published');
must(existsSync(join(dist, `en/lessons/${stillDraft}/index.html`)), `en lost ${stillDraft} (only the ${lang} copy is a draft)`);
must(read('index.html').includes('Inicio'), 'the translated UI string is not used');
// Each language of the fork has its own quotation marks and alphabet, not those of the language its
// lessons were translated from (a copy turns the quote and bracket rules off or wrong).
const metaOf = (l) => JSON.parse(readFileSync(join(work, 'locales', `${l}.json`), 'utf8')).meta;
for (const l of forked.locales) {
  const sources = lessonIdsOf(l).map(
    (id) => readFileSync(join(work, 'content', l, 'lessons', id, 'index.md'), 'utf8').match(/^translatedFrom: \{lang: ([\w-]+)/m)?.[1],
  );
  for (const from of new Set(sources.filter((s) => s && s !== l && existsSync(join(work, 'locales', `${s}.json`))))) {
    const [mine, theirs] = [metaOf(l), metaOf(from)];
    must(
      mine.quotes !== theirs.quotes || mine.letters !== theirs.letters,
      `locales/${l}.json: meta.quotes and meta.letters are those of ${from}: write ${l}'s own`,
    );
  }
}
noLeaks(forked);

// The optional backend speaks the fork's languages: its texts come from the fork's files, and a
// request without a known language gets the fork's default (scripts/build-server.mjs, server/).
check('build:server', [join(work, 'scripts/build-server.mjs'), join(work, '.cache/server')]);
const serverSite = JSON.parse(readFileSync(join(work, '.cache/server/site.json'), 'utf8'));
must(serverSite.defaultLocale === lang, `server site.json: defaultLocale ${serverSite.defaultLocale}, not ${lang}`);
must(
  serverSite.locales[lang]?.exportAbout === exportAbout,
  `server: the export's about line in ${lang} is "${serverSite.locales[lang]?.exportAbout}"`,
);
const serverCore = createRequire(import.meta.url)(join(work, 'server/pb_hooks/lib/core.js'));
must(
  serverCore.pickLang(undefined, serverSite) === lang && serverCore.pickLang('de', serverSite) === lang,
  `server: an unknown language does not fall back to ${lang}`,
);
must(
  !/Everything this website stores/.test(readFileSync(join(work, 'server/pb_hooks/lib/app.js'), 'utf8')),
  'server: app.js holds English text of its own',
);

// The preview build reviewers use (SHOW_DRAFTS=true, docs/LESSONS.md): the draft lesson is shown from
// its own draft text, with the band, and search engines are told to skip it. It also tries a fork
// that switched the quick look back off (features.lookBack: false): no link and no way back on any page.
const lookBackOff = parseDocument(readFileSync(join(work, 'site.config.yaml'), 'utf8'));
lookBackOff.setIn(['features', 'lookBack'], false);
const lookBackOffFile = join(work, '.cache/look-back-off.site.config.yaml');
mkdirSync(join(work, '.cache'), { recursive: true });
writeFileSync(lookBackOffFile, lookBackOff.toString());
build('preview build (drafts shown, look back off)', {
  SHOW_DRAFTS: 'true',
  NOINDEX: 'true',
  ASTRO_OUT_DIR: 'dist-preview',
  SITE_CONFIG: lookBackOffFile,
});
must(
  existsSync(join(work, 'dist-preview/practice/index.html')),
  'preview build (look back off): the Practise page is gone with the look back',
);
problems.push(
  ...scanDist(join(work, 'dist-preview'), ['.html'], (html) =>
    /data-look-back[=\s>]|data-check-way="(?:home|progress)"/.test(html) ? ['a quick look back while features.lookBack is false'] : [],
  ),
);
const previewPage = join(work, 'dist-preview', `lessons/${stillDraft}/index.html`);
const preview = existsSync(previewPage) ? readFileSync(previewPage, 'utf8') : '';
must(preview.includes(draftMark), 'preview build: the draft lesson is not shown from its draft');
must(/class="unpublished"/.test(preview), 'preview build: the draft lesson has no draft band');
must(preview.includes('<meta name="robots" content="noindex"'), 'preview build: the draft lesson is not noindex');
must(!existsSync(join(work, 'dist-preview/sitemap.xml')), 'preview build has a sitemap');

if (problems.length) fail(`FAILED (${problems.length})\n${problems.slice(0, 50).join('\n')}`);
if (!keep) rmSync(work, { recursive: true, force: true });
console.log(
  `fork-test: OK (docs/FORKING.md word for word: ${steps.length} steps + ${options.length} options; lessons:check, i18n:status --strict, unit tests and a public build after each part; ${lang} at the root + en under /en/, then under ${base}; drafts and unverified lessons fall back or stay short; big text and a small phone fit while nothing is translated; upstream's operator at the fork's address stops the build; ${terms} original config strings and Lithuanian patterns absent)`,
);
