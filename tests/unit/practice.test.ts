/**
 * "Try it" and "Check yourself" (practice.yaml): how typed answers are judged
 * (src/lib/practice-match.ts), what the schema refuses (src/lib/practice.ts), the lesson checks
 * (src/lib/lesson-check.ts), the words a translator gets (scripts/lib/lessons.ts) and the files.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { checkAcrossLanguages, checkLesson, practiceShape, type CheckContext } from '../../src/lib/lesson-check';
import {
  answerOrder,
  mixedAnswers,
  PRACTICE_ICONS,
  partsInState,
  SCREEN_PARTS,
  SCREENS,
  practiceSchema,
  screenStates,
  taskStates,
  traps,
  variantTry,
  type Practice,
} from '../../src/lib/practice';
import { distance, isAddress, judge, normalise, siteOf, typosAllowed } from '../../src/lib/practice-match';
import { lessonSchema, type Lesson } from '../../src/lib/schema';
import { contentLangs, lessonIds, practiceFile, practiceText, readLesson } from '../../scripts/lib/lessons';

describe('typed answers', () => {
  it('case, accents, spaces, a web address prefix and end punctuation do not matter', () => {
    expect(normalise('  Sriubos   RECEPTAS. ', 'lt')).toBe('sriubos receptas');
    expect(normalise('sriubos receptas', 'lt')).toBe(normalise('SRIUBOS RECEPTAS', 'lt'));
    expect(normalise('šaltibarščiai')).toBe('saltibarsciai');
    expect(normalise('https://www.ChatGPT.com/')).toBe('chatgpt.com');
    expect(normalise('„soup, recipe“!')).toBe('soup recipe');
  });

  it('distance counts a swapped pair of letters as one typo', () => {
    expect(distance('recipe', 'recipe')).toBe(0);
    expect(distance('recipe', 'recpie')).toBe(1);
    expect(distance('recipe', 'recip')).toBe(1);
    expect(distance('recipe', 'xecipx')).toBe(2);
    expect(distance('', 'abc')).toBe(3);
  });

  it('short answers forgive no typo, longer ones one or two', () => {
    expect(typosAllowed('wifi')).toBe(0);
    expect(typosAllowed('weather')).toBe(1);
    expect(typosAllowed('soup recipe for two')).toBe(2);
  });

  it('judge: right, close (a letter or two off) or wrong; any accepted answer counts', () => {
    const accept = ['soup recipe', 'recipe for soup'];
    expect(judge('Soup Recipe', accept)).toBe('right');
    expect(judge('recipe for soup', accept)).toBe('right');
    expect(judge('soup recpie', accept)).toBe('right'); // one typo is forgiven
    expect(judge('sop recpie', accept)).toBe('right'); // two in a long answer
    expect(judge('sp rcpe', accept)).toBe('close');
    expect(judge('weather', accept)).toBe('wrong');
    expect(judge('', accept)).toBe('wrong');
  });

  it('typos: false (a web address) forgives nothing, but a letter off is "close", not "wrong"', () => {
    expect(judge('chatgpt.com', ['chatgpt.com'], { typos: false })).toBe('right');
    expect(judge('https://chatgpt.com', ['chatgpt.com'], { typos: false })).toBe('right');
    expect(judge('chatgtp.com', ['chatgpt.com'], { typos: false })).toBe('close');
    expect(judge('google.com', ['chatgpt.com'], { typos: false })).toBe('wrong');
  });

  it('a web address counts only when it opens the very same site: a look-alike letter is "close", never right', () => {
    // Review 2026-12-20: chátgpt.com (xn--chtgpt-qta.com) was taken for chatgpt.com.
    expect(siteOf('chátgpt.com')).toBe('xn--chtgpt-qta.com');
    for (const typos of [false, true]) {
      expect(judge('chátgpt.com', ['chatgpt.com'], { typos })).toBe('close');
      expect(judge('chаtgpt.com', ['chatgpt.com'], { typos })).toBe('close'); // a Cyrillic а
      expect(judge('chatgtp.com', ['chatgpt.com'], { typos })).toBe('close');
      expect(judge('chatgpt.co', ['chatgpt.com'], { typos })).toBe('close');
      expect(judge('chat gpt.com', ['chatgpt.com'], { typos })).toBe('close');
      expect(judge('xn--chtgpt-qta.com', ['chatgpt.com'], { typos })).toBe('wrong');
      // The very same host name is right: case, https://, an end slash, spaces around it.
      for (const same of ['ChatGPT.com', 'https://chatgpt.com/', 'HTTP://CHATGPT.COM', ' chatgpt.com ']) {
        expect(judge(same, ['chatgpt.com'], { typos })).toBe('right');
      }
      // Review 2026-12-20, second round: any other host name is not, however close (www., dots after it,
      // a name before it, another port), and an address is never compared as words.
      for (const other of [
        'www.chatgpt.com',
        'https://www.chatgpt.com/',
        'chatgpt.com.',
        'chatgpt.com...',
        'chatgpt.com.evil.example',
        'me@chatgpt.com',
        'chatgpt.com:8080',
      ]) {
        expect(judge(other, ['chatgpt.com'], { typos }), other).not.toBe('right');
      }
      expect(judge('chatgpt.com...', ['chatgpt.com'], { typos })).toBe('close');
      expect(judge('www.chatgpt.com', ['chatgpt.com'], { typos })).toBe('close');
    }
    // An answer whose last part is punycode is an address too, compared by its host, never without accents.
    expect(isAddress('example.xn--p1ai')).toBe(true);
    expect(isAddress('xn--chtgpt-qta.com/path')).toBe(true);
    expect(isAddress('soup recipe')).toBe(false);
    expect(judge('example.рф', ['example.xn--p1ai'])).toBe('right');
    expect(judge('EXAMPLE.xn--p1ai', ['example.xn--p1ai'])).toBe('right');
    expect(judge('exámple.xn--p1ai', ['example.xn--p1ai'])).toBe('close');
    expect(judge('example.xn--p1ai.', ['example.xn--p1ai'])).toBe('close');
    expect(siteOf('www.chatgpt.com')).toBe('www.chatgpt.com');
    expect(siteOf('chatgpt.com.')).toBe('chatgpt.com.');
    expect(siteOf('me@chatgpt.com')).toBeNull();
    // An address with letters beyond a to z is its own site, and needs them.
    expect(judge('Žinios.lt', ['žinios.lt'], { lang: 'lt' })).toBe('right');
    expect(judge('zinios.lt', ['žinios.lt'], { lang: 'lt' })).toBe('close');
    expect(judge('recipes.example/soup', ['recipes.example/soup'])).toBe('right');
    expect(judge('recipes.example/soap', ['recipes.example/soup'])).toBe('close');
    // Words are not addresses: their accents and small typos still do not matter.
    expect(siteOf('soup recipe')).toBeNull();
    expect(judge('vertejas', ['vertėjas'], { lang: 'lt' })).toBe('right');
  });
});

/** A small valid practice.yaml: a search screen with a tap, a type and a tap with an ad. */
function practice(patch: Record<string, unknown> = {}, tryPatch: Record<string, unknown> = {}) {
  return {
    try: {
      step: 1,
      screen: 'search',
      words: {
        address: 'search.example',
        placeholder: 'Search',
        button: 'Search',
        results: [
          { id: 'ad', title: 'Cheap pots', address: 'shop.example', ad: 'Sponsored' },
          { id: 'veg', title: 'Soup', address: 'recipes.example', page: { title: 'Soup', lines: ['Cut.', 'Boil.'] } },
        ],
      },
      tasks: [
        {
          do: 'tap',
          target: 'search-box',
          show: 'home',
          ask: 'Press the search box.',
          feedback: { right: 'Yes.', again: 'Top.', hint: 'Long field.' },
        },
        {
          do: 'type',
          target: 'search-box',
          accept: ['soup'],
          ask: 'Type soup.',
          feedback: { right: 'Yes.', again: 'Soup.', hint: 'Type soup.' },
        },
        {
          do: 'tap',
          target: ['veg'],
          show: 'results',
          wrong: { ad: 'An ad.' },
          ask: 'Open the recipe.',
          feedback: { right: 'Yes.', again: 'Below.', hint: 'Second.' },
        },
      ],
      done: { text: 'Done.', show: 'page' },
      ...tryPatch,
    },
    check: [
      {
        question: 'Why skip it?',
        answers: [
          { text: 'An ad.', right: true, why: 'It says Sponsored.' },
          { text: 'Best.', why: 'Its place is bought.' },
        ],
      },
      {
        question: 'What next?',
        answers: [
          { text: 'Enter.', right: true, why: 'Enter starts the search.' },
          { text: 'Wait.', why: 'Nothing comes by itself.' },
        ],
      },
    ],
    ...patch,
  };
}
const ok = (data: unknown) => practiceSchema.safeParse(data).success;
const problems = (data: unknown) => {
  const r = practiceSchema.safeParse(data);
  return r.success ? [] : r.error.issues.map((i) => i.message);
};

describe('practice.yaml schema', () => {
  it('a valid file passes; "try" or "check" alone is enough, neither is not', () => {
    expect(problems(practice())).toEqual([]);
    expect(ok({ try: practice().try })).toBe(true);
    expect(ok({ check: practice().check })).toBe(true);
    expect(ok({})).toBe(false);
    expect(ok({ ...practice(), extra: 1 })).toBe(false);
  });

  it('own: alone is enough too (a task on your own, decision 010); it is words, not empty', () => {
    expect(ok({ own: 'Find the opening hours of a shop near you.' })).toBe(true);
    expect(ok(practice({ own: 'Find another recipe.' }))).toBe(true);
    expect(ok({ own: '' })).toBe(false);
  });

  it('variant: a second example of the same task, asked in its own state or the one the task was asked in', () => {
    const variant = {
      target: 'veg',
      ask: 'Open the recipe again.',
      feedback: { right: 'Yes.', again: 'Below.', hint: 'Last.' },
      wrong: { ad: 'An ad.' },
    };
    const tasks = practice().try.tasks.map((t, i) => (i === 2 ? { ...t, variant } : t));
    const t = practiceSchema.parse(practice({}, { tasks })).try!;
    expect(variantTry(t, 0)).toBeUndefined();
    const other = variantTry(t, 2)!;
    expect(other.tasks).toEqual([{ do: 'tap', ...variant, show: 'results' }]);
    expect(other.words).toEqual(t.words);
    // The same kind as its task: no do: of its own, and no variant of the variant.
    const with_ = (v: unknown) => practice({}, { tasks: practice().try.tasks.map((x, i) => (i === 2 ? { ...x, variant: v } : x)) });
    expect(ok(with_({ ...variant, do: 'tap' }))).toBe(false);
    expect(ok(with_({ ...variant, variant }))).toBe(false);
    // The rules of a task: a part the screen has, on view where it is asked, a field to type into.
    expect(problems(with_({ ...variant, target: 'nothing' })).join()).toMatch(/"nothing" is not a part of the search screen/);
    expect(problems(with_({ ...variant, show: 'home' })).join()).toMatch(/"veg" is not on view while this task is asked/);
    const typing = practice().try.tasks.map((x, i) =>
      i === 1 ? { ...x, variant: { target: 'search-button', accept: ['x'], ask: 'A', feedback: variant.feedback } } : x,
    );
    expect(problems(practice({}, { tasks: typing })).join()).toMatch(/takes no typing/);
    // Where the problem is: in the variant.
    const r = practiceSchema.safeParse(with_({ ...variant, target: 'nothing' }));
    expect(r.success ? [] : r.error.issues.map((i) => i.path.join('.'))).toEqual(['try.tasks.2.variant.target']);
  });

  it("variant: words: the screen's words it changes (the ad in another place), checked as the screen's own", () => {
    const words = practice().try.words;
    const results = [words.results[1], words.results[0], { id: 'veg2', title: 'Stew', address: 'stew.example' }];
    const variant = {
      target: ['veg', 'veg2'],
      wrong: { ad: 'An ad.' },
      ask: 'Open a recipe.',
      feedback: { right: 'Y', again: 'N', hint: 'H' },
      words: { results },
    };
    const with_ = (v: unknown) => practice({}, { tasks: practice().try.tasks.map((x, i) => (i === 2 ? { ...x, variant: v } : x)) });
    const t = practiceSchema.parse(with_(variant)).try!;
    const other = variantTry(t, 2)!;
    expect(other.screen === 'search' && other.words.results.map((x) => x.id)).toEqual(['veg', 'ad', 'veg2']);
    expect(other.screen === 'search' && other.words.address).toBe('search.example');
    // The page a variant's result opens, its traps: as on any screen.
    expect(partsInState(other, 'results')).toEqual(['back', 'address', 'search-box', 'search-button', 'veg', 'ad', 'veg2']);
    expect(traps({ ...other, tasks: [{ ...other.tasks[0]!, wrong: undefined } as never] }, 0)).toEqual([{ id: 'ad', why: 'ad' }]);
    // Only words the screen has; whole and valid once put together; ids still unique.
    expect(problems(with_({ ...variant, words: { pages: [] } })).join()).toMatch(/pages: not words of the search screen/);
    expect(problems(with_({ ...variant, target: 'veg', words: { results: [words.results[1]] } })).join()).toMatch(/2/);
    expect(problems(with_({ ...variant, target: 'veg', words: { results: [words.results[1], words.results[1]] } })).join()).toMatch(
      /used twice/,
    );
    // A target only the variant's words have is no part of the task's own screen, and the other way round.
    expect(ok(with_({ ...variant, words: undefined }))).toBe(false);
  });

  it('a task presses a part the screen has, or an item of its words', () => {
    const task = (target: unknown, show = 'home') => practice({}, { tasks: [{ ...practice().try.tasks[0], target, show }] });
    expect(ok(task('search-button'))).toBe(true);
    expect(ok(task('veg', 'results'))).toBe(true);
    expect(problems(task('reload')).join()).toMatch(/reload/);
    expect(ok(task(['veg', 'nothing'], 'results'))).toBe(false);
  });

  it('what a task names is on view in the state it is asked in (its show:, or the one before)', () => {
    const data = practice();
    expect(taskStates(practiceSchema.parse(data).try!)).toEqual(['home', 'home', 'results']);
    // Without show: results, the third task would ask for a result on the search page itself.
    const tasks = data.try.tasks.map((t, i) => (i === 2 ? { ...t, show: undefined } : t));
    expect(problems(practice({}, { tasks }))).toEqual([
      '"veg" is not on view while this task is asked: the search screen shows "home" (back, address, search-box, search-button); add show: results',
      '"ad" is not on view while this task is asked: the search screen shows "home" (back, address, search-box, search-button); add show: results',
    ]);
    // A results page has its box, but the page a result opens has only the bar.
    const t = practiceSchema.parse(data).try!;
    expect(partsInState(t, 'results')).toEqual(['back', 'address', 'search-box', 'search-button', 'ad', 'veg']);
    expect(partsInState(t, 'page')).toEqual(['back', 'address']);
    // Every part on view is a part of the screen or an item of its words.
    for (const state of screenStates(t)) {
      for (const id of partsInState(t, state)) expect([...SCREEN_PARTS.search.parts, 'ad', 'veg']).toContain(id);
    }
  });

  it('a wrong part with its own words is a part too', () => {
    const tasks = practice().try.tasks.map((t, i) => (i === 2 ? { ...t, wrong: { nothing: 'No.' } } : t));
    expect(ok(practice({}, { tasks }))).toBe(false);
  });

  it('typing goes into a field (the address bar, a search box), not any part', () => {
    const tasks = practice().try.tasks.map((t, i) => (i === 1 ? { ...t, target: 'search-button' } : t));
    expect(ok(practice({}, { tasks }))).toBe(false);
  });

  it('a state to show is one the screen has', () => {
    expect(ok(practice({}, { done: { text: 'Done.', show: 'installed' } }))).toBe(false);
    expect(screenStates(practiceSchema.parse(practice()).try!)).toEqual(['home', 'results', 'page']);
  });

  it('ids are unique and never the name of a part', () => {
    const words = practice().try.words;
    expect(ok(practice({}, { words: { ...words, results: [...words.results, { ...words.results[1], title: 'Again' }] } }))).toBe(false);
    expect(ok(practice({}, { words: { ...words, results: [{ ...words.results[0], id: 'back' }, words.results[1]] } }))).toBe(false);
  });

  it('a choice has a right answer and a wrong one; so has a question', () => {
    const choose = (right: boolean[]) =>
      practice(
        {},
        {
          tasks: [
            {
              do: 'choose',
              options: right.map((r, i) => ({ text: `${i}`, right: r })),
              ask: 'Which?',
              feedback: { right: 'Y', again: 'N', hint: 'H' },
            },
          ],
        },
      );
    expect(ok(choose([true, false]))).toBe(true);
    expect(ok(choose([false, false]))).toBe(false);
    expect(ok(choose([true, true]))).toBe(false);
    expect(ok(choose([true]))).toBe(false);
    expect(
      ok(
        practice({
          check: [
            {
              question: 'Q?',
              answers: [
                { text: 'A', right: true },
                { text: 'B', right: true },
              ],
            },
          ],
        }),
      ),
    ).toBe(false);
  });

  it('a comma in a one-line item is refused, not quietly cut (YAML ends the value there)', () => {
    const choose = (yaml: string) =>
      practice({}, { tasks: [{ do: 'choose', options: parse(yaml), ask: 'Which?', feedback: { right: 'Y', again: 'N', hint: 'H' } }] });
    expect(ok(choose("[{ text: 'Yes, the card.', right: true }, { text: No. }]"))).toBe(true);
    expect(ok(choose('[{ text: Yes, the card., right: true }, { text: No. }]'))).toBe(false);
    const linked = (yaml: string) =>
      practice(
        {},
        {
          screen: 'browser',
          words: { pages: [{ id: 'p', links: parse(yaml) }] },
          tasks: [{ do: 'tap', target: 'l', ask: 'A', feedback: { right: 'Y', again: 'N', hint: 'H' } }],
          done: { text: 'Done.' },
        },
      );
    expect(ok(linked("[{ id: l, text: 'Sign in, then Next' }]"))).toBe(true);
    expect(ok(linked('[{ id: l, text: Sign in, then Next }]'))).toBe(false);
    expect(ok(practice({ check: [{ question: 'Q?', answers: parse('[{ text: A, b, right: true }, { text: C }]') }] }))).toBe(false);
  });

  it('messages: the states its words allow, what each shows, hold and a mistake to fix', () => {
    const task = { ask: 'A', feedback: { right: 'Y', again: 'N', hint: 'H' } };
    const chat = (words: object, tasks: object[], done: object = { text: 'D' }) => ({
      try: {
        step: 1,
        screen: 'messages',
        words: {
          title: 'Ana',
          placeholder: 'Message',
          messages: [
            { id: 'hi', text: 'Hi!' },
            { id: 'me', text: 'Yes.', mine: true },
          ],
          ...words,
        },
        tasks,
        done,
      },
    });
    // Typing: the box takes it; a mistake to fix starts in it; the send key; then the last message.
    const typing = chat(
      {},
      [
        { do: 'tap', target: 'box', show: 'chat', ...task },
        { do: 'type', target: 'box', accept: ['yes'], start: 'yse', typos: false, ...task },
        { do: 'tap', target: 'send', ...task },
      ],
      { text: 'D', show: 'sent' },
    );
    expect(problems(typing)).toEqual([]);
    // The camera went (old format): its words are an error now, not dropped in silence.
    expect(practiceSchema.safeParse(chat({ photo: { label: 'Photo' } }, [{ do: 'tap', target: 'box', ...task }])).success).toBe(false);
    const typed = practiceSchema.parse(typing).try!;
    expect(screenStates(typed)).toEqual(['chat', 'sent']);
    expect(partsInState(typed, 'chat')).toEqual(['hi', 'me', 'box', 'send']);
    expect(partsInState(typed, 'sent')).toEqual([]);
    expect(practiceShape(practiceSchema.parse(typing))).toContain('task 2: type box no typos +start');
    // Copy and paste need their words: hold a message, Copy, hold the box, Paste.
    const copying = [
      { do: 'tap', hold: true, target: 'hi', show: 'chat', ...task },
      { do: 'tap', target: 'copy', show: 'menu', ...task },
      { do: 'tap', hold: true, target: 'box', show: 'chat', ...task },
      { do: 'tap', target: 'paste', show: 'paste', ...task },
    ];
    expect(problems(chat({ copy: 'Copy', paste: 'Paste' }, copying, { text: 'D', show: 'pasted' }))).toEqual([]);
    expect(ok(chat({ paste: 'Paste' }, copying))).toBe(false); // no Copy: no menu
    const copied = practiceSchema.parse(chat({ copy: 'Copy', paste: 'Paste' }, copying)).try!;
    expect(screenStates(copied)).toEqual(['chat', 'menu', 'paste', 'pasted', 'sent']);
    expect(partsInState(copied, 'menu')).toEqual(['copy']);
    expect(practiceShape(practiceSchema.parse(chat({ copy: 'Copy', paste: 'Paste' }, copying)))).toContain('task 1: tap hi hold on chat');
    // A message id is never the name of a part; the box takes typing, the send key does not.
    expect(ok(chat({ messages: [{ id: 'send', text: 'Hi' }] }, [{ do: 'tap', target: 'box', ...task }]))).toBe(false);
    expect(ok(chat({}, [{ do: 'type', target: 'send', accept: ['x'], ...task }]))).toBe(false);
  });

  it('icons come from the list; every screen has its parts, and the words of each screen', () => {
    const home = (icon: string) => ({
      try: {
        step: 1,
        screen: 'phone-home',
        words: {
          apps: [
            { id: 'a', name: 'A', icon: 'camera' },
            { id: 'b', name: 'B', icon },
          ],
        },
        tasks: [{ do: 'tap', target: 'a', ask: 'A', feedback: { right: 'Y', again: 'N', hint: 'H' } }],
        done: { text: 'D' },
      },
    });
    expect(ok(home('phone'))).toBe(true);
    expect(ok(home('nope'))).toBe(false);
    expect(PRACTICE_ICONS).toContain('camera');
    for (const screen of SCREENS) expect(SCREEN_PARTS[screen].fields.every((f) => SCREEN_PARTS[screen].parts.includes(f))).toBe(true);
  });

  it("ask-ai: an order's key (button:) is a part to press on its page; the chat words only with a question (review 2026-12-28)", () => {
    const shop = (extra: Record<string, unknown> = {}, page: Record<string, unknown> = {}) => ({
      try: {
        step: 1,
        screen: 'ask-ai',
        words: {
          site: 'Star Cinema',
          address: 'cinema.example',
          pages: [{ id: 'order', title: 'Your order', lines: ['Row 6'], button: { id: 'pay', text: 'Pay 7.50' }, ...page }],
          ...extra,
        },
        tasks: [{ do: 'tap', target: 'pay', show: 'order', ask: 'Pay.', feedback: { right: 'Y', again: 'N', hint: 'H' } }],
        done: { text: 'D' },
      },
    });
    expect(problems(shop())).toEqual([]);
    const parsed = practiceSchema.parse(shop()).try;
    if (parsed?.screen !== 'ask-ai') throw new Error('ask-ai expected');
    expect(partsInState(parsed, 'order')).toEqual(['pay']);
    // A page that asks AI brings the chat, and with it the words of the chat.
    const asking = { ask: 'What now?', answer: 'Press Pay.' };
    expect(ok(shop({}, asking))).toBe(false);
    expect(ok(shop({ shot: 'Screenshot', back: 'Back', chat: 'Chat', note: 'An example.' }, asking))).toBe(true);
  });

  it('app-store with details: true: pressing an app opens its page (maker, install key); without it, no such state', () => {
    const store = (details: boolean, tasks: Record<string, unknown>[]) => ({
      try: {
        step: 1,
        screen: 'app-store',
        words: {
          ...(details ? { details: true } : {}),
          store: 'Web store',
          placeholder: 'Search',
          install: 'Add',
          open: 'Remove',
          installing: 'Adding',
          apps: [
            { id: 'real', name: 'Translate', maker: 'Big Co ✓', icon: 'languages' },
            { id: 'copy', name: 'Translator', maker: 'nobody-dev', icon: 'languages' },
          ],
        },
        tasks,
        done: { text: 'D', show: 'details' },
      },
    });
    const open = {
      do: 'tap',
      target: 'real',
      show: 'results',
      wrong: { copy: 'Not it.' },
      ask: 'Open it.',
      feedback: { right: 'Y', again: 'N', hint: 'H' },
    };
    expect(problems(store(true, [open]))).toEqual([]);
    const t = practiceSchema.parse(store(true, [open])).try!;
    expect(partsInState(t, 'results')).toEqual(['search-box', 'real', 'copy']);
    expect(partsInState(t, 'details')).toEqual(['install']);
    // The install key on the page can be a task of its own.
    const add = { do: 'tap', target: 'install', show: 'details', ask: 'Add it.', feedback: { right: 'Y', again: 'N', hint: 'H' } };
    expect(problems(store(true, [open, add]))).toEqual([]);
    // A store whose list carries install keys has no page to show.
    expect(problems(store(false, [open]))).toEqual([expect.stringMatching(/"details" is not a state of the app-store screen/)]);
    // Every language keeps it: it changes what is pressed.
    const shape = (details: boolean) => {
      const data = store(details, [open]);
      return practiceShape(practiceSchema.parse({ try: { ...data.try, done: { text: 'D' } } }));
    };
    expect(shape(true)).not.toBe(shape(false));
  });

  it('settings: a row opens a page, or holds a value, a switch (on at the start too) or a tick box, or is a key', () => {
    const settings = (rows: Record<string, unknown>[]) => ({
      try: {
        step: 1,
        screen: 'settings',
        words: {
          pages: [
            { id: 'main', title: 'Settings', rows: [{ id: 'history', name: 'History', icon: 'clock' }] },
            { id: 'history-page', title: 'History', rows },
          ],
        },
        tasks: [
          { do: 'tap', target: 'history', ask: 'Press **History**.', feedback: { right: 'Y', again: 'N', hint: 'H' } },
          { do: 'tap', target: 'chats', show: 'history-page', ask: 'Untick it.', feedback: { right: 'Y', again: 'N', hint: 'H' } },
          { do: 'tap', target: 'turn-off', ask: 'Press **Turn off**.', feedback: { right: 'Y', again: 'N', hint: 'H' } },
        ],
        done: { text: 'D' },
      },
    });
    const rows = [
      { id: 'train', name: 'Improve the model', switch: true },
      { id: 'chats', name: 'Chat content', tick: true },
      { id: 'turn-off', name: 'Turn off', key: true },
      { id: 'size', name: 'Text size', value: 'Medium' },
    ];
    expect(problems(settings(rows))).toEqual([]);
    const parsedRows = practiceSchema.parse(settings(rows)).try!;
    expect(partsInState(parsedRows, 'history-page')).toEqual(['back', 'train', 'chats', 'turn-off', 'size']);
    // One thing on a row's right: a switch or a tick box, never both; a key holds nothing else.
    expect(problems(settings([{ id: 'chats', name: 'Chat content', tick: true, switch: true }, rows[2]!]))).toEqual([
      expect.stringMatching(/a switch or a tick box, not both/),
    ]);
    expect(problems(settings([rows[1]!, { id: 'turn-off', name: 'Turn off', key: true, value: 'Now' }]))).toEqual([
      expect.stringMatching(/a key \(key: true\) holds no value/),
    ]);
    expect(ok(settings([rows[1]!, { id: 'turn-off', name: 'Turn off', key: false }]))).toBe(false);
    // A translation that ticks the box at the start, turns a key into a plain row or changes an
    // icon is another screen: the structure differs, so lessons:check fails it across languages.
    const shape = (r: Record<string, unknown>[]) => practiceShape(practiceSchema.parse(settings(r)));
    const same = shape(rows);
    expect(shape([rows[0]!, { ...rows[1]!, tick: false }, rows[2]!, rows[3]!])).not.toBe(same);
    expect(shape([rows[0]!, { id: 'chats', name: 'Chat content', switch: true }, rows[2]!, rows[3]!])).not.toBe(same);
    expect(shape([rows[0]!, rows[1]!, { id: 'turn-off', name: 'Turn off' }, rows[3]!])).not.toBe(same);
    expect(shape([{ ...rows[0]!, icon: 'clock' }, rows[1]!, rows[2]!, rows[3]!])).not.toBe(same);
    expect(shape(rows.map((r) => ({ ...r, name: `${r.name} (es)` })))).toBe(same); // words alone: the same
  });
});

const ctx: CheckContext = {
  exists: () => true,
  read: () => '<svg xmlns="http://www.w3.org/2000/svg"><circle r="9" stroke="#FFC53D"/></svg>',
  lessonExists: () => true,
  pageExists: () => true,
};
function lesson(steps = 2, patch: Record<string, unknown> = {}): Lesson {
  return lessonSchema.parse({
    id: '01-x',
    order: 1,
    group: 'start',
    title: 'Find a recipe',
    summary: 'You find a recipe.',
    minutes: 5,
    level: 'beginner',
    short: ['Open the browser.', 'Search.', 'Skip the ads.'],
    steps: Array.from({ length: steps }, (_, i) => ({
      title: `Step ${i + 1}`,
      kind: 'do',
      text: 'Press **Search**.',
      image: { src: 'media/shared/a.svg', alt: 'A search page' },
    })),
    ...patch,
  });
}
const parsed = (data: unknown) => practiceSchema.parse(data) as Practice;
const issues = (p: Practice, l = lesson()) =>
  checkLesson({ lang: 'en', folder: '01-x', lesson: l, body: '', practice: p }, ctx).filter((i) => i.rule === 'practice');
/** Only what is said about the Try it screen. */
const onTry = (p: Practice) => issues(p).filter((i) => i.where.startsWith('practice › try'));

describe('lesson checks of practice.yaml', () => {
  it('a valid file gives no error', () => {
    expect(issues(parsed(practice())).filter((i) => i.level === 'error')).toEqual([]);
  });

  it('the end text hands over to the real task: it names the web address its step names', () => {
    const step = lesson(2);
    step.steps[0] = { ...step.steps[0]!, text: 'Type **chatgpt.com**, then press Enter.' };
    const done = (text: string) => parsed(practice({}, { done: { text } }));
    expect(issues(done('On your device the page now opens.'), step).filter((i) => i.level === 'error')).toMatchObject([
      { where: 'practice › try › done' },
    ]);
    expect(issues(done('Now do it for real: in your own browser, type **chatgpt.com**.'), step).filter((i) => i.level === 'error')).toEqual(
      [],
    );
    // A step that names no address: the end text may hand over in its own words.
    expect(issues(done('You found it. Now find a recipe in your own browser.')).filter((i) => i.level === 'error')).toEqual([]);
  });

  it("a label it names in bold is the step's own word, not a translation the step never uses", () => {
    const step = lesson(2);
    step.steps[0] = { ...step.steps[0]!, text: 'Press nustatymus (**Settings**), then switch it off.' };
    const settings = (name: string, done: string) =>
      parsed({
        try: {
          step: 1,
          screen: 'settings',
          words: { pages: [{ id: 'main', title: 'Menu', rows: [{ id: 'settings', name, icon: 'settings' }] }] },
          tasks: [{ do: 'tap', target: 'settings', ask: `Press **${name}**.`, feedback: { right: 'Y', again: 'N', hint: 'H' } }],
          done: { text: done },
        },
      });
    const errors = (p: Practice) => issues(p, step).filter((i) => i.level === 'error');
    expect(errors(settings('Settings', 'Now for real: press **Settings**.'))).toEqual([]);
    expect(errors(settings('Nuostatos', 'Now for real: press **Nuostatos**.'))).toMatchObject([
      { where: 'practice › try › task 1 › ask', message: expect.stringMatching(/\*\*Nuostatos\*\* is not in the words of step 1/) },
      { where: 'practice › try › done' },
    ]);
    // The end text may name what the step says without bold ("save it as “My bank”").
    step.steps[0] = { ...step.steps[0]!, text: 'Save it as “My bank”. Press **Settings**.' };
    expect(errors(settings('Settings', 'Save it as **My bank**.'))).toEqual([]);
  });

  it("a bold name is the step's whole name: not a piece of it (lesson 20 in Lithuanian typed **vertėjas**, the step searches **Google vertėjas**)", () => {
    const step = lesson(2);
    step.steps[0] = { ...step.steps[0]!, text: 'Search the store.', tip: 'To find it, search for **Google vertėjas**.' };
    const typed = (ask: string, done = 'Now for real: search the store.') =>
      parsed(
        practice({}, { tasks: practice().try.tasks.map((t, i) => (i === 1 ? { ...t, ask } : t)), done: { text: done, show: 'page' } }),
      );
    const errors = (p: Practice) => issues(p, step).filter((i) => i.level === 'error');
    expect(errors(typed('Type **vertėjas**, then press Enter.'))).toMatchObject([
      {
        where: 'practice › try › task 2 › ask',
        message: expect.stringMatching(/\*\*vertėjas\*\* is not what step 1 names, \*\*Google vertėjas\*\*/),
      },
    ]);
    expect(errors(typed('Type **Google vertėjas**, then press Enter.'))).toEqual([]);
    // The end text too: it hands over to the real step.
    expect(errors(typed('Type **Google vertėjas**.', 'Now for real: search for **vertėjas**.'))).toMatchObject([
      { where: 'practice › try › done' },
    ]);
    // A web address is typed whole: the step's key names it, **Open chatgpt.com**.
    step.steps[0] = { ...lesson(2).steps[0]!, text: 'Press **Open chatgpt.com**.' };
    expect(errors(typed('Type **chatgpt.com**, then press Enter.', 'Now for real: press **Open chatgpt.com**.'))).toEqual([]);
  });

  it("the tasks press the parts in the order the step's text names them", () => {
    const step = lesson(2, { recipe: 'app-tour' });
    step.steps[0] = {
      ...step.steps[0]!,
      text: 'Press **Settings**. Switch off **Help improve**.',
      tip: 'Under **Help improve** is **Location**.',
    };
    const rows = [
      { id: 'settings', name: 'Settings', icon: 'settings' },
      { id: 'improve', name: 'Help improve', switch: true },
      { id: 'location', name: 'Location', switch: true },
    ];
    const pressing = (...targets: string[]) =>
      parsed({
        try: {
          step: 1,
          screen: 'settings',
          words: { pages: [{ id: 'main', title: 'Menu', rows }] },
          tasks: targets.map((target) => ({
            do: 'tap',
            target,
            ask: `Press **${rows.find((r) => r.id === target)!.name}**.`,
            feedback: { right: 'Y', again: 'N', hint: 'H' },
          })),
          done: { text: 'Now for real: press **Settings**.' },
        },
      });
    const errors = (p: Practice) => issues(p, step).filter((i) => i.level === 'error');
    expect(errors(pressing('settings', 'improve'))).toEqual([]);
    expect(errors(pressing('improve', 'settings'))).toMatchObject([
      { where: 'practice › try › task 2 › ask', message: expect.stringMatching(/presses \*\*Settings\*\* after \*\*Help improve\*\*/) },
    ]);
    // A part only the tip names (another case, in its own order) is not counted.
    expect(errors(pressing('settings', 'location', 'improve'))).toEqual([]);
  });

  it('a part its step names in bold is named in bold by the task that presses it (Lithuanian lesson 21 said "the settings with a gear")', () => {
    const step = lesson(2, { recipe: 'app-tour' });
    step.steps[0] = { ...step.steps[0]!, text: 'Press your name, then **Settings**. Switch off **Help improve**.' };
    const rows = [
      { id: 'name', name: 'Your name', icon: 'user' },
      { id: 'settings', name: 'Settings', icon: 'settings' },
      { id: 'improve', name: 'Help improve', switch: true },
    ];
    const asking = (...asks: [string, string][]) =>
      parsed({
        try: {
          step: 1,
          screen: 'settings',
          words: { pages: [{ id: 'main', title: 'Menu', rows }] },
          tasks: asks.map(([target, ask]) => ({ do: 'tap', target, ask, feedback: { right: 'Y', again: 'N', hint: 'H' } })),
          done: { text: 'Now for real: press **Settings**.' },
        },
      });
    const errors = (p: Practice) => issues(p, step).filter((i) => i.level === 'error');
    expect(
      errors(asking(['name', 'Press your name.'], ['settings', 'Press **Settings**.'], ['improve', 'Switch off **Help improve**.'])),
    ).toEqual([]);
    // The old Lithuanian lesson 21: the part described, not named as the step names it.
    expect(
      errors(
        asking(['name', 'Press your name.'], ['settings', 'Press the settings with a gear.'], ['improve', 'Switch off **Help improve**.']),
      ),
    ).toMatchObject([
      {
        where: 'practice › try › task 2 › ask',
        message: expect.stringMatching(/names \*\*Settings\*\* in bold, the task that presses it does not/),
      },
    ]);
  });

  it('the practice skips no press its step names (lesson 19 started on the menu behind your name and never pressed it)', () => {
    const step = lesson(2, { recipe: 'app-tour' });
    step.steps[0] = { ...step.steps[0]!, text: 'Press your name, then **Settings** and **Privacy**. Switch off **Help improve**.' };
    const settings = { id: 'settings', name: 'Settings', icon: 'settings' };
    const settingsPage = {
      id: 'settings-page',
      title: 'Settings',
      rows: [
        { id: 'privacy', name: 'Privacy', icon: 'lock' },
        { id: 'help', name: 'Help', icon: 'book-open' },
      ],
    };
    const privacyPage = { id: 'privacy-page', title: 'Privacy', rows: [{ id: 'improve', name: 'Help improve', switch: true }] };
    type Page = { id: string; title: string; rows: { id: string; name: string }[] };
    const pressing = (pages: Page[], ...targets: string[]) =>
      parsed({
        try: {
          step: 1,
          screen: 'settings',
          words: { pages },
          tasks: targets.map((target) => ({
            do: 'tap',
            target,
            show: pages.find((p) => p.rows.some((r) => r.id === target))?.id,
            // The step says "your name" in plain words, the task too; the rest by their bold names.
            ask: target === 'name' ? 'Press your name.' : `Press **${pages.flatMap((p) => p.rows).find((r) => r.id === target)!.name}**.`,
            feedback: { right: 'Y', again: 'N', hint: 'H' },
          })),
          done: { text: 'Now for real: press **Settings**.' },
        },
      });
    const errors = (p: Practice) => issues(p, step).filter((i) => i.level === 'error');
    // The old lesson 19: the screen opens on the page your name leads to, so that press is gone.
    const behindName = [{ id: 'profile', title: 'Your name', rows: [settings] }, settingsPage, privacyPage];
    expect(errors(pressing(behindName, 'settings', 'privacy', 'improve'))).toMatchObject([
      { where: 'practice › try › task 1 › ask', message: expect.stringMatching(/presses \*\*Your name\*\* before \*\*Settings\*\*/) },
    ]);
    // Fixed as lesson 19 is now: it starts on the menu and presses your name first.
    const menu = {
      id: 'menu',
      title: 'Menu',
      rows: [
        { id: 'new-chat', name: 'New chat' },
        { id: 'name', name: 'Your name', icon: 'user' },
      ],
    };
    const fromMenu = [menu, { id: 'profile', title: 'Your name', rows: [settings] }, settingsPage, privacyPage];
    expect(errors(pressing(fromMenu, 'name', 'settings', 'privacy', 'improve'))).toEqual([]);
    // A row the step presses in between, on the screen but never pressed: **Privacy** is skipped,
    // and the page it is on with it.
    expect(errors(pressing(fromMenu, 'name', 'settings', 'improve'))).toMatchObject([
      { where: 'practice › try › words › settings-page', message: expect.stringMatching(/shows the page "Settings"/) },
      { where: 'practice › try', message: expect.stringMatching(/presses \*\*Privacy\*\* before \*\*Help improve\*\*/) },
    ]);
    // The first or the last press gone, the others still in order: no press before or after it gives
    // it away. The first: the page it left is never on view.
    expect(errors(pressing(fromMenu, 'settings', 'privacy', 'improve'))).toMatchObject([
      { where: 'practice › try › words › menu', message: expect.stringMatching(/shows the page "Menu"/) },
    ]);
    // The last, a switch on a page that stays on view: the step's picture marks it (lesson 17 without
    // **Turn off**, lesson 19 without its second switch).
    const twoSwitches = { ...privacyPage, rows: [...privacyPage.rows, { id: 'location', name: 'Share location', switch: true }] };
    const withLocation = [menu, { id: 'profile', title: 'Your name', rows: [settings] }, settingsPage, twoSwitches];
    step.steps[0] = {
      ...step.steps[0]!,
      text: 'Press your name, then **Settings** and **Privacy**. Switch off **Help improve** and **Share location**.',
      image: { src: 'media/shared/x.svg', alt: 'A menu.', marked: ['Settings', 'Privacy', 'Help improve', 'Share location'] },
    };
    expect(errors(pressing(withLocation, 'name', 'settings', 'privacy', 'improve', 'location'))).toEqual([]);
    expect(errors(pressing(withLocation, 'name', 'settings', 'privacy', 'improve'))).toMatchObject([
      { where: 'practice › try', message: expect.stringMatching(/picture marks \*\*Share location\*\*.*no task presses it/) },
    ]);
    step.steps[0] = { ...step.steps[0]!, image: undefined };
    // A row's name as a plain word of the step's text is no press ("Need help?").
    step.steps[0] = {
      ...step.steps[0]!,
      text: 'Press your name, then **Settings**. Need help? Then **Privacy**. Switch off **Help improve**.',
    };
    expect(errors(pressing(fromMenu, 'name', 'settings', 'privacy', 'improve'))).toEqual([]);
    // A screen that starts on the page the step opens (meta.goWords) skips no press: "Open the settings".
    step.steps[0] = { ...step.steps[0]!, text: 'Open the settings and press **Privacy**. Switch off **Help improve**.' };
    const words = { address: ['address bar'], type: ['type'], go: ['open'], app: [], button: 'Open {address}' };
    const opened = pressing([settingsPage, privacyPage], 'privacy', 'improve');
    const found = checkLesson({ lang: 'en', folder: '01-x', lesson: step, body: '', practice: opened }, { ...ctx, openWords: () => words });
    expect(found.filter((i) => i.level === 'error' && /no task of the practice presses it/.test(i.message))).toEqual([]);
    // Without its go words, the same sentence reads as a press the practice skips.
    expect(errors(opened).filter((i) => /no task of the practice presses it/.test(i.message))).toMatchObject([
      { message: expect.stringMatching(/presses \*\*Settings\*\* before \*\*Privacy\*\*/) },
    ]);
  });

  it('in a stay-safe or app-tour lesson, a task does not press a key a later step teaches (adding an extension before reading its reviews)', () => {
    const step = lesson(2, { recipe: 'stay-safe' });
    step.steps[0] = { ...step.steps[0]!, text: 'Press the extension. Under its name you see who offers it.' };
    step.steps[1] = { ...step.steps[1]!, text: 'Press **Add to Chrome**, then read the list.' };
    const ask = (text: string) => parsed(practice({}, { tasks: practice().try.tasks.map((t, i) => (i === 2 ? { ...t, ask: text } : t)) }));
    const errors = (p: Practice) => issues(p, step).filter((i) => i.level === 'error');
    expect(errors(ask('Which one does Google offer? Press **Add to Chrome** next to it.'))).toMatchObject([
      { where: 'practice › try › task 3 › ask', message: expect.stringMatching(/\*\*Add to Chrome\*\* belongs to a later step/) },
    ]);
    expect(errors(ask('Which one does Google offer? Press that extension.'))).toEqual([]);
    // A how-to practises its one task from start to end: the later steps' keys are its own.
    const howTo = issues(ask('Which one does Google offer? Press **Add to Chrome** next to it.'), { ...step, recipe: 'how-to' });
    expect(howTo.filter((i) => i.level === 'error')).toEqual([]);
  });

  it('the screen is on a step the lesson has', () => {
    const found = issues(parsed(practice({}, { step: 3 })));
    expect(found.some((i) => i.level === 'error' && /step: 3/.test(i.message))).toBe(true);
  });

  it('the screen is on a do step: the learner acts there', () => {
    const steps = lesson().steps.map((step, i) => (i === 0 ? { ...step, kind: 'read' as const } : step));
    const found = issues(parsed(practice()), lesson(2, { steps }));
    expect(found.map((i) => `${i.level} ${i.message}`)).toContain(
      'error step: 1 is a read step: Try it goes on a do step, where the learner acts (docs/LESSONS.md#step-kinds)',
    );
  });

  it('no links: a practice screen never leads anywhere', () => {
    const found = issues(parsed(practice({}, { done: { text: 'See [this](https://example.com).', show: 'page' } })));
    expect(found.some((i) => i.level === 'error' && /no links/.test(i.message))).toBe(true);
  });

  it('two or three questions, the Test of the lesson pattern; fewer or more is a hint (rule pattern)', () => {
    const onCheck = (p: Practice) =>
      checkLesson({ lang: 'en', folder: '01-x', lesson: lesson(), body: '', practice: p }, ctx).filter(
        (i) => i.where === 'practice › check',
      );
    expect(onCheck(parsed(practice({ check: [practice().check[0]] })))).toMatchObject([
      { level: 'warning', rule: 'pattern', message: expect.stringMatching(/^1 question: the Test has 2 or 3/) },
    ]);
    expect(onCheck(parsed(practice()))).toEqual([]);
  });

  it('every answer of a question says why, the right ones too (decision 010)', () => {
    const q = practice().check[0]!;
    const without = (right: boolean) =>
      parsed(
        practice({
          check: [{ ...q, answers: q.answers.map((a) => (Boolean(a.right) === right ? { text: a.text, right: a.right } : a)) }, q],
        }),
      );
    for (const right of [true, false]) {
      const found = issues(without(right)).filter((i) => i.level === 'error');
      expect(found.map((i) => i.where)).toEqual([`practice › check › question 1 › answer ${right ? 1 : 2}`]);
      expect(found[0]!.message).toMatch(right ? /why it is right/ : /why it is not/);
    }
    expect(issues(parsed(practice())).filter((i) => i.level === 'error')).toEqual([]);
  });

  it('an ad or a look-alike of the target on view needs wrong: words of its own; found by structure', () => {
    const tasks = practice().try.tasks;
    const noWrong = parsed(practice({}, { tasks: [tasks[0], tasks[1], { ...tasks[2], wrong: undefined }] }));
    expect(traps(noWrong.try!, 2)).toEqual([{ id: 'ad', why: 'ad' }]);
    expect(issues(noWrong).filter((i) => i.level === 'error')).toMatchObject([{ where: 'practice › try › task 3 › wrong' }]);
    // An ad that is not on view (the home page shows no results) asks for nothing.
    expect(traps(noWrong.try!, 0)).toEqual([]);
    // A look-alike: an app with the target's icon. Another icon, or the target itself, is no trap.
    const store = (wrong?: Record<string, string>) =>
      parsed({
        try: {
          step: 1,
          screen: 'phone-home',
          words: {
            apps: [
              { id: 'real', name: 'Translate', icon: 'languages' },
              { id: 'copy', name: 'Translator Pro', icon: 'languages' },
              { id: 'cam', name: 'Camera', icon: 'camera' },
            ],
          },
          tasks: [
            {
              do: 'tap',
              target: 'real',
              show: 'home',
              ...(wrong ? { wrong } : {}),
              ask: 'Open it.',
              feedback: { right: 'Y', again: 'N', hint: 'H' },
            },
          ],
          done: { text: 'Done.' },
        },
        check: practice().check,
      });
    expect(traps(store().try!, 0)).toEqual([{ id: 'copy', why: 'look-alike' }]);
    expect(
      issues(store())
        .filter((i) => i.level === 'error')
        .map((i) => i.message),
    ).toEqual([expect.stringMatching(/"copy" is on view and looks like the target/)]);
    expect(issues(store({ copy: 'Look at its maker.' })).filter((i) => i.level === 'error')).toEqual([]);
  });

  it('a question picture never shows the verdict: a green tick or a red cross badge is an error', () => {
    const withImage = (svg: string) => {
      const q = practice().check[0]!;
      const p = parsed(practice({ check: [{ ...q, image: { src: 'media/shared/q.svg', alt: 'A list' } }, practice().check[1]] }));
      return checkLesson(
        { lang: 'en', folder: '01-x', lesson: lesson(), body: '', practice: p },
        { ...ctx, read: (path) => (path === 'media/shared/q.svg' ? svg : ctx.read(path)) },
      ).filter((i) => i.rule === 'practice' && i.level === 'error');
    };
    const tick = '<circle cx="9" cy="9" r="30" fill="#218358" stroke="#21201c"/><path d="M1 2l3 3" stroke="#fdfdfc"/>';
    const cross = '<circle cx="9" cy="9" r="30" class="f-red" fill="#ce2c31"/>\n<path d="M1 2l3 3" class="s-mark" stroke="#fdfdfc"/>';
    expect(withImage(`<svg>${tick}</svg>`)).toMatchObject([{ where: 'practice › check › question 1 › image' }]);
    expect(withImage(`<svg>${cross}</svg>`)).toMatchObject([{ where: 'practice › check › question 1 › image' }]);
    // Numbers, rings, and a green dot without a sign (a stone, a call key) are fine.
    const fine =
      '<circle cx="9" cy="9" r="30" fill="#ffc53d"/><text>1</text><circle r="14" fill="#218358"/><circle r="46" fill="#ce2c31"/><g><path stroke="#fdfdfc"/></g>';
    expect(withImage(`<svg>${fine}</svg>`)).toEqual([]);
  });

  it('every lesson has questions: none is a warning that names the lesson, a reminder in a draft', () => {
    const none = parsed({ try: practice().try });
    const warn = (p: Practice | undefined, l = lesson()) =>
      checkLesson({ lang: 'en', folder: '01-x', lesson: l, body: '', practice: p }, ctx).filter(
        (i) => i.rule === 'practice' && i.where === 'practice › check',
      );
    expect(warn(none)).toMatchObject([{ level: 'warning', message: expect.stringMatching(/^01-x has no Check yourself questions:/) }]);
    expect(warn(undefined)).toMatchObject([{ level: 'warning' }]);
    expect(warn(none, lesson(2, { draft: true }))).toMatchObject([
      { level: 'warning', message: expect.stringMatching(/before draft: true goes/) },
    ]);
    expect(warn(parsed(practice()))).toEqual([]);
  });

  it('a question may go without a picture; a lesson whose questions all do is one hint', () => {
    const hints = (p: Practice) => issues(p).filter((i) => i.level === 'warning' && /no question has a picture/.test(i.message));
    expect(hints(parsed(practice()))).toHaveLength(1);
    const q = practice().check;
    expect(hints(parsed(practice({ check: [{ ...q[0], image: { src: 'media/shared/q.svg', alt: 'A list' } }, q[1]] })))).toEqual([]);
  });

  it('questions without a Try it: valid, checked and shown like any', () => {
    const only = { check: practice().check };
    expect(ok(only)).toBe(true);
    expect(issues(parsed(only)).filter((i) => i.level === 'error')).toEqual([]);
    expect(practiceShape(parsed(only))).toBe('question 1: no picture, right other; question 2: no picture, right other');
  });

  it('a variant is checked like a task: plain words, no links, its own words for an ad on view', () => {
    const variant = (patch: Record<string, unknown>) =>
      parsed(
        practice(
          {},
          {
            tasks: practice().try.tasks.map((x, i) =>
              i === 2
                ? {
                    ...x,
                    variant: {
                      target: 'veg',
                      wrong: { ad: 'An ad.' },
                      ask: 'Open it.',
                      feedback: { right: 'Y.', again: 'N.', hint: 'H.' },
                      ...patch,
                    },
                  }
                : x,
            ),
          },
        ),
      );
    expect(onTry(variant({})).filter((i) => i.level === 'error')).toEqual([]);
    expect(onTry(variant({ ask: 'Open [it](https://example.com).' }))).toMatchObject([
      { level: 'error', where: 'practice › try › task 3 › variant › ask', message: expect.stringMatching(/no links/) },
    ]);
    expect(onTry(variant({ wrong: undefined }))).toMatchObject([
      {
        level: 'error',
        where: 'practice › try › task 3 › variant › wrong',
        message: expect.stringMatching(/"ad" is on view and marked as an ad/),
      },
    ]);
    // Its own words: the ones it changes are checked, where they are.
    const results = [
      { id: 'veg', title: 'Soup', address: 'recipes.example' },
      { id: 'ad', title: 'See [pots](https://example.com)', address: 'shop.example', ad: 'Sponsored' },
    ];
    expect(onTry(variant({ words: { results } }))).toMatchObject([
      { level: 'error', where: 'practice › try › task 3 › variant › words › ad › title', message: expect.stringMatching(/no links/) },
    ]);
  });

  it('the first task is not typing (recognise or press first, type later): a hint, never an error', () => {
    const [press, type, open] = practice().try.tasks;
    const first = onTry(parsed(practice({}, { tasks: [{ ...type, show: 'home' }, press, open] })));
    expect(first).toMatchObject([
      { level: 'warning', where: 'practice › try › task 1', message: expect.stringMatching(/first task asks to type/) },
    ]);
    expect(onTry(parsed(practice())).filter((i) => /first task/.test(i.message))).toEqual([]);
  });

  it('own: one or two short sentences, no links, inside the letter budget of a step', () => {
    const own = (text: string, budget?: number) =>
      checkLesson(
        { lang: 'en', folder: '01-x', lesson: lesson(), body: '', practice: parsed(practice({ own: text })) },
        { ...ctx, textBudget: () => (budget ? { letters: budget, strict: true } : undefined) },
      ).filter((i) => i.where === 'practice › own' && i.rule !== 'pattern');
    expect(own('Find a recipe for a dish you like. Skip the ads.', 220)).toEqual([]);
    expect(own('Find [a recipe](https://example.com).')).toMatchObject([{ level: 'error', message: expect.stringMatching(/no links/) }]);
    expect(own('Find a recipe. Skip the ads. Then cook it. Then eat it.')).toMatchObject([
      { level: 'warning', message: expect.stringMatching(/4 sentences/) },
    ]);
    expect(own('Find a recipe for a dish you like and skip every ad on the way.', 30)).toMatchObject([
      { level: 'error', rule: 'text-budget', message: expect.stringMatching(/over the 30/) },
    ]);
  });

  it('every language has the same screen, ids, tasks and answers; only the words differ', () => {
    const en = parsed(practice());
    const lt = parsed(practice({}, { done: { text: 'Atlikta.', show: 'page' } }));
    expect(practiceShape(lt)).toBe(practiceShape(en));
    const more = parsed(practice({}, { tasks: [...practice().try.tasks, practice().try.tasks[0]] }));
    expect(practiceShape(more)).not.toBe(practiceShape(en));
    const across = (a: Practice | undefined, b: Practice | undefined) =>
      checkAcrossLanguages([
        { lang: 'en', lesson: lesson(), practice: a },
        { lang: 'lt', lesson: lesson(), practice: b },
      ]).filter((i) => /practice/.test(i.message));
    expect(across(en, lt)).toEqual([]);
    expect(across(en, more).length).toBe(1);
    expect(across(en, undefined).length).toBe(1);
    // own: and variant: are the same in every language too: there or not, and the same ids.
    expect(across(en, parsed(practice({ own: 'Find another recipe.' }))).length).toBe(1);
    expect(across(parsed(practice({ own: 'Find one.' })), parsed(practice({ own: 'Raskite kitą.' })))).toEqual([]);
    const withVariant = (target: string, ask: string) =>
      parsed(
        practice(
          {},
          {
            tasks: practice().try.tasks.map((x, i) =>
              i === 2 ? { ...x, variant: { target, wrong: { ad: 'An ad.' }, ask, feedback: { right: 'Y.', again: 'N.', hint: 'H.' } } } : x,
            ),
          },
        ),
      );
    expect(across(withVariant('veg', 'Open it.'), withVariant('veg', 'Atidarykite.'))).toEqual([]);
    expect(across(en, withVariant('veg', 'Open it.')).length).toBe(1);
  });
});

describe('"Check yourself": the answers in a mixed order', () => {
  /** Every published lesson's questions, per language: lesson id, question number, answers as written. */
  const published = (lang: string) =>
    lessonIds(lang)
      .filter((id) => existsSync(practiceFile(lang, id)) && readLesson(lang, id).data.status === 'published')
      .flatMap((id) =>
        ((parsed(parse(readFileSync(practiceFile(lang, id), 'utf8'))).check ?? []) as Practice['check'] & object).map((q, i) => ({
          id,
          n: i + 1,
          answers: q.answers,
        })),
      );
  const langs = contentLangs();

  it('is worked out from the lesson id and the question number: the same in every language', () => {
    const where = (lang: string) =>
      new Map(
        published(lang).map((q) => [
          `${q.id} ${q.n}`,
          mixedAnswers(q.id, q.n, q.answers)
            .map((a) => (a.right ? 'right' : 'other'))
            .join(' '),
        ]),
      );
    // Each question that two languages publish (a fork's copied lessons stay drafts until translated).
    const [first, ...others] = langs.filter((lang) => published(lang).length);
    const base = where(first ?? '');
    let compared = 0;
    for (const lang of others) {
      for (const [q, order] of where(lang)) {
        if (!base.has(q)) continue;
        expect(order, `${lang} ${q}`).toBe(base.get(q));
        compared++;
      }
    }
    if (others.length) expect(compared).toBeGreaterThan(0);
    // A page in another language shows the same keys in the same places, whatever their words.
    expect(mixedAnswers('05-first-ai-question', 2, ['a', 'b', 'c'])).toEqual(
      mixedAnswers('05-first-ai-question', 2, ['A', 'B', 'C']).map((x) => x.toLowerCase()),
    );
  });

  it('is the same on every run and build: no chance in it', () => {
    for (const q of published('en')) expect(answerOrder(q.id, q.n, q.answers.length)).toEqual(answerOrder(q.id, q.n, q.answers.length));
    // Pinned: a change to the function changes every page, so it shows here first.
    expect(answerOrder('23-type-text', 2, 3)).toEqual([1, 2, 0]);
    for (const count of [2, 3, 4]) expect([...answerOrder('01-email', 1, count)].sort()).toEqual([...Array(count).keys()]);
  });

  it('over every published question the right answer is first at most 6 times in 10, and every place has one', () => {
    // A language with enough questions to count (this site's have 75; a fork's copied lessons are
    // drafts until translated, and three questions say nothing about a spread).
    const counted = langs.filter((lang) => published(lang).length >= 20);
    expect(counted.length).toBeGreaterThan(0);
    for (const lang of counted) {
      const places = published(lang).map((q) => mixedAnswers(q.id, q.n, q.answers).findIndex((a) => a.right));
      expect(places.filter((p) => p === 0).length / places.length, lang).toBeLessThanOrEqual(0.6);
      const most = Math.max(...published(lang).map((q) => q.answers.length));
      for (let place = 0; place < most; place++) expect(places, `${lang}: place ${place + 1}`).toContain(place);
    }
  });

  it('a question with two answers mixes too: across questions, either may come first', () => {
    const orders = new Set(Array.from({ length: 12 }, (_, i) => answerOrder(`${String(i).padStart(2, '0')}-x`, 1, 2).join()));
    expect(orders).toEqual(new Set(['0,1', '1,0']));
    // And on this site's own two-answer questions (each language publishes the same ones).
    const two = langs.flatMap(published).filter((q) => q.answers.length === 2);
    // Counted per question, not per language copy: four questions say little about a spread.
    if (new Set(two.map((q) => `${q.id} ${q.n}`)).size >= 6) expect(new Set(two.map((q) => answerOrder(q.id, q.n, 2).join())).size).toBe(2);
  });
});

describe('words for the translator', () => {
  it('practiceText lists the words and leaves out ids, states, steps and pictures', () => {
    const words = practiceText(practice());
    expect(words).toContain('Press the search box.');
    expect(words).toContain('Sponsored');
    expect(words).toContain('An ad.');
    for (const id of ['search', 'search-box', 'tap', 'home', 'results', 'veg']) expect(words, id).not.toContain(id);
  });
});

describe('practice.yaml files', () => {
  const files = contentLangs().flatMap((lang) =>
    lessonIds(lang)
      .map((id) => ({ lang, id, path: practiceFile(lang, id) }))
      .filter((f) => existsSync(f.path)),
  );

  it('there is at least one, and each is valid', () => {
    expect(files.length).toBeGreaterThan(0);
    for (const f of files) expect(problems(parse(readFileSync(f.path, 'utf8'))), f.path).toEqual([]);
  });

  it('a reply never says a person got what was sent: the screen is a copy (lessons 23 and 24 said "Ana can see it")', () => {
    // What the site says under every practice: nothing done there leaves the page. A reply may say
    // what would happen in a real chat, never that it happened.
    const real: Record<string, { says: RegExp; would: RegExp }> = {
      en: { says: /\b(?:can see|sees|saw|got|gets|received|has read)\b/i, would: /\b(?:real|would)\b/i },
      lt: { says: /(?<!\p{L})(?:mato|matė|gavo|gauna|perskaitė)(?!\p{L})/iu, would: /tikr|\p{L}+tų(?!\p{L})/iu },
    };
    for (const f of files.filter((g) => real[g.lang])) {
      const { says, would } = real[f.lang]!;
      type Task = { feedback?: { right?: string }; variant?: Task };
      const practice = parse(readFileSync(f.path, 'utf8')) as { try?: { tasks?: Task[]; done?: { text?: string } } };
      const tasks = (practice.try?.tasks ?? []).flatMap((t) => [t, ...(t.variant ? [t.variant] : [])]);
      const replies = [...tasks.map((t) => t.feedback?.right ?? ''), practice.try?.done?.text ?? ''];
      for (const reply of replies) if (says.test(reply)) expect(reply, f.path).toMatch(would);
    }
  });

  it('every language has the same lessons with practice', () => {
    const by = (lang: string) => files.filter((f) => f.lang === lang).map((f) => f.id);
    for (const lang of contentLangs()) expect(by(lang), lang).toEqual(by('en'));
  });

  describe('the test lessons with practice', () => {
    // tests/fixtures/practice/: added only to the scratch copy npm run devices-e2e builds.
    const fixtures = 'tests/fixtures/practice';
    const all = readdirSync(fixtures).flatMap((lang) => readdirSync(join(fixtures, lang, 'lessons')).map((id) => ({ lang, id })));

    it('cover the screens no real lesson uses, and are valid', () => {
      const screens = new Set<string>();
      for (const { lang, id } of all) {
        const data = parse(readFileSync(join(fixtures, lang, 'lessons', id, 'practice.yaml'), 'utf8'));
        expect(problems(data), `${lang}/${id}`).toEqual([]);
        screens.add(data.try.screen);
      }
      // A lesson may hold a list of Try its (one per device's step): every one counts.
      const real = new Set(
        files.flatMap((f) => [parse(readFileSync(f.path, 'utf8')).try ?? []].flat().map((t: { screen: string }) => t.screen)),
      );
      // Every screen is tried in a browser: by a real lesson (tests/e2e/practice.spec.ts) or a test lesson.
      for (const screen of SCREENS) expect(real.has(screen) || screens.has(screen), screen).toBe(true);
    });

    it('are not lessons of the site', () => {
      for (const { id } of all) for (const lang of contentLangs()) expect(existsSync(join('content', lang, 'lessons', id))).toBe(false);
    });
  });
});

describe('typed answers and the word joiner (src/lib/hyphens.ts)', () => {
  // Answers pass through fill(), which keeps "Wi-Fi" whole with an invisible U+2060: it is never part of the answer.
  const joined = (text: string) => text.replaceAll('-', '-\u2060');
  it('judges a hyphenated word as if the joiner were not there', () => {
    expect(normalise(joined('Wi-Fi'))).toBe(normalise('Wi-Fi'));
    expect(judge('Wi-Fi', [joined('Wi-Fi')], { typos: true })).toBe('right');
    expect(judge('Wi-Fo', [joined('Wi-Fi')], { typos: false })).not.toBe('right');
  });
  it('keeps the exact-site rule for a hyphenated address', () => {
    expect(siteOf(joined('siuntos-lt.example'))).toBe('siuntos-lt.example');
    expect(judge('siuntos-lt.example', [joined('siuntos-lt.example')])).toBe('right');
    expect(judge('siuntos-lt.exampel', [joined('siuntos-lt.example')], { typos: true })).not.toBe('right');
  });
});
