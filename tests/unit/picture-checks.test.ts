/**
 * Rules mark-on and switch-state (src/lib/picture-checks.ts), and the hint for a lesson about another
 * company's app without reviewed:. Each test fails on the content the rule was made for.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  aboutOtherApps,
  boldControls,
  checkPicture,
  offWordsOf,
  platformNamesOf,
  playerKeysOf,
  stepKeysOf,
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
    expect(found(s)).toEqual([
      expect.stringMatching(/^error mark-on: marked: "Password" is no name the text/),
      expect.stringMatching(/^(warning|error) mark-on: the text names \*\*2-Step Verification\*\*, but the picture does not mark it/),
    ]);
  });
  it('takes the look the text gives an icon without a word, never a word the text lacks (lessons 18 and 19, step 4)', () => {
    const s = (marked: string[]) =>
      step({
        text: 'Press the button with sound waves and speak. To stop, press **Stop**.',
        image: { src: 'media/shared/claude/voice.svg', alt: 'The page.', marked, unmarked: { Stop: 'later' } },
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
  it('leaves out the step\'s own keys, which sit under the step, never in its picture (clarity round 5: "Signed in? Press **I did it, next**.")', () => {
    const player = { didIt: 'I did it', didItNext: 'I did it, next', didItFinish: 'I did it, finish', skip: 'Skip this step' };
    expect(stepKeysOf({ player })).toEqual({ tick: ['I did it, next', 'I did it, finish', 'I did it'], skip: 'Skip this step' });
    expect(stepKeysOf(undefined)).toEqual({ tick: [] });
    const keys = [...stepKeysOf({ player }).tick];
    expect(boldControls('Signed in? Press **I did it, next**. No account? Press **I did it, finish**.', keys)).toEqual([]);
    // Without the step keys, the same text names a control its picture should mark.
    expect(boldControls('Signed in? Press **I did it, next**.', [])).toEqual(['I did it, next']);
  });
  it('fails on a screenshot without a mark in capture/picture-marks.json', () => {
    const s = step({ image: { src: 'media/en/01-x/1.webp', alt: 'A page.', marked: ['Next'] } });
    expect(found(s, { marks: 0 })).toEqual([expect.stringMatching(/^error mark-on: the text names \*\*Next\*\*, but public\/media/)]);
    expect(found(s, { marks: 2 })).toEqual([]);
  });
  it('fails on a screenshot that capture/picture-marks.json does not list at all (review of round 3: undefined passed)', () => {
    const s = step({ image: { src: 'media/en/01-x/1.webp', alt: 'A page.', marked: ['Next'] } });
    expect(found(s, { marks: null })).toEqual([expect.stringMatching(/^error mark-on: .* is not in capture\/picture-marks\.json/)]);
    expect(found(s, { marks: undefined })).toEqual([]);
  });
  it('fails on an unlisted screenshot of a step to read, or of a step that names no control in bold (outside review of round 4: lessons 2.7, 17.3-4, 20.4)', () => {
    // Lesson 2 step 7 as it was: a step to read, its new screenshot never counted.
    const read = step({ kind: 'read', text: 'The finished lesson has a tick in My progress.' });
    expect(found(read, { marks: null })).toEqual([expect.stringMatching(/^error mark-on: .* is not in capture\/picture-marks\.json/)]);
    // Lesson 20 step 4 as it was: a step to do whose text names the button without bold.
    const plain = step({ text: 'Press the blue button at the top right.' });
    expect(found(plain, { marks: null })).toEqual([expect.stringMatching(/^error mark-on: .* is not in capture\/picture-marks\.json/)]);
    expect(found(read, { marks: 0 })).toEqual([]);
  });
  it('takes no "later" for a control on another route, a paragraph of its own that opens with a case (outside review of round 4: lesson 11 step 1)', () => {
    const old11 = (text: string, unmarked: Record<string, string>) =>
      step({
        text,
        image: { src: 'media/shared/chatgpt/phone-plus-camera.svg', alt: 'Two phones.', marked: ['+', 'Camera'], unmarked },
      });
    const en =
      'Press **Open chatgpt.com**.\n\nPaper? Press **+** (1), **Camera** (2).\n\nText on a screen? Copy it. Phone: hold a finger in the field, **Paste**.';
    const lt =
      'Paspauskite **Atidaryti chatgpt.com**.\n\nPopierius? Paspauskite **+** (1), **Kamera** (2).\n\nTekstas ekrane? Nukopijuokite. Telefone: palaikykite pirštą lauke, **Įklijuoti**.';
    expect(found(old11(en, { Paste: 'later' }), { keyAddress: 'chatgpt.com' })).toEqual([
      expect.stringMatching(/^error mark-on: unmarked: Paste is "later", but its paragraph is a route of its own/),
    ]);
    const ltStep = step({
      text: lt,
      image: {
        src: 'media/shared/chatgpt/phone-plus-camera.svg',
        alt: 'Du telefonai.',
        marked: ['+', 'Kamera'],
        unmarked: { Įklijuoti: 'later' },
      },
    });
    expect(found(ltStep, { keyAddress: 'chatgpt.com' })).toHaveLength(1);
    // "Earlier" in a case is the way to the screen pictured (lesson 8 step 3): it holds.
    const closed = step({
      text: 'Camera closed? Press **+** again.\n\nTake the photo. Press **Use Photo** (1).',
      image: { src: 'media/shared/chatgpt/phone-camera.svg', alt: 'A camera.', marked: ['Use Photo'], unmarked: { '+': 'earlier' } },
    });
    expect(found(closed)).toEqual([]);
    // The same route, a press after the screen pictured: "later" holds.
    const same = 'Paper? Press **+** (1), **Camera** (2).\n\nTake the photo, then press **Use Photo**.';
    expect(found(old11(same, { 'Use Photo': 'later' }))).toEqual([]);
  });
  it('wants every control the text names marked, or a reason why not (review of round 3: lesson 17 step 5, both languages)', () => {
    const devices = {
      deviceWords: ['computer', 'phone', 'kompiuter*', 'telefon*', ...platformNamesOf({ platforms: { mac: { name: 'Mac' } } })],
    };
    // The old lesson 17 step 5: only the plus sign was marked; Photos and Upload files went unshown.
    const old17 = (text: string, marked: string[], unmarked?: Record<string, string>) =>
      step({ text, image: { src: 'media/shared/gemini/upload.svg', alt: 'Gemini.', marked, ...(unmarked ? { unmarked } : {}) } });
    const en = 'Press the plus sign (**+**), then **Photos**. On a computer: **Upload files**. Pick the photo.';
    const lt = 'Paspauskite pliuso ženklą (**+**), tada **Nuotraukos**. Kompiuteryje – **Failų įkėlimas**. Pasirinkite nuotrauką.';
    expect(found(old17(en, ['+']), devices)).toEqual([
      expect.stringMatching(/mark-on: the text names \*\*Photos\*\*, but the picture does not mark it/),
      expect.stringMatching(/mark-on: the text names \*\*Upload files\*\*, but the picture does not mark it/),
    ]);
    expect(found(old17(lt, ['+']), devices)).toHaveLength(2);
    expect(found(old17(en, ['+', 'Photos', 'Upload files']), devices)).toEqual([]);
    // Another device's route, said in its own paragraph.
    const two = 'Press **+**, then **Photos**.\n\nOn a computer: **Upload files**.';
    expect(found(old17(two, ['+', 'Photos'], { 'Upload files': 'device' }), devices)).toEqual([]);
    expect(
      found(old17('Press **+**, then **Photos**.\n\nThen **Upload files**.', ['+', 'Photos'], { 'Upload files': 'device' }), devices),
    ).toEqual([expect.stringMatching(/^error mark-on: unmarked: Upload files is "device", but its paragraph names no device/)]);
    // Before or after the marked ones: on a screen the picture does not show; between them: it is on the picture.
    const seq = 'Press **Sign in**, then **Create account** (1). Choose **For me**.';
    const shot = (marked: string[], unmarked: Record<string, string>) =>
      step({ text: seq, image: { src: 'media/en/01-x/1.webp', alt: 'A page.', marked, unmarked } });
    expect(found(shot(['Create account'], { 'Sign in': 'earlier', 'For me': 'later' }))).toEqual([]);
    expect(found(shot(['Sign in', 'For me'], { 'Create account': 'later' }))).toEqual([
      expect.stringMatching(/^error mark-on: unmarked: Create account is "later", but the text names it before a marked control/),
    ]);
    // On a screenshot without a ring (a field filled in), never on a drawing: it has no words to find.
    expect(found(shot(['Create account'], { 'Sign in': 'earlier', 'For me': 'shown' }))).toEqual([]);
    expect(found(old17(en, ['+', 'Photos'], { 'Upload files': 'shown' }), { ...devices, drawing: '<svg/>' })).toEqual([
      expect.stringMatching(/^error mark-on: unmarked: Upload files is "shown", but .* is a drawing/),
    ]);
    expect(found(shot(['Create account'], { 'Sign in': 'earlier', 'For me': 'later', Nothing: 'later' }))).toEqual([
      expect.stringMatching(/^error mark-on: unmarked: "Nothing" is no control the text names in bold/),
    ]);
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
  it('reads steps to read too: the old lesson 15 step 6, a step to read, drew its switch off (review of round 3)', () => {
    const drawing = readFileSync('tests/fixtures/pictures/training-off-round-2.svg', 'utf8');
    const image = { src: 'media/shared/ai-basics/training-off.svg', alt: 'Settings.' };
    const en =
      "Do two things on the first day.\n\n1. In the settings, turn off the switches that let the app learn from your chats and remember them. Each app's lesson shows where.\n2. Remember what never goes into a chat: passwords, codes, bank card numbers, ID numbers.";
    const lt =
      'Pirmą dieną padarykite du dalykus.\n\n1. Nustatymuose išjunkite jungiklius, kurie leidžia programėlei mokytis iš pokalbių ir juos įsiminti. Kur jie, parodo kiekvienos programėlės pamoka.\n2. Įsiminkite, ko pokalbyje niekada nerašoma: slaptažodžių, kodų, banko kortelės numerių, asmens kodo.';
    for (const text of [en, lt]) {
      const old = step({ kind: 'read', text, image });
      const offWords = ['turn off', 'switch off', 'išjunk*'];
      expect(found(old, { drawing, offWords })).toEqual([expect.stringMatching(/^error switch-state: /)]);
      expect(found(old, { drawing: readFileSync('public/media/shared/ai-basics/training-off.svg', 'utf8'), offWords })).toEqual([]);
    }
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
