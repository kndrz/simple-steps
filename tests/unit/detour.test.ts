import { describe, expect, it } from 'vitest';
import { wayBackLines } from '../../src/lib/come-back';
import { practiceSchema, screenStates, partsInState } from '../../src/lib/practice';
import { cameBack, checkFragment, detoursOn, markBack, parseDetour, parseDetours, platformOf, pushDetour } from '../../src/scripts/detour';

describe('a detour to a lesson and back', () => {
  const from = { lesson: '28-ask-ai-screen', to: '/lessons/26-buy-cinema-ticket/5/', step: '5', title: 'Buy a ticket' };

  it('reads back what it kept, and nothing that leads to another website or is not whole', () => {
    expect(parseDetour(JSON.stringify(from))).toEqual(from);
    for (const to of ['//evil.example/', '/\\evil.example', 'https://evil.example/', 'javascript:alert(1)', '', 5]) {
      expect(parseDetour(JSON.stringify({ ...from, to })), String(to)).toBeUndefined();
    }
    for (const text of [null, '', '{', '[]', 'null', JSON.stringify({ to: from.to })]) expect(parseDetour(text)).toBeUndefined();
  });

  it('keeps only the test navigation on return and still ends the detour by pathname', () => {
    const to = '/lessons/129-example/check/';
    for (const hash of ['#from=lesson&device=iphone', '#from=progress']) {
      const fragment = checkFragment(to, `${hash}&extra=ignored`);
      const list = parseDetours(JSON.stringify([{ ...from, to, fragment, help: true }]));
      expect(list[0]?.fragment).toBe(hash);
      expect(cameBack(markBack(list), to)).toBe('help');
      expect(detoursOn(markBack(list), to, '129-example')).toEqual([]);
    }
    expect(checkFragment(to, '#from=outside&device=unknown')).toBe('');
    expect(checkFragment(from.to, '#from=lesson')).toBe('');
  });

  it('keeps a detour taken on a detour, and never loses the first way back', () => {
    const first = { lesson: '31-take-screenshot', to: '/lessons/12-ask-ai/3/', step: '3', title: 'Ask' };
    const second = { lesson: '40-other', to: '/lessons/31-take-screenshot/android/2/', step: '2', title: 'See it' };
    // What older pages kept (one detour) reads as a list of one; a list with a broken entry as none.
    expect(parseDetours(JSON.stringify(first))).toEqual([first]);
    expect(parseDetours(JSON.stringify([first, second]))).toEqual([first, second]);
    expect(parseDetours(JSON.stringify([first, { ...second, to: '//evil.example/' }]))).toEqual([]);
    expect(parseDetours('nonsense')).toEqual([]);
    const both = pushDetour([first], second);
    expect(both).toEqual([first, second]);
    // Leaving the same step again starts over from there.
    expect(pushDetour(both, { ...first, step: '3' })).toEqual([first]);
    // In the second lesson both are kept; back on the step the second left, the first goes on.
    expect(detoursOn(both, '/lessons/40-other/1/', '40-other')).toEqual(both);
    // Back on the step by its key back: that detour is over. By the browser's Back: it stays, so
    // Forward finds the key back again.
    expect(detoursOn(markBack(both), second.to, '31-take-screenshot')).toEqual([first]);
    expect(detoursOn(both, second.to, '31-take-screenshot')).toEqual(both);
    expect(detoursOn([first], '/lessons/31-take-screenshot/android/5/', '31-take-screenshot')).toEqual([first]);
    expect(detoursOn(markBack([first]), first.to, '12-ask-ai')).toEqual([]);
    expect(detoursOn([first], first.to, '12-ask-ai')).toEqual([first]);
    expect(parseDetours(JSON.stringify(markBack([first])))).toEqual([{ ...first, back: true }]);
    expect(parseDetours(JSON.stringify([{ ...first, back: 'yes' }]))).toEqual([]);
    // Left from "Stuck?": kept as such, and only as true.
    expect(parseDetours(JSON.stringify([{ ...first, help: true }]))).toEqual([{ ...first, help: true }]);
    expect(parseDetours(JSON.stringify([{ ...first, help: 'yes' }]))).toEqual([]);
    // Carried on in the lesson the step is in (its next step): that detour is over.
    expect(detoursOn([first], first.to.replace(/\d+\/$/, '9/'), '12-ask-ai')).toEqual([]);
    // Only a step number and a short title become the key's words.
    expect(parseDetours(JSON.stringify([{ ...first, step: '2. Call +000 now' }]))).toEqual([]);
    expect(parseDetours(JSON.stringify([{ ...first, title: 'x'.repeat(121) }]))).toEqual([]);
    // Gone on to another lesson: every detour is over.
    expect(detoursOn(both, '/lessons/01-email/', '01-email')).toEqual([]);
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

describe('back on the step a detour left', () => {
  const left = { lesson: '31-take-screenshot', to: '/lessons/12-scam-check/android/4/', step: '3', title: 'Ar tai sukčiai?' };
  it('says so only when the learner came by the key back', () => {
    expect(cameBack(markBack([left]), left.to)).toBe('step');
    expect(cameBack([left], left.to)).toBeUndefined();
  });
  it('back from "Stuck?", says to take the screenshot and ask again, not "use what you learnt"', () => {
    expect(cameBack(markBack([{ ...left, help: true }]), left.to)).toBe('help');
    expect(cameBack([{ ...left, help: true }], left.to)).toBeUndefined();
  });
  it('says nothing on any other page', () => {
    expect(cameBack(markBack([left]), '/lessons/12-scam-check/android/2/')).toBeUndefined();
    expect(cameBack([], left.to)).toBeUndefined();
  });
});
