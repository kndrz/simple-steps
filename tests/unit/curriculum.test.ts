/** The curriculum (src/lib/curriculum.ts): teachers, "good to know first", suggested order and the checks. */
import { describe, expect, it } from 'vitest';
import {
  allSkillNames,
  allSkills,
  skillHomeIssues,
  baseOrder,
  type CurriculumInput,
  type CurriculumLesson,
  curriculumIssues,
  learnFirst,
  levelPath,
  levelRank,
  numberOf,
  suggestedOrder,
  teacherOf,
  whereWalk,
} from '../../src/lib/curriculum';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { contentLangs, lessonIds, readLesson } from '../../scripts/lib/lessons';
import { groupsSchema, lessonNumber, lessonSchema, levelsSchema, skillNamesSchema, skillsSchema } from '../../src/lib/schema';

const levels = [{ id: 'start' }, { id: 'everyday' }, { id: 'confident' }, { id: 'advanced' }];
const ladder: CurriculumInput['ladder'] = {
  levels: [
    { id: 'start', questions: [] },
    { id: 'everyday', questions: ['a', 'b'] },
    { id: 'confident', questions: ['c', 'd'] },
    { id: 'advanced', questions: ['e', 'f'] },
  ],
  aiStages: [{ id: 'understand' }, { id: 'ask' }],
};
const tracks = ['internet', 'talk', 'ai', 'safe'];

let order = 0;
function lesson(id: string, patch: Partial<CurriculumLesson> = {}): CurriculumLesson {
  return { id, order: order++, level: 'everyday', group: 'internet', teaches: [], uses: [], ...patch };
}
const ids = (list: { id: string }[]) => list.map((l) => l.id);

describe('levels and base order', () => {
  it('levelRank: the first rung is 0, an unknown id ranks after every level', () => {
    expect(levelRank(levels, 'start')).toBe(0);
    expect(levelRank(levels, 'advanced')).toBe(3);
    expect(levelRank(levels, 'expert')).toBe(4);
  });

  it('baseOrder: by order, then by id; the input stays as it is', () => {
    const input = [lesson('03-c', { order: 2 }), lesson('01-a', { order: 1 }), lesson('02-b', { order: 1 })];
    expect(ids(baseOrder(input))).toEqual(['01-a', '02-b', '03-c']);
    expect(ids(input)).toEqual(['03-c', '01-a', '02-b']);
  });

  it('numberOf reads a lesson number like lessonNumber of the schema', () => {
    for (const id of ['00-how-to-use', '07-a', '007-b', '120-first-photo', '9999-x']) expect(numberOf(id)).toBe(lessonNumber(id));
    expect(numberOf('07-a')).toBe(numberOf('007-b'));
  });
});

describe('teacherOf and learnFirst', () => {
  const email = lesson('01-email', { level: 'everyday', teaches: ['email-address'], order: 1 });
  const ask = lesson('05-ask', { level: 'confident', teaches: ['ask-ai'], order: 5 });
  const askAgain = lesson('16-app', { level: 'confident', teaches: ['ask-ai', 'ai-account'], uses: ['email-address'], order: 16 });
  const askEarly = lesson('30-early', { level: 'start', teaches: ['ask-ai'], order: 30 });
  const photo = lesson('06-photo', { level: 'advanced', teaches: ['ai-photo'], uses: ['ask-ai'], order: 6 });
  const doc = lesson('11-doc', {
    level: 'advanced',
    teaches: ['ai-explain'],
    uses: ['ask-ai', 'ai-photo', 'ask-ai', 'ai-explain', 'nobody-teaches'],
    order: 11,
  });

  it('the teacher is the lowest level first, then the base order', () => {
    expect(teacherOf('ask-ai', [askAgain, ask, photo], levels)?.id).toBe('05-ask');
    // A lower level wins over a smaller order number.
    expect(teacherOf('ask-ai', [askAgain, ask, askEarly], levels)?.id).toBe('30-early');
    expect(teacherOf('nobody-teaches', [ask], levels)).toBeUndefined();
  });

  it('learnFirst: the teachers of the used skills, in uses order, each once, never itself', () => {
    const all = [email, ask, askAgain, photo, doc];
    expect(learnFirst(doc, all, levels).map((e) => [e.skill, e.lesson.id])).toEqual([
      ['ask-ai', '05-ask'],
      ['ai-photo', '06-photo'],
    ]);
    expect(learnFirst(askAgain, all, levels).map((e) => e.lesson.id)).toEqual(['01-email']);
    // A skill the lesson teaches itself needs nothing first.
    expect(learnFirst({ ...photo, teaches: ['ai-photo', 'ask-ai'] }, all, levels)).toEqual([]);
    // The same lesson twice (two skills it teaches) is offered once, for the first skill.
    const both = lesson('40-both', { teaches: ['x', 'y'] });
    const user = lesson('41-user', { uses: ['x', 'y'] });
    expect(learnFirst(user, [both, user], levels)).toEqual([{ skill: 'x', lesson: both }]);
  });

  it('learnFirst offers only lessons of this build (a lesson left out is never offered)', () => {
    expect(learnFirst(doc, [doc, photo], levels).map((e) => e.lesson.id)).toEqual(['06-photo']);
  });
});

describe('suggestedOrder', () => {
  it('base order, but after the lessons of the same level that teach what a lesson uses', () => {
    const a = lesson('10-a', { level: 'advanced', uses: ['y'], order: 10 });
    const b = lesson('11-b', { level: 'advanced', order: 11 });
    const c = lesson('12-c', { level: 'advanced', teaches: ['y'], uses: ['x'], order: 12 });
    const d = lesson('13-d', { level: 'advanced', teaches: ['x'], order: 13 });
    const lower = lesson('05-low', { level: 'confident', teaches: ['z'], order: 5 });
    const e = lesson('09-e', { level: 'advanced', uses: ['z'], order: 9 });
    expect(ids(suggestedOrder('advanced', [a, b, c, d, e, lower], levels))).toEqual(['09-e', '11-b', '13-d', '12-c', '10-a']);
    expect(ids(suggestedOrder('confident', [a, b, c, d, e, lower], levels))).toEqual(['05-low']);
    expect(suggestedOrder('start', [a, b], levels)).toEqual([]);
  });

  it('a teacher at a lower level puts no constraint on the order', () => {
    const user = lesson('01-user', { level: 'advanced', uses: ['s'], order: 1 });
    const low = lesson('09-low', { level: 'everyday', teaches: ['s'], order: 9 });
    const high = lesson('02-high', { level: 'advanced', teaches: ['s'], order: 2 });
    expect(ids(suggestedOrder('advanced', [user, low, high], levels))).toEqual(['01-user', '02-high']);
  });

  it('a cycle never throws: the first in base order goes first', () => {
    const a = lesson('01-a', { level: 'advanced', teaches: ['x'], uses: ['y'], order: 1 });
    const b = lesson('02-b', { level: 'advanced', teaches: ['y'], uses: ['x'], order: 2 });
    const c = lesson('03-c', { level: 'advanced', uses: ['y'], order: 3 });
    expect(ids(suggestedOrder('advanced', [c, b, a], levels))).toEqual(['01-a', '02-b', '03-c']);
  });
});

describe('levelPath (the walking order of the site)', () => {
  it('level by level from the first rung, each in suggested order; an unknown level last, in base order', () => {
    const a = lesson('01-a', { level: 'everyday', uses: ['x'], order: 1 });
    const b = lesson('02-b', { level: 'everyday', teaches: ['x'], order: 2 });
    const c = lesson('03-c', { level: 'start', order: 3 });
    const d = lesson('04-d', { level: 'advanced', order: 4 });
    const e = lesson('05-e', { level: 'nowhere', order: 5 });
    const f = lesson('00-f', { level: 'nowhere', order: 0 });
    expect(ids(levelPath([a, b, c, d, e, f], levels))).toEqual(['03-c', '02-b', '01-a', '04-d', '00-f', '05-e']);
    expect(levelPath([], levels)).toEqual([]);
  });
});

describe('whereWalk ("Where do I start?")', () => {
  const ladderLevels = ladder.levels;

  it('every question in level order; yes = the next question, after the last one the last level; no = the level before', () => {
    const walk = whereWalk(ladderLevels);
    expect(walk.map((q) => [q.n, q.text, q.level, q.no, q.yes])).toEqual([
      [1, 'a', 'everyday', 'start', { question: 2 }],
      [2, 'b', 'everyday', 'start', { question: 3 }],
      [3, 'c', 'confident', 'everyday', { question: 4 }],
      [4, 'd', 'confident', 'everyday', { question: 5 }],
      [5, 'e', 'advanced', 'confident', { question: 6 }],
      [6, 'f', 'advanced', 'confident', { level: 'advanced' }],
    ]);
  });

  describe('only levels with lessons take part', () => {
    const has = (ids: string[]) => (id: string) => ids.includes(id);
    const walkOf = (ids: string[]) =>
      whereWalk(ladderLevels, has(ids)).map((q) => [q.n, q.text, q.no, 'question' in q.yes ? q.yes.question : q.yes.level]);

    it('every level has lessons: six questions, as before', () => {
      expect(walkOf(['start', 'everyday', 'confident', 'advanced'])).toEqual(walkOf(levels.map((l) => l.id)));
      expect(walkOf(['start', 'everyday', 'confident', 'advanced'])).toEqual([
        [1, 'a', 'start', 2],
        [2, 'b', 'start', 3],
        [3, 'c', 'everyday', 4],
        [4, 'd', 'everyday', 5],
        [5, 'e', 'confident', 6],
        [6, 'f', 'confident', 'advanced'],
      ]);
    });

    it('the first level has none: its next level is where "no" ends, never the level of the question itself', () => {
      // everyday is now the first rung: its own questions have nothing below them to send "no" to.
      expect(walkOf(['everyday', 'confident', 'advanced'])).toEqual([
        [1, 'c', 'everyday', 2],
        [2, 'd', 'everyday', 3],
        [3, 'e', 'confident', 4],
        [4, 'f', 'confident', 'advanced'],
      ]);
    });

    it('a middle level has none: its questions decide for the next level that has lessons', () => {
      expect(walkOf(['start', 'everyday', 'advanced'])).toEqual([
        [1, 'a', 'start', 2],
        [2, 'b', 'start', 3],
        [3, 'c', 'everyday', 4],
        [4, 'd', 'everyday', 5],
        [5, 'e', 'everyday', 6],
        [6, 'f', 'everyday', 'advanced'],
      ]);
    });

    it('the last level has none: "yes" to all leads to the highest level with lessons, its questions are not asked', () => {
      expect(walkOf(['start', 'everyday', 'confident'])).toEqual([
        [1, 'a', 'start', 2],
        [2, 'b', 'start', 3],
        [3, 'c', 'everyday', 4],
        [4, 'd', 'everyday', 'confident'],
      ]);
    });

    it('one level only, or none: no walk (no pages, no links)', () => {
      for (const one of ['start', 'everyday', 'advanced']) expect(walkOf([one]), one).toEqual([]);
      expect(whereWalk(ladderLevels, () => false)).toEqual([]);
    });

    it('every answer leads to a level with lessons', () => {
      for (const ids of [
        ['start', 'advanced'],
        ['everyday', 'advanced'],
        ['confident', 'advanced'],
        ['start', 'confident'],
      ]) {
        for (const q of whereWalk(ladderLevels, has(ids))) {
          expect(ids, `${ids} › ${q.text} no`).toContain(q.no);
          if ('level' in q.yes) expect(ids, `${ids} › ${q.text} yes`).toContain(q.yes.level);
        }
      }
    });
  });

  it('no question to ask: no walk', () => {
    expect(whereWalk([{ id: 'start' }, { id: 'everyday', questions: [] }])).toEqual([]);
    // Questions only on levels that are not asked about (up to the first level with lessons).
    expect(whereWalk([{ id: 'start', questions: ['x'] }, { id: 'everyday' }])).toEqual([]);
  });
});

describe('curriculumIssues', () => {
  const clean: CurriculumInput = {
    lessons: [
      lesson('00-site', { level: 'start', group: 'internet', teaches: ['this-website'] }),
      lesson('04-scams', { level: 'start', group: 'safe', teaches: ['spot-scam'] }),
      lesson('01-email', { level: 'everyday', group: 'talk', teaches: ['email-address'] }),
      lesson('03-passwords', { level: 'everyday', group: 'safe', teaches: ['strong-password'], uses: ['email-address'] }),
      lesson('05-ask', { level: 'confident', group: 'ai', 'ai-stage': 'ask', teaches: ['ask-ai'] }),
      lesson('12-check', { level: 'confident', group: 'safe', 'ai-stage': 'ask', teaches: [], uses: ['ask-ai', 'spot-scam'] }),
      lesson('21-browser', { level: 'advanced', group: 'safe', uses: ['ask-ai'] }),
    ],
    ladder,
    tracks,
    skills: ['this-website', 'spot-scam', 'email-address', 'strong-password', 'ask-ai'],
    names: { 'this-website': 'a', 'spot-scam': 'b', 'email-address': 'c', 'strong-password': 'd', 'ask-ai': 'e' },
    reference: { lang: 'en', ladder, tracks },
    files: { levels: 'content/xx/levels.yaml', tracks: 'content/xx/groups.yaml', names: 'content/xx/skills.yaml' },
  };
  const run = (patch: Partial<CurriculumInput> = {}) => curriculumIssues({ ...clean, ...patch });
  const found = (patch: Partial<CurriculumInput>, level: 'error' | 'warning' = 'error') =>
    run(patch)
      .filter((i) => i.level === level)
      .map((i) => `${i.lesson ?? i.where} ${i.rule}`);
  const withLesson = (extra: CurriculumLesson) => ({ lessons: [...clean.lessons, extra] });

  it('a sound curriculum has nothing to report', () => {
    expect(run()).toEqual([]);
  });

  it('error: an unknown level, AI stage, track or skill', () => {
    expect(found(withLesson(lesson('30-x', { level: 'expert' })))).toEqual(['30-x level']);
    expect(found(withLesson(lesson('30-x', { 'ai-stage': 'dream' })))).toEqual(['30-x ai-stage']);
    expect(found(withLesson(lesson('30-x', { group: 'start' })))).toEqual(['30-x track']);
    expect(found(withLesson(lesson('30-x', { teaches: ['typing'], uses: ['ask-aii'] })))).toEqual(['30-x skill', '30-x skill']);
    const [unknown] = run(withLesson(lesson('30-x', { level: 'expert' })));
    expect(unknown).toMatchObject({ where: 'level', lesson: '30-x' });
    expect(unknown?.message).toContain('content/xx/levels.yaml (start, everyday, confident, advanced)');
  });

  it('error: skills that form a cycle (each lesson waits for the other)', () => {
    const a = lesson('30-a', { level: 'advanced', group: 'ai', teaches: ['x-skill'], uses: ['y-skill'] });
    const b = lesson('31-b', { level: 'advanced', group: 'ai', teaches: ['y-skill'], uses: ['x-skill'] });
    const behind = lesson('32-c', { level: 'advanced', group: 'ai', uses: ['y-skill'] });
    const input = { lessons: [...clean.lessons, a, b, behind], skills: [...clean.skills, 'x-skill', 'y-skill'], names: undefined };
    expect(found(input)).toEqual(['30-a cycle', '31-b cycle']);
    expect(run(input).find((i) => i.rule === 'cycle')?.message).toContain(
      '30-a uses "y-skill" (taught only by 31-b); 31-b uses "x-skill" (taught only by 30-a)',
    );
    // A second lesson that teaches one of the skills (and waits for nothing) breaks the cycle.
    const way = lesson('33-way', { level: 'advanced', group: 'ai', teaches: ['x-skill'] });
    expect(found({ ...input, lessons: [...input.lessons, way] })).toEqual([]);
  });

  it('error: two lessons with one number (07-a and 007-b)', () => {
    const issues = run({ lessons: [...clean.lessons, lesson('07-a'), lesson('007-b')] }).filter((i) => i.level === 'error');
    expect(issues.map((i) => `${i.lesson} ${i.rule}`)).toEqual(['07-a number', '007-b number']);
    expect(issues[0]?.message).toContain('lesson number 7 is also the number of 007-b');
  });

  it("error: level, stage or track ids other than the reference language's", () => {
    const other = { ...ladder, levels: [...ladder.levels].reverse() };
    expect(found({ ladder: other })).toEqual(['content/xx/levels.yaml structure']);
    expect(found({ ladder: { ...ladder, aiStages: [{ id: 'ask' }] } })).toEqual(['content/xx/levels.yaml structure']);
    expect(found({ tracks: [...tracks, 'work'] })).toEqual(['content/xx/groups.yaml structure']);
    // The reference itself is not compared.
    expect(found({ tracks: [...tracks, 'work'], reference: undefined })).toEqual([]);
  });

  it('error: a level with another number of questions than in the reference language', () => {
    // lt asking 3 everyday questions and en 2: /where/7/ would exist in one language only, and the
    // same answers would lead to different levels.
    const more = { ...ladder, levels: ladder.levels.map((l) => (l.id === 'everyday' ? { ...l, questions: ['a', 'b', 'x'] } : l)) };
    expect(found({ ladder: more })).toEqual(['content/xx/levels.yaml structure']);
    expect(run({ ladder: more }).find((i) => i.rule === 'structure')?.message).toContain(
      'the level "everyday" has 3 questions for "Where do I start?", but en has 2',
    );
    // Other words for the same number of questions are a translation: fine.
    const reworded = { ...ladder, levels: ladder.levels.map((l) => ({ ...l, questions: l.questions?.map((q) => `${q}?`) })) };
    expect(found({ ladder: reworded })).toEqual([]);
    // A level with no questions line counts as none.
    const none = { ...ladder, levels: ladder.levels.map((l) => (l.id === 'start' ? { id: l.id } : l)) };
    expect(found({ ladder: none })).toEqual([]);
  });

  it('error: a skill name for an id content/skills.yaml lacks; warning: a skill without a name', () => {
    expect(found({ names: { ...clean.names, typing: 'Type' } })).toEqual(['content/xx/skills.yaml skill-name']);
    const { 'ask-ai': _, ...fewer } = clean.names ?? {};
    expect(found({ names: fewer }, 'warning')).toEqual(['content/xx/skills.yaml skill-name']);
    // Without a file of its own the language uses the default language's names: nothing to check here.
    expect(run({ names: undefined })).toEqual([]);
  });

  it('warning: a skill is used but no lesson teaches it', () => {
    expect(found(withLesson(lesson('30-x', { group: 'safe', uses: ['strong-password', 'this-website'] })), 'warning')).toEqual([]);
    const input = {
      lessons: [...clean.lessons, lesson('30-x', { group: 'safe', uses: ['copy-paste'] })],
      skills: [...clean.skills, 'copy-paste'],
    };
    expect(found({ ...input, names: undefined }, 'warning')).toEqual(['30-x skill']);
  });

  it('warning: a lesson uses a skill first taught at a higher level', () => {
    const early = lesson('30-x', { level: 'start', group: 'safe', uses: ['ask-ai'] });
    expect(found(withLesson(early), 'warning')).toEqual(['30-x learn-first']);
    expect(run(withLesson(early)).find((i) => i.rule === 'learn-first')?.message).toContain('(confident, in 05-ask)');
  });

  it('warning: a level with lessons has no lesson in the safety track (not when the language has no such track)', () => {
    const lessons = clean.lessons
      .filter((l) => l.id !== '21-browser')
      .concat(lesson('21-browser', { level: 'advanced', group: 'ai', uses: ['ask-ai'] }));
    expect(found({ lessons }, 'warning')).toEqual(['content/xx/levels.yaml safety']);
    expect(run({ lessons }).find((i) => i.rule === 'safety')?.message).toContain('"advanced"');
    const noSafe = {
      lessons: lessons.map((l) => ({ ...l, group: l.group === 'safe' ? 'internet' : l.group })),
      tracks: ['internet', 'talk', 'ai'],
    };
    expect(found({ ...noSafe, reference: undefined }, 'warning')).toEqual([]);
    // A level without lessons needs no safety lesson either (its questions are not asked: the other hint).
    expect(found({ lessons: clean.lessons.filter((l) => l.level !== 'advanced') }, 'warning')).toEqual(['content/xx/levels.yaml where']);
  });

  it('warning: "Where do I start?" with fewer than 5 or more than 7 questions in all', () => {
    const asked = (n: number) => ({
      ...ladder,
      levels: ladder.levels.map((l, i) => ({ ...l, questions: i === 0 ? [] : Array.from({ length: i === 1 ? n : 0 }, () => 'q') })),
    });
    expect(found({ ladder: asked(4), reference: undefined }, 'warning')).toEqual(['content/xx/levels.yaml where']);
    expect(found({ ladder: asked(5), reference: undefined }, 'warning')).toEqual([]);
    expect(found({ ladder: asked(7), reference: undefined }, 'warning')).toEqual([]);
    expect(found({ ladder: asked(8), reference: undefined }, 'warning')).toEqual(['content/xx/levels.yaml where']);
  });

  it('the questions are counted as the walk asks them: over the levels that have lessons', () => {
    // No lesson on advanced: its two questions are not asked, four are left.
    const fewer = { lessons: clean.lessons.filter((l) => l.level !== 'advanced') };
    expect(found(fewer, 'warning')).toEqual(['content/xx/levels.yaml where']);
    expect(run(fewer).find((i) => i.rule === 'where')?.message).toContain('asks 4 questions in all (2 of the 6 questions');
    // One level with lessons: there is no "Where do I start?", so nothing to count.
    const one = { lessons: clean.lessons.filter((l) => l.level === 'everyday') };
    expect(found(one, 'warning')).toEqual([]);
  });
});

describe('the lessons of this project', () => {
  const ladderOf = (lang: string) => levelsSchema.parse(parse(readFileSync(`content/${lang}/levels.yaml`, 'utf8')));
  const tracksOf = (lang: string) => groupsSchema.parse(parse(readFileSync(`content/${lang}/groups.yaml`, 'utf8'))).groups.map((g) => g.id);
  const lessonsOf = (lang: string) => lessonIds(lang).map((id) => lessonSchema.parse(readLesson(lang, id).data));
  const shared = skillsSchema.parse(parse(readFileSync('content/skills.yaml', 'utf8'))).skills;
  const skills = allSkills(shared, contentLangs().flatMap(lessonsOf));
  const short = (list: { id: string }[]) => list.map((l) => l.id.split('-')[0]); // "07-…" → "07", "120-…" → "120"

  it.each(contentLangs())('%s: the curriculum has nothing to report', (lang) => {
    const names = allSkillNames(skillNamesSchema.parse(parse(readFileSync(`content/${lang}/skills.yaml`, 'utf8'))).names, lessonsOf(lang));
    const reference = { lang: 'en', ladder: ladderOf('en'), tracks: tracksOf('en') };
    const issues = curriculumIssues({
      lessons: lessonsOf(lang),
      ladder: ladderOf(lang),
      tracks: tracksOf(lang),
      skills,
      shared,
      names,
      reference,
    });
    expect(issues.map((i) => `${i.level} ${i.lesson ?? i.where}: ${i.message}`)).toEqual([]);
  });

  // The orders are checked by what they must be, not by a hand-kept list, so a new lesson needs no
  // edit here: every lesson of a level once, after the lessons of its level that teach what it uses,
  // the same in every language, and the level path is the levels' orders one after another.
  it.each(contentLangs())('%s: the suggested order of each level', (lang) => {
    const lessons = lessonsOf(lang);
    const { levels } = ladderOf(lang);
    for (const level of levels) {
      const order = suggestedOrder(level.id, lessons, levels);
      const own = lessons.filter((l) => l.level === level.id);
      expect(short(order).sort(), level.id).toEqual(short(own).sort());
      for (const [i, lesson] of order.entries()) {
        for (const { lesson: first } of learnFirst(lesson, lessons, levels)) {
          if (first.level === level.id) expect(order.indexOf(first), `${first.id} before ${lesson.id}`).toBeLessThan(i);
        }
      }
    }
    expect(short(suggestedOrder(levels[0]?.id ?? '', lessons, levels))[0]).toBe('00');
  });

  it('a skill a lesson brings has one home, named in every language', () => {
    const lessons = contentLangs().flatMap((lang) =>
      lessonIds(lang).map((id) => ({ lang, id, skills: lessonSchema.parse(readLesson(lang, id).data).skills })),
    );
    expect(skillHomeIssues(lessons)).toEqual([]);
    const a = { lang: 'lt', id: '38-x', skills: { 'check-shop': 'Patikrinti' } };
    expect(skillHomeIssues([a, { lang: 'en', id: '38-x' }]).map((i) => `${i.lang} ${i.id}`)).toEqual(['en 38-x']);
    expect(skillHomeIssues([a, { lang: 'en', id: '39-y', skills: { 'check-shop': 'Check' } }]).map((i) => i.message)).toEqual([
      '"check-shop" is brought by 38-x too: keep it in one lesson',
    ]);
  });

  it('the suggested orders are the same in every language', () => {
    const orders = contentLangs().map((lang) => {
      const lessons = lessonsOf(lang);
      const { levels } = ladderOf(lang);
      return levels.map((l) => short(suggestedOrder(l.id, lessons, levels)));
    });
    for (const order of orders.slice(1)) expect(order).toEqual(orders[0]);
  });

  it.each(contentLangs())('%s: the walking order of the site (the level path)', (lang) => {
    const lessons = lessonsOf(lang);
    const { levels } = ladderOf(lang);
    const path = levels.flatMap((l) => short(suggestedOrder(l.id, lessons, levels)));
    expect(short(levelPath(lessons, levels))).toEqual(path);
    expect(path.length).toBe(lessons.length);
  });

  it.each(contentLangs())('%s: "Where do I start?" asks one question per page and ends on a level', (lang) => {
    const { levels } = ladderOf(lang);
    const walk = whereWalk(levels);
    expect(walk.length).toBeGreaterThanOrEqual(5);
    expect(walk.length).toBeLessThanOrEqual(7);
    expect(walk.at(-1)?.yes).toEqual({ level: 'advanced' });
    expect(walk.map((q) => q.no)).toEqual(['start', 'start', 'everyday', 'everyday', 'confident', 'confident']);
  });

  it.each(contentLangs())('%s: "How this website works" is the very first lesson, and every level has a safety lesson', (lang) => {
    const lessons = lessonsOf(lang);
    const tracks = tracksOf(lang);
    const firstTrack = tracks.find((t) => lessons.some((l) => l.group === t));
    expect(baseOrder(lessons.filter((l) => l.group === firstTrack))[0]?.id).toBe('00-how-to-use');
    const { levels } = ladderOf(lang);
    expect(suggestedOrder(levels[0]?.id ?? '', lessons, levels)[0]?.id).toBe('00-how-to-use');
    for (const level of levels)
      expect(
        lessons.some((l) => l.level === level.id && l.group === 'safe'),
        level.id,
      ).toBe(true);
  });

  it('good to know first, for a few lessons', () => {
    const lessons = lessonsOf('en');
    const { levels } = ladderOf('en');
    const first = (id: string) => {
      const lesson = lessons.find((l) => l.id === id);
      return lesson ? learnFirst(lesson, lessons, levels).map((e) => `${e.skill} → ${e.lesson.id}`) : [];
    };
    expect(first('00-how-to-use')).toEqual([]);
    expect(first('02-save-progress')).toEqual(['email-address → 01-email']);
    expect(first('11-explain-document')).toEqual([
      'copy-paste → 25-copy-paste',
      'ask-ai → 05-first-ai-question',
      'ai-photo → 06-letter-photo',
    ]);
    expect(first('27-bigger-text')).toEqual([]);
    expect(first('28-ask-ai-screen')).toEqual(['screenshot → 31-take-screenshot', 'ask-ai → 05-first-ai-question']);
    expect(first('31-take-screenshot')).toEqual([]);
    expect(first('36-photo-backup')).toEqual(['email-address → 01-email']);
    expect(first('37-connect-wifi')).toEqual([]);
    expect(first('29-confirm-on-phone')).toEqual([]);
    expect(first('30-fake-ads')).toEqual(['spot-scam → 04-scams']);
    expect(first('32-book-doctor')).toEqual(['confirm-on-phone → 29-confirm-on-phone']);
    expect(first('33-free-space')).toEqual([]);
    expect(first('34-install-app')).toEqual([]);
    expect(first('35-video-call')).toEqual(['copy-paste → 25-copy-paste']);
    expect(first('38-check-shop')).toEqual([
      'web-search → 22-find-a-recipe',
      'screenshot → 31-take-screenshot',
      'ask-ai → 05-first-ai-question',
    ]);
    expect(first('39-find-way')).toEqual(['type-text → 23-type-text']);
    expect(first('42-save-contact')).toEqual(['type-text → 23-type-text']);
    expect(first('44-scan-qr')).toEqual(['take-photo → 24-take-photo']);
    expect(first('40-translate-photo')).toEqual(['take-photo → 24-take-photo', 'ask-ai → 05-first-ai-question']);
    expect(first('21-ai-in-browser')).toEqual([
      'ask-ai → 05-first-ai-question',
      'ai-agent → 14-ai-agents',
      'browser-extension → 20-browser-extensions',
    ]);
  });
});
