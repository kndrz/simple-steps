/**
 * The command-line tools and the checks (scripts/, capture/, src/lib/) speak to every fork, in
 * English: none of their messages may hold a Lithuanian word, as an example or otherwise (a hint
 * once said "nustatymai (**Settings**)" to a Spanish translator). Lithuanian words are those of
 * content/lt/ and locales/lt.json that English text does not use too, and any word with a letter
 * only Lithuanian has. Comments are not messages; only string and template literals count.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { splitFrontMatter } from '../../scripts/lib/lessons';

const LT_LETTERS = /[ąčęėįšųūž]/i;

/** Lower-case words of 4 letters or more. */
const words = (text: string) => (text.toLowerCase().match(/\p{L}{4,}/gu) ?? []) as string[];

function filesIn(dir: string, test: (f: string) => boolean): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? filesIn(path, test) : test(path) ? [path] : [];
  });
}

/** Every string value of parsed YAML or JSON (comments are gone; keys are not text). */
const values = (v: unknown): string[] => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(values) : []);

/**
 * Words of a language's own text: the values of its content files and UI strings, and the Markdown
 * text (no comments: the lesson files of every language have English comments for the next author).
 */
function vocabulary(lang: string): Set<string> {
  const texts = filesIn(join('content', lang), (f) => /\.(md|ya?ml)$/.test(f)).flatMap((f) => {
    const text = readFileSync(f, 'utf8');
    if (!f.endsWith('.md')) return values(parse(text));
    const parts = splitFrontMatter(text);
    return [...values(parse(parts?.front ?? '')), (parts?.body ?? text).replace(/<!--[\s\S]*?-->/g, '')];
  });
  const ui = join('locales', `${lang}.json`);
  if (existsSync(ui)) texts.push(...values(JSON.parse(readFileSync(ui, 'utf8'))));
  return new Set(texts.flatMap(words));
}

/** Every string and template literal of a source file, with its line. */
function literals(file: string, text = readFileSync(file, 'utf8')): { line: number; text: string }[] {
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, file.endsWith('.ts') ? ts.ScriptKind.TS : ts.ScriptKind.JS);
  const out: { line: number; text: string }[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node) || ts.isTemplateLiteralToken(node)) {
      out.push({ line: source.getLineAndCharacterOfPosition(node.getStart()).line + 1, text: node.text });
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return out;
}

/** The Lithuanian words of a literal: a word of `lt` that English never uses, or with a letter only Lithuanian has. */
const lithuanianWords = (text: string, lt: Set<string>, en: Set<string>) =>
  words(text).filter((w) => LT_LETTERS.test(w) || (lt.has(w) && !en.has(w)));

describe('tool messages', () => {
  const lt = vocabulary('lt');
  // English words: the template's text, the skill ids, and the language's own English name (the
  // tools speak of "Lithuanian" when they check that nothing of it is left in a fork).
  const en = new Set([
    ...vocabulary('en'),
    ...values(parse(readFileSync('content/skills.yaml', 'utf8'))).flatMap(words),
    ...words(new Intl.DisplayNames(['en'], { type: 'language' }).of('lt') ?? ''),
  ]);

  it('the check below finds a Lithuanian example in a message (and not English words)', () => {
    // biome-ignore lint/suspicious/noTemplateCurlyInString: a message as it is written in a source file
    const sample = 'const m = `write the ${lang} word, then the screen word in brackets (nustatymai (**Settings**))`;';
    const found = literals('sample.ts', sample).flatMap((l) => lithuanianWords(l.text, lt, en));
    // In a fork that deleted Lithuanian there is no list of its words: only the letters count.
    if (lt.size) expect(found).toEqual(['nustatymai']);
    expect(lithuanianWords('Žingsnis 3 of 5, Settings, Gmail', lt, en)).toEqual(['žingsnis']);
  });

  it('scripts/, capture/ and src/lib/ hold no Lithuanian word in a string', () => {
    const sources = ['scripts', 'capture', 'src/lib'].flatMap((d) => filesIn(d, (f) => /\.(ts|mjs)$/.test(f) && !f.endsWith('.d.ts')));
    expect(sources.length).toBeGreaterThan(20);
    const found = sources.flatMap((file) =>
      literals(file).flatMap(({ line, text }) => {
        const hits = lithuanianWords(text, lt, en);
        return hits.length ? [`${file}:${line}: ${hits.join(', ')}`] : [];
      }),
    );
    expect(found).toEqual([]);
  });
});
