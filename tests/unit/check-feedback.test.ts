/**
 * "Check yourself" shows its own verdict before an answer's `why:` ("Right." / "Not this one.",
 * locales › check). A `why:` that starts with the same verdict read "Right. Right." (live review
 * 2026-12-28, finding 13).
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';

const langs = readdirSync('content').filter((l) => existsSync(`locales/${l}.json`));

describe('Check yourself feedback', () => {
  for (const lang of langs) {
    it(`${lang}: no right answer's why repeats "${lang}" check.right`, () => {
      const right = (JSON.parse(readFileSync(`locales/${lang}.json`, 'utf8')) as { check: { right: string } }).check.right;
      const doubled: string[] = [];
      for (const id of readdirSync(`content/${lang}/lessons`)) {
        const file = `content/${lang}/lessons/${id}/practice.yaml`;
        if (!existsSync(file)) continue;
        const check =
          (parse(readFileSync(file, 'utf8')) as { check?: { answers: { right?: boolean; why?: string }[] }[] } | null)?.check ?? [];
        for (const q of check) for (const a of q.answers) if (a.right && a.why?.startsWith(right)) doubled.push(`${id}: ${a.why}`);
      }
      expect(doubled).toEqual([]);
    });
  }
});
