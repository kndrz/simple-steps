/** Every content file: valid schema, ids match folder names, tracks and levels exist, placeholders resolve, media exists. */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { parseConfig } from '../../src/lib/config';
import { templateContext } from '../../src/lib/i18n';
import {
  groupsSchema,
  lessonSchema,
  levelsSchema,
  pageSchema,
  skillNamesSchema,
  skillsSchema,
  THERE_MAX,
  thereLines,
} from '../../src/lib/schema';
import { renderTemplate } from '../../src/lib/template';
import { lessonFile, lessonIds, practiceFile } from '../../scripts/lib/lessons';
import { foreignFirst, isNationalHost, TEMPLATE_TEXT } from '../../src/lib/lesson-check';
import { parseWords } from '../../src/lib/words';
import { foldWord } from '../../src/lib/progress/card';

/** A word of a card's word list: 3 to 10 small letters, or 1 to 10 letters of a script without capitals (猫, 사과). */
const WORD_LIST_WORD = /^(?:[\p{Ll}\p{M}]{3,10}|[\p{Lo}\p{M}]{1,10})$/u;

const config = parseConfig(readFileSync('site.config.yaml', 'utf8'));
const withSync = { ...config, features: { ...config.features, progressSync: true, emailCodeLogin: true } };
/** Language folders only: content/ also holds files every language shares (skills.yaml). */
const langs = readdirSync('content', { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

function read(path: string) {
  const text = readFileSync(path, 'utf8');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`${path}: no front matter`);
  return { data: parse(m[1] ?? ''), body: m[2] ?? '', text };
}

/** Every string in a parsed YAML value (the words of a lesson or a practice file). */
const strings = (v: unknown): string[] =>
  typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : [];

/** Pages: content/<lang>/pages/<slug>.md. Lessons: content/<lang>/lessons/<id>/index.md (listed as "<id>/index.md"). */
const files = (lang: string, kind: string) =>
  kind === 'lessons'
    ? lessonIds(lang).map((id) => `${id}/index.md`)
    : existsSync(`content/${lang}/${kind}`)
      ? readdirSync(`content/${lang}/${kind}`).filter((f) => f.endsWith('.md'))
      : [];

const groupsOf = (lang: string) => groupsSchema.parse(parse(readFileSync(`content/${lang}/groups.yaml`, 'utf8'))).groups;
const levelsOf = (lang: string) => levelsSchema.parse(parse(readFileSync(`content/${lang}/levels.yaml`, 'utf8')));
const skillNamesOf = (lang: string) => skillNamesSchema.parse(parse(readFileSync(`content/${lang}/skills.yaml`, 'utf8'))).names;
const skills = skillsSchema.parse(parse(readFileSync('content/skills.yaml', 'utf8'))).skills;

describe.each(langs)('content/%s', (lang) => {
  it('has a UI strings file', () => {
    expect(existsSync(`locales/${lang}.json`)).toBe(true);
  });

  it('lessons are valid, ids match folder names, order is unique, the track and the level exist', () => {
    const orders = new Set<number>();
    const groups = groupsOf(lang).map((g) => g.id);
    const levels = levelsOf(lang).levels.map((l) => l.id);
    for (const f of files(lang, 'lessons')) {
      const { data } = read(`content/${lang}/lessons/${f}`);
      const lesson = lessonSchema.parse(data);
      expect(lesson.id, f).toBe(f.replace(/\/index\.md$/, ''));
      expect(orders.has(lesson.order), `${f}: order ${lesson.order} used twice`).toBe(false);
      orders.add(lesson.order);
      expect(groups, `${f}: group "${lesson.group}" is not in content/${lang}/groups.yaml`).toContain(lesson.group);
      expect(levels, `${f}: level "${lesson.level}" is not in content/${lang}/levels.yaml`).toContain(lesson.level);
      for (const step of lesson.steps) {
        for (const p of [step.image?.src, step.video?.mp4, step.video?.webm, step.video?.captions, step.video?.poster]) {
          if (p) expect(existsSync(`public/${p}`), `${f}: public/${p} missing`).toBe(true);
        }
      }
    }
  });

  it('levels, the AI ladder and the skill names are valid; every name belongs to a skill of content/skills.yaml', () => {
    const { levels, aiStages } = levelsOf(lang);
    expect(levels.length).toBeGreaterThan(0);
    expect(aiStages.length).toBeGreaterThan(0);
    const names = skillNamesOf(lang);
    for (const id of Object.keys(names)) expect(skills, `content/${lang}/skills.yaml: ${id}`).toContain(id);
    // Upstream names every skill in every language (a fork may leave some out: they fall back).
    for (const id of skills) expect(names[id], `content/${lang}/skills.yaml has no name for ${id}`).toBeTruthy();
  });

  it("lesson media come from this language's folders (or shared ones)", () => {
    // A fork that copies content/en to content/es must point the copies at media/es/ (docs/CAPTURE.md).
    const own = new RegExp(`^(media/(${lang}|shared)/|media/[^/]+$|third-party/${lang}/)`);
    for (const f of files(lang, 'lessons')) {
      const lesson = lessonSchema.parse(read(`content/${lang}/lessons/${f}`).data);
      for (const step of lesson.steps) {
        for (const p of [step.image?.src, step.video?.mp4, step.video?.webm, step.video?.captions, step.video?.poster]) {
          if (p) expect(p, `${f}: ${p} is not in media/${lang}/, media/shared/ or third-party/${lang}/`).toMatch(own);
        }
      }
    }
  });

  it('every video has a poster (WCAG review: nothing blank before Play)', () => {
    for (const f of files(lang, 'lessons')) {
      const lesson = lessonSchema.parse(read(`content/${lang}/lessons/${f}`).data);
      for (const step of lesson.steps) if (step.video) expect(step.video.poster, `${f}: video without poster`).toBeTruthy();
    }
  });

  it("other companies' screenshots carry a credit line", () => {
    for (const f of files(lang, 'lessons')) {
      const lesson = lessonSchema.parse(read(`content/${lang}/lessons/${f}`).data);
      for (const step of lesson.steps) {
        if (step.image?.src.startsWith('third-party/')) expect(step.image.credit, `${f}: ${step.image.src} needs credit:`).toBeTruthy();
      }
    }
  });

  it('every lesson has a short version of 3 to 5 lines; a lesson without one is refused', () => {
    for (const f of files(lang, 'lessons')) {
      const { data } = read(`content/${lang}/lessons/${f}`);
      expect(data.short.length, f).toBeGreaterThanOrEqual(3);
      expect(data.short.length, f).toBeLessThanOrEqual(5);
      expect(lessonSchema.safeParse({ ...data, short: undefined }).success, f).toBe(false);
      // Steps may be missing only while the lesson is a draft (short version only).
      expect(lessonSchema.safeParse({ ...data, draft: false, steps: [] }).success, f).toBe(false);
    }
  });

  it('pages are valid; no page slug collides with a route or a language code', () => {
    // The default language's pages sit at the root next to /en/, /lt/ ... (src/lib/locale-path.ts).
    const taken = ['lessons', 'start', 'who', 'index', '404', 'progress', 'save', 'card', 'restore', 'levels', 'where', 'topics', ...langs];
    for (const f of files(lang, 'pages')) {
      pageSchema.parse(read(`content/${lang}/pages/${f}`).data);
      expect(taken).not.toContain(f.replace(/\.md$/, ''));
    }
  });

  it('every placeholder resolves, with sync off and on', () => {
    for (const kind of ['lessons', 'pages']) {
      for (const f of files(lang, kind)) {
        const { text } = read(`content/${lang}/${kind}/${f}`);
        for (const c of [config, withSync]) expect(() => renderTemplate(text, templateContext(lang, c), f)).not.toThrow();
      }
    }
  });

  it('is written for any adult beginner: nothing about age, no praise for children', () => {
    // Audience rule (AGENTS.md): a mechanic of 35 and a pensioner of 80 read the same page without feeling talked down to.
    const aged =
      /\bseniors?\b|older (people|adults|users)|elderly|\bgrandm|\bgrandpa|\bgrandchild|pensioner|vyresnio amžiaus|senjor|močiut|senel|anūk|pensinink/i;
    const childish = /well done|good job|great job|clever you|bravo|šaunuol|valio/i;
    const texts = [
      ...['lessons', 'pages'].flatMap((kind) => files(lang, kind).map((f) => `content/${lang}/${kind}/${f}`)),
      ...lessonIds(lang)
        .map((id) => practiceFile(lang, id))
        .filter((f) => existsSync(f)),
      `content/${lang}/groups.yaml`,
      `content/${lang}/levels.yaml`,
      `content/${lang}/skills.yaml`,
      `locales/${lang}.json`,
    ];
    for (const path of texts) {
      const text = readFileSync(path, 'utf8');
      expect(text, path).not.toMatch(aged);
      expect(text, path).not.toMatch(childish);
    }
  });
});

describe.each(langs)('content/%s/emails', (lang) => {
  const dir = `content/${lang}/emails`;
  const list = existsSync(dir) ? readdirSync(dir) : [];

  it('every email has a text and an HTML version; text starts with "Subject:"', () => {
    for (const f of list.filter((x) => x.endsWith('.txt'))) {
      expect(list, f).toContain(f.replace(/\.txt$/, '.html'));
      expect(readFileSync(`${dir}/${f}`, 'utf8'), f).toMatch(/^Subject: .+\n\n/);
    }
  });

  it('the login code email shows the code and how long it works', () => {
    if (!list.includes('login-code.txt')) return;
    for (const ext of ['txt', 'html']) {
      const text = readFileSync(`${dir}/login-code.${ext}`, 'utf8');
      expect(text).toContain('{CODE_SPACED}');
      expect(text).toContain('{MINUTES}');
    }
  });

  it('site placeholders resolve', () => {
    for (const f of list) {
      expect(() => renderTemplate(readFileSync(`${dir}/${f}`, 'utf8'), templateContext(lang, withSync), f)).not.toThrow();
    }
  });
});

describe('lesson layout', () => {
  it('every lesson is a folder with an index.md; no loose .md files in lessons/', () => {
    for (const lang of langs) {
      if (!existsSync(`content/${lang}/lessons`)) continue;
      const loose = readdirSync(`content/${lang}/lessons`).filter((f) => f.endsWith('.md'));
      expect(loose, `content/${lang}/lessons: move each into <id>/index.md`).toEqual([]);
      for (const id of lessonIds(lang)) expect(existsSync(lessonFile(lang, id))).toBe(true);
    }
  });
});

describe('fork rules', () => {
  // The languages of site.config.yaml that have content, the default one first: a fork that deletes
  // content/lt/ (docs/FORKING.md) checks its own languages (the fork test runs these tests so).
  const siteLangs = [...new Set([config.defaultLocale, ...config.locales])].filter((l) => langs.includes(l));

  it('the languages of the site ship the same lessons, pages and emails, in the same tracks', () => {
    const [first, ...others] = siteLangs;
    if (!first) return;
    const emails = (lang: string) => (existsSync(`content/${lang}/emails`) ? readdirSync(`content/${lang}/emails`).sort() : []);
    for (const lang of others) {
      for (const kind of ['lessons', 'pages']) expect(files(lang, kind), `${lang} ${kind}`).toEqual(files(first, kind));
      expect(emails(lang), `${lang} emails`).toEqual(emails(first));
      expect(groupsOf(lang).map((g) => g.id)).toEqual(groupsOf(first).map((g) => g.id));
      for (const f of files(first, 'lessons')) {
        const [mine, theirs] = [lang, first].map((l) => read(`content/${l}/lessons/${f}`).data);
        expect({ f, lang, group: mine.group, order: mine.order }).toEqual({ f, lang, group: theirs.group, order: theirs.order });
      }
    }
  });

  it('upstream has four levels and five AI stages, with the same ids in every language', () => {
    // The schema takes any ids (a fork may have other levels); these are the ones the lessons here use.
    for (const lang of langs) {
      const { levels, aiStages } = levelsOf(lang);
      expect(levels.map((l) => l.id)).toEqual(['start', 'everyday', 'confident', 'advanced']);
      expect(aiStages.map((s) => s.id)).toEqual(['understand', 'ask', 'check', 'create', 'delegate']);
      // "Where do I start?": one question per page, 5 to 7 in all.
      const questions = levels.flatMap((l) => l.questions);
      expect(questions.length).toBeGreaterThanOrEqual(5);
      expect(questions.length).toBeLessThanOrEqual(7);
    }
  });

  it('en content (the fork template) is country-neutral', () => {
    const lt = /[ąčęėįšųūžĄČĘĖĮŠŲŪŽ]|lithuan|lietuv|\bvdai\b|sodra/i;
    for (const kind of ['lessons', 'pages']) {
      for (const f of files('en', kind)) expect(read(`content/en/${kind}/${f}`).text, f).not.toMatch(lt);
    }
    for (const id of lessonIds('en')) {
      const f = practiceFile('en', id);
      if (existsSync(f)) expect(readFileSync(f, 'utf8'), f).not.toMatch(lt);
    }
    for (const f of ['groups.yaml', 'levels.yaml', 'skills.yaml']) expect(readFileSync(`content/en/${f}`, 'utf8'), f).not.toMatch(lt);
    for (const f of readdirSync('content/en/emails')) expect(readFileSync(`content/en/emails/${f}`, 'utf8'), f).not.toMatch(lt);
    expect(readFileSync('locales/en.json', 'utf8')).not.toMatch(lt);
  });

  it('en lessons (the fork template) name no country in what learners read: no national site, no currency, no template note', () => {
    // Comments may cite sources of any country; the learner's text may not (docs/LESSONS.md#country-facts).
    const HOST = /\b(?:[a-z0-9-]+\.)+[a-z]{2,}\b/gi;
    const MONEY = /[€£$¥₹₽]|\b(EUR|USD|GBP|CHF|PLN|SEK|NOK|DKK|CZK|HUF|RON|JPY|CNY|INR|AUD|CAD|BRL|MXN)\b/;
    const problems: string[] = [];
    for (const id of lessonIds('en')) {
      const { data, body } = read(lessonFile('en', id));
      const practice = existsSync(practiceFile('en', id)) ? parse(readFileSync(practiceFile('en', id), 'utf8')) : {};
      const { id: _id, country: _places, translatedFrom: _from, unverified: _why, ...learner } = data;
      for (const text of [...strings(learner), ...strings(practice), body]) {
        for (const host of text.match(HOST) ?? []) if (isNationalHost(host)) problems.push(`${id}: ${host}`);
        if (MONEY.test(text)) problems.push(`${id}: a currency in "${text.slice(0, 60)}"`);
        if (TEMPLATE_TEXT.test(text)) problems.push(`${id}: "Adapt for your country" in "${text.slice(0, 60)}"`);
      }
    }
    expect(problems).toEqual([]);
  });

  it('en lessons (the fork template) put no words in brackets right after a screen word in bold', () => {
    // In another language "**Paste** (on a computer, …)" puts the English screen word first, an
    // error of rule translation (foreignFirst): every fork's copy of the lesson would fail it.
    const problems: string[] = [];
    for (const id of lessonIds('en')) {
      const { id: _id, country: _places, translatedFrom: _from, unverified: _why, ...learner } = read(lessonFile('en', id)).data;
      const texts = strings(learner);
      const bold = new Set(texts.flatMap((t) => [...t.matchAll(/\*\*(.+?)\*\*/g)].map((m) => m[1] ?? '')));
      for (const t of texts) for (const { name, gloss } of foreignFirst(t, bold, 'ñ')) problems.push(`${id}: **${name}** (${gloss})`);
    }
    expect(problems, 'write it as two sentences, or the words first: three dots, **More** (1)').toEqual([]);
  });

  it('the privacy notice names data, legal basis, rights and the authority', () => {
    // The GDPR article as every language cites it, by its numbers and letter: "Article 6(1)(b)",
    // "6 straipsnio 1 dalies b punktas", "artículo 6, apartado 1, letra b)", "Art. 6 Abs. 1 lit. b".
    const article = (point: string) => new RegExp(`\\b6\\b\\D{0,40}\\b1\\b\\D{0,40}\\b${point}\\b`);
    for (const lang of langs) {
      const text = renderTemplate(read(`content/${lang}/pages/privacy.md`).text, templateContext(lang, withSync));
      expect(text).toContain(config.operator.email);
      expect(text).toContain(config.legal.dataProtectionAuthority.url);
      expect(text, `${lang}: the contract basis, Article 6(1)(b)`).toMatch(article('b'));
      expect(text, `${lang}: legitimate interest, Article 6(1)(f)`).toMatch(article('f'));
    }
    for (const cited of [
      'GDPR Article 6(1)(b)',
      'BDAR 6 straipsnio 1 dalies b punktas',
      'artículo 6, apartado 1, letra b)',
      'Art. 6 Abs. 1 lit. b DSGVO',
    ])
      expect(cited).toMatch(article('b'));
    expect('Article 6(1)(f)').not.toMatch(article('b'));
  });
});

describe('third-party screenshots', () => {
  it('every file in public/third-party/<lang>/ has a .license file naming its owner', () => {
    const base = 'public/third-party';
    const langDirs = existsSync(base) ? readdirSync(base).filter((d) => !d.includes('.')) : [];
    for (const lang of langDirs) {
      for (const f of readdirSync(`${base}/${lang}`, { recursive: true }) as string[]) {
        if (f.endsWith('.license') || !f.includes('.')) continue;
        const sidecar = `${base}/${lang}/${f}.license`;
        expect(existsSync(sidecar), `${sidecar} missing`).toBe(true);
        // REUSE-IgnoreStart
        expect(readFileSync(sidecar, 'utf8')).toMatch(/SPDX-FileCopyrightText: .+/);
        expect(readFileSync(sidecar, 'utf8')).toMatch(/SPDX-License-Identifier: LicenseRef-Quotation/);
        // REUSE-IgnoreEnd
      }
    }
  });
});

describe('progress card word lists', () => {
  it.each(langs.filter((l) => existsSync(`content/${l}/words.txt`)))(
    'content/%s/words.txt: ≥ 256 short words, unique as the word code folds them',
    (lang) => {
      const words = parseWords(readFileSync(`content/${lang}/words.txt`, 'utf8'));
      expect(words.length).toBeGreaterThanOrEqual(256);
      // Two words that differ only by accents (or a Greek final ς) would make the same code.
      expect(new Set(words.map(foldWord)).size).toBe(words.length);
      for (const w of words) expect(w, w).toMatch(WORD_LIST_WORD);
    },
  );

  it('a word of a list is small letters in any alphabet: 3 to 10, or 1 to 10 where there are no capitals', () => {
    for (const w of ['obuolys', 'katė', 'μήλο', 'яблоко', 'ёлка', '사과', '해', '猫', 'सेब', 'תפוח']) expect(w, w).toMatch(WORD_LIST_WORD);
    for (const w of ['Katė', 'ΜΗΛΟ', 'ab', 'ёж', 'x', 'obuolys1', 'two words', 'paštasirkatė']) expect(w, w).not.toMatch(WORD_LIST_WORD);
  });

  it('the English list (fork template) has no accented letters', () => {
    for (const w of parseWords(readFileSync('content/en/words.txt', 'utf8'))) expect(w).toMatch(/^[a-z]+$/);
  });
});

describe('line 3 under the Open key (there:)', () => {
  // Live review 2026-12-24: a laptop read "hold your finger in the box", a phone both phones' menus in
  // a 127-character line, four lines under Back / Next. One line for every device, or each device's
  // own, as the way back under it, at most THERE_MAX characters as read.
  const lessonWith = (there: unknown) =>
    lessonSchema.safeParse({
      id: '01-x',
      order: 1,
      group: 'start',
      title: 'Ask it',
      summary: 'You ask a question.',
      minutes: 5,
      level: 'beginner',
      short: ['Open the app.', 'Paste the question.', 'Press send.'],
      steps: [{ title: 'Ask it', kind: 'do', text: 'Ask it.', prompt: 'Is this a scam?', open: 'https://chatgpt.com', there }],
    }).success;
  const line = (n: number) => `There, press **Paste** ${'x'.repeat(n - 'There, press Paste '.length)}`;

  it('one line for every device, as before (up to 140 characters)', () => {
    expect(lessonWith('There, hold your finger on the box, press **Paste**, then the arrow.')).toBe(true);
    expect(lessonWith('x'.repeat(141))).toBe(false);
  });

  it("or each device's own: android, iphone and computer, each at most THERE_MAX characters as read", () => {
    expect(THERE_MAX).toBe(90);
    expect(line(THERE_MAX).replace(/\*\*/g, '')).toHaveLength(THERE_MAX);
    const own = {
      android: line(THERE_MAX),
      iphone: 'There, press **Paste**.',
      computer: 'There, click the box, press Ctrl and V, then Enter.',
    };
    expect(lessonWith(own)).toBe(true);
    expect(lessonWith({ ...own, android: line(THERE_MAX + 1) })).toBe(false);
    expect(lessonWith({ android: own.android, iphone: own.iphone })).toBe(false);
    expect(lessonWith({ ...own, windows: own.computer })).toBe(false);
    expect(thereLines(own)).toEqual([own.android, own.iphone, own.computer]);
    expect(thereLines('There.')).toEqual(['There.']);
    expect(thereLines(undefined)).toEqual([]);
  });
});
