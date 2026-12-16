/**
 * The site's own words and pictures (src/, locales/, the deployment config), not lesson text:
 * no emoji. Old phones and tablets without an emoji font show empty boxes; pictures of the site
 * are inline drawings (src/lib/pictures.ts). A lesson may quote a message with an emoji in it.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DEFAULT_PICTURE, LEARNER_PICTURES, pictureName } from '../../src/lib/pictures';
import { walk } from '../../scripts/lib/scan.mjs';

/** Characters a browser draws as an emoji (not ©, ® or ™, which are plain text by default). */
const EMOJI = /\p{Emoji_Presentation}|\u{FE0F}/u;

const files = [
  ...readdirSync('locales').map((f) => join('locales', f)),
  'site.config.yaml',
  ...(walk('src') as string[]).map((f) => join('src', f)).filter((f) => /\.(astro|ts|css|json)$/.test(f)),
];

describe('no emoji in the site itself', () => {
  it.each(files)('%s', (file) => {
    const lines = readFileSync(file, 'utf8')
      .split('\n')
      .map((line, i) => ({ line, n: i + 1 }))
      .filter(({ line }) => EMOJI.test(line))
      .map(({ line, n }) => `${file}:${n}: ${line.trim().slice(0, 60)}`);
    expect(lines).toEqual([]);
  });
});

describe('learner pictures', () => {
  it('old profiles that stored an emoji keep their picture', () => {
    expect(pictureName('\u{1F337}')).toBe('flower');
    expect(pictureName('☕')).toBe('coffee');
    expect(pictureName('\u{1F642}')).toBe(DEFAULT_PICTURE);
  });
  it('a stored name is drawn as itself; nothing or an unknown value gets the default', () => {
    for (const name of LEARNER_PICTURES) expect(pictureName(name)).toBe(name);
    expect(pictureName(undefined)).toBe(DEFAULT_PICTURE);
    expect(pictureName('<svg>')).toBe(DEFAULT_PICTURE);
  });
  it('every picture has a name in every language (the radio keys say it)', () => {
    for (const file of readdirSync('locales')) {
      const words = JSON.parse(readFileSync(join('locales', file), 'utf8'));
      for (const name of LEARNER_PICTURES) expect(words.who?.pictures?.[name], `${file} who.pictures.${name}`).toBeTruthy();
    }
  });
});
