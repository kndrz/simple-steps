/** new-lesson, new-locale, i18n:status and lessons:check on a scratch repository. */
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { lessonSchema, RECIPES } from '../../src/lib/schema';
import { badRevs, i18nStatus, markTranslated, outdatedTemplate, untrackedTranslations, wholeHistory } from '../../scripts/i18n-status';
import { checkAll, checkContent } from '../../scripts/lessons-check';
import { lessonIds, readLesson, setFrontMatter, translatableText } from '../../scripts/lib/lessons';
import { newLesson, nextNumber, RECIPE_STEPS, recipeSteps } from '../../scripts/new-lesson';
import { direction, nativeName, newLocale, retargetMedia, setMetaString } from '../../scripts/new-locale';

// The lessons and their media (several MB) are copied and committed once; each test gets a local
// clone of that (git hard-links the objects). Timeouts for a busy machine: tests/config/vitest.config.ts.
let template: string;
let root: string;
const gitIn = (cwd: string, ...args: string[]) =>
  execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...args], { cwd, stdio: 'ignore' });
const git = (...args: string[]) => gitIn(root, ...args);

beforeAll(() => {
  template = mkdtempSync(join(tmpdir(), 'lessons-template-'));
  for (const p of ['content/en', 'content/skills.yaml', 'locales/en.json', 'public/media/en', 'public/media/placeholder.svg']) {
    cpSync(p, join(template, p), { recursive: true });
  }
  gitIn(template, 'init', '-q');
  gitIn(template, 'add', '-A');
  gitIn(template, 'commit', '-qm', 'start');
});

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'lessons-'));
  gitIn(root, 'clone', '-q', template, '.');
});

// Each scratch copy holds the lesson media (several MB): without this, every run leaves them in /tmp.
afterEach(() => rmSync(root, { recursive: true, force: true }));
afterAll(() => rmSync(template, { recursive: true, force: true }));

describe('new-lesson', () => {
  it('scaffolds a draft with the next free number that passes the schema', () => {
    const before = nextNumber(root);
    const { id, file } = newLesson({ lang: 'en', slug: 'send-a-photo', recipe: 'how-to', title: 'Send a photo', steps: 5, root });
    expect(id).toBe(`${before}-send-a-photo`);
    const lesson = lessonSchema.parse(readLesson('en', id, root).data);
    expect(lesson).toMatchObject({ status: 'draft', title: 'Send a photo', group: 'device', level: 'start', teaches: [], uses: [] });
    expect(lesson.steps.map((s) => s.kind)).toEqual(['read', 'do', 'do', 'do', 'do']);
    expect(lesson.recipe).toBe('how-to');
    expect(existsSync(join(root, 'public/media/en', id))).toBe(true);
    expect(readFileSync(file, 'utf8')).toContain(`media/en/${id}/`);
    // A draft full of TODOs is fine; the same lesson published is not.
    const draft = checkAll(root, { lesson: id })[0]!;
    expect(draft.issues.filter((i) => i.level === 'error')).toEqual([]);
    expect(draft.issues.some((i) => i.rule === 'todo')).toBe(true);
    writeFileSync(file, readFileSync(file, 'utf8').replace('status: draft', 'status: published'));
    expect(checkAll(root, { lesson: id })[0]?.issues.some((i) => i.level === 'error' && i.rule === 'todo')).toBe(true);
  });

  it('after lesson 99 the number gets a third digit, and the older ids stay as they are', () => {
    newLesson({ lang: 'en', slug: 'last-of-two-digits', recipe: 'how-to', id: '99-last-of-two-digits', root });
    expect(nextNumber(root)).toBe('100');
    const { id } = newLesson({ lang: 'en', slug: 'first-photo', recipe: 'how-to', root });
    expect(id).toBe('100-first-photo');
    expect(lessonSchema.safeParse(readLesson('en', id, root).data).success).toBe(true);
    expect(nextNumber(root)).toBe('101');
    expect(lessonIds('en', root)).toContain('00-how-to-use');
    // The tools list lessons by number: 99 and 100 come last, not 100 between 10 and 11.
    expect(lessonIds('en', root).slice(-2)).toEqual(['99-last-of-two-digits', '100-first-photo']);
    expect(() => newLesson({ lang: 'en', slug: 'x', recipe: 'how-to', id: '12345-x', root })).toThrow(/not a lesson id/);
  });

  it('each recipe scaffolds steps of its shape, with kinds and TODO placeholders', () => {
    for (const recipe of RECIPES) {
      const { id, file } = newLesson({ lang: 'en', slug: `shape-${recipe}`, recipe, root });
      const text = readFileSync(file, 'utf8');
      expect(text).toContain(`recipe: ${recipe} #`);
      const lesson = lessonSchema.parse(readLesson('en', id, root).data);
      expect(lesson.steps.map((s) => s.kind)).toEqual(RECIPE_STEPS[recipe].steps.map(([kind]) => kind));
      // Its shape is the recipe's: the only hints left are about what is still to write.
      const issues = checkAll(root, { lesson: id })[0]?.issues ?? [];
      expect(
        issues.filter((i) => i.rule === 'recipe' || (i.rule === 'kind' && i.where === 'lesson')),
        recipe,
      ).toEqual([]);
      expect(issues.some((i) => i.rule === 'todo')).toBe(true);
    }
    // More steps than the recipe has: the recipe's own kind, before its last step.
    expect(recipeSteps('stay-safe', 7).map(([kind]) => kind)).toEqual(['read', 'spot', 'spot', 'spot', 'spot', 'spot', 'do']);
    expect(recipeSteps('how-to', 2)).toHaveLength(4);
  });

  it('refuses bad slugs and existing lessons', () => {
    expect(() => newLesson({ lang: 'en', slug: 'Bad Slug', recipe: 'how-to', root })).toThrow(/slug/);
    expect(() => newLesson({ lang: 'en', slug: 'x', recipe: 'how-to', id: '00-how-to-use', root })).toThrow(/exists/);
    expect(() => newLesson({ lang: 'en', slug: 'x', recipe: 'tutorial' as 'how-to', root })).toThrow(/--recipe: one of how-to/);
  });
});

describe('new-locale', () => {
  it('copies UI strings, content and media; lessons become drafts that remember their source', () => {
    const r = newLocale('es', 'en', root);
    expect(r.lessons).toEqual(lessonIds('en', root));
    const ui = readFileSync(join(root, 'locales/es.json'), 'utf8');
    expect(JSON.parse(ui).meta).toMatchObject({ langName: 'Español', dir: 'ltr' });
    expect(ui).toContain('\\u00a0'); // escapes kept as written
    // Quotation marks and alphabet are the translator's to write: copied, the quote and bracket
    // rules would hold Spanish to English marks or skip it. lessons:check fails until they are there.
    expect(JSON.parse(ui).meta).toMatchObject({ quotes: '', letters: '' });
    const metaErrors = () =>
      checkContent(root)
        .files.filter((f) => f.lang === 'es' && f.issue.level === 'error')
        .map((f) => `${f.issue.where}: ${f.issue.message.split(':')[0]}`);
    expect(metaErrors()).toEqual(['locales/es.json: meta.quotes is ""', 'locales/es.json: meta.letters is ""']);
    writeFileSync(
      join(root, 'locales/es.json'),
      setMetaString(setMetaString(ui, 'quotes', '«»'), 'letters', 'aábcdeéfghiíjklmnñoópqrstuúüvwxyz'),
    );
    expect(metaErrors()).toEqual([]);
    for (const id of r.lessons) {
      const { data, text } = readLesson('es', id, root);
      expect(data.status).toBe('draft');
      expect(data.translatedFrom).toMatchObject({ lang: 'en' });
      // The source's checks of its country places are not the translator's.
      expect(data.countryChecked).toBeUndefined();
      expect(r.pages.length).toBeGreaterThan(0);
      expect(text).not.toMatch(/media\/en\//);
    }
    expect(existsSync(join(root, 'public/media/es'))).toBe(true);
    // Tracks, levels and skill names come along, to be translated (ids stay).
    expect(r.names).toEqual(['groups.yaml', 'levels.yaml', 'skills.yaml']);
    for (const f of r.names)
      expect(readFileSync(join(root, 'content/es', f), 'utf8')).toBe(readFileSync(join(root, 'content/en', f), 'utf8'));
    for (const page of r.pages) expect(readFileSync(join(root, `content/es/pages/${page}.md`), 'utf8')).toMatch(/^status: draft$/m);
    expect(
      i18nStatus(root)
        .find((s) => s.lang === 'es')!
        .pagesUnpublished.sort(),
    ).toEqual([...r.pages].sort());
    expect(() => newLocale('es', 'en', root)).toThrow(/exists already/);
    // i18n:status lists them until they are translated; a language without its own file uses another's.
    const files = () => i18nStatus(root).find((s) => s.lang === 'es')!.files;
    expect(files()).toEqual({ missing: [], untranslated: ['groups.yaml', 'levels.yaml', 'skills.yaml'] });
    writeFileSync(
      join(root, 'content/es/levels.yaml'),
      readFileSync(join(root, 'content/es/levels.yaml'), 'utf8').replace('title: First steps', 'title: Primeros pasos'),
    );
    rmSync(join(root, 'content/es/skills.yaml'));
    expect(files()).toEqual({ missing: ['skills.yaml'], untranslated: ['groups.yaml'] });
  });

  it("--quotes and --letters write the language's own marks and alphabet; a wrong one changes nothing", () => {
    const spanish = { quotes: '«»', letters: 'aábcdeéfghiíjklmnñoópqrstuúüvwxyz' };
    expect(() => newLocale('es', 'en', root, { quotes: '"' })).toThrow(/^--quotes is """: .*nothing changed$/);
    expect(() => newLocale('es', 'en', root, { letters: 'ABC' })).toThrow(/^--letters is "ABC"/);
    expect(existsSync(join(root, 'locales/es.json')) || existsSync(join(root, 'content/es'))).toBe(false);
    newLocale('es', 'en', root, spanish);
    expect(JSON.parse(readFileSync(join(root, 'locales/es.json'), 'utf8')).meta).toMatchObject({ langName: 'Español', ...spanish });
    expect(checkContent(root).files.filter((f) => f.lang === 'es' && f.issue.level === 'error')).toEqual([]);
  });

  it('a copy made without a commit to point at keeps no translatedFrom of its source', () => {
    // A lesson not committed yet, itself translated from Lithuanian (as the English template is).
    cpSync(join(root, 'content/en/lessons/04-scams'), join(root, 'content/en/lessons/60-new'), { recursive: true });
    const file = join(root, 'content/en/lessons/60-new/index.md');
    writeFileSync(
      file,
      readFileSync(file, 'utf8')
        .replace('id: 04-scams', 'id: 60-new')
        .replace(/^translatedFrom:.*\n/m, '')
        .replace(/^status: published$/m, 'status: published\ntranslatedFrom: {lang: lt, rev: abc1234}'),
    );
    const r = newLocale('es', 'en', root);
    expect(r.untracked).toEqual(['60-new']);
    expect(readLesson('es', '60-new', root).data.translatedFrom).toBeUndefined();
    expect(readLesson('es', '04-scams', root).data.translatedFrom).toMatchObject({ lang: 'en' });
  });

  it('helpers', () => {
    expect(nativeName('lt')).toBe('Lietuvių');
    expect(direction('ar')).toBe('rtl');
    expect(direction('es')).toBe('ltr');
    expect(retargetMedia('src: media/en/01-a/1.webp third-party/en/x.webp media/shared/a.svg', 'en', 'es')).toBe(
      'src: media/es/01-a/1.webp third-party/es/x.webp media/shared/a.svg',
    );
    expect(setMetaString('{"meta": {"langName": "English", "dir": "ltr"}}', 'langName', 'Español')).toBe(
      '{"meta": {"langName": "Español", "dir": "ltr"}}',
    );
  });
});

describe('i18n:status', () => {
  it('shows drafts, then outdated after the source text changes, then current after --mark', () => {
    newLocale('es', 'en', root);
    git('add', '-A');
    git('commit', '-qm', 'es');
    let es = i18nStatus(root).find((s) => s.lang === 'es')!;
    expect(es.lessons.unpublished).toHaveLength(lessonIds('en', root).length);
    expect(es.lessons.outdated).toEqual([]);

    // Changing only the status or a picture path is not a text change.
    const src = join(root, 'content/en/lessons/00-how-to-use/index.md');
    writeFileSync(src, readFileSync(src, 'utf8').replace('status: published', 'status: review'));
    expect(i18nStatus(root).find((s) => s.lang === 'es')!.lessons.outdated).toEqual([]);

    writeFileSync(src, readFileSync(src, 'utf8').replace('title: How this website works', 'title: How to use this website'));
    es = i18nStatus(root).find((s) => s.lang === 'es')!;
    expect(es.lessons.outdated.map((l) => l.id)).toEqual(['00-how-to-use']);

    git('commit', '-qam', 'new title');
    markTranslated('es', '00-how-to-use', root);
    expect(i18nStatus(root).find((s) => s.lang === 'es')!.lessons.outdated).toEqual([]);
  });

  it('--strict: a published lesson of the template language (templateLocale) may not be outdated', () => {
    // es stands in for the template here: forks would copy it, so it must say what its source says.
    newLocale('es', 'en', root);
    const es = join(root, 'content/es/lessons/00-how-to-use/index.md');
    writeFileSync(es, readFileSync(es, 'utf8').replace('status: draft', 'status: published'));
    writeFileSync(join(root, 'site.config.yaml'), 'defaultLocale: en\nlocales: [en, es]\ntemplateLocale: es\n');
    git('add', '-A');
    git('commit', '-qm', 'es');
    for (const id of ['00-how-to-use', '01-email']) {
      const src = join(root, `content/en/lessons/${id}/index.md`);
      writeFileSync(src, readFileSync(src, 'utf8').replace(/^title: (.*)$/m, 'title: $1, now'));
    }
    git('commit', '-qam', 'new titles');
    const strict = () => {
      try {
        execFileSync(process.execPath, [resolve('scripts/i18n-status.ts'), '--strict'], { cwd: root, encoding: 'utf8', stdio: 'pipe' });
        return { code: 0, out: '' };
      } catch (e) {
        const err = e as { stdout: string; stderr: string; status: number };
        return { code: err.status, out: err.stdout + err.stderr };
      }
    };
    // Only the published one counts (01-email is a draft); another language's outdated lesson is work, not a failure.
    expect(outdatedTemplate(i18nStatus(root), 'es')).toEqual([
      expect.stringMatching(
        /^content\/es\/lessons\/00-how-to-use: content\/en\/lessons\/00-how-to-use changed since \w+\. .*--mark es\/00-how-to-use$/,
      ),
    ]);
    expect(outdatedTemplate(i18nStatus(root), 'en')).toEqual([]);
    expect(strict()).toMatchObject({ code: 1, out: expect.stringContaining('es is the template forks copy') });
    markTranslated('es', '00-how-to-use', root);
    expect(strict().code).toBe(0);
  });

  it('--strict: a published translation in a language other than the default names its source', () => {
    newLocale('es', 'en', root);
    git('add', '-A');
    git('commit', '-qm', 'es');
    const file = join(root, 'content/es/lessons/01-email/index.md');
    writeFileSync(file, readFileSync(file, 'utf8').replace('status: draft', 'status: published'));
    // new-locale wrote translatedFrom: tracked.
    expect(untrackedTranslations(i18nStatus(root), 'en')).toEqual([]);
    writeFileSync(file, readFileSync(file, 'utf8').replace(/^translatedFrom:.*\n(?: {2}.*\n)*/m, ''));
    expect(untrackedTranslations(i18nStatus(root), 'en')).toEqual([
      'content/es/lessons/01-email: add translatedFrom: { lang: <its source>, rev: <commit> } (npm run i18n:status -- --mark es/01-email fills rev)',
    ]);
    // The default language's lessons are the originals; drafts are not checked.
    expect(
      untrackedTranslations(
        i18nStatus(root).filter((r) => r.lang === 'es'),
        'es',
      ),
    ).toEqual([]);
  });

  it('--strict: a rev left behind by a rebase (a commit not in this branch) fails, as on a fresh clone', () => {
    newLocale('es', 'en', root);
    git('add', '-A');
    git('commit', '-qm', 'es');
    git('checkout', '-qb', 'side');
    git('commit', '-q', '--allow-empty', '-m', 'only on a side branch');
    const side = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
    git('checkout', '-q', '-');
    const file = join(root, 'content/es/lessons/01-email/index.md');
    writeFileSync(file, readFileSync(file, 'utf8').replace(/^(\s*rev:\s*|translatedFrom: \{lang: en, rev: )\w+/m, `$1${side}`));
    git('commit', '-qam', 'rev from the side branch');
    expect(i18nStatus(root).find((r) => r.lang === 'es')!.lessons.unknown).toEqual([{ id: '01-email', from: 'en', rev: side, why: 'rev' }]);
  });

  it('--strict: a made-up rev fails; a shallow clone or a deleted source language cannot tell, so it passes', () => {
    newLocale('es', 'en', root);
    git('add', '-A');
    git('commit', '-qm', 'es');
    const file = join(root, 'content/es/lessons/01-email/index.md');
    writeFileSync(file, readFileSync(file, 'utf8').replace(/^(\s*rev:\s*|translatedFrom: \{lang: en, rev: )\w+/m, '$1bogus'));
    expect(readFileSync(file, 'utf8')).toMatch(/bogus/);
    git('commit', '-qam', 'bogus rev');
    const strict = (cwd: string) => {
      try {
        execFileSync(process.execPath, [resolve('scripts/i18n-status.ts'), '--strict'], { cwd, encoding: 'utf8', stdio: 'pipe' });
        return { code: 0, out: '' };
      } catch (e) {
        const err = e as { stdout: string; stderr: string; status: number };
        return { code: err.status, out: err.stdout + err.stderr };
      }
    };
    expect(wholeHistory(root)).toBe(true);
    expect(i18nStatus(root).find((r) => r.lang === 'es')!.lessons.unknown).toEqual([
      { id: '01-email', from: 'en', rev: 'bogus', why: 'rev' },
    ]);
    expect(badRevs(i18nStatus(root))).toEqual([
      expect.stringMatching(/^content\/es\/lessons\/01-email: translatedFrom.rev bogus is not a commit/),
    ]);
    const run = strict(root);
    expect(run.code).toBe(1);
    expect(run.out).toMatch(/01-email: translatedFrom.rev bogus/);

    // A shallow clone may lack a real commit: not checked, not failed.
    const shallow = mkdtempSync(join(tmpdir(), 'lessons-shallow-'));
    try {
      gitIn(shallow, 'clone', '-q', '--depth', '1', `file://${root}`, '.');
      expect(wholeHistory(shallow)).toBe(false);
      expect(i18nStatus(shallow).find((r) => r.lang === 'es')!.lessons.unknown[0]?.why).toBe('history');
      expect(strict(shallow).code).toBe(0);
    } finally {
      rmSync(shallow, { recursive: true, force: true });
    }

    // A fork that deleted the source language: nothing to compare with.
    rmSync(join(root, 'content/en'), { recursive: true, force: true });
    expect(
      i18nStatus(root)
        .find((r) => r.lang === 'es')!
        .lessons.unknown.find((l) => l.id === '01-email')?.why,
    ).toBe('gone');
    expect(badRevs(i18nStatus(root))).toEqual([]);
  });

  it('reports UI keys missing and extra against en.json, and missing lessons', () => {
    newLocale('es', 'en', root);
    const ui = JSON.parse(readFileSync(join(root, 'locales/es.json'), 'utf8'));
    delete ui.nav.home;
    ui.nav.extra = 'x';
    writeFileSync(join(root, 'locales/es.json'), JSON.stringify(ui));
    execFileSync('rm', ['-r', join(root, 'content/es/lessons/01-email')]);
    const es = i18nStatus(root).find((s) => s.lang === 'es')!;
    expect(es.ui).toEqual({ missing: ['nav.home'], extra: ['nav.extra'] });
    expect(es.lessons.missing).toEqual(['01-email']);
  });
});

describe('lessons:check: levels, tracks and skills', () => {
  const edit = (path: string, change: (text: string) => string) =>
    writeFileSync(join(root, path), change(readFileSync(join(root, path), 'utf8')));
  /** Runs the command as a person would, in the scratch copy; returns its output and exit code. */
  const cli = (...args: string[]) => {
    try {
      return {
        out: execFileSync(process.execPath, [resolve('scripts/lessons-check.ts'), ...args], {
          cwd: root,
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'pipe'],
        }),
        code: 0,
      };
    } catch (e) {
      const err = e as { stdout: string; stderr: string; status: number };
      return { out: err.stdout + err.stderr, code: err.status };
    }
  };

  // The scratch copy has no shared drawings (media/shared/): only the curriculum rules count here.
  const rules = ['level', 'ai-stage', 'track', 'skill', 'cycle', 'number', 'learn-first', 'structure'];
  const curriculum = <T extends { rule: string; level: string }>(issues: T[]) =>
    issues.filter((i) => i.level === 'error' && rules.includes(i.rule));

  it('the upstream lessons pass', () => {
    const { lessons, files } = checkContent(root);
    expect(files).toEqual([]);
    expect(lessons.flatMap((l) => curriculum(l.issues))).toEqual([]);
  });

  it('errors of a lesson go to that lesson; a draft only gets reminders', () => {
    edit('content/en/lessons/03-passwords/index.md', (t) =>
      t.replace(/^level: .*$/m, 'level: expert').replace(/^teaches: .*$/m, 'teaches: [typing]'),
    );
    const lesson = () => checkAll(root, { lesson: '03-passwords' })[0]!;
    expect(curriculum(lesson().issues).map((i) => `${i.rule} ${i.where}`)).toEqual(['level level', 'skill teaches']);
    const { out, code } = cli('--quiet');
    expect(code).toBe(1);
    expect(out).toContain('error    en/03-passwords  level: "expert" is not a level of content/en/levels.yaml');
    edit('content/en/lessons/03-passwords/index.md', (t) => t.replace('status: published', 'status: draft'));
    expect(lesson().issues.filter((i) => i.level === 'error')).toEqual([]);
  });

  it('problems of the shared files stand on their own; hints only without --quiet', () => {
    edit('content/en/skills.yaml', (t) => t.replace(/^ {2}ask-ai: .*\n/m, '').concat('  typing: Type a few words\n'));
    const { files } = checkContent(root);
    expect(files.map((f) => `${f.issue.level} ${f.issue.where} ${f.issue.rule}`)).toEqual([
      'error content/en/skills.yaml skill-name',
      'warning content/en/skills.yaml skill-name',
    ]);
    expect(checkContent(root, { lesson: '00-how-to-use' }).files).toEqual([]);
    const quiet = cli('--quiet');
    expect(quiet.code).toBe(1);
    expect(quiet.out).toContain('error    en  content/en/skills.yaml: names "typing"');
    expect(quiet.out).not.toContain('warning');
    expect(cli().out).toContain('warning  en  content/en/skills.yaml: no name for the skill "ask-ai"');
  });

  it('a broken or missing levels.yaml is an error', () => {
    edit('content/en/levels.yaml', (t) => t.replace('- id: start', '- id: Start Here'));
    expect(checkContent(root).files.map((f) => `${f.issue.where} ${f.issue.rule}`)).toEqual([
      'content/en/levels.yaml schema',
      'content/en/levels.yaml schema',
    ]);
    rmSync(join(root, 'content/en/levels.yaml'));
    expect(checkContent(root).files.map((f) => f.issue.message)).toEqual([
      'missing or not valid, and no other language has one to fall back to',
    ]);
  });

  it('only the languages of the site count: a folder of another gets one line, none of its errors', () => {
    newLocale('es', 'en', root); // no quotation marks or alphabet: an error wherever es counts
    writeFileSync(join(root, 'site.config.yaml'), 'defaultLocale: en\nlocales: [en]\n');
    const { lessons, files, others } = checkContent(root);
    expect(others).toEqual(['es']);
    expect([...new Set(lessons.map((l) => l.lang))]).toEqual(['en']);
    expect(files.filter((f) => f.lang === 'es')).toEqual([]);
    const { out } = cli('--quiet');
    expect(out).toContain('skipped  es is not in locales of site.config.yaml, so it is not checked: delete content/es/ or ignore it');
    expect(out).not.toMatch(/^error +es[/ ]/m);
    expect(i18nStatus(root).map((r) => r.lang)).toEqual(['en']);
    // Asked for by name, a language on its way is checked.
    expect(
      checkContent(root, { lang: 'es' })
        .files.filter((f) => f.issue.level === 'error')
        .map((f) => f.lang),
    ).toEqual(['es', 'es']);
    // Switched on, it counts.
    writeFileSync(join(root, 'site.config.yaml'), 'defaultLocale: en\nlocales: [en, es]\n');
    expect(checkContent(root).others).toEqual([]);
    expect(i18nStatus(root).map((r) => r.lang)).toEqual(['en', 'es']);
  });
});

describe('front matter helpers', () => {
  it('setFrontMatter keeps everything else and places new fields', () => {
    const text = '---\nid: 01-a # keep me\nstatus: published\ntitle: A\n---\nBody\n';
    const out = setFrontMatter(text, { status: 'draft', translatedFrom: { lang: 'en', rev: 'abc1234' } }, 'status');
    expect(out).toContain('id: 01-a # keep me');
    expect(out).toMatch(/status: draft\ntranslatedFrom:\n {2}lang: en\n {2}rev: abc1234\ntitle: A/);
    expect(out.endsWith('---\nBody\n')).toBe(true);
  });

  it('setFrontMatter: several new fields keep their order, id lists on one line, a comment stays', () => {
    const text =
      '---\n# about this lesson\nid: 01-a\ngroup: start # an id from groups.yaml\nlevel: beginner\nshort:\n  - One.\n---\nBody\n';
    const out = setFrontMatter(text, { group: 'internet', level: 'everyday', 'ai-stage': 'ask', teaches: [], uses: ['a', 'b'] }, 'level', {
      flow: ['teaches', 'uses'],
    });
    expect(out).toBe(
      '---\n# about this lesson\nid: 01-a\ngroup: internet # an id from groups.yaml\nlevel: everyday\nai-stage: ask\nteaches: []\nuses: [a, b]\nshort:\n  - One.\n---\nBody\n',
    );
  });

  it('setFrontMatter: a value written on one line stays on one line (--mark keeps translatedFrom so)', () => {
    const text = '---\nid: 01-a\ntranslatedFrom: {lang: lt, rev: abc1234}\ntitle: A\n---\n';
    expect(setFrontMatter(text, { translatedFrom: { lang: 'lt', rev: 'def5678' } })).toBe(
      '---\nid: 01-a\ntranslatedFrom: {lang: lt, rev: def5678}\ntitle: A\n---\n',
    );
    const block = '---\nid: 01-a\ntranslatedFrom:\n  lang: lt\n  rev: abc1234\n---\n';
    expect(setFrontMatter(block, { translatedFrom: { lang: 'lt', rev: 'def5678' } })).toBe(block.replace('abc1234', 'def5678'));
  });

  it('translatableText ignores what translators do not translate', () => {
    const a = { title: 'T', status: 'draft', order: 1, steps: [{ title: 's', text: 'x', image: { src: 'a', alt: 'b' } }] };
    const b = { ...a, status: 'published', order: 3, steps: [{ title: 's', text: 'x', image: { src: 'z', alt: 'b' } }] };
    expect(translatableText(a)).toEqual(translatableText(b));
    // Its place in the curriculum is not text either: a new tag never marks a translation outdated.
    const tagged = {
      ...a,
      group: 'internet',
      level: 'advanced',
      'ai-stage': 'ask',
      teaches: ['ai-photo'],
      uses: ['ask-ai'],
      platforms: ['android'],
      steps: [{ ...a.steps[0], only: ['android'] }],
    };
    expect(translatableText(tagged)).toEqual(translatableText(a));
    expect(translatableText(a)).not.toEqual(translatableText({ ...a, title: 'U' }));
    // "Explain it simply": the description and the lines are translated, the drawing is not.
    const explain = { image: 'media/shared/a.svg', alt: 'A helper.', lines: ['One.', 'Two.'] };
    const c = { ...a, explain, steps: [{ ...a.steps[0], explain }] };
    expect(translatableText(c)).toEqual(translatableText({ ...c, explain: { ...explain, image: 'media/shared/b.svg' } }));
    expect(translatableText(c)).not.toEqual(translatableText(a));
    expect(translatableText(c)).not.toEqual(translatableText({ ...c, explain: { ...explain, lines: ['One.', 'Three.'] } }));
    expect(translatableText(c)).not.toEqual(translatableText({ ...c, steps: [{ ...a.steps[0], explain: { ...explain, alt: 'B' } }] }));
  });
});

describe('npm run migrate', () => {
  it('knows every upgrade in scripts/migrations/: each says what it does and has a main()', async () => {
    const { migrations } = await import('../../scripts/migrate');
    const list = migrations();
    expect(list.map((m) => m.name)).toEqual(['curriculum', 'step-kinds']);
    for (const m of list) {
      expect(m.about, m.name).toMatch(/^One-time upgrade to \w/);
      const mod = await import(`../../scripts/migrations/${m.name}.ts`);
      expect(typeof mod.main, m.name).toBe('function');
    }
  });
});

describe('migrate curriculum', () => {
  /** A lesson as it was before levels, tracks and skills: three old levels, the "start" track, no tags. */
  const old = (text: string, level = 'beginner') =>
    text
      .replace(/^(ai-stage|teaches|uses|platforms):.*\n/gm, '')
      .replace(/^level: .*$/m, `level: ${level}`)
      .replace(/^group: .*$/m, 'group: start');
  const file = (lang: string, id: string) => join(root, 'content', lang, 'lessons', id, 'index.md');

  it('gives every lesson its level, track and skills, changes nothing else, and is safe to run twice', async () => {
    const { migrateCurriculum, UPSTREAM } = await import('../../scripts/migrations/curriculum');
    const ids = lessonIds('en', root);
    expect(Object.keys(UPSTREAM).sort()).toEqual(ids);
    const before = new Map(ids.map((id) => [id, old(readFileSync(file('en', id), 'utf8'))]));
    for (const [id, text] of before) writeFileSync(file('en', id), text);
    // A fork's own lesson, with a comment block and an old level.
    const own = old(readFileSync(file('en', '01-email'), 'utf8'), 'intermediate').replace('id: 01-email', 'id: 50-own');
    cpSync(join(root, 'content/en/lessons/01-email'), join(root, 'content/en/lessons/50-own'), { recursive: true });
    writeFileSync(file('en', '50-own'), own);

    const first = migrateCurriculum(root);
    expect(first.changed).toEqual([...ids, '50-own'].map((id) => `en/${id}`));
    const now = (id: string) => readFileSync(file('en', id), 'utf8');
    expect(now('00-how-to-use')).toMatch(/\ngroup: internet\n[\s\S]*\nlevel: start\nteaches: \[this-website\]\nshort:\n/);
    expect(now('21-ai-in-browser')).toContain(
      '\nlevel: advanced\nai-stage: check\nteaches: [browser-ai]\nuses: [ask-ai, ai-agent, browser-extension]\nplatforms: [windows, mac, chromebook]\nshort:\n',
    );
    expect(now('50-own')).toMatch(/\ngroup: internet\n[\s\S]*\nlevel: confident\nteaches: \[\]\nshort:\n/);
    // Only those lines changed: the comments, the text and its formatting are byte for byte the same.
    for (const id of [...ids, '50-own']) {
      const text = now(id);
      expect(lessonSchema.safeParse(readLesson('en', id, root).data).success, id).toBe(true);
      expect(old(text), id).toBe(id === '50-own' ? old(own) : before.get(id));
    }
    expect(migrateCurriculum(root).changed).toEqual([]);
  });

  it("names tracks a language's groups.yaml lacks", async () => {
    const { migrateCurriculum } = await import('../../scripts/migrations/curriculum');
    writeFileSync(file('en', '00-how-to-use'), old(readFileSync(file('en', '00-how-to-use'), 'utf8')));
    writeFileSync(join(root, 'content/en/groups.yaml'), 'groups:\n  - id: start\n    title: First steps\n    summary: x\n');
    expect(migrateCurriculum(root).missingTracks).toEqual([{ lang: 'en', tracks: ['ai', 'internet', 'life', 'safe', 'talk', 'work'] }]);
  });
});

describe('migrate step-kinds', () => {
  /** A lesson as it was before step kinds: no recipe: and kind: lines, and confirm: false where there is no tick. */
  const old = (text: string) =>
    text
      .replace(/^recipe: .*\n/m, '')
      .replace(/^( +)kind: (do|read|spot)\n/gm, (_, indent: string, kind: string) => (kind === 'do' ? '' : `${indent}confirm: false\n`));
  const file = (lang: string, id: string) => join(root, 'content', lang, 'lessons', id, 'index.md');

  it('gives every step its kind and every lesson its recipe, drops confirm:, changes nothing else, and is safe to run twice', async () => {
    const { migrateStepKinds, UPSTREAM } = await import('../../scripts/migrations/step-kinds');
    const ids = lessonIds('en', root);
    expect(Object.keys(UPSTREAM).sort()).toEqual(ids);
    const now = new Map(ids.map((id) => [id, readFileSync(file('en', id), 'utf8')]));
    for (const [id, text] of now) writeFileSync(file('en', id), old(text));
    // A fork's own lesson: its kinds come from confirm: (false → read, else do), and it is named.
    cpSync(join(root, 'content/en/lessons/04-scams'), join(root, 'content/en/lessons/50-own'), { recursive: true });
    writeFileSync(file('en', '50-own'), old(now.get('04-scams') ?? '').replace('id: 04-scams', 'id: 50-own'));

    const first = migrateStepKinds(root);
    expect(first.changed).toEqual([...ids, '50-own'].map((id) => `en/${id}`));
    expect(first.guessed).toEqual(['en/50-own']);
    // This project's lessons come back byte for byte as they are in the repository.
    for (const id of ids) expect(readFileSync(file('en', id), 'utf8'), id).toBe(now.get(id));
    const own = lessonSchema.parse(readLesson('en', '50-own', root).data);
    const scams = lessonSchema.parse(readLesson('en', '04-scams', root).data);
    expect(own.steps.map((s) => s.kind)).toEqual(scams.steps.map((s) => (s.kind === 'do' ? 'do' : 'read')));
    expect(own.recipe).toBeUndefined();
    expect(migrateStepKinds(root).changed).toEqual([]);
    // A branch that has the kinds already only gets the recipe.
    writeFileSync(file('en', '13-what-is-ai'), (now.get('13-what-is-ai') ?? '').replace('recipe: understand\n', ''));
    expect(migrateStepKinds(root)).toEqual({ changed: ['en/13-what-is-ai'], guessed: [] });
    expect(readFileSync(file('en', '13-what-is-ai'), 'utf8')).toBe(now.get('13-what-is-ai'));
  });

  it('a lesson from before says how to upgrade it', () => {
    const before = old(readFileSync(file('en', '04-scams'), 'utf8'));
    const parsed = lessonSchema.safeParse(readLesson('en', '04-scams', root).data);
    expect(parsed.success).toBe(true);
    writeFileSync(file('en', '04-scams'), before);
    const error = lessonSchema.safeParse(readLesson('en', '04-scams', root).data).error?.issues.map((i) => i.message) ?? [];
    expect(error).toContain(
      'confirm: is gone: the "I did it" tick follows kind: now. Run npm run migrate -- step-kinds once (docs/FORKING.md)',
    );
    expect(error.some((m) => m.startsWith('every step needs kind: do'))).toBe(true);
  });
});
