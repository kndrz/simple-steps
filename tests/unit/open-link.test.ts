/**
 * "Open gmail.com" (src/lib/open-link.ts, src/components/OpenKey.astro): a step that sends the
 * learner to a real website opens it in a new tab with a key whose words are a UI string with the
 * address in it, so any language (a fork's too) gets them without touching a lesson. The lesson
 * checks (rule `open`) make sure no step to do sends the learner to type an address into the
 * lesson's own address bar.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { checkLesson, openWordsOf, typedAddresses, type CheckContext } from '../../src/lib/lesson-check';
import { localeFiles } from '../../src/lib/i18n';
import { backFamily, hostOf, openLabel, openLink, openProblems } from '../../src/lib/open-link';
import { practiceSchema } from '../../src/lib/practice';
import { lessonSchema, type Lesson } from '../../src/lib/schema';
import { familyOf } from '../../src/scripts/open-link';

describe('the key', () => {
  it('shows the address as the address bar does: no https://, no www.', () => {
    expect(openLink('https://gmail.com')).toEqual({ url: 'https://gmail.com', address: 'gmail.com' });
    expect(openLink('https://www.google.com/')).toEqual({ url: 'https://www.google.com/', address: 'google.com' });
    expect(openLink({ url: 'https://lt.wikipedia.org/wiki/Sriuba', label: 'wikipedia.org' })?.address).toBe('wikipedia.org');
    expect(hostOf('https://gemini.google.com/app?hl=lt')).toBe('gemini.google.com');
    expect(openLink(undefined)).toBeUndefined();
  });

  it('says "Open <address>" in the words of the page language, from locales/<lang>.json › open.button', () => {
    expect(openLabel('Open {address}', 'gmail.com')).toBe('Open gmail.com');
    // A fork's language: only its locale file changes.
    expect(openLabel('Abrir {address}', 'gmail.com')).toBe('Abrir gmail.com');
    expect(openLabel('Aceder a {address}', 'google.pt')).toBe('Aceder a google.pt');
    for (const [lang, strings] of Object.entries(localeFiles)) {
      const button = (strings.open as { button?: unknown } | undefined)?.button;
      expect(typeof button === 'string' && button.includes('{address}'), `locales/${lang}.json › open.button has {address}`).toBe(true);
    }
  });

  it('only a real website, written whole; a label is an address, never words', () => {
    expect(openProblems('https://chatgpt.com')).toEqual([]);
    expect(openProblems({ url: 'https://accounts.google.com/signup?hl=lt', label: 'gmail.com' })).toEqual([]);
    for (const bad of [
      'chatgpt.com',
      'http://chatgpt.com',
      'https://localhost',
      'javascript:alert(1)',
      'https://user@chatgpt.com',
      'https://chatgpt.com:8080',
    ]) {
      expect(openProblems(bad), bad).not.toEqual([]);
    }
    expect(openProblems({ url: 'https://gmail.com', label: 'Gmail' })).not.toEqual([]);
    expect(() => lesson({ open: 'gmail.com' })).toThrow(/https:\/\//);
  });

  it("the way back follows the device: the phone's Back, Safari's ‹, the lesson's tab", () => {
    expect(backFamily('android')).toBe('android');
    expect(backFamily('iphone')).toBe('iphone');
    for (const d of ['windows', 'mac', 'chromebook']) expect(backFamily(d)).toBe('computer');
    expect(backFamily(undefined)).toBeUndefined();
    expect(familyOf('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36')).toBe('android');
    expect(
      familyOf('Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 SamsungBrowser/26.0 Chrome/122.0 Mobile Safari/537.36'),
    ).toBe('android');
    expect(
      familyOf('Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 Version/18.2 Mobile/15E148 Safari/604.1'),
    ).toBe('iphone');
    // An iPad says it is a Mac, and has its tabs at the top like a computer.
    expect(familyOf('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.2 Safari/605.1.15')).toBe('computer');
    expect(familyOf('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36')).toBe('computer');
  });
});

const words = openWordsOf({
  meta: { addressWords: 'address bar, web address', typeWords: 'type, enter, press' },
  open: { button: 'Open {address}' },
})!;
const ctx: CheckContext = {
  exists: () => true,
  read: (p) => (p.endsWith('.svg') ? '<svg xmlns="http://www.w3.org/2000/svg"><circle r="9" stroke="#ffc53d"/></svg>' : undefined),
  lessonExists: () => true,
  pageExists: () => true,
  openWords: () => words,
};

function lesson(step: Record<string, unknown> = {}): Lesson {
  return lessonSchema.parse({
    id: '01-x',
    order: 1,
    group: 'start',
    title: 'Open a website',
    summary: 'You open a website.',
    minutes: 5,
    level: 'beginner',
    short: ['Press **Open gmail.com**.', 'Press **Create account**.', 'Fill it in.'],
    recipe: 'how-to',
    steps: [
      { title: 'Open it', kind: 'do', text: 'Press **Open gmail.com**.', image: { src: 'media/shared/a.svg', alt: 'A page' }, ...step },
      ...['Two', 'Three', 'Four'].map((title) => ({
        title,
        kind: 'do',
        text: 'Press it.',
        image: { src: 'media/shared/a.svg', alt: title },
      })),
    ],
  });
}
const open = (l: Lesson, practice?: Parameters<typeof checkLesson>[0]['practice']) =>
  checkLesson({ lang: 'en', folder: '01-x', lesson: l, body: '', practice }, ctx).filter((i) => i.rule === 'open' && i.level === 'error');

describe('rule open', () => {
  it('a step with the key that names it as the learner sees it is fine', () => {
    expect(open(lesson({ open: 'https://gmail.com' }))).toEqual([]);
  });

  it('a step to do that names a web address needs the key', () => {
    const found = open(lesson({ text: 'In your browser, open **gmail.com**.' }));
    expect(found).toHaveLength(1);
    expect(found[0]?.message).toContain('open: https://gmail.com');
    // A link's own address is not read; a made-up practice address is no website.
    expect(open(lesson({ text: 'Read [more](https://support.google.com/x).' }))).toEqual([]);
    expect(open(lesson({ text: 'Type **shop.example**.' }))).toEqual([]);
  });

  it('a step that tells the learner to type into the address bar needs the key, also without an address', () => {
    expect(open(lesson({ text: 'Press the address bar and type what you look for.' }))).toHaveLength(1);
    expect(open(lesson({ text: 'Next to the address bar is its button. Press it.' }))).toEqual([]);
    expect(typedAddresses('- Open your browser.\n- Press the address bar (1).', words)).toEqual(['Press the address bar (1).']);
  });

  it('the Try it step practises typing: that is where it belongs', () => {
    // Lesson 5's practice: typing chatgpt.com into a look-alike browser, on step 1.
    const practice = practiceSchema.parse(parse(readFileSync('content/en/lessons/05-first-ai-question/practice.yaml', 'utf8')));
    expect(open(lesson({ text: 'Type **chatgpt.com** in the address bar above.', image: undefined }), practice)).toEqual([]);
  });

  it('the key on a step to do only, with its name in the text', () => {
    expect(open(lesson({ open: 'https://gmail.com', text: 'Press the key.' }))[0]?.message).toContain('**Open gmail.com**');
    expect(
      open(lesson({ open: 'https://gmail.com', kind: 'read' }))
        .map((i) => i.message)
        .join(),
    ).toContain('only a step to do');
  });

  it('every language of this site has the words the rule reads', () => {
    for (const [lang, strings] of Object.entries(localeFiles)) {
      expect(
        openWordsOf(strings as Parameters<typeof openWordsOf>[0]),
        `locales/${lang}.json › meta.addressWords, meta.typeWords, open.button`,
      ).toBeDefined();
    }
  });
});
