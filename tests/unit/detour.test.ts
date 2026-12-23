import { describe, expect, it } from 'vitest';
import { wayBackLines } from '../../src/lib/come-back';
import { practiceSchema, screenStates, partsInState } from '../../src/lib/practice';
import { parseDetour, platformOf } from '../../src/scripts/detour';

describe('a detour to a lesson and back', () => {
  const from = { lesson: '28-ask-ai-screen', to: '/lessons/26-buy-cinema-ticket/5/', step: '5', title: 'Buy a ticket' };

  it('reads back what it kept, and nothing that leads to another website or is not whole', () => {
    expect(parseDetour(JSON.stringify(from))).toEqual(from);
    for (const to of ['//evil.example/', '/\\evil.example', 'https://evil.example/', 'javascript:alert(1)', '', 5]) {
      expect(parseDetour(JSON.stringify({ ...from, to })), String(to)).toBeUndefined();
    }
    for (const text of [null, '', '{', '[]', 'null', JSON.stringify({ to: from.to })]) expect(parseDetour(text)).toBeUndefined();
  });

  it('knows the device from the name the browser gives itself', () => {
    expect(platformOf('Mozilla/5.0 (Linux; Android 15; Pixel 9) Chrome/140 Mobile')).toBe('android');
    expect(platformOf('Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X)')).toBe('iphone');
    expect(platformOf('Mozilla/5.0 (Windows NT 10.0; Win64; x64)')).toBe('windows');
    expect(platformOf('Mozilla/5.0 (X11; CrOS x86_64 16093)')).toBe('chromebook');
    expect(platformOf('Mozilla/5.0 (X11; Linux x86_64)')).toBeUndefined();
  });
});

describe('tabOf: a step in the tab an earlier key opened', () => {
  const image = { src: 'media/shared/tickets/pay.svg' };
  const steps = [
    { kind: 'do', text: 'a', image, open: { url: 'https://cinema.test', name: 'Cinema' } },
    { kind: 'do', text: 'b', image, open: { url: 'https://chatgpt.com', name: 'ChatGPT' } },
    { kind: 'do', text: 'c', image },
    { kind: 'do', text: 'd', image, tabOf: 1 },
    { kind: 'do', text: 'e', image },
  ];
  it('names that tab from there on', () => {
    expect(wayBackLines(steps).map((l) => l?.site)).toEqual([undefined, undefined, 'ChatGPT', 'Cinema', 'Cinema']);
    // On one device's steps, the number is still the step's own in the whole lesson.
    expect(wayBackLines(steps.slice(1), false, steps).map((l) => l?.site)).toEqual([undefined, 'ChatGPT', 'Cinema', 'Cinema']);
  });
});

describe('the ask-ai screen', () => {
  const feedback = { right: 'R', again: 'A', hint: 'H' };
  const page = {
    id: 'films',
    title: 'T',
    films: [{ title: 'F', icon: 'film', times: [{ id: 'one', text: '18:30' }] }],
    ask: 'What?',
    answer: 'That.',
  };
  const words = { site: 'S', address: 'cinema.example', shot: 'Shot', back: 'Back', chat: 'Chat', note: 'An example.', pages: [page] };
  const practice = (over: object = {}, task: object = {}) =>
    practiceSchema.safeParse({
      try: {
        step: 1,
        screen: 'ask-ai',
        words: { ...words, ...over },
        tasks: [{ do: 'tap', target: 'shot', ask: 'Q', feedback, ...task }],
        done: { text: 'D' },
      },
    });

  it('has the question and the answer of each page that asks as states', () => {
    const t = practice().data!.try!;
    expect(screenStates(t)).toEqual(['films', 'films-ask', 'films-answer']);
    expect(['films', 'films-ask', 'films-answer'].map((s) => partsInState(t, s))).toEqual([['one', 'shot'], ['send'], ['site']]);
  });

  it('refuses a chat that does not say its answers are written in advance, and half a question', () => {
    expect(practice({ note: undefined }).success).toBe(false);
    expect(practice({ pages: [{ ...page, answer: undefined }] }).success).toBe(false);
    expect(practice({}, { target: 'send' }).success).toBe(false); // not on view on the site's page
  });
});
