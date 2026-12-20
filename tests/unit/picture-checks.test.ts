/**
 * Rules mark-on and switch-state (src/lib/picture-checks.ts), and the hint for a lesson about another
 * company's app without reviewed:. Each test fails on the content the rule was made for.
 */
import { describe, expect, it } from 'vitest';
import {
  aboutOtherApps,
  boldControls,
  checkPicture,
  offWordsOf,
  playerKeysOf,
  switchesIn,
  switchesOff,
} from '../../src/lib/picture-checks';
import { type Step, stepSchema } from '../../src/lib/schema';

const step = (patch: Record<string, unknown>): Step =>
  stepSchema.parse({
    title: 'A step',
    kind: 'do',
    text: 'Press **Next**.',
    image: { src: 'media/en/01-x/1.webp', alt: 'A page.' },
    ...patch,
  });

const found = (s: Step, more: Partial<Parameters<typeof checkPicture>[0]> = {}) => {
  const issues: string[] = [];
  checkPicture(
    { step: s, at: 'step 1', cookieKeys: ['Reject all'], offWords: ['switch off', 'išjunk*'], ...more },
    (level, rule, _w, message) => issues.push(`${level} ${rule}: ${message}`),
  );
  return issues;
};

// The generator's switch: a dark pill, the knob right (on) or a light pill, the knob left (off).
const ON = '<rect x="850" y="209" width="96" height="52" rx="26" fill="#21201c"/><circle cx="920" cy="235" r="19" fill="#fdfdfc"/>';
const OFF = '<rect x="850" y="209" width="96" height="52" rx="26" fill="#dad9d6"/><circle cx="876" cy="235" r="19" fill="#fdfdfc"/>';
const RING = '<rect x="826" y="185" width="144" height="100" rx="50" fill="none" stroke="#ffc53d" stroke-width="26"/>';
const svg = (...parts: string[]) => `<svg xmlns="http://www.w3.org/2000/svg">${parts.join('')}</svg>`;

describe('rule mark-on: the picture of a step to do marks the control its text names', () => {
  it('asks what the marks are on, in the words the text gives in bold', () => {
    expect(found(step({}))).toEqual([expect.stringMatching(/^(warning|error) mark-on: say what the picture's marks are on/)]);
    expect(found(step({ image: { src: 'media/en/01-x/1.webp', alt: 'A page.', marked: ['Next'] } }))).toEqual([]);
    expect(found(step({ image: { src: 'media/en/01-x/1.webp', alt: 'A page.', marked: ['„Next“'] } }))).toEqual([]);
  });
  it('fails when the picture marks another control than the text names (review 2026-12-20, finding 6)', () => {
    const s = step({
      text: 'Press **2-Step Verification**.',
      image: { src: 'media/shared/safety/two-step-page.svg', alt: 'A padlock and a phone.', marked: ['Password'] },
    });
    expect(found(s)).toEqual([expect.stringMatching(/^error mark-on: marked: "Password" is no name the text/)]);
  });
  it('takes the look the text gives an icon without a word, never a word the text lacks (lessons 18 and 19, step 4)', () => {
    const s = (marked: string[]) =>
      step({
        text: 'Press the button with sound waves and speak. To stop, press **Stop**.',
        image: { src: 'media/shared/claude/voice.svg', alt: 'The page.', marked },
      });
    expect(found(s(['sound waves']))).toEqual([]);
    expect(found(s(['microphone']))).toEqual([expect.stringMatching(/^error mark-on: marked: "microphone"/)]);
    expect(found(s(['Stop', 'sound waves']))).toEqual([]);
  });
  it("leaves out the clip player's own keys, which sit under the clip, never in its poster (lesson 0, step 5)", () => {
    expect(playerKeysOf({ player: { play: 'Play', replay: 'Show me again' } })).toEqual(['Play', 'Show me again']);
    expect(
      boldControls('Press **Play**. Press **Show me again**.', playerKeysOf({ player: { play: 'Play', replay: 'Show me again' } })),
    ).toEqual([]);
  });
  it('fails on a screenshot without a mark in capture/picture-marks.json', () => {
    const s = step({ image: { src: 'media/en/01-x/1.webp', alt: 'A page.', marked: ['Next'] } });
    expect(found(s, { marks: 0 })).toEqual([expect.stringMatching(/^error mark-on: the text names \*\*Next\*\*, but public\/media/)]);
    expect(found(s, { marks: 2 })).toEqual([]);
  });
  it("leaves out the Open key, a cookie window's key, words to type, steps to read and steps without a picture", () => {
    expect(boldControls('Press **Open gmail.com**, then **Reject all**. Type **What is AI?**', ['Reject all'])).toEqual(['Open gmail.com']);
    const keyOnly = step({ open: 'https://gmail.com', text: 'Press **Open gmail.com**. A window? Press **Reject all**.' });
    expect(found(keyOnly, { keyAddress: 'gmail.com' })).toEqual([]);
    expect(found(step({ kind: 'read' }))).toEqual([]);
    expect(found(step({ image: undefined }))).toEqual([]);
  });
});

describe('rule switch-state: a switch to switch off is drawn as the learner finds it, on', () => {
  it("reads the generator's switches and whether a ring is around them", () => {
    expect(switchesIn(svg(ON, RING))).toMatchObject([{ on: true, marked: true }]);
    expect(switchesIn(svg(OFF))).toMatchObject([{ on: false, marked: false }]);
  });
  it('fails when the marked switch is drawn already off (review of round 2: lessons 15 and 21)', () => {
    const s = step({
      text: 'Switch off **Improve the model for everyone**.',
      image: { src: 'media/shared/x.svg', alt: 'Settings.', marked: ['Improve the model for everyone'] },
    });
    expect(found(s, { drawing: svg(OFF, RING) })).toEqual([
      expect.stringMatching(/^error switch-state: the text says to switch it off, but/),
    ]);
    expect(found(s, { drawing: svg(ON, RING) })).toEqual([]);
    expect(found(step({ ...s, text: 'Look at **Improve the model for everyone**.' }), { drawing: svg(OFF, RING) })).toEqual([]);
  });
  it('finds the words that switch something off, stems too, never inside a button name', () => {
    expect(switchesOff('Nustatymuose išjunkite jungiklį.', offWordsOf({ offWords: 'išjunk*, nuimkite varnel*' }))).toBe(true);
    expect(switchesOff('Then switch off the training.', ['switch off'])).toBe(true);
    expect(switchesOff('Press **Switch off**.', ['switch off'])).toBe(false);
    expect(offWordsOf({})).toEqual([]);
  });
});

describe("reviewed: a lesson about another company's app says when its words were checked", () => {
  it("is one with that company's screen, or with an Open key whose step presses that site's controls", () => {
    const app = { src: 'media/shared/chatgpt/open.svg', alt: 'ChatGPT.' };
    expect(aboutOtherApps({ steps: [step({ image: app })] })).toBe(true);
    expect(
      aboutOtherApps({
        steps: [step({ image: { src: 'third-party/en/01-x/1.webp', alt: 'Gmail.', credit: 'Gmail is a trademark of Google LLC.' } })],
      }),
    ).toBe(true);
    expect(
      aboutOtherApps({
        steps: [
          step({
            open: 'https://myaccount.google.com/security',
            text: 'Press **Open myaccount.google.com**, then **2-Step Verification**.',
          }),
        ],
      }),
    ).toBe(true);
    expect(aboutOtherApps({ steps: [step({ open: 'https://www.wikipedia.org', text: 'The **Open wikipedia.org** key opens it.' })] })).toBe(
      false,
    );
    expect(aboutOtherApps({ steps: [step({ image: { src: 'media/shared/safety/x.svg', alt: 'A password.' } })] })).toBe(false);
  });
});
