import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse, stringify } from 'yaml';
import { translatedFromSchema } from '../../src/lib/schema.ts';

describe('translatedFrom: git ids that look like numbers', () => {
  it('an unquoted id of digits and one e is read as a number; the error says to quote it', () => {
    const data = parse('translatedFrom: {lang: en, rev: 7e95201}') as { translatedFrom: unknown };
    expect(data.translatedFrom).toEqual({ lang: 'en', rev: Number.POSITIVE_INFINITY });
    const result = translatedFromSchema.safeParse(data.translatedFrom);
    expect(result.success).toBe(false);
    expect(JSON.stringify(result.error?.issues)).toMatch(/write it in quotes/);
  });

  it('quoted, it is a string and passes; the YAML writer quotes such ids by itself', () => {
    expect(translatedFromSchema.safeParse(parse('{lang: en, rev: "7e95201"}')).success).toBe(true);
    for (const id of ['7e95201', '0123456', '1234567', '12e4567']) {
      expect(parse(stringify({ lang: 'en', rev: id }))).toEqual({ lang: 'en', rev: id });
    }
  });
});

describe('translatedFrom in the lessons: ids in quotes', () => {
  it('every stamp writes its ids in double quotes (an id that is all digits today would be a number tomorrow)', () => {
    const bare: string[] = [];
    for (const lang of readdirSync('content')) {
      const dir = `content/${lang}/lessons`;
      if (!existsSync(dir)) continue;
      for (const id of readdirSync(dir)) {
        const file = `${dir}/${id}/index.md`;
        if (!existsSync(file)) continue;
        const line = readFileSync(file, 'utf8').match(/^translatedFrom:.*(?:\n {2}.*)*/m)?.[0];
        if (line && /\b(?:source|practice|rev): (?!")/.test(line)) bare.push(`${file}: ${line}`);
      }
    }
    expect(bare, 'npm run i18n:status -- --mark <lang>/<id> writes them quoted').toEqual([]);
  });
});
