/** new-lesson, new-locale, i18n:status and lessons:check on a scratch repository. */
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { practiceSchema } from '../../src/lib/practice';
import { lessonNumber, lessonSchema } from '../../src/lib/schema';
import {
  badStamps,
  i18nStatus,
  markTranslated,
  oldTemplateStamps,
  outdatedTemplate,
  untrackedTranslations,
} from '../../scripts/i18n-status';
import { checkAll, checkContent } from '../../scripts/lessons-check';
import { blobId, lessonIds, readLesson, setFrontMatter, stampOf, translatableText, wholeHistory } from '../../scripts/lib/lessons';
import { migrateStamps } from '../../scripts/migrations/stamps';
import { newLesson, nextNumber, SCAFFOLD_STEPS, stepsProblem } from '../../scripts/new-lesson';
import {
  direction,
  draftCopy,
  nativeName,
  newLocale,
  retargetMedia,
  setMetaString,
  updateLocale,
  WORD_FLAGS,
} from '../../scripts/new-locale';

// The lessons and their media (several MB) are copied and committed once; each test gets a local
// clone of that (git hard-links the objects). Timeouts for a busy machine: tests/config/vitest.config.ts.
let template: string;
let root: string;
const gitIn = (cwd: string, ...args: string[]) =>
  execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...args], { cwd, stdio: 'ignore' });
const git = (...args: string[]) => gitIn(root, ...args);
const gitOut = (...args: string[]) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
/** i18n:status --strict in a folder, as the gate runs it: its exit code and what it printed. */
const strictIn = (cwd: string, ...args: string[]) => {
  try {
    execFileSync(process.execPath, [resolve('scripts/i18n-status.ts'), '--strict', ...args], { cwd, encoding: 'utf8', stdio: 'pipe' });
    return { code: 0, out: '' };
  } catch (e) {
    const err = e as { stdout: string; stderr: string; status: number };
    return { code: err.status, out: err.stdout + err.stderr };
  }
};

beforeAll(() => {
  template = mkdtempSync(join(tmpdir(), 'lessons-template-'));
  const media = ['public/media/en', 'public/media/placeholder.svg', 'public/media/shared/chatgpt'];
  for (const p of ['content/en', 'content/skills.yaml', 'locales/en.json', ...media]) {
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
  it('scaffolds a draft in the lesson pattern, with the next free number, that passes the schema', () => {
    const before = nextNumber(root);
    const { id, file, practice } = newLesson({ lang: 'en', slug: 'send-a-photo', title: 'Send a photo', root });
    expect(id).toBe(`${before}-send-a-photo`);
    const lesson = lessonSchema.parse(readLesson('en', id, root).data);
    expect(lesson).toMatchObject({ status: 'draft', title: 'Send a photo', group: 'internet', level: 'start', teaches: [], uses: [] });
    expect(lesson).toMatchObject({ recipe: 'how-to', minutes: 5 });
    expect(lesson.practiceFirst).toBeUndefined();
    // Lesson 12's shape: See (an example with real words), then Do and Your own, each with the Do block.
    expect(lesson.steps.map((s) => s.kind)).toEqual(['read', 'do', 'do']);
    expect(lesson.steps[0]?.example?.turns).toHaveLength(2);
    expect(lesson.steps[1]?.prompt).toBeDefined();
    for (const step of lesson.steps.slice(1)) {
      expect(step).toMatchObject({ open: { url: 'https://chatgpt.com', name: 'ChatGPT' }, there: expect.any(String) });
    }
    expect(existsSync(join(root, 'public/media/en', id))).toBe(true);
    expect(readFileSync(file, 'utf8')).toContain(`media/en/${id}/`);
    // The Test (decision 010): three questions to write (two or three stay), a reason on every answer;
    // no Try it and no task for the done page.
    const test = practiceSchema.parse(parse(readFileSync(practice, 'utf8')));
    expect(test.check).toHaveLength(3);
    expect(test.check?.flatMap((q) => q.answers).every((a) => a.why)).toBe(true);
    expect([test.try, test.own]).toEqual([undefined, undefined]);
    // A draft full of TODOs is fine, and in the pattern from the start: no pattern or recipe hint,
    // nothing missing, no picture whose marks or tab the checks doubt.
    const draft = checkAll(root, { lesson: id })[0]!;
    expect(draft.issues.filter((i) => i.level === 'error')).toEqual([]);
    const shape = ['pattern', 'recipe', 'kind', 'media-missing', 'mark-on', 'way-back', 'first-visit', 'plain', 'quotes'];
    expect(draft.issues.filter((i) => shape.includes(i.rule))).toEqual([]);
    expect(draft.issues.some((i) => i.rule === 'todo')).toBe(true);
    // Every English line it fills in is a TODO too, so another language's lesson keeps none by mistake.
    for (const step of lesson.steps.slice(1)) expect(step.there).toMatch(/^TODO /);
    expect(lesson.steps.flatMap((s) => [s.image?.alt, s.tip]).filter((t) => t && !t.startsWith('TODO'))).toEqual([]);
    // The same lesson published is not fine.
    writeFileSync(file, readFileSync(file, 'utf8').replace('status: draft', 'status: published'));
    expect(checkAll(root, { lesson: id })[0]?.issues.some((i) => i.level === 'error' && i.rule === 'todo')).toBe(true);
  });

  it('after lesson 99 the number gets a third digit, and the older ids stay as they are', () => {
    // The site's own lessons from 99 on would move the numbers, so this test starts below them.
    for (const id of lessonIds('en', root)) if (lessonNumber(id) >= 99) rmSync(join(root, 'content/en/lessons', id), { recursive: true });
    newLesson({ lang: 'en', slug: 'last-of-two-digits', id: '99-last-of-two-digits', root });
    expect(nextNumber(root)).toBe('100');
    const { id } = newLesson({ lang: 'en', slug: 'first-photo', root });
    expect(id).toBe('100-first-photo');
    expect(lessonSchema.safeParse(readLesson('en', id, root).data).success).toBe(true);
    expect(nextNumber(root)).toBe('101');
    expect(lessonIds('en', root)).toContain('00-how-to-use');
    // The tools list lessons by number: 99 and 100 come last, not 100 between 10 and 11.
    expect(lessonIds('en', root).slice(-2)).toEqual(['99-last-of-two-digits', '100-first-photo']);
    expect(() => newLesson({ lang: 'en', slug: 'x', id: '12345-x', root })).toThrow(/not a lesson id/);
  });

  it('--steps 4 or 5: one or two more actions in the same place, between Do and Your own', () => {
    expect(SCAFFOLD_STEPS).toBe(3);
    for (const steps of [4, 5]) {
      const { id } = newLesson({ lang: 'en', slug: `steps-${steps}`, steps, root });
      const lesson = lessonSchema.parse(readLesson('en', id, root).data);
      const more = Array.from({ length: steps - SCAFFOLD_STEPS }, () => 'do');
      expect(lesson.steps.map((s) => s.kind)).toEqual(['read', 'do', ...more, 'do']);
      // In the tab the Do step opened (no Open key of their own); Your own opens it again.
      expect(lesson.steps.map((s) => Boolean(s.open))).toEqual([false, true, ...more.map(() => false), true]);
      const issues = checkAll(root, { lesson: id })[0]?.issues ?? [];
      expect(
        issues.filter((i) => i.level === 'error' || ['pattern', 'recipe', 'way-back'].includes(i.rule)),
        `${steps} steps`,
      ).toEqual([]);
    }
    // Outside the pattern's 3 to 5: refused, with what fits.
    expect(stepsProblem(undefined)).toBeUndefined();
    for (const steps of [2, 6, 3.5]) expect(() => newLesson({ lang: 'en', slug: 'x', steps, root })).toThrow(/^--steps: 3 to 5/);
  });

  it('refuses bad slugs and existing lessons', () => {
    expect(() => newLesson({ lang: 'en', slug: 'Bad Slug', root })).toThrow(/slug/);
    expect(() => newLesson({ lang: 'en', slug: 'x', id: '00-how-to-use', root })).toThrow(/exists/);
  });
});

/** The Spanish words of docs/FORKING.md step 2 (what the fork test runs). */
const spanishWords = {
  positionWords: 'arriba, abajo, izquierda, derecha, superior*, inferior*',
  controlWords: 'barra de direcciones, pestaña*, **atrás**',
  addressWords: 'barra de direcciones, dirección web, dirección de internet',
  typeWords: 'escrib*, introduzc*, puls*, toque, toca',
  appWords: 'sms, mensaje de texto, mensajes de texto, notificaci*',
  goWords: 'abr*, vaya a, ve a, visit*',
};
const spanishBlank = Object.fromEntries(Object.keys(spanishWords).map((k) => [k, '']));

describe('new-locale', () => {
  it('copies UI strings, content and media; lessons become drafts that remember their source', () => {
    const r = newLocale('es', 'en', root);
    expect(r.lessons).toEqual(lessonIds('en', root));
    const ui = readFileSync(join(root, 'locales/es.json'), 'utf8');
    expect(JSON.parse(ui).meta).toMatchObject({ langName: 'Español', dir: 'ltr', ogLocale: 'es_ES' });
    expect(ui).toContain('\\u00a0'); // escapes kept as written
    // Quotation marks, alphabet and the words the lesson rules look for are the translator's to
    // write: copied, the quote and bracket rules would hold Spanish to English marks or skip it, and
    // English words never match a Spanish lesson. lessons:check fails until they are there.
    expect(JSON.parse(ui).meta).toMatchObject({ quotes: '', letters: '', ...spanishBlank });
    // The template's letter budget is the template's: a hint until Spanish sets its own.
    expect(JSON.parse(ui).meta).toMatchObject({ textBudgetStrict: 'false' });
    // The cookie keys stay: the copied lessons name them (rule label skips them by this list).
    const source = JSON.parse(readFileSync(join(root, 'locales/en.json'), 'utf8')).meta;
    expect(JSON.parse(ui).meta.cookieWindows ?? '').toBe(source.cookieWindows ?? '');
    const metaErrors = () =>
      checkContent(root)
        .files.filter((f) => f.lang === 'es' && f.issue.level === 'error')
        .map((f) => `${f.issue.where}: ${f.issue.message.split(':')[0]}`);
    expect(metaErrors()).toEqual([
      'locales/es.json: meta.quotes is ""',
      'locales/es.json: meta.letters is ""',
      ...Object.keys(spanishBlank).map((k) => `locales/es.json: meta.${k} is empty`),
    ]);
    let filled = setMetaString(setMetaString(ui, 'quotes', '«»'), 'letters', 'aábcdeéfghiíjklmnñoópqrstuúüvwxyz');
    for (const [k, v] of Object.entries(spanishWords)) filled = setMetaString(filled, k, v);
    writeFileSync(join(root, 'locales/es.json'), filled);
    // "sms" is in the English list too: a leftover, until meta.sameWords says Spanish shares it.
    expect(metaErrors()).toEqual(['locales/es.json: meta.appWords has en words ("sms")']);
    writeFileSync(join(root, 'locales/es.json'), setMetaString(filled, 'sameWords', 'sms'));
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

  it("--quotes, --letters and the word flags write the language's own marks, alphabet and words; a wrong one changes nothing", () => {
    const spanish = { quotes: '«»', letters: 'aábcdeéfghiíjklmnñoópqrstuúüvwxyz', sameWords: 'sms', ...spanishWords };
    expect(() => newLocale('es', 'en', root, { quotes: '"' })).toThrow(/^--quotes is """: .*nothing changed$/);
    expect(() => newLocale('es', 'en', root, { letters: 'ABC' })).toThrow(/^--letters is "ABC"/);
    expect(() => newLocale('es', 'en', root, { goWords: ' , ' })).toThrow(/^--go-words is empty: .*nothing changed$/);
    expect(existsSync(join(root, 'locales/es.json')) || existsSync(join(root, 'content/es'))).toBe(false);
    newLocale('es', 'en', root, spanish);
    expect(JSON.parse(readFileSync(join(root, 'locales/es.json'), 'utf8')).meta).toMatchObject({ langName: 'Español', ...spanish });
    expect(checkContent(root).files.filter((f) => f.lang === 'es' && f.issue.level === 'error')).toEqual([]);
    // One flag per list, named after its key.
    expect(Object.entries(WORD_FLAGS)).toEqual(
      Object.keys(spanishWords).map((k) => [k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`), k]),
    );
  });

  it('--update after a pull from upstream: untouched drafts follow their source, a started one stays, a new lesson comes', () => {
    const spanish = { quotes: '«»', letters: 'aábcdeéfghiíjklmnñoópqrstuúüvwxyz', sameWords: 'sms', ...spanishWords };
    newLocale('es', 'en', root, spanish);
    // A Spanish site: Spanish first, English published (the template), Spanish still untranslated drafts.
    writeFileSync(join(root, 'site.config.yaml'), 'defaultLocale: es\nlocales: [es, en]\n');
    const other = lessonIds('en', root).find((id) => id !== '04-scams')!;
    const file = (lang: string, id: string) => join(root, `content/${lang}/lessons/${id}/index.md`);
    const edit = (path: string, from: RegExp, to: string) => {
      const text = readFileSync(path, 'utf8');
      expect(text, path).toMatch(from);
      writeFileSync(path, text.replace(from, to));
    };
    // The translator has started on one lesson (a draft still).
    edit(file('es', other), /^title: .*$/m, 'title: Empezado');
    const started = readFileSync(file('es', other), 'utf8');
    // Upstream, pulled: a step of 04-scams now holds a secret, the other lesson has a new title, a new lesson.
    edit(file('en', '04-scams'), /^ {4}sensitive: false$/m, '    sensitive: true');
    edit(file('en', other), /^title: .*$/m, 'title: New upstream title');
    cpSync(join(root, 'content/en/lessons/04-scams'), join(root, 'content/en/lessons/60-new'), { recursive: true });
    edit(file('en', '60-new'), /^id: 04-scams$/m, 'id: 60-new');
    edit(join(root, 'locales/en.json'), /^\{\n/, '{\n  "zzUpstream": "A new word",\n');

    // Before the update: the stale draft's difference is its own (a warning), never an error on the published English lesson.
    const structure = (lang: string, id: string) =>
      (checkAll(root, { lang, lesson: id })[0]?.issues ?? []).filter((i) => i.rule === 'structure' && /sensitive|secret/.test(i.message));
    expect(structure('en', '04-scams')).toEqual([]);
    expect(structure('es', '04-scams').map((i) => i.level)).toEqual(['warning']);

    const u = updateLocale('es', 'en', root);
    expect(u.added).toEqual(['60-new']);
    expect(u.refreshed).toContain('04-scams');
    expect(u.refreshed).not.toContain(other);
    expect(u.kept).toEqual([other]);
    expect(u.keys).toEqual({ missing: ['zzUpstream'], extra: [] });
    // Made again from the source as it is now, as new-locale makes it; the started one as the translator left it.
    const en = readFileSync(file('en', '04-scams'), 'utf8');
    expect(readFileSync(file('es', '04-scams'), 'utf8')).toBe(draftCopy(en, stampOf('en', '04-scams', root), 'en', 'es'));
    expect(structure('es', '04-scams')).toEqual([]);
    expect(readFileSync(file('es', other), 'utf8')).toBe(started);
    expect(readLesson('es', '60-new', root).data).toMatchObject({ status: 'draft', translatedFrom: { lang: 'en' } });
    // Run again: nothing left to do.
    expect(updateLocale('es', 'en', root)).toMatchObject({ added: [], refreshed: [], kept: [other] });
    expect(() => updateLocale('pt', 'en', root)).toThrow(/new-locale -- pt --from en makes the language first/);
  });

  it("a copy names the source's text as it is (committed or not), never the source's own stamp", () => {
    // A lesson not committed yet, itself translated from Lithuanian (as the English template is).
    cpSync(join(root, 'content/en/lessons/04-scams'), join(root, 'content/en/lessons/60-new'), { recursive: true });
    // A lesson without "Try it" (04-scams has one since lane ss-tryit-more): its stamp names index.md alone.
    rmSync(join(root, 'content/en/lessons/60-new/practice.yaml'), { force: true });
    const file = join(root, 'content/en/lessons/60-new/index.md');
    writeFileSync(file, readFileSync(file, 'utf8').replace('id: 04-scams', 'id: 60-new'));
    expect(readLesson('en', '60-new', root).data.translatedFrom).toMatchObject({ lang: 'lt' });
    newLocale('es', 'en', root);
    const blob = (path: string) => gitOut('hash-object', path).slice(0, 12);
    expect(readLesson('es', '60-new', root).data.translatedFrom).toEqual({
      lang: 'en',
      source: blob('content/en/lessons/60-new/index.md'),
    });
    // A lesson with a practice.yaml (Try it, Check yourself) names it too.
    expect(readLesson('es', '22-find-a-recipe', root).data.translatedFrom).toEqual({
      lang: 'en',
      source: blob('content/en/lessons/22-find-a-recipe/index.md'),
      practice: blob('content/en/lessons/22-find-a-recipe/practice.yaml'),
    });
    // Current at once, committed or not; the es copies need no git history for that.
    expect(i18nStatus(root).find((s) => s.lang === 'es')!.lessons).toMatchObject({ outdated: [], unknown: [] });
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
        /^content\/es\/lessons\/00-how-to-use: content\/en\/lessons\/00-how-to-use changed since the text it was translated from \(source [0-9a-f]{12}; what changed: git diff [0-9a-f]{12} HEAD:content\/en\/lessons\/00-how-to-use\/index\.md\)\. .*--mark es\/00-how-to-use$/,
      ),
    ]);
    expect(outdatedTemplate(i18nStatus(root), 'en')).toEqual([]);
    expect(strict()).toMatchObject({ code: 1, out: expect.stringContaining('es is the template forks copy') });
    markTranslated('es', '00-how-to-use', root);
    expect(strict().code).toBe(0);
    // Its stamps are the new kind too (forks copy them): an old rev: is read elsewhere, here it fails.
    writeFileSync(
      es,
      readFileSync(es, 'utf8').replace(
        /^translatedFrom: .*$/m,
        `translatedFrom: {lang: en, rev: "${gitOut('rev-parse', '--short', 'HEAD')}"}`,
      ),
    );
    git('commit', '-qam', 'old stamp');
    expect(oldTemplateStamps(i18nStatus(root), 'es')).toEqual([
      'content/es/lessons/00-how-to-use: translatedFrom.rev is the old stamp (a commit id, which a rebase rewrites): npm run migrate -- stamps',
    ]);
    expect(strict()).toMatchObject({ code: 1, out: expect.stringContaining('npm run migrate -- stamps') });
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
      "content/es/lessons/01-email: add translatedFrom: { lang: <its source> }, then npm run i18n:status -- --mark es/01-email (it names the source's text)",
    ]);
    // The default language's lessons are the originals; drafts are not checked.
    expect(
      untrackedTranslations(
        i18nStatus(root).filter((r) => r.lang === 'es'),
        'es',
      ),
    ).toEqual([]);
  });

  it('--mark names the source as it is now: blob ids of index.md and practice.yaml, and an old rev: goes', () => {
    newLocale('es', 'en', root);
    const file = join(root, 'content/es/lessons/22-find-a-recipe/index.md');
    writeFileSync(
      file,
      readFileSync(file, 'utf8').replace(/^translatedFrom:.*\n(?: {2}.*\n)*/m, 'translatedFrom: {lang: en, rev: abc1234}\n'),
    );
    const stamp = markTranslated('es', '22-find-a-recipe', root);
    const blob = (path: string) => gitOut('hash-object', path).slice(0, 12);
    expect(stamp).toEqual({
      lang: 'en',
      source: blob('content/en/lessons/22-find-a-recipe/index.md'),
      practice: blob('content/en/lessons/22-find-a-recipe/practice.yaml'),
    });
    expect(readFileSync(file, 'utf8')).toContain(`translatedFrom: {lang: en, source: "${stamp.source}", practice: "${stamp.practice}"}\n`);
    expect(lessonSchema.safeParse(readLesson('es', '22-find-a-recipe', root).data).success).toBe(true);
    // Only the language: --mark fills in the rest; nothing at all: it says what to add.
    writeFileSync(file, readFileSync(file, 'utf8').replace(/^translatedFrom:.*$/m, 'translatedFrom: {lang: en}'));
    expect(lessonSchema.safeParse(readLesson('es', '22-find-a-recipe', root).data).error?.issues[0]?.message).toMatch(
      /names no version of its source: npm run i18n:status -- --mark/,
    );
    expect(markTranslated('es', '22-find-a-recipe', root)).toEqual(stamp);
    writeFileSync(file, readFileSync(file, 'utf8').replace(/^translatedFrom:.*\n/m, ''));
    expect(() => markTranslated('es', '22-find-a-recipe', root)).toThrow(/has no translatedFrom.lang: add "translatedFrom: \{lang: en\}"/);
  });

  it('a change of comments, status or ids in the source keeps a translation current; its words (practice too) make it outdated', () => {
    newLocale('es', 'en', root);
    git('add', '-A');
    git('commit', '-qm', 'es');
    const state = (id: string) => {
      const es = i18nStatus(root).find((r) => r.lang === 'es')!.lessons;
      return es.outdated.some((l) => l.id === id) ? 'outdated' : es.unknown.some((l) => l.id === id) ? 'unknown' : 'current';
    };
    const edit = (path: string, change: (t: string) => string) =>
      writeFileSync(join(root, path), change(readFileSync(join(root, path), 'utf8')));
    const lesson = 'content/en/lessons/22-find-a-recipe/index.md';
    const practice = 'content/en/lessons/22-find-a-recipe/practice.yaml';
    edit(lesson, (t) => t.replace(/^id:/m, '# A comment for the next author.\nid:').replace('status: published', 'status: review'));
    edit(practice, (t) => `# A comment.\n${t}`);
    git('commit', '-qam', 'comments');
    expect(state('22-find-a-recipe')).toBe('current');
    edit(practice, (t) => t.replace(/^(\s+)- question: .*$/m, '$1- question: Which words do you type?'));
    expect(state('22-find-a-recipe')).toBe('outdated');
    git('checkout', '-q', '--', practice);
    edit(lesson, (t) => t.replace(/^title: .*$/m, 'title: Find a recipe online'));
    expect(state('22-find-a-recipe')).toBe('outdated');
    // What changed, by the stamp: git shows the old text next to the new one.
    const [row] = i18nStatus(root).find((r) => r.lang === 'es')!.lessons.outdated;
    expect(row?.stamp).toMatch(/^source [0-9a-f]{12}$/);
    expect(gitOut('diff', row!.stamp.slice(7), 'HEAD:content/en/lessons/22-find-a-recipe/index.md')).toContain('+status: review');
  });

  it('a stamp survives a rebase (new commit ids, the same text); an old rev: stamp does not, and migrate rescues it', () => {
    const main = gitOut('branch', '--show-current');
    git('checkout', '-qb', 'translation');
    newLocale('es', 'en', root);
    git('add', '-A');
    git('commit', '-qm', 'es');
    // The old stamp: the commit it was translated at.
    const at = gitOut('rev-parse', '--short', 'HEAD');
    const old = join(root, 'content/es/lessons/01-email/index.md');
    writeFileSync(
      old,
      readFileSync(old, 'utf8').replace(/^translatedFrom:.*\n(?: {2}.*\n)*/m, `translatedFrom: {lang: en, rev: "${at}"}\n`),
    );
    git('commit', '-qam', 'an old stamp');
    // Meanwhile main moves on: a status and a comment in both sources, no new words.
    git('checkout', '-q', main);
    for (const id of ['00-how-to-use', '01-email']) {
      const src = join(root, `content/en/lessons/${id}/index.md`);
      writeFileSync(src, readFileSync(src, 'utf8').replace('status: published', '# Reviewed again.\nstatus: review'));
    }
    git('commit', '-qam', 'main moves on');
    git('checkout', '-q', 'translation');
    git('rebase', '-q', main);
    expect(() => gitOut('merge-base', '--is-ancestor', at, 'HEAD')).toThrow(); // the rebase left it behind
    const es = () => i18nStatus(root).find((r) => r.lang === 'es')!.lessons;
    expect(es().outdated).toEqual([]);
    expect(es().unknown).toEqual([{ id: '01-email', from: 'en', stamp: `rev ${at}`, why: 'wrong' }]);
    expect(es().oldStamps).toEqual(['01-email']);
    const run = strictIn(root);
    expect(run.code).toBe(1);
    expect(run.out).toMatch(/01-email: translatedFrom.rev \w+ is not a commit of this branch .*a rebase rewrites commit ids/);
    expect(run.out).not.toMatch(/00-how-to-use/);
    // The commit is still in the local store: the migration turns it into the text it named.
    expect(migrateStamps(root)).toEqual({ changed: ['es/01-email'], failed: [] });
    expect(es()).toMatchObject({ outdated: [], unknown: [], oldStamps: [] });
    expect(strictIn(root).code).toBe(0);
  });

  it('--strict: a made-up stamp fails, and so does a version that a squash dropped (on a fresh clone it is gone)', () => {
    newLocale('es', 'en', root);
    git('add', '-A');
    git('commit', '-qm', 'es');
    const file = join(root, 'content/es/lessons/01-email/index.md');
    const src = join(root, 'content/en/lessons/01-email/index.md');
    // Made up (or from another repository).
    writeFileSync(file, readFileSync(file, 'utf8').replace(/source: "?[0-9a-f]+"?/, 'source: "deadbeefdead"'));
    writeFileSync(src, readFileSync(src, 'utf8').replace('status: published', 'status: review'));
    git('commit', '-qam', 'made-up stamp');
    expect(wholeHistory(root)).toBe(true);
    expect(i18nStatus(root).find((r) => r.lang === 'es')!.lessons.unknown).toEqual([
      { id: '01-email', from: 'en', stamp: 'source deadbeefdead', why: 'wrong' },
    ]);
    expect(badStamps(i18nStatus(root))).toEqual([
      expect.stringMatching(
        /^content\/es\/lessons\/01-email: translatedFrom source deadbeefdead is no version of content\/en\/lessons\/01-email\//,
      ),
    ]);
    const run = strictIn(root);
    expect(run.code).toBe(1);
    expect(run.out).toMatch(/translatedFrom that names no version of the source/);

    // A version only an amended commit had: still in the local store, but not in this branch.
    writeFileSync(src, readFileSync(src, 'utf8').replace(/^title: (.*)$/m, 'title: $1, first try'));
    git('commit', '-qam', 'first try');
    markTranslated('es', '01-email', root);
    writeFileSync(src, readFileSync(src, 'utf8').replace(', first try', ', second try'));
    git('commit', '-q', '--amend', '-am', 'second try');
    expect(i18nStatus(root).find((r) => r.lang === 'es')!.lessons.unknown).toMatchObject([{ id: '01-email', why: 'wrong' }]);
  });

  it('--history: a version only the branch had fails before the squash merge drops it', () => {
    // 2026-12-22: the pull request passed, then main went red and the site stopped publishing.
    const main = gitOut('branch', '--show-current');
    newLocale('es', 'en', root);
    git('add', '-A');
    git('commit', '-qm', 'es');
    git('checkout', '-qb', 'work');
    const src = join(root, 'content/en/lessons/01-email/index.md');
    writeFileSync(src, readFileSync(src, 'utf8').replace(/^title: (.*)$/m, 'title: $1, new'));
    git('commit', '-qam', 'new words');
    markTranslated('es', '01-email', root);
    git('commit', '-qam', 'marked');
    writeFileSync(src, readFileSync(src, 'utf8').replace('status: published', '# A note.\nstatus: published'));
    git('commit', '-qam', 'a comment after the stamp');
    const unknown = (tip?: string) => i18nStatus(root, 'en', tip).find((r) => r.lang === 'es')!.lessons.unknown;
    expect(unknown()).toEqual([]);
    expect(unknown(main)).toMatchObject([{ id: '01-email', why: 'wrong' }]);
    markTranslated('es', '01-email', root);
    expect(unknown(main)).toEqual([]);
  });

  it('--strict without the whole history: a stamp that needs none passes; one that does fails unless --allow-shallow', () => {
    newLocale('es', 'en', root);
    git('add', '-A');
    git('commit', '-qm', 'es');
    const shallow = mkdtempSync(join(tmpdir(), 'lessons-shallow-'));
    const later = mkdtempSync(join(tmpdir(), 'lessons-shallow-'));
    try {
      // Every stamp is the source as it is: no history needed.
      gitIn(shallow, 'clone', '-q', '--depth', '1', `file://${root}`, '.');
      expect(wholeHistory(shallow)).toBe(false);
      expect(strictIn(shallow).code).toBe(0);
      // The source changed (only its status): telling whether its words did needs the old text.
      const src = join(root, 'content/en/lessons/01-email/index.md');
      writeFileSync(src, readFileSync(src, 'utf8').replace('status: published', 'status: review'));
      git('commit', '-qam', 'review');
      expect(strictIn(root).code).toBe(0);
      gitIn(later, 'clone', '-q', '--depth', '1', `file://${root}`, '.');
      expect(i18nStatus(later).find((r) => r.lang === 'es')!.lessons.unknown).toMatchObject([{ id: '01-email', why: 'history' }]);
      const run = strictIn(later);
      expect(run.code).toBe(1);
      expect(run.out).toMatch(/1 stamps cannot be checked: no whole git history here .*--allow-shallow/);
      expect(run.out).toContain('content/es/lessons/01-email (translatedFrom source ');
      expect(strictIn(later, '--allow-shallow')).toEqual({ code: 0, out: '' });
    } finally {
      rmSync(shallow, { recursive: true, force: true });
      rmSync(later, { recursive: true, force: true });
    }

    // A fork that deleted the source language: nothing to compare with, and no failure.
    rmSync(join(root, 'content/en'), { recursive: true, force: true });
    expect(
      i18nStatus(root)
        .find((r) => r.lang === 'es')!
        .lessons.unknown.find((l) => l.id === '01-email')?.why,
    ).toBe('gone');
    expect(badStamps(i18nStatus(root))).toEqual([]);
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
    expect(quiet.out).not.toMatch(/^warning /m); // the level column: a lesson's name may hold the word (396-public-warning)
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
    ).toEqual(Array(8).fill('es')); // quotes, letters and the six word lists
    // Switched on, it counts.
    writeFileSync(join(root, 'site.config.yaml'), 'defaultLocale: en\nlocales: [en, es]\n');
    expect(checkContent(root).others).toEqual([]);
    expect(i18nStatus(root).map((r) => r.lang)).toEqual(['en', 'es']);
  });
});

describe('blobId (the stamps of translations)', () => {
  it('names a file as git does: its bytes, a Windows checkout as the committed text, a sha256 repository its own way', () => {
    const says = (path: string, cwd = root) => execFileSync('git', ['hash-object', '--', path], { cwd, encoding: 'utf8' }).trim();
    writeFileSync(join(root, 'a.md'), 'Ąžuolas – „čia“\n');
    writeFileSync(join(root, 'empty.md'), '');
    for (const f of ['a.md', 'empty.md', 'locales/en.json', 'public/media/placeholder.svg']) expect(blobId(f, root), f).toBe(says(f));
    expect(blobId('nowhere.md', root)).toBeUndefined();
    const committed = blobId('a.md', root);
    git('config', 'core.autocrlf', 'true');
    writeFileSync(join(root, 'a.md'), 'Ąžuolas – „čia“\r\n');
    expect(blobId('a.md', root)).toBe(committed);
    const other = join(root, 'other');
    gitIn(root, 'init', '-q', '--object-format=sha256', other);
    writeFileSync(join(other, 'a.md'), 'a\n');
    expect(blobId('a.md', other)).toMatch(/^[0-9a-f]{64}$/);
    expect(blobId('a.md', other)).toBe(says('a.md', other));
  });
});

describe('front matter helpers', () => {
  it('setFrontMatter keeps everything else and places new fields', () => {
    const text = '---\nid: 01-a # keep me\nstatus: published\ntitle: A\n---\nBody\n';
    const out = setFrontMatter(text, { status: 'draft', translatedFrom: { lang: 'en', rev: 'abc1234' } }, 'status');
    expect(out).toContain('id: 01-a # keep me');
    expect(out).toMatch(/status: draft\ntranslatedFrom:\n {2}lang: en\n {2}rev: "abc1234"\ntitle: A/);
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
      '---\nid: 01-a\ntranslatedFrom: {lang: lt, rev: "def5678"}\ntitle: A\n---\n',
    );
    const block = '---\nid: 01-a\ntranslatedFrom:\n  lang: lt\n  rev: abc1234\n---\n';
    expect(setFrontMatter(block, { translatedFrom: { lang: 'lt', rev: 'def5678' } })).toBe(block.replace('abc1234', '"def5678"'));
    // Ids always in quotes, even one of digits only that YAML would read as a number (review clear-r2).
    expect(setFrontMatter(text, { translatedFrom: { lang: 'lt', source: '123456789012' } })).toContain(
      'translatedFrom: {lang: lt, source: "123456789012"}\n',
    );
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
    expect(list.map((m) => m.name)).toEqual(['curriculum', 'stamps', 'step-kinds']);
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
    // The table is frozen: the lessons from before levels. A newer lesson has its tags already, so
    // the upgrade leaves it alone and a lesson pull request never edits the table.
    const all = lessonIds('en', root);
    const ids = all.filter((id) => id in UPSTREAM);
    expect(ids.length).toBeGreaterThan(30);
    for (const id of all.filter((x) => !(x in UPSTREAM))) expect(readLesson('en', id, root).data, id).toHaveProperty('teaches');
    const before = new Map(ids.map((id) => [id, old(readFileSync(file('en', id), 'utf8'))]));
    for (const [id, text] of before) writeFileSync(file('en', id), text);
    // A fork's own lesson, with a comment block and an old level.
    const own = old(readFileSync(file('en', '01-email'), 'utf8'), 'intermediate').replace('id: 01-email', 'id: 99-own');
    cpSync(join(root, 'content/en/lessons/01-email'), join(root, 'content/en/lessons/99-own'), { recursive: true });
    writeFileSync(file('en', '99-own'), own);

    const first = migrateCurriculum(root);
    expect(first.changed).toEqual([...ids, '99-own'].map((id) => `en/${id}`));
    const now = (id: string) => readFileSync(file('en', id), 'utf8');
    expect(now('00-how-to-use')).toMatch(
      /\ngroup: internet\n[\s\S]*\nlevel: start\nteaches: \[this-website\]\nplatforms: \[android, iphone, windows, mac, chromebook\]\nshort:\n/,
    );
    expect(now('21-ai-in-browser')).toContain(
      '\nlevel: advanced\nai-stage: check\nteaches: [browser-ai]\nuses: [ask-ai, ai-agent, browser-extension]\nplatforms: [windows, mac, chromebook]\nshort:\n',
    );
    expect(now('99-own')).toMatch(/\ngroup: internet\n[\s\S]*\nlevel: confident\nteaches: \[\]\nshort:\n/);
    // Only those lines changed: the comments, the text and its formatting are byte for byte the same.
    for (const id of [...ids, '99-own']) {
      const text = now(id);
      expect(lessonSchema.safeParse(readLesson('en', id, root).data).success, id).toBe(true);
      expect(old(text), id).toBe(id === '99-own' ? old(own) : before.get(id));
    }
    expect(migrateCurriculum(root).changed).toEqual([]);
  });

  it("names tracks a language's groups.yaml lacks", async () => {
    const { migrateCurriculum } = await import('../../scripts/migrations/curriculum');
    writeFileSync(file('en', '00-how-to-use'), old(readFileSync(file('en', '00-how-to-use'), 'utf8')));
    writeFileSync(join(root, 'content/en/groups.yaml'), 'groups:\n  - id: start\n    title: First steps\n    summary: x\n');
    expect(migrateCurriculum(root).missingTracks).toEqual([
      { lang: 'en', tracks: ['ai', 'device', 'internet', 'life', 'safe', 'services', 'talk', 'work'] },
    ]);
  });
});

describe('migrate stamps', () => {
  it('turns rev: into the blob ids of the source at that commit, changes nothing else, is safe to run twice, and names a commit it cannot find', () => {
    newLocale('es', 'en', root);
    git('add', '-A');
    git('commit', '-qm', 'es');
    const file = (id: string) => join(root, 'content/es/lessons', id, 'index.md');
    const now = new Map(['01-email', '04-scams', '22-find-a-recipe'].map((id) => [id, readFileSync(file(id), 'utf8')]));
    // Stamps as the tools wrote them before: the commit; one of them made up.
    const at = gitOut('rev-parse', '--short', 'HEAD');
    for (const [id, text] of now) {
      writeFileSync(
        file(id),
        text.replace(/^translatedFrom: \{lang: en, .*\}$/m, `translatedFrom: {lang: en, rev: "${id === '04-scams' ? 'abcdef0' : at}"}`),
      );
    }
    git('commit', '-qam', 'old stamps');
    // The source changes after that commit: the stamp names the text at the commit, not the one now.
    const src = join(root, 'content/en/lessons/01-email/index.md');
    writeFileSync(src, readFileSync(src, 'utf8').replace(/^title: (.*)$/m, 'title: $1, now'));
    git('commit', '-qam', 'new title');

    expect(migrateStamps(root)).toEqual({
      changed: ['es/01-email', 'es/22-find-a-recipe'],
      failed: [{ lesson: 'es/04-scams', why: 'commit abcdef0 is not here, or has no content/en/lessons/04-scams/index.md' }],
    });
    // Byte for byte what new-locale wrote at that commit (practice.yaml too), so 01-email is outdated.
    expect(readFileSync(file('01-email'), 'utf8')).toBe(now.get('01-email'));
    expect(readFileSync(file('22-find-a-recipe'), 'utf8')).toBe(now.get('22-find-a-recipe'));
    expect(readFileSync(file('22-find-a-recipe'), 'utf8')).toMatch(
      /^translatedFrom: \{lang: en, source: "[0-9a-f]{12}", practice: "[0-9a-f]{12}"\}$/m,
    );
    const es = i18nStatus(root).find((r) => r.lang === 'es')!.lessons;
    expect(es.outdated.map((l) => l.id)).toEqual(['01-email']);
    expect(es.oldStamps).toEqual(['04-scams']);
    expect(migrateStamps(root).changed).toEqual([]);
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
    // The table is frozen: the lessons as they were before step kinds. A newer lesson, or one whose
    // steps changed since, has its kinds and recipe already, so the upgrade leaves it alone.
    const all = lessonIds('en', root);
    const kindsOf = (id: string) =>
      lessonSchema
        .parse(readLesson('en', id, root).data)
        .steps.map((s) => s.kind)
        .join(' ');
    const ids = all.filter((id) => UPSTREAM[id]?.kinds === kindsOf(id));
    expect(ids.length).toBeGreaterThan(30);
    for (const id of all.filter((x) => !ids.includes(x))) expect(readLesson('en', id, root).data, id).toHaveProperty('recipe');
    const now = new Map(ids.map((id) => [id, readFileSync(file('en', id), 'utf8')]));
    for (const [id, text] of now) writeFileSync(file('en', id), old(text));
    // A fork's own lesson: its kinds come from confirm: (false → read, else do), and it is named.
    cpSync(join(root, 'content/en/lessons/04-scams'), join(root, 'content/en/lessons/99-own'), { recursive: true });
    writeFileSync(file('en', '99-own'), old(now.get('04-scams') ?? '').replace('id: 04-scams', 'id: 99-own'));

    const first = migrateStepKinds(root);
    expect(first.changed).toEqual([...ids, '99-own'].map((id) => `en/${id}`));
    expect(first.guessed).toEqual(['en/99-own']);
    // This project's lessons come back byte for byte as they are in the repository.
    for (const id of ids) expect(readFileSync(file('en', id), 'utf8'), id).toBe(now.get(id));
    const own = lessonSchema.parse(readLesson('en', '99-own', root).data);
    const scams = lessonSchema.parse(readLesson('en', '04-scams', root).data);
    expect(own.steps.map((s) => s.kind)).toEqual(scams.steps.map((s) => (s.kind === 'do' ? 'do' : 'read')));
    expect(own.recipe).toBeUndefined();
    expect(migrateStepKinds(root).changed).toEqual([]);
    // A branch that has the kinds already only gets the recipe.
    const sample = ids[0] ?? '';
    expect(sample).not.toBe('');
    writeFileSync(file('en', sample), (now.get(sample) ?? '').replace(/^recipe: .*\n/m, ''));
    expect(migrateStepKinds(root)).toEqual({ changed: [`en/${sample}`], guessed: [] });
    expect(readFileSync(file('en', sample), 'utf8')).toBe(now.get(sample));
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
