/** Word list for the printable card's word code: content/<lang>/words.txt (falls back to the default language). */
import { existsSync, readFileSync } from 'node:fs';
import { loadConfig } from './config';

export function parseWords(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));
}

export function wordsFor(lang: string): string[] {
  for (const l of [lang, loadConfig().defaultLocale]) {
    const path = `content/${l}/words.txt`;
    if (existsSync(path)) return parseWords(readFileSync(path, 'utf8'));
  }
  throw new Error(`content/${loadConfig().defaultLocale}/words.txt is missing`);
}
