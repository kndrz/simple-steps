/**
 * The translation-ready checklist (docs/LESSONS.md): every language has the same steps and
 * pictures, shared drawings have no words, capture scripts type no words of their own.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { contentLangs, lessonFile, lessonIds, splitFrontMatter } from '../../scripts/lib/lessons';
import { walk } from '../../scripts/lib/scan.mjs';

interface Step {
  image?: { src?: string };
  video?: { src?: string; poster?: string; captions?: string };
  confirm?: boolean;
}

const langs = contentLangs();

/** One step's pictures and tick, with the language folder taken out: what must match across languages. */
function shape(step: Step, lang: string) {
  const own = (path?: string) => path?.replace(new RegExp(`^(media|third-party)/${lang}/`), '$1/<lang>/');
  return {
    image: own(step.image?.src),
    video: own(step.video?.src),
    poster: own(step.video?.poster),
    captions: own(step.video?.captions),
    confirm: step.confirm ?? true,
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
  for (const [id, byLang] of writtenLessons()) {
    const [first, ...others] = [...byLang.entries()];
    if (!first || !others.length) continue;
    for (const [lang, steps] of others) {
      it(`${id}: ${lang} has the same steps, pictures and ticks as ${first[0]}`, () => {
        expect(steps.length, 'number of steps').toBe(first[1].length);
        steps.forEach((s, i) => {
          expect(s, `step ${i + 1}`).toEqual(first[1][i]);
        });
      });
    }
  }
});

describe('no words in shared pictures', () => {
  const svgs: string[] = walk('public/media/shared').filter((f: string) => f.endsWith('.svg'));

  it('finds the shared drawings', () => expect(svgs.length).toBeGreaterThan(0));

  it('their <text> holds numbers and signs only, no letters', () => {
    const words = svgs.flatMap((f) => {
      const svg = readFileSync(join('public/media/shared', f), 'utf8');
      return [...svg.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)]
        .map((m) => (m[1] ?? '').replace(/<[^>]+>/g, ''))
        .filter((t) => /\p{L}/u.test(t))
        .map((t) => `${f}: "${t.trim()}"`);
    });
    expect(words).toEqual([]);
  });
});

describe('capture scripts work for any language', () => {
  const scripts = readdirSync('capture').filter((f) => /^\d\d-.*\.ts$/.test(f));

  it.each(scripts)('%s types no words of its own', (file) => {
    const code = readFileSync(join('capture', file), 'utf8').replace(/^\s*(\/\/|\*|\/\*).*$/gm, '');
    // Button names and labels come from cap.t(…) / the lesson text, never a literal string.
    expect(code).not.toMatch(/(getByText|getByLabel|getByPlaceholder)\(\s*['"`]/);
    expect(code).not.toMatch(/(hasText|name)\s*:\s*['"`][^'"`]*\p{L}/u);
    expect(code).not.toMatch(/\.fill\(\s*['"`][^'"`]*\p{L}/u);
    // No letters beyond a-z (ą, é, я …): words of one language.
    expect(code).not.toMatch(/[^\P{L}a-zA-Z]/u);
  });
});
