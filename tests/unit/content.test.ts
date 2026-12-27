/** Every content file: valid schema, ids match folder names, tracks and levels exist, placeholders resolve, media exists. */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { parseConfig } from '../../src/lib/config';
import { localeFiles, templateContext } from '../../src/lib/i18n';
import { groupsSchema, lessonSchema, levelsSchema, pageSchema, skillNamesSchema, skillsSchema } from '../../src/lib/schema';
import { renderTemplate } from '../../src/lib/template';
import { lessonFile, lessonIds, practiceFile, readLesson } from '../../scripts/lib/lessons';
import { allSkillNames, allSkills } from '../../src/lib/curriculum';
import { countryWordsIn, foreignFirst, isNationalHost, metaWordList, TEMPLATE_TEXT } from '../../src/lib/lesson-check';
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
/** A lesson's own new skills (`skills:`), as the curriculum reads them. */
const broughtBy = (lang: string) =>
  lessonIds(lang).map((id) => ({ id, skills: readLesson(lang, id).data.skills as Record<string, string> | undefined }));
/** content/<lang>/skills.yaml with the names its lessons bring. */
const skillNamesOf = (lang: string) =>
  allSkillNames(skillNamesSchema.parse(parse(readFileSync(`content/${lang}/skills.yaml`, 'utf8'))).names, broughtBy(lang));
const skills = allSkills(skillsSchema.parse(parse(readFileSync('content/skills.yaml', 'utf8'))).skills, langs.flatMap(broughtBy));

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

  /** A language's meta (locales/<lang>.json): its alphabet and its optional word lists. */
  const metaOf = (lang: string) => (localeFiles[lang]?.meta ?? {}) as Record<string, unknown>;
  const otherLocales = Object.keys(localeFiles).filter((l) => l !== 'en');

  /**
   * Every text a learner of the template reads, each with where it stands. YAML comments are gone
   * once parsed and HTML comments are cut: a comment may cite a source of any country
   * (docs/LESSONS.md#country-facts), the learner's text may not.
   */
  const templateTexts = (): [string, string][] => {
    const out: [string, string][] = [];
    const add = (where: string, texts: string[]) => {
      for (const t of texts) out.push([where, t.replace(/<!--[\s\S]*?-->/g, ' ')]);
    };
    for (const id of lessonIds('en')) {
      const { data, body } = read(lessonFile('en', id));
      const { id: _id, country: _places, translatedFrom: _from, unverified: _why, ...learner } = data;
      add(id, [...strings(learner), body]);
      if (existsSync(practiceFile('en', id))) add(`${id} practice`, strings(parse(readFileSync(practiceFile('en', id), 'utf8'))));
    }
    for (const f of files('en', 'pages')) {
      const { data, body } = read(`content/en/pages/${f}`);
      add(f, [...strings(data), body]);
    }
    for (const f of readdirSync('content/en/emails')) add(f, [readFileSync(`content/en/emails/${f}`, 'utf8')]);
    for (const f of ['groups.yaml', 'levels.yaml', 'skills.yaml']) add(f, strings(parse(readFileSync(`content/en/${f}`, 'utf8'))));
    add('words.txt', [readFileSync('content/en/words.txt', 'utf8').replace(/^#.*$/gm, '')]);
    add('locales/en.json', strings(localeFiles.en));
    return out;
  };

  it('en content (the fork template) has no letter only the language it was translated from writes', () => {
    // Comments too: a fork copies the files whole. The letters come from meta.letters of each
    // language an English lesson names in translatedFrom (Lithuanian upstream). Not every language's:
    // English writes "café" and "señor", so a fork's Spanish alphabet would flag the template.
    const english = new Set([...String(metaOf('en').letters ?? '')]);
    const sources = new Set(
      lessonIds('en')
        .map((id) => (read(lessonFile('en', id)).data as { translatedFrom?: { lang?: string } }).translatedFrom?.lang)
        .filter((l): l is string => !!l && l !== 'en'),
    );
    for (const lang of otherLocales.filter((l) => sources.has(l))) {
      const own = [...String(metaOf(lang).letters ?? '')].filter((c) => !english.has(c) && /\p{L}/u.test(c));
      if (!own.length) continue;
      const letter = new RegExp(`[${own.join('')}]`, 'iu');
      const where: string[] = [];
      for (const kind of ['lessons', 'pages']) for (const f of files('en', kind)) where.push(`content/en/${kind}/${f}`);
      for (const id of lessonIds('en')) if (existsSync(practiceFile('en', id))) where.push(practiceFile('en', id));
      for (const f of ['groups.yaml', 'levels.yaml', 'skills.yaml', 'words.txt']) where.push(`content/en/${f}`);
      for (const f of readdirSync('content/en/emails')) where.push(`content/en/emails/${f}`);
      where.push('locales/en.json');
      for (const f of where) expect(readFileSync(f, 'utf8'), `${f}: a letter of ${lang}`).not.toMatch(letter);
    }
  });

  it("en content (the fork template) names nothing of another language's country: names, towns, dishes, shops, services", () => {
    // meta.countryWords of every other language (locales/<lang>.json): the words a translation from
    // it would carry over without accents ("Jonas", "cepelinai", "Siauliai"). The template's own
    // list stays empty: it names no country.
    expect(metaWordList(metaOf('en').countryWords), 'locales/en.json meta.countryWords').toEqual([]);
    const problems: string[] = [];
    const texts = templateTexts();
    for (const lang of otherLocales) {
      const words = metaWordList(metaOf(lang).countryWords);
      if (!words.length) continue;
      for (const [where, text] of texts) {
        for (const word of countryWordsIn(text, words)) problems.push(`${where}: "${word}" (meta.countryWords of ${lang})`);
      }
    }
    expect(
      [...new Set(problems)],
      'write a name, place or dish a reader anywhere knows (Ana, potatoes, "your town"); a word that is plain English too comes off that list',
    ).toEqual([]);
  });

  it('countryWordsIn: whole words or stems, accents left out', () => {
    const words = ['jonas', 'cepelin*', 'šiauli*', '*auskas', 'smart-id'];
    expect(countryWordsIn('Write a thank-you to my neighbour Jonas.', words)).toEqual(['jonas']);
    expect(countryWordsIn('How long do you boil Cepelinai?', words)).toEqual(['cepelin*']);
    expect(countryWordsIn('A shop in Siauliai and one in Šiaulių street.', words)).toEqual(['šiauli*']);
    expect(countryWordsIn('From Petras Kazlauskas.', words)).toEqual(['*auskas']);
    expect(countryWordsIn('Open the Smart-ID app.', words)).toEqual(['smart-id']);
    expect(countryWordsIn('A walk on the Kuršių\nnerija.', ['kuršių nerij*'])).toEqual(['kuršių nerij*']);
    // Whole words: a word that only holds the letters is not it.
    expect(countryWordsIn('Jonason, smart-identity, Kazlauskasai', words)).toEqual([]);
  });

  it('en lessons (the fork template) name no country in what learners read: no national site, no other language edition, no currency, no template note', () => {
    // Comments may cite sources of any country; the learner's text may not (docs/LESSONS.md#country-facts).
    const HOST = /\b(?:[a-z0-9-]+\.)+[a-z]{2,}\b/gi;
    const editions = config.locales.filter((l) => l !== 'en');
    const MONEY = /[€£$¥₹₽]|\b(EUR|USD|GBP|CHF|PLN|SEK|NOK|DKK|CZK|HUF|RON|JPY|CNY|INR|AUD|CAD|BRL|MXN)\b/;
    const problems: string[] = [];
    for (const id of lessonIds('en')) {
      const { data, body } = read(lessonFile('en', id));
      const practice = existsSync(practiceFile('en', id)) ? parse(readFileSync(practiceFile('en', id), 'utf8')) : {};
      const { id: _id, country: _places, translatedFrom: _from, unverified: _why, ...learner } = data;
      for (const text of [...strings(learner), ...strings(practice), body]) {
        for (const host of text.match(HOST) ?? []) {
          if (isNationalHost(host)) problems.push(`${id}: ${host}`);
          // A language edition of another site language (lt.wikipedia.org): the step opens www.wikipedia.org.
          if (editions.includes(host.toLowerCase().split('.')[0] ?? '')) problems.push(`${id}: ${host}, a ${host.split('.')[0]} edition`);
        }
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

describe('keepShortHyphens', () => {
  it('keeps "Wi-Fi" whole, leaves addresses and long words alone', async () => {
    const { keepShortHyphens } = await import('../../src/lib/hyphens');
    expect(keepShortHyphens('Prisijunkite prie „Wi-Fi“.')).toBe('Prisijunkite prie „Wi-\u2060Fi“.');
    expect(keepShortHyphens('Wi-Fi')).toBe('Wi-\u2060Fi');
    expect(keepShortHyphens('siuntos-lt.example')).toBe('siuntos-lt.example');
    expect(keepShortHyphens('https://a-b.example/x-y')).toBe('https://a-b.example/x-y');
    expect(keepShortHyphens('well-known')).toBe('well-known');
    expect(keepShortHyphens('Turn on **Wi-Fi**.')).toBe('Turn on **Wi-\u2060Fi**.');
    expect(keepShortHyphens('(Wi-Fi)')).toBe('(Wi-\u2060Fi)');
    expect(keepShortHyphens('[help](ab-cd)')).toBe('[help](ab-cd)');
  });
});

describe('keepDashOnLine (step words)', () => {
  it('never starts a line with a dash between words (lesson 37 at 320px)', async () => {
    const { keepDashOnLine } = await import('../../src/lib/hyphens');
    expect(keepDashOnLine('Paspauskite (1) – jungiklį.')).toBe('Paspauskite (1)\u00a0– jungiklį.');
    expect(keepDashOnLine('a — b')).toBe('a\u00a0— b');
    expect(keepDashOnLine('2–3 min')).toBe('2–3 min');
    expect(keepDashOnLine('- a list item')).toBe('- a list item');
  });
});

describe('keepWordsWhole (plain strings: titles, alt text)', () => {
  it('keeps names in quotes and addresses whole at their hyphen, nothing else', async () => {
    const { keepWordsWhole } = await import('../../src/lib/hyphens');
    expect(keepWordsWhole('Prisijunkite prie banko su „Smart-ID“')).toBe('Prisijunkite prie banko su „Smart-\u2060ID“');
    expect(keepWordsWhole('Sign in with "Smart-ID"')).toBe('Sign in with "Smart-\u2060ID"');
    expect(keepWordsWhole('duomenis: mokesciai-lt.example“')).toBe('duomenis: mokesciai-\u2060lt.example“');
    expect(keepWordsWhole('Wi-Fi')).toBe('Wi-\u2060Fi');
    expect(keepWordsWhole('https://a-b.example/x-y')).toBe('https://a-b.example/x-y');
    expect(keepWordsWhole('me@a-b.example')).toBe('me@a-b.example');
    expect(keepWordsWhole('shop.example/sign-up')).toBe('shop.example/sign-up');
    expect(keepWordsWhole('well-known words, a twenty-letter-long-name')).toBe('well-known words, a twenty-letter-long-name');
    expect(keepWordsWhole('„Wi-Fi“')).toBe('„Wi-\u2060Fi“');
  });
});
