/**
 * Numbered pictures and the "(1)" in the text (review round 3: a picture numbered its marks and the
 * text never said which was which). The lesson checks read a drawing's numbers from its yellow
 * badges and a screenshot's from capture/picture-numbers.json, and compare them with the text.
 */
import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { type CheckContext, checkLesson, drawingNumbers, numberRefs } from '../../src/lib/lesson-check';
import { readNumbers } from '../../src/lib/picture-numbers';
import { type Lesson, lessonSchema } from '../../src/lib/schema';

const badge = (n: number, fill = '#ffc53d') =>
  `<circle cx="10" cy="10" r="32" fill="${fill}" stroke="#21201c" stroke-width="5"/><text x="10" y="20">${n}</text>`;
const svg = (...parts: string[]) => `<svg xmlns="http://www.w3.org/2000/svg">${parts.join('')}</svg>`;

describe('the numbers on a picture', () => {
  it('a drawing: numbers in yellow badges, not numbers that are part of the drawing', () => {
    expect(drawingNumbers(svg(badge(2), badge(1), badge(2)))).toEqual([1, 2]);
    expect(drawingNumbers(svg(badge(1, '#fdfdfc'), badge(2, '#fdfdfc'), badge(3, '#fdfdfc')))).toEqual([]);
    expect(drawingNumbers(svg('<text>2018</text>'))).toEqual([]);
  });

  it('every screenshot in capture/picture-numbers.json exists', () => {
    // A fork may delete a whole language (docs/FORKING.md): the lines of its folders stay harmless.
    const folderGone = (file: string) => {
      const folder = file.match(/^((?:media|third-party)\/[^/]+)\//)?.[1];
      return folder !== undefined && !existsSync(`public/${folder}`);
    };
    const missing = Object.keys(readNumbers().pictures).filter((p) => !existsSync(`public/${p}`) && !folderGone(p));
    expect(missing, 'run the capture again, or take the line out of capture/picture-numbers.json').toEqual([]);
  });
});

describe('the numbers a text points at', () => {
  it('"(2)" after a thing, a group "(1, 2)" or "(1 and 2)", and the items of a numbered list', () => {
    expect(numberRefs('Press **Settings** (1), then **Personalization** (2).')).toEqual({ pointed: [1, 2], listed: [] });
    expect(numberRefs('The page you have open (1, 2). Both (1 and 2). Abu (1 ir 3).')).toEqual({ pointed: [1, 2, 3], listed: [] });
    expect(numberRefs('Three signs:\n1. They hurry you.\n2. They scare you.\n3. They ask for money.')).toEqual({
      pointed: [],
      listed: [1, 2, 3],
    });
  });

  it('not a number in a label, a price or a year', () => {
    expect(numberRefs('In the field **The code from the email (6 numbers)**, type it. Pay (1.99) now (2018).').pointed).toEqual([]);
    expect(numberRefs('Valid for 14 days. Step 2 of 7.')).toEqual({ pointed: [], listed: [] });
  });
});

describe('the lesson check', () => {
  const ctx = (picture: string): CheckContext => ({
    exists: () => true,
    read: () => picture,
    lessonExists: () => true,
    pageExists: () => true,
    pictureNumbers: (p) => (p === 'media/en/01-x/1.webp' ? [1, 2] : []),
  });
  const lesson = (text: string, src = 'media/shared/a.svg'): Lesson =>
    lessonSchema.parse({
      id: '01-x',
      order: 1,
      group: 'start',
      title: 'Write a question',
      summary: 'You write a question.',
      minutes: 5,
      level: 'beginner',
      short: ['Open the app.', 'Write the question.', 'Press send.'],
      steps: [{ title: 'Write it', kind: 'do', text, image: { src, alt: 'The app' } }],
    });
  const found = (l: Lesson, picture = svg(badge(1), badge(2))) =>
    checkLesson({ lang: 'en', folder: '01-x', lesson: l, body: '', practice: undefined }, ctx(picture))
      .filter((i) => i.rule === 'numbers')
      .map((i) => i.message.replace(/:.*/s, ''));

  it('every number of a drawing is in the text, and every "(n)" of the text is in the drawing', () => {
    expect(found(lesson('Write your question (1). Press **Send** (2).'))).toEqual([]);
    expect(found(lesson('Write your question (1). Press **Send**.'))).toEqual([
      'public/media/shared/a.svg numbers its marks, but the text never says (2)',
    ]);
    expect(found(lesson('Write your question (1). Press **Send** (2). Then wait (3).'))).toEqual([
      'the text says (3), but public/media/shared/a.svg has no mark with that number',
    ]);
    expect(found(lesson('Do this:\n\n1. Write your question.\n2. Press **Send**.'))).toEqual([]);
  });

  it('a screenshot: its numbers come from capture/picture-numbers.json', () => {
    expect(found(lesson('Type your name (1) and your surname (2).', 'media/en/01-x/1.webp'))).toEqual([]);
    expect(found(lesson('Type your name and your surname.', 'media/en/01-x/1.webp'))).toHaveLength(1);
    expect(found(lesson('Type your name (1).', 'media/en/01-x/2.webp'))).toEqual([
      'the text says (1), but public/media/en/01-x/2.webp has no mark with that number',
    ]);
  });
});

describe('line 3 per device and the numbers', () => {
  it("each device's line 3 counts: a number one device's line says is said", () => {
    const lesson = lessonSchema.parse({
      id: '01-x',
      order: 1,
      group: 'start',
      title: 'Add a picture',
      summary: 'You add a picture.',
      minutes: 5,
      level: 'beginner',
      short: ['Open the app.', 'Add the picture.', 'Press send.'],
      steps: [
        {
          title: 'Add it',
          kind: 'do',
          text: 'Add the screenshot.',
          prompt: 'What do I press?',
          open: 'https://chatgpt.com',
          there: {
            android: 'There, press **+** (1) and **Photos** (2).',
            iphone: 'There, press **+** (1).',
            computer: 'There, press Ctrl and V.',
          },
          image: { src: 'media/shared/a.svg', alt: 'The app' },
        },
      ],
    });
    const ctx: CheckContext = {
      exists: () => true,
      read: () =>
        `<svg xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="32" fill="#ffc53d" stroke="#21201c" stroke-width="5"/><text x="10" y="20">1</text><circle cx="10" cy="10" r="32" fill="#ffc53d" stroke="#21201c" stroke-width="5"/><text x="10" y="20">2</text></svg>`,
      lessonExists: () => true,
      pageExists: () => true,
      pictureNumbers: () => [],
    };
    const numbers = checkLesson({ lang: 'en', folder: '01-x', lesson, body: '', practice: undefined }, ctx).filter(
      (i) => i.rule === 'numbers',
    );
    expect(numbers).toEqual([]);
  });
});
