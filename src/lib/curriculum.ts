/**
 * The curriculum: levels, tracks and skills (docs/LESSONS.md, "Levels, tracks and skills").
 *
 * - A lesson sits on one level (levels.yaml) and in one track (groups.yaml, field `group:`).
 * - It `teaches` skills and `uses` skills: ids from content/skills.yaml.
 * - The lesson that teaches a skill first (lowest level, then base order) is that skill's teacher.
 * - "Good to know first" on a lesson = the teachers of the skills it uses. Nothing is ever locked.
 * - A level's suggested order = the base order, with a lesson moved after the lessons of the same
 *   level that teach what it uses.
 *
 * Pure functions, shared by the build (src/lib/content.ts), `npm run lessons:check` and the unit
 * tests. No Astro imports and no value imports: Node runs this file from scripts/ as it is.
 */
import type { Issue } from './lesson-check';

/** What the curriculum needs to know about a lesson (a Lesson of src/lib/schema.ts has all of it). */
export interface CurriculumLesson {
  id: string;
  order: number;
  level: string;
  group: string;
  'ai-stage'?: string;
  teaches: readonly string[];
  uses: readonly string[];
  /** New skills the lesson brings, with their names (schema: `skills:`). */
  skills?: Readonly<Record<string, string>>;
}

/**
 * The skills of a site: content/skills.yaml, then the new skills lessons bring in their own
 * `skills:` (in lesson number order), so a lesson registers its skill without a shared file.
 */
export function allSkills(shared: readonly string[], lessons: readonly Pick<CurriculumLesson, 'id' | 'skills'>[]): string[] {
  const out = [...shared];
  for (const l of [...lessons].sort((a, b) => numberOf(a.id) - numberOf(b.id))) {
    for (const id of Object.keys(l.skills ?? {})) if (!out.includes(id)) out.push(id);
  }
  return out;
}

/**
 * Across languages: a lesson brings the same new skills in every language it is in (a name
 * missing in one language is an error, not a fallback), and no two lessons bring one skill, in any
 * language. Returns one message per problem, on the lesson it belongs to.
 */
export function skillHomeIssues(
  lessons: readonly { lang: string; id: string; skills?: Readonly<Record<string, string>> }[],
): { lang: string; id: string; message: string }[] {
  const out: { lang: string; id: string; message: string }[] = [];
  const keys = (l: { skills?: Readonly<Record<string, string>> }) =>
    Object.keys(l.skills ?? {})
      .sort()
      .join(', ');
  const byId = new Map<string, (typeof lessons)[number][]>();
  for (const l of lessons) byId.set(l.id, [...(byId.get(l.id) ?? []), l]);
  for (const [id, versions] of byId) {
    const all = [...new Set(versions.flatMap((v) => Object.keys(v.skills ?? {})))].sort().join(', ');
    for (const v of versions) {
      if (keys(v) !== all)
        out.push({
          lang: v.lang,
          id,
          message: `skills: brings ${keys(v) || 'nothing'} here, but ${all} in another language: name every new skill in every language`,
        });
    }
  }
  const home = new Map<string, string>();
  for (const l of lessons) {
    for (const skill of Object.keys(l.skills ?? {})) {
      const other = home.get(skill);
      if (other && other !== l.id)
        out.push({ lang: l.lang, id: l.id, message: `"${skill}" is brought by ${other} too: keep it in one lesson` });
      else home.set(skill, l.id);
    }
  }
  return out;
}

/** The names of one language: its content/<lang>/skills.yaml, then the names its lessons give. */
export function allSkillNames(
  shared: Readonly<Record<string, string>> | undefined,
  lessons: readonly Pick<CurriculumLesson, 'skills'>[],
): Record<string, string> {
  return { ...Object.assign({}, ...lessons.map((l) => l.skills ?? {})), ...shared };
}

/** Rungs of a ladder in order: levels.yaml › levels, or › aiStages. */
export type Rungs = readonly { id: string }[];

/** levels.yaml, as far as the checks need it. */
export interface Ladder {
  levels: readonly { id: string; questions?: readonly string[] }[];
  aiStages: Rungs;
}

/** The track every level should have a lesson in: "every level carries its own safety lesson". */
export const SAFETY_TRACK = 'safe';

/** "Where do I start?" asks one question per page: fewer is too rough a guess, more is a quiz. */
export const WHERE_QUESTIONS = { min: 5, max: 7 };

/** Position of a level: 0 = the first rung. An unknown id ranks after every level. */
export function levelRank(levels: Rungs, id: string): number {
  const i = levels.findIndex((l) => l.id === id);
  return i < 0 ? levels.length : i;
}

/** The number a lesson id starts with: "07-family-message" → 7 (the same as lessonNumber in schema.ts). */
export const numberOf = (id: string): number => Number(id.match(/^\d+/)?.[0] ?? Number.NaN);

const compareBase = (a: { order: number; id: string }, b: { order: number; id: string }) =>
  a.order - b.order || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

/** Lessons in their base order: by `order`, then by id. A new list; the input stays as it is. */
export function baseOrder<T extends { order: number; id: string }>(lessons: readonly T[]): T[] {
  return [...lessons].sort(compareBase);
}

/** Every skill → the lesson that teaches it first (lowest level, then base order). */
function teacherMap<T extends CurriculumLesson>(lessons: readonly T[], levels: Rungs): Map<string, T> {
  const rank = (l: T) => levelRank(levels, l.level);
  const teachers = new Map<string, T>();
  for (const lesson of lessons) {
    for (const skill of lesson.teaches) {
      const best = teachers.get(skill);
      if (!best || rank(lesson) < rank(best) || (rank(lesson) === rank(best) && compareBase(lesson, best) < 0)) {
        teachers.set(skill, lesson);
      }
    }
  }
  return teachers;
}

/** The lesson that teaches a skill first: the lowest level, then the base order. Undefined: no lesson teaches it. */
export function teacherOf<T extends CurriculumLesson>(skill: string, lessons: readonly T[], levels: Rungs): T | undefined {
  return teacherMap(lessons, levels).get(skill);
}

/** One entry of "Good to know first": a lesson to look at before, and the skill it is there for. */
export interface LearnFirst<T> {
  skill: string;
  lesson: T;
}

/**
 * "Good to know first" for a lesson: for each skill it uses and does not teach itself, the lesson
 * that teaches it (teacherOf), in `uses` order. Each lesson once (with the first skill it is there
 * for), never the lesson itself. `lessons` are the lessons of this build: a lesson that is not
 * shown is never offered.
 */
export function learnFirst<T extends CurriculumLesson>(lesson: CurriculumLesson, lessons: readonly T[], levels: Rungs): LearnFirst<T>[] {
  const teachers = teacherMap(lessons, levels);
  const out: LearnFirst<T>[] = [];
  for (const skill of lesson.uses) {
    if (lesson.teaches.includes(skill)) continue;
    const teacher = teachers.get(skill);
    if (!teacher || teacher.id === lesson.id || out.some((e) => e.lesson.id === teacher.id)) continue;
    out.push({ skill, lesson: teacher });
  }
  return out;
}

/**
 * The lessons of one level in the order to take them: the base order, but a lesson comes after
 * the lessons of the same level that teach a skill it uses (teacherOf). Never throws: where lessons
 * wait for each other (a cycle, which curriculumIssues reports), the first in base order goes first.
 */
export function suggestedOrder<T extends CurriculumLesson>(levelId: string, lessons: readonly T[], levels: Rungs): T[] {
  const own = baseOrder(lessons.filter((l) => l.level === levelId));
  const teachers = teacherMap(lessons, levels);
  const waitsFor = new Map<T, T[]>();
  for (const lesson of own) {
    const before = lesson.uses
      .filter((s) => !lesson.teaches.includes(s))
      .map((s) => teachers.get(s))
      .filter((t): t is T => !!t && t !== lesson && t.level === levelId);
    waitsFor.set(lesson, before);
  }
  const placed = new Set<T>();
  const out: T[] = [];
  while (out.length < own.length) {
    const open = own.filter((l) => !placed.has(l));
    const next = open.find((l) => (waitsFor.get(l) ?? []).every((t) => placed.has(t))) ?? open[0];
    if (!next) break;
    placed.add(next);
    out.push(next);
  }
  return out;
}

/**
 * The walking order of the whole site, the level path: the levels from the first rung to the
 * last, each in its suggested order. "Next lesson", home and the lists follow it. Lessons on a
 * level the ladder does not know come last, in base order (curriculumIssues reports them).
 */
export function levelPath<T extends CurriculumLesson>(lessons: readonly T[], levels: Rungs): T[] {
  const known = new Set(levels.map((l) => l.id));
  return [
    ...levels.flatMap((level) => suggestedOrder(level.id, lessons, levels)),
    ...baseOrder(lessons.filter((l) => !known.has(l.level))),
  ];
}

/** One page of "Where do I start?": a yes/no question, and where each answer leads. */
export interface WhereQuestion {
  /** 1 to the number of questions: question 1 is the first page, the others follow it. */
  n: number;
  text: string;
  /** The level the question belongs to (levels.yaml › questions). */
  level: string;
  /** "No, or not sure": the level to start at. */
  no: string;
  /** "Yes": the next question, or after the last one the level that fits. */
  yes: { question: number } | { level: string };
}

/**
 * "Where do I start?": one yes/no question per page, over the levels that have lessons
 * (`hasLessons`) only. For those levels l0 < l1 < … < lk, the questions that decide between
 * l(j-1) and lj are the questions of every level after l(j-1) up to and including lj (so the
 * questions of a level without lessons count for the next level that has some). "No, or not sure"
 * leads to l(j-1); "Yes" to the next question, after the last one to lk. Questions of levels up
 * to l0 or after lk are not asked. Fewer than two levels with lessons, or no question to ask: no
 * walk (an empty list), so no pages and no links to them.
 */
export function whereWalk(
  levels: readonly { id: string; questions?: readonly string[] }[],
  hasLessons: (level: string) => boolean = () => true,
): WhereQuestion[] {
  const full = levels.flatMap((level, i) => (hasLessons(level.id) ? [i] : []));
  const last = levels[full.at(-1) ?? -1]?.id;
  if (full.length < 2 || last === undefined) return [];
  const asked: { text: string; level: string; no: string }[] = [];
  for (let j = 1; j < full.length; j++) {
    const from = full[j - 1] ?? 0;
    const no = levels[from]?.id ?? last;
    for (const level of levels.slice(from + 1, (full[j] ?? 0) + 1)) {
      for (const text of level.questions ?? []) asked.push({ text, level: level.id, no });
    }
  }
  return asked.map((q, i) => ({
    n: i + 1,
    text: q.text,
    level: q.level,
    no: q.no,
    yes: i + 1 < asked.length ? { question: i + 2 } : { level: last },
  }));
}

/** An issue of the curriculum: about one lesson (`lesson` = its id), or about a file. */
export interface CurriculumIssue extends Issue {
  /** The lesson the issue is about; left out for a file (levels.yaml, groups.yaml, skills.yaml). */
  lesson?: string;
}

export interface CurriculumInput {
  /** The lessons of one language, as its learners get them (with the lessons it falls back to). */
  lessons: readonly CurriculumLesson[];
  /** The language's levels.yaml (its own, or the one it falls back to). */
  ladder: Ladder;
  /** Track ids of the language's groups.yaml, in order. */
  tracks: readonly string[];
  /** content/skills.yaml, with the skills lessons bring (allSkills) */
  skills: readonly string[];
  /** content/skills.yaml alone, to report a skill a lesson brings that is there already. */
  shared?: readonly string[];
  /**
   * The language's own content/<lang>/skills.yaml. Left out when it has none: then it uses the
   * default language's names, which are checked there.
   */
  names?: Readonly<Record<string, string>>;
  /** The reference language (the default one) and its ids. Left out for the reference itself. */
  reference?: { lang: string; ladder: Ladder; tracks: readonly string[] };
  /** File names for the messages, e.g. { levels: "content/en/levels.yaml" }. */
  files?: { levels?: string; tracks?: string; names?: string };
}

const list = (ids: readonly string[]) => ids.join(', ') || 'none';
const same = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((x, i) => x === b[i]);

/**
 * The rules of the curriculum for one language (docs/LESSONS.md). Errors: an unknown level, AI
 * stage, track or skill; skills that form a cycle; two lessons with one number; level, stage or
 * track ids other than the reference language's, or a level with another number of questions; a
 * skill name for an id content/skills.yaml lacks.
 * Warnings: a skill used but taught nowhere, or first taught at a higher level; a skill without a
 * name; a level without a lesson in the safety track; "Where do I start?" with too few or too many
 * questions.
 */
export function curriculumIssues(input: CurriculumInput): CurriculumIssue[] {
  const { lessons, ladder, tracks, skills } = input;
  const files = { levels: 'levels.yaml', tracks: 'groups.yaml', names: 'skills.yaml', ...input.files };
  const issues: CurriculumIssue[] = [];
  const add = (level: Issue['level'], rule: string, where: string, message: string, lesson?: string) =>
    issues.push(lesson ? { rule, level, where, message, lesson } : { rule, level, where, message });

  const levelIds = ladder.levels.map((l) => l.id);
  const stageIds = ladder.aiStages.map((s) => s.id);
  const known = new Set(skills);

  // Each lesson: its level, stage, track and skills exist.
  for (const l of lessons) {
    if (!levelIds.includes(l.level)) {
      add('error', 'level', 'level', `"${l.level}" is not a level of ${files.levels} (${list(levelIds)})`, l.id);
    }
    const stage = l['ai-stage'];
    if (stage !== undefined && !stageIds.includes(stage)) {
      add('error', 'ai-stage', 'ai-stage', `"${stage}" is not a stage of the AI ladder in ${files.levels} (${list(stageIds)})`, l.id);
    }
    if (!tracks.includes(l.group)) {
      add('error', 'track', 'group', `"${l.group}" is not a track of ${files.tracks} (${list(tracks)})`, l.id);
    }
    for (const field of ['teaches', 'uses'] as const) {
      for (const skill of l[field]) {
        if (!known.has(skill)) {
          add(
            'error',
            'skill',
            field,
            `"${skill}" is not a skill of content/skills.yaml: fix the spelling, or name the new skill in the lesson that teaches it (skills: {id: name}, docs/LESSONS.md)`,
            l.id,
          );
        }
      }
    }
  }

  // A skill a lesson brings has one home: that lesson, not content/skills.yaml or another lesson.
  const brought = new Map<string, string>();
  for (const l of lessons) {
    for (const id of Object.keys(l.skills ?? {})) {
      const other = brought.get(id);
      if (other) add('error', 'skill', 'skills', `"${id}" is brought by ${other} too: keep it in one lesson`, l.id);
      else if (input.shared?.includes(id))
        add('error', 'skill', 'skills', `"${id}" is in content/skills.yaml already: drop it here or there`, l.id);
      brought.set(id, l.id);
    }
  }

  // Two lessons with one number: the printed progress card names a lesson by its number.
  const byNumber = new Map<number, string[]>();
  for (const l of lessons) byNumber.set(numberOf(l.id), [...(byNumber.get(numberOf(l.id)) ?? []), l.id]);
  for (const [n, ids] of byNumber) {
    if (ids.length < 2) continue;
    for (const id of ids) {
      const others = ids.filter((x) => x !== id);
      add(
        'error',
        'number',
        'id',
        `lesson number ${n} is also the number of ${others.join(', ')}: the progress card names a lesson by its number, so each lesson needs its own (npm run new-lesson picks a free one)`,
        id,
      );
    }
  }

  // Skills used: someone teaches them, at this level or below, and no lessons wait for each other.
  const teachers = teacherMap(lessons, ladder.levels);
  for (const l of lessons) {
    for (const skill of l.uses) {
      if (!known.has(skill) || l.teaches.includes(skill)) continue;
      const teacher = teachers.get(skill);
      if (!teacher) {
        add(
          'warning',
          'skill',
          'uses',
          `"${skill}" is used, but no lesson teaches it: "good to know first" has nothing to offer for it`,
          l.id,
        );
      } else if (
        levelIds.includes(l.level) &&
        levelIds.includes(teacher.level) &&
        levelRank(ladder.levels, teacher.level) > levelRank(ladder.levels, l.level)
      ) {
        add(
          'warning',
          'learn-first',
          'uses',
          `"${skill}" is first taught at a higher level (${teacher.level}, in ${teacher.id}) than this lesson's (${l.level}): move one of them, or teach the skill here too`,
          l.id,
        );
      }
    }
  }
  for (const issue of cycles(lessons, known)) issues.push(issue);

  // The same ids in every language: only the words are translated.
  const ref = input.reference;
  if (ref) {
    const compare = (what: string, file: string, mine: readonly string[], theirs: readonly string[]) => {
      if (!same(mine, theirs)) {
        add(
          'error',
          'structure',
          file,
          `${what} are ${list(mine)}, but ${ref.lang} has ${list(theirs)}: every language keeps the same ids in the same order and translates only the words`,
        );
      }
    };
    compare(
      'the levels',
      files.levels,
      levelIds,
      ref.ladder.levels.map((l) => l.id),
    );
    compare(
      'the stages of the AI ladder',
      files.levels,
      stageIds,
      ref.ladder.aiStages.map((s) => s.id),
    );
    compare('the tracks', files.tracks, tracks, ref.tracks);
    // "Where do I start?" has one page per question: another number of questions would build pages
    // in one language only, and send the same answers to different levels.
    for (const level of ladder.levels) {
      const theirs = ref.ladder.levels.find((l) => l.id === level.id);
      if (!theirs) continue;
      const mine = level.questions?.length ?? 0;
      const count = theirs.questions?.length ?? 0;
      if (mine !== count) {
        add(
          'error',
          'structure',
          files.levels,
          `the level "${level.id}" has ${mine} questions for "Where do I start?", but ${ref.lang} has ${count}: every language asks as many questions per level, so each answer leads to the same level and the same pages exist`,
        );
      }
    }
  }

  // Skill names: only for skills that exist, and one for each.
  if (input.names) {
    for (const id of Object.keys(input.names)) {
      if (!known.has(id)) add('error', 'skill-name', files.names, `names "${id}", which is not a skill of content/skills.yaml`);
    }
    for (const id of skills) {
      if (!input.names[id]) {
        add('warning', 'skill-name', files.names, `no name for the skill "${id}": the default language's name is shown (or the id)`);
      }
    }
  }

  // Every level that has lessons carries its own safety lesson.
  if (tracks.includes(SAFETY_TRACK)) {
    for (const id of levelIds) {
      const here = lessons.filter((l) => l.level === id);
      if (here.length && !here.some((l) => l.group === SAFETY_TRACK)) {
        add(
          'warning',
          'safety',
          files.levels,
          `the level "${id}" has lessons but none in the track "${SAFETY_TRACK}": every level carries its own safety lesson`,
        );
      }
    }
  }

  // Counted as the walk asks them: only levels with lessons take part, and with fewer than two
  // of those there is no "Where do I start?" at all (nothing to count).
  const withLessons = new Set(lessons.map((l) => l.level));
  if (ladder.levels.filter((l) => withLessons.has(l.id)).length >= 2) {
    const questions = whereWalk(ladder.levels, (id) => withLessons.has(id)).length;
    const written = ladder.levels.reduce((n, l) => n + (l.questions?.length ?? 0), 0);
    if (questions < WHERE_QUESTIONS.min || questions > WHERE_QUESTIONS.max) {
      const skipped =
        written > questions
          ? ` (${written - questions} of the ${written} questions in the file are not asked: they belong to levels up to the first level with lessons, or after the last)`
          : '';
      add(
        'warning',
        'where',
        files.levels,
        `"Where do I start?" asks ${questions} questions in all${skipped}: aim for ${WHERE_QUESTIONS.min} to ${WHERE_QUESTIONS.max} (one per page)`,
      );
    }
  }
  return issues;
}

/**
 * Lessons that wait for each other: each uses a skill that only the others teach, so a learner
 * could start none of them. A lesson can be started when every skill it uses (and does not teach
 * itself) is taught by a lesson that can be started, or by no lesson at all (that is a warning of
 * its own). What is left over holds at least one cycle; each lesson in one gets an error.
 */
function cycles(lessons: readonly CurriculumLesson[], known: Set<string>): CurriculumIssue[] {
  const teachersOf = new Map<string, CurriculumLesson[]>();
  for (const l of lessons) for (const s of l.teaches) teachersOf.set(s, [...(teachersOf.get(s) ?? []), l]);
  const needs = new Map(
    lessons.map((l) => [l, l.uses.filter((s) => known.has(s) && !l.teaches.includes(s) && teachersOf.has(s))] as const),
  );

  const startable = new Set<CurriculumLesson>();
  for (let grew = true; grew; ) {
    grew = false;
    for (const l of lessons) {
      if (startable.has(l)) continue;
      if ((needs.get(l) ?? []).every((s) => (teachersOf.get(s) ?? []).some((t) => startable.has(t)))) {
        startable.add(l);
        grew = true;
      }
    }
  }
  const stuck = lessons.filter((l) => !startable.has(l));
  if (!stuck.length) return [];

  // Among the stuck lessons: l → t when t teaches a skill l waits for. Cycles = strongly connected parts.
  const unmet = (l: CurriculumLesson) => (needs.get(l) ?? []).filter((s) => !(teachersOf.get(s) ?? []).some((t) => startable.has(t)));
  const edges = new Map(stuck.map((l) => [l, [...new Set(unmet(l).flatMap((s) => teachersOf.get(s) ?? []))]] as const));
  const issues: CurriculumIssue[] = [];
  for (const part of stronglyConnected(stuck, (l) => edges.get(l) ?? [])) {
    if (part.length < 2) continue;
    const inPart = new Set(part);
    const members = baseOrder(part);
    const chain = members
      .map((l) => {
        const why = unmet(l)
          .map((s) => {
            const by = (teachersOf.get(s) ?? []).filter((t) => inPart.has(t)).map((t) => t.id);
            return by.length ? `"${s}" (taught only by ${by.join(', ')})` : '';
          })
          .filter(Boolean);
        return `${l.id} uses ${why.join(' and ')}`;
      })
      .join('; ');
    for (const l of members) {
      issues.push({
        rule: 'cycle',
        level: 'error',
        where: 'uses',
        message: `skills form a cycle, so a learner could start none of these lessons: ${chain}. Let one of them teach the skill itself, or take it out of uses`,
        lesson: l.id,
      });
    }
  }
  return issues;
}

/** Tarjan's algorithm: the strongly connected parts of a small graph. */
function stronglyConnected<T>(nodes: readonly T[], next: (n: T) => readonly T[]): T[][] {
  let counter = 0;
  const index = new Map<T, number>();
  const low = new Map<T, number>();
  const stack: T[] = [];
  const onStack = new Set<T>();
  const parts: T[][] = [];
  const visit = (n: T) => {
    index.set(n, counter);
    low.set(n, counter);
    counter++;
    stack.push(n);
    onStack.add(n);
    for (const m of next(n)) {
      if (!index.has(m)) {
        visit(m);
        low.set(n, Math.min(low.get(n) ?? 0, low.get(m) ?? 0));
      } else if (onStack.has(m)) {
        low.set(n, Math.min(low.get(n) ?? 0, index.get(m) ?? 0));
      }
    }
    if (low.get(n) === index.get(n)) {
      const part: T[] = [];
      for (let m = stack.pop(); m !== undefined; m = stack.pop()) {
        onStack.delete(m);
        part.push(m);
        if (m === n) break;
      }
      parts.push(part);
    }
  };
  for (const n of nodes) if (!index.has(n)) visit(n);
  return parts;
}
