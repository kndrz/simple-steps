/**
 * The translation-ready checklist (docs/LESSONS.md): every language has the same steps and
 * pictures, pictures carry no words of ours (shared drawings hold only numbers, web addresses and
 * listed names; capture marks are rings, arrows and numbers), capture scripts work for any --lang
 * and type no words of their own, and a lesson about this website names its buttons as
 * locales/<lang>.json does.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { contentLangs, lessonFile, lessonIds, readLesson, splitFrontMatter } from '../../scripts/lib/lessons';
import { walk } from '../../scripts/lib/scan.mjs';
import { checkAcrossLanguages } from '../../src/lib/lesson-check';
import { type Lesson, lessonSchema } from '../../src/lib/schema';

interface Step {
  image?: { src?: string };
  video?: { src?: string; poster?: string; captions?: string };
  kind?: string;
  explain?: { image?: string };
}

const langs = contentLangs();
const config = parse(readFileSync('site.config.yaml', 'utf8')) as { defaultLocale: string };
const ids = [...new Set(langs.flatMap((l) => lessonIds(l)))].sort();
const versions = (id: string) =>
  langs.filter((l) => lessonIds(l).includes(id)).map((lang) => ({ lang, lesson: lessonSchema.parse(readLesson(lang, id).data) as Lesson }));
const scripts = readdirSync('capture').filter((f) => /^\d{2,4}-.*\.ts$/.test(f));
const source = (file: string) => readFileSync(join('capture', file), 'utf8');

/** One step's pictures and kind, with the language folder taken out: what must match across languages. */
function shape(step: Step, lang: string) {
  const own = (path?: string) => path?.replace(new RegExp(`^(media|third-party)/${lang}/`), '$1/<lang>/');
  return {
    image: own(step.image?.src),
    video: own(step.video?.src),
    poster: own(step.video?.poster),
    captions: own(step.video?.captions),
    kind: step.kind,
    explain: step.explain?.image,
  };
}

/** Lessons whose steps are written (not `draft: true`) in each language: id → lang → step shapes. */
function writtenLessons() {
  const out = new Map<string, Map<string, ReturnType<typeof shape>[]>>();
  for (const lang of langs) {
    for (const id of lessonIds(lang)) {
      const front = splitFrontMatter(readFileSync(lessonFile(lang, id), 'utf8'))?.front;
      const data = parse(front ?? '') as { draft?: boolean; steps?: Step[] };
      if (data.draft || !data.steps?.length) continue;
      if (!out.has(id)) out.set(id, new Map());
      out.get(id)?.set(
        lang,
        data.steps.map((s) => shape(s, lang)),
      );
    }
  }
  return out;
}

describe('translation-ready lessons', () => {
  let compared = 0;
  for (const [id, byLang] of writtenLessons()) {
    const [first, ...others] = [...byLang.entries()];
    if (!first || !others.length) continue;
    for (const [lang, steps] of others) {
      compared++;
      it(`${id}: ${lang} has the same steps, pictures and ticks as ${first[0]}`, () => {
        expect(steps.length, 'number of steps').toBe(first[1].length);
        steps.forEach((s, i) => {
          expect(s, `step ${i + 1}`).toEqual(first[1][i]);
        });
      });
    }
  }
  // A site in one language (a fork that deleted the others) has nothing to compare: say so.
  if (!compared)
    it('has no lesson written in two languages yet', () => expect([...writtenLessons().values()].every((l) => l.size < 2)).toBe(true));
});

describe('the same lesson in every language', () => {
  it.each(ids)('%s: same steps, media file names and ticks as the default language', (id) => {
    // Whatever the status: a draft translation with other steps would only surface on the day it is published.
    const problems = checkAcrossLanguages(versions(id), config.defaultLocale).filter((i) => i.rule === 'structure' && i.level === 'error');
    expect(problems.map((p) => `${p.where}: ${p.message}`)).toEqual([]);
  });

  it('pictures are named after the step (1.webp, 2.webp …), so a translator never renames a file', () => {
    for (const id of ids) {
      for (const { lang, lesson } of versions(id)) {
        for (const [i, step] of lesson.steps.entries()) {
          const files = [step.image?.src, step.video?.mp4, step.video?.webm, step.video?.captions, step.video?.poster].filter(Boolean);
          for (const file of files as string[]) {
            if (!file.includes(`/${id}/`)) continue; // shared drawings keep their own names
            expect(file.split('/').pop(), `${lang}/${id} step ${i + 1}: ${file}`).toMatch(
              new RegExp(`^${i + 1}(-poster)?\\.(webp|mp4|webm|vtt)$`),
            );
          }
        }
      }
    }
  });
});

describe('words in shared pictures', () => {
  const svgs: string[] = walk('public/media/shared').filter((f: string) => f.endsWith('.svg'));
  const { names } = parse(readFileSync('capture/picture-words.yaml', 'utf8')) as { names: string[] };
  /** A web address as it is typed: claude.ai, gemini.google.com, example.com/help. */
  const ADDRESS = /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/[a-z0-9\-._/]*)?$/;
  /** Every <text> of a drawing that holds letters. */
  const lettered = (f: string) =>
    [...readFileSync(join('public/media/shared', f), 'utf8').matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)]
      .map((m) => (m[1] ?? '').replace(/<[^>]+>/g, '').trim())
      .filter((t) => /\p{L}/u.test(t));

  it('finds the shared drawings', () => expect(svgs.length).toBeGreaterThan(0));

  it('their <text> holds only what reads the same in every language: numbers, web addresses, listed names', () => {
    // Words of ours (labels, captions, speech) live in the step text, so a translator never redraws a picture.
    const words = svgs.flatMap((f) =>
      lettered(f)
        .filter((t) => !ADDRESS.test(t) && !names.includes(t))
        .map((t) => `${f}: "${t}" (a name every language writes the same way? add it to capture/picture-words.yaml)`),
    );
    expect(words).toEqual([]);
  });

  it('"Explain it simply" drawings hold no letters at all', () => {
    const explain = svgs.filter((f) => f.startsWith('explain/'));
    expect(explain.flatMap((f) => lettered(f).map((t) => `${f}: "${t}"`))).toEqual([]);
  });

  it('the list holds names only (one or two words, a capital first), each used by a drawing', () => {
    const used = new Set(svgs.flatMap(lettered));
    for (const name of names) {
      // One or two words, a hyphen inside a word allowed (Wi-Fi).
      expect(name, 'a name, not a label or a sentence').toMatch(/^\p{Lu}[\p{L}\p{N}]*(-[\p{L}\p{N}]+)?( [\p{L}\p{N}]+)?$/u);
      expect(used.has(name), `${name} is in capture/picture-words.yaml but in no drawing`).toBe(true);
    }
  });

  it('a web address or a name passes, a word of ours does not', () => {
    for (const ok of ['claude.ai', 'gemini.google.com', 'chromewebstore.google.com', 'example.com/help']) expect(ok).toMatch(ADDRESS);
    for (const bad of ['Press here', 'Send', 'claude', 'Go to claude.ai']) expect(bad).not.toMatch(ADDRESS);
  });
});

describe('capture scripts work for any language', () => {
  it.each(scripts)('%s types no words of its own', (file) => {
    const code = source(file).replace(/^\s*(\/\/|\*|\/\*).*$/gm, '');
    // Button names and labels come from cap.t(…) / the lesson text, never a literal string.
    expect(code).not.toMatch(/(getByText|getByLabel|getByPlaceholder)\(\s*['"`]/);
    expect(code).not.toMatch(/(hasText|name)\s*:\s*['"`][^'"`]*\p{L}/u);
    expect(code).not.toMatch(/\.fill\(\s*['"`][^'"`]*\p{L}/u);
    // No letters beyond a-z (ą, é, я …): words of one language.
    expect(code).not.toMatch(/[^\P{L}a-zA-Z]/u);
  });

  it('there is a script per lesson that has pictures of its own', () => {
    for (const id of ids) {
      const lesson = versions(id).find((v) => v.lang === config.defaultLocale)?.lesson;
      const own = lesson?.steps.some((s) => (s.image?.src ?? s.video?.captions ?? '').includes(`/${id}/`));
      if (own) expect(scripts, `capture/${id}.ts is missing`).toContain(`${id}.ts`);
    }
  });

  it.each(scripts)('%s finds things by selectors and place, never by words of one language', (file) => {
    const code = source(file).replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, ''); // comments may quote words
    // Looking something up by its text ties the script to one language. Words come from cap.t() or the lesson.
    expect(code).not.toMatch(/getBy(Text|Label|Placeholder|Title|AltText)\(\s*['"`]/);
    expect(code).not.toMatch(/(hasText|hasNotText|name)\s*:\s*['"`]/);
    expect(code).not.toMatch(/:(has-)?text\(|text=/);
    // The language comes from --lang only.
    expect(code).not.toMatch(/[?&]hl=[a-z]/i);
    expect(code).not.toMatch(/\b(locale|lang)\s*:\s*['"`]/);
    expect(code).not.toMatch(/\/(media|third-party)\/(lt|en)\//);
  });

  it('pages of other companies are opened in the language of the run', () => {
    for (const file of scripts) {
      const code = source(file);
      if (/goto\(\s*['"`]https?:/.test(code)) expect(code, `${file} must pass cap.lang to the page (hl=…)`).toContain('cap.lang');
    }
  });

  it('marks are rings, arrows and numbers: the tool has no way to write words on a picture', () => {
    const marks = readFileSync('capture/lib/annotate.ts', 'utf8');
    expect(marks.slice(marks.indexOf('export interface Mark'), marks.indexOf('interface Box'))).not.toMatch(
      /\b(label|text|caption|words?)\??:/,
    );
    // The only text a mark can carry is its number.
    expect([...marks.matchAll(/textContent\s*=\s*([^;]+);/g)].map((m) => m[1])).toEqual(['String(mark.badge)']);
    for (const lang of langs) expect(readFileSync(`locales/${lang}.json`, 'utf8'), lang).not.toContain('pressHere');
  });
});

describe("lessons name this website's buttons as the website does", () => {
  // Lesson 2 is about this website's own screens: its bold words must be the words in locales/<lang>.json.
  const keys = ['nav.progress', 'lessons.done', 'progress.otherDevice', 'progress.save', 'progress.account'];
  const saveKeys = ['save.emailLabel', 'save.send', 'save.codeLabel', 'save.check', 'save.resend', 'save.signOut'];
  it.each(langs)('%s: 02-save-progress', (lang) => {
    if (!lessonIds(lang).includes('02-save-progress')) return;
    const ui = JSON.parse(readFileSync(`locales/${lang}.json`, 'utf8'));
    const word = (key: string) => key.split('.').reduce((o, k) => o?.[k], ui) as string;
    const lesson = lessonSchema.parse(readLesson(lang, '02-save-progress').data);
    if (lesson.draft) return;
    const text = lesson.steps.map((s) => [s.text, s.tip, s.warning].join('\n')).join('\n');
    for (const key of [...keys, ...saveKeys]) expect(text, `${key} = "${word(key)}"`).toContain(`**${word(key)}**`);
  });
});
