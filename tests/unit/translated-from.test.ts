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
