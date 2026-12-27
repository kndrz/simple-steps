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
import {
  checkAcrossLanguages,
  checkLesson,
  checkPageText,
  openWordsOf,
  sentToAddresses,
  typedAddresses,
  type CheckContext,
} from '../../src/lib/lesson-check';
import { localeFiles } from '../../src/lib/i18n';
import {
  BROWSER_WAYS,
  backFamily,
  familyOfWay,
  hostOf,
  openLabel,
  openLink,
  openProblems,
  siteNameOf,
  stepForWay,
  waysOf,
} from '../../src/lib/open-link';
import { practiceSchema } from '../../src/lib/practice';
import { lessonSchema, type Lesson } from '../../src/lib/schema';
import { familyOf, pathOf, wayOf } from '../../src/scripts/open-link';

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

  it('the key never says one site and opens another', () => {
    for (const [url, label] of [
      ['https://lt.wikipedia.org/wiki/Sriuba', 'wikipedia.org'],
      ['https://www.google.com', 'google.com'],
      ['https://google.com', 'www.google.com'],
      ['https://passwords.google.com/checkup/start', 'passwords.google.com'],
    ] as const) {
      expect(openProblems({ url, label }), label).toEqual([]);
    }
    for (const [url, label] of [
      ['https://evil.example/login', 'chatgpt.com'],
      ['https://chatgpt.com.evil.example', 'chatgpt.com'],
      ['https://mychatgpt.com', 'chatgpt.com'],
      ['https://accounts.google.com/signup', 'gmail.com'],
      ['https://wikipedia.org', 'lt.wikipedia.org'],
    ] as const) {
      expect(openProblems({ url, label }), url).toEqual([expect.stringContaining(`would say ${label} but open`)]);
    }
  });

  it("the site's name for the steps in its tab: name:, else the address on the key", () => {
    expect(siteNameOf('https://www.chatgpt.com/')).toBe('chatgpt.com');
    expect(siteNameOf({ url: 'https://lt.wikipedia.org/wiki/Sriuba', label: 'wikipedia.org' })).toBe('wikipedia.org');
    expect(siteNameOf({ url: 'https://accounts.google.com/signup', label: 'gmail.com', name: ' Google ' })).toBe('Google');
    expect(siteNameOf('gmail.com')).toBeUndefined();
    expect(siteNameOf(undefined)).toBeUndefined();
    expect(openProblems({ url: 'https://chromewebstore.google.com', name: 'Chrome internetinė parduotuvė' })).toEqual([]);
    for (const name of ['', '  ', '**Gmail**', 'Gmail\nmail', '{site}', 'A name far too long for the tab of any browser at all']) {
      expect(openProblems({ url: 'https://gmail.com', name }), JSON.stringify(name)).toMatchObject([
        expect.stringMatching(/is not a site's name/),
      ]);
    }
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

  it('whose steps a browser follows (the come-back card, 2026-12-25 walk): its own device\'s, an iPad the iPhone\'s ("iPhone or iPad")', () => {
    const mac = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.2 Safari/605.1.15';
    expect(pathOf('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36', 5)).toBe('android');
    expect(pathOf('Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1', 5)).toBe(
      'iphone',
    );
    // An iPad says it is a Mac; its touch screen tells it apart. An older one, or asked for the phone pages, says iPad.
    expect(pathOf(mac, 5)).toBe('iphone');
    // An Android tablet asking for the desktop site says Linux; its touch screen tells it.
    expect(pathOf('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36', 5)).toBe('android');
    expect(pathOf('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36', 0)).toBe('computer');
    expect(pathOf('Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1', 5)).toBe('iphone');
    expect(pathOf(mac, 0)).toBe('computer');
    expect(pathOf('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36', 10)).toBe('computer');
    expect(pathOf('Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 Chrome/131.0 Safari/537.36', 0)).toBe('computer');
  });

  it("and on a phone the browser's own way: Chrome, Firefox or Edge on an iPhone, Samsung Internet (review 2026-12-20)", () => {
    const iphone = (browser: string) =>
      `Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) ${browser}`;
    const android = (browser: string) => `Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 (KHTML, like Gecko) ${browser}`;
    // Safari: its ⋯, then All Tabs. Chrome, Firefox and Edge: the tabs key at the bottom.
    expect(wayOf(iphone('Version/18.2 Mobile/15E148 Safari/604.1'))).toBe('iphone');
    expect(wayOf(iphone('CriOS/131.0.6778.73 Mobile/15E148 Safari/604.1'))).toBe('iphoneOther');
    expect(wayOf(iphone('FxiOS/133.0 Mobile/15E148 Safari/605.1.15'))).toBe('iphoneOther');
    expect(wayOf(iphone('Version/18.0 EdgiOS/131.2903.68 Mobile/15E148 Safari/605.1.15'))).toBe('iphoneOther');
    // Android: Chrome's words fit Chrome, Firefox and Edge; Samsung Internet has its key at the bottom.
    expect(wayOf(android('Chrome/131.0.0.0 Mobile Safari/537.36'))).toBe('android');
    expect(wayOf('Mozilla/5.0 (Android 14; Mobile; rv:133.0) Gecko/133.0 Firefox/133.0')).toBe('android');
    expect(wayOf(android('Chrome/131.0.0.0 Mobile Safari/537.36 EdgA/131.0.2903.87'))).toBe('android');
    expect(wayOf(android('SamsungBrowser/27.0 Chrome/125.0.0.0 Mobile Safari/537.36'))).toBe('androidSamsung');
    // An iPad (it says it is a Mac) and a computer: the tabs at the top, whatever the browser.
    expect(wayOf('Mozilla/5.0 (iPad; CPU OS 18_2 like Mac OS X) AppleWebKit/605.1.15 CriOS/131.0 Mobile/15E148 Safari/604.1')).toBe(
      'computer',
    );
    expect(wayOf('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.2 Safari/605.1.15')).toBe('computer');
    expect(wayOf('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36 Edg/131.0')).toBe('computer');
  });

  it("a step's version for a browser replaces its text, and its picture and tip when it has them", () => {
    const step = { text: 'Safari', image: { src: 'a.svg', alt: 'a' }, tip: 'tip', browsers: { iphoneOther: { text: 'Chrome' } } };
    expect(stepForWay(step, 'iphone')).toBe(step);
    expect(stepForWay(step, 'androidSamsung')).toBe(step);
    expect(stepForWay(step, 'iphoneOther')).toEqual({ ...step, text: 'Chrome' });
    const own = { text: 'Chrome', image: { src: 'b.svg', alt: 'b' }, tip: 'other tip' };
    expect(stepForWay({ ...step, browsers: { iphoneOther: own } }, 'iphoneOther')).toMatchObject(own);
  });

  it('a browser with its own way belongs to one device, after its usual browser', () => {
    expect(waysOf('iphone')).toEqual(['iphone', 'iphoneOther']);
    expect(waysOf('android')).toEqual(['android', 'androidSamsung']);
    expect(waysOf('computer')).toEqual(['computer']);
    for (const way of Object.keys(BROWSER_WAYS) as (keyof typeof BROWSER_WAYS)[]) expect(familyOfWay(way)).toBe(BROWSER_WAYS[way]);
    expect(familyOfWay('iphone')).toBe('iphone');
  });
});

const words = openWordsOf({
  meta: { addressWords: 'address bar, web address', typeWords: 'type, enter, press', goWords: 'open, go to' },
  open: { button: 'Open {address}' },
})!;
const ctx: CheckContext = {
  exists: () => true,
  read: (p) => (p.endsWith('.svg') ? '<svg xmlns="http://www.w3.org/2000/svg"><circle r="9" stroke="#ffc53d"/></svg>' : undefined),
  lessonExists: () => true,
  pageExists: () => true,
  openWords: () => words,
};

function lesson(step: Record<string, unknown> = {}, top: Record<string, unknown> = {}): Lesson {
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
    ...top,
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

  it('the Try it step practises typing: the practice asks for it, never the step text (review clear-r2)', () => {
    // Lesson 5's practice: typing chatgpt.com into a look-alike browser, on step 1.
    const practice = practiceSchema.parse(parse(readFileSync('tests/fixtures/try-and-check.yaml', 'utf8')));
    expect(open(lesson({ text: 'First finish the practice on this screen.', image: undefined }), practice)).toEqual([]);
    expect(open(lesson({ text: 'Type **chatgpt.com** in the address bar above.', image: undefined }), practice)).toEqual([
      expect.objectContaining({ rule: 'open', where: 'step 1' }),
    ]);
  });

  it('the key on a step to do only; it stands under the words, so they need not name it', () => {
    expect(open(lesson({ open: 'https://gmail.com', text: 'Press the key.' }))).toEqual([]);
    expect(
      open(lesson({ open: 'https://gmail.com', kind: 'read' }))
        .map((i) => i.message)
        .join(),
    ).toContain('only a step to do');
  });

  it('every language of this site has the words the rule reads', () => {
    for (const [lang, strings] of Object.entries(localeFiles)) {
      const found = openWordsOf(strings as Parameters<typeof openWordsOf>[0]);
      expect(found, `locales/${lang}.json › meta.addressWords, meta.typeWords, open.button`).toBeDefined();
      expect(found?.go.length, `locales/${lang}.json › meta.goWords`).toBeGreaterThan(0);
    }
  });
});

/** A first step that sends nobody anywhere, so only the text under test can break rule open. */
const plainStep = { text: 'Press it.' };

describe('rule open beyond the steps: every text a learner reads', () => {
  it('a short version that sends the learner to an address as plain words fails; one that names its own key passes', () => {
    const plain = open(lesson(plainStep, { short: ['ChatGPT is an AI app.', 'Open **chatgpt.com**.', 'Ask in plain words.'] }));
    expect(plain.map((i) => i.where)).toEqual(['short version, line 2']);
    expect(plain[0]?.message).toContain('[chatgpt.com](https://chatgpt.com)');
    const keyed = { open: 'https://chatgpt.com', short: ['ChatGPT is an AI app.', 'Press **Open chatgpt.com** below.', 'Ask.'] };
    expect(open(lesson(plainStep, keyed))).toEqual([]);
    // Beside its key, the short version may say what to do in the new tab.
    expect(open(lesson(plainStep, { ...keyed, short: [...keyed.short.slice(0, 2), 'Then press the address bar.'] }))).toEqual([]);
  });

  it("the short version's key is a whole website (its words need not name it)", () => {
    expect(open(lesson(plainStep, { open: 'https://chatgpt.com', short: ['An AI app.', 'Ask in plain words.', 'Delete chats.'] }))).toEqual(
      [],
    );
    expect(() => lesson(plainStep, { open: 'chatgpt.com' })).toThrow(/https:\/\//);
  });

  it('a tip, a summary or an introduction may not send the learner out of the tab; a link or a key may', () => {
    expect(open(lesson({ ...plainStep, tip: 'Next time, type **gmail.com** in the browser.' })).map((i) => i.where)).toEqual([
      'step 1 › tip',
    ]);
    expect(open(lesson({ ...plainStep, warning: 'Go to gmail.com first.' })).map((i) => i.where)).toEqual(['step 1 › warning']);
    expect(open(lesson({ ...plainStep, tip: 'Next time, go to [gmail.com](https://gmail.com) the same way.' }))).toEqual([]);
    expect(open(lesson(plainStep, { summary: 'Type what you want in the address bar.' })).map((i) => i.where)).toEqual(['summary']);
    expect(open(lesson(plainStep, { summary: 'Search from the address bar, skip the ads.' }))).toEqual([]);
    const intro = checkLesson(
      { lang: 'en', folder: '01-x', lesson: lesson(plainStep), body: 'First, open **gmail.com**.', practice: undefined },
      ctx,
    );
    expect(intro.filter((i) => i.rule === 'open').map((i) => i.where)).toEqual(['introduction']);
    // On a step with the key, its tip is read in the new tab.
    expect(open(lesson({ open: 'https://gmail.com', tip: 'There, press the address bar and type gmail.com.' }))).toEqual([]);
    // Naming an address is not sending the learner there.
    expect(open(lesson({ ...plainStep, tip: 'The address then changes to **copilot.com**.' }))).toEqual([]);
  });

  it('Check yourself and the end of Try it are read too; the Try it screen itself is not', () => {
    const practice = practiceSchema.parse(parse(readFileSync('tests/fixtures/try-and-check.yaml', 'utf8')));
    const at = (p: typeof practice) =>
      open(lesson({ open: 'https://chatgpt.com', text: 'Press **Open chatgpt.com**.' }), p).map((i) => i.where);
    expect(at(practice)).toEqual([]);
    const [q] = practice.check ?? [];
    if (!q) throw new Error('the fixture has Check yourself');
    const wrong = { ...practice, check: [{ ...q, answers: q.answers.map((a, i) => (i ? a : { ...a, why: 'Then open chatgpt.com.' })) }] };
    expect(at(wrong)).toEqual(['practice › check › question 1 › why']);
    const changed = practice.try && { ...practice.try, done: { ...practice.try.done, text: 'Now type **chatgpt.com** in your browser.' } };
    const done = { ...practice, try: changed, tries: changed ? [changed] : [] };
    expect(at(done)).toContain('practice › try › done');
  });

  it('sentToAddresses: the address with a word that sends, not in a link or a key name', () => {
    expect(sentToAddresses('Open **chatgpt.com**. It is free.', words)).toEqual([
      { sentence: 'Open **chatgpt.com**.', addresses: ['chatgpt.com'] },
    ]);
    expect(sentToAddresses('Press **Open chatgpt.com**. Open [claude.ai](https://claude.ai).', words)).toEqual([]);
    expect(sentToAddresses('The answer: chatgpt.com.', words)).toEqual([]);
  });

  it('a page of content/<lang>/pages is read the same way', () => {
    const found = checkPageText('text', 'To complain, go to vdai.lrv.lt.\n\nOr open [vdai.lrv.lt](https://vdai.lrv.lt).', words);
    expect(found.map((i) => [i.rule, i.level])).toEqual([['open', 'error']]);
    expect(found[0]?.message).toContain('[vdai.lrv.lt](https://vdai.lrv.lt)');
    expect(found[0]?.message).not.toContain('short version');
  });

  it('every language keeps the short version key, or none does', () => {
    const lt = {
      lang: 'lt',
      lesson: lesson(plainStep, { open: 'https://chatgpt.com', short: ['A.', 'Press **Open chatgpt.com**.', 'C.'] }),
    };
    const en = { lang: 'en', lesson: lesson(plainStep) };
    expect(checkAcrossLanguages([lt, en], 'lt').filter((i) => i.message.includes('short version'))).toHaveLength(1);
    expect(checkAcrossLanguages([lt, { ...en, lesson: lt.lesson }], 'lt').filter((i) => i.message.includes('short version'))).toEqual([]);
  });
});
