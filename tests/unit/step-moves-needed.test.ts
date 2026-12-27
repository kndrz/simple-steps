/**
 * CI's check that a live lesson's steps change places only with a step move and its server migration
 * (scripts/step-moves-needed.ts). Lesson 72's split of 2026-12-25 is the example: on main it had 4 steps, and
 * its "how long" step (3) became Android's 3 and an iPhone's 4, so "stop" went from 4 to 5.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  changedPlaces,
  deviceTicks,
  lessonProblems,
  lossProblems,
  migrationProblems,
  readSteps,
  rowProblems,
  type StepMark,
  sampleTicks,
  serverTicks,
  touchesServer,
} from '../../scripts/step-moves-needed';
import type { StepMove } from '../../src/lib/progress/moves';

const site = { features: { emailCodeLogin: false }, allowUnverified: true };
const mark = (title: string, task = true, devices = ''): StepMark => ({ title, devices, task });

const before = [mark('Start', true, 'android'), mark('Start', true, 'iphone'), mark('How long'), mark('Stop')];
const after = [
  mark('Start', true, 'android'),
  mark('Start', true, 'iphone'),
  mark('How long and who', true, 'android'),
  mark('How long', true, 'iphone'),
  mark('Stop'),
];
const split: StepMove = { id: 't-72', lesson: 'l72', inserted: [4], copied: [[3, 4]] };

/** A migration written like server/pb_migrations/1766801800_devices_23.js, with this plan. */
function migration(lesson: string, moves: number[][], twins: number[][]): { name: string; source: string } {
  const shipped = readFileSync('server/pb_migrations/1766801800_devices_23.js', 'utf8');
  const source = shipped.replace(/const plans = \[.*\];/, `const plans = [${JSON.stringify({ lesson, moves, twins })}];`);
  expect(source, 'the plan of 1766801800_devices_23.js is on one line').not.toBe(shipped);
  return { name: `t_${lesson}.js`, source };
}

describe('which lessons count, and when their steps changed places', () => {
  const lesson = (front: string) =>
    `---\nid: x\n${front}steps:\n  - title: A\n    kind: do\n    only: [iphone, android]\n  - title: B\n    kind: read\n---\nText`;

  it('reads the steps, and whether learners can tick them on that site', () => {
    expect(readSteps(lesson(''), site)).toEqual({ live: true, steps: [mark('A', true, 'android iphone'), mark('B', false)] });
    expect(readSteps(lesson('status: review\n'), site)?.live).toBe(false);
    expect(readSteps(lesson('draft: true\n'), site)?.live).toBe(false);
    expect(readSteps(lesson('needs: emailCodeLogin\n'), site)?.live).toBe(false);
    expect(readSteps(lesson('unverified: "from a help page"\n'), site)?.live).toBe(true);
    expect(readSteps(lesson('unverified: "from a help page"\n'), { ...site, allowUnverified: false })?.live).toBe(false);
    expect(readSteps('---\nid: x\nsteps: []\n---\n', site)?.live).toBe(false);
    expect(readSteps(undefined, site)).toBeUndefined();
  });

  it('sees a step come in, go out or move, and one turn into a task or stop being one', () => {
    expect(changedPlaces(before, after)).toBe(
      "4 steps there, 5 here, and step 3 changed (every device → android): if a new step is another device's version of it, its row copies the tick (copied)",
    );
    expect(changedPlaces(before, before.slice(0, 3))).toBe('4 steps there, 3 here');
    expect(changedPlaces(before, [...before.slice(0, 2), mark('Stop'), mark('How long')])).toBe('step 3 („How long“) is step 4 here');
    expect(changedPlaces(before, [...before.slice(0, 3), mark('Stop', false)])).toBe('step 4 stops being a task');
    expect(changedPlaces([mark('Look', false), mark('Do')], [mark('Look'), mark('Do')])).toBe('step 1 turns into a task');
  });

  it('steps to read added at the end keep the numbers, unless a step before them now serves other devices', () => {
    expect(changedPlaces(before, [...before, mark('Good to know', false)])).toBeUndefined();
    // Lesson 22 (#255): its last step became the phones', and the computers' version came in after it.
    const then = [mark('Read'), mark('Find')];
    expect(changedPlaces(then, [mark('Read'), mark('Find', true, 'android iphone'), mark('Find', true, 'mac windows')])).toContain(
      '2 steps there, 3 here, and step 2 changed (every device → android iphone)',
    );
  });

  it('a task added at the end needs a row, no migration: who had finished the lesson stays finished', () => {
    // Lessons 17, 18 and 19 got a step of the learner's own at the end (2026-12-step4-17).
    const now = [...before, mark('Good to know', false), mark('Your own')];
    expect(changedPlaces(before, now)).toBe(
      '4 steps there, 6 here, with a new task at the end (step 6): a row names it (inserted: [5, 6]; no number moves), so the lesson stays finished for a learner who had finished it',
    );
    const row: StepMove = { id: 't', lesson: 'l72', inserted: [5, 6] };
    const versions = [{ lang: 'en', before, now }];
    expect(lessonProblems('l72', versions, [], [], 'main').problems).toEqual([
      expect.stringContaining('with a new task at the end (step 6)'),
    ]);
    expect(lessonProblems('l72', versions, [row], [], 'main')).toEqual({ problems: [], notes: [] });
  });

  it('a rework with new titles and more steps can hide one that came in before the end', () => {
    const then = [mark('A'), mark('B'), mark('C'), mark('D')];
    expect(changedPlaces(then, [mark('A2'), mark('New'), mark('B2'), mark('C2'), mark('D2')])).toContain(
      "with most titles new (0 of 4 in place), so where the new steps came in can't be told",
    );
    // Half of them in place, and the new one at the end: a step added at the end.
    expect(changedPlaces(then, [mark('A'), mark('B'), mark('C2'), mark('D2'), mark('E', false)])).toBeUndefined();
  });

  it('a new title or other devices for a step in its place keep the numbers', () => {
    expect(changedPlaces(before, before)).toBeUndefined();
    expect(changedPlaces(before, [...before.slice(0, 3), mark('Stop when you are done')])).toBeUndefined();
    expect(changedPlaces(before, [...before.slice(0, 2), mark('How long', true, 'android'), mark('Stop')])).toBeUndefined();
  });
});

describe("a lesson's new rows, against its steps on main and here", () => {
  it('passes the rows that put every step where it is now, either way round', () => {
    expect(rowProblems(before, after, [split])).toEqual([]);
    // Android's version as the newcomer instead: the old step 3 is the iPhone's 4 now.
    expect(rowProblems(before, after, [{ id: 't', lesson: 'l72', inserted: [3], copied: [[4, 3]] }])).toEqual([]);
  });

  it('names a step the rows put elsewhere, and a count that does not add up', () => {
    expect(rowProblems(before, after, [{ id: 't', lesson: 'l72', inserted: [5] }])).toEqual([
      'step 4 („Stop“) is step 5 here, but its rows put it at 4',
    ]);
    expect(rowProblems(before, after, [{ id: 't', lesson: 'l72', inserted: [4, 5] }])).toEqual([
      'its new rows make its 4 steps 6, but it has 5 here',
    ]);
  });

  it('names numbers a row cannot have', () => {
    expect(rowProblems(before, after, [{ id: 't', lesson: 'l72', removed: [7], inserted: [4, 5] }])).toEqual([
      'row t: removed: [7] must name steps of the 4 it had then, ascending',
    ]);
    expect(rowProblems(before, after, [{ id: 't', lesson: 'l72', inserted: [6] }])).toEqual([
      'row t: inserted: [6] must name places among the 5 steps after it, ascending',
    ]);
    expect(rowProblems(before, after, [{ id: 't', lesson: 'l72', inserted: [4], copied: [[3, 9]] }])).toEqual([
      'row t: copied: [3, 9] must name two steps of the 5 after it',
    ]);
  });

  it('a step that turns into a task is taken out and put back in', () => {
    const then = [mark('Look', false), mark('Do')];
    const now = [mark('Look'), mark('Do')];
    expect(rowProblems(then, now, [{ id: 't', lesson: 'l', inserted: [] }])).toEqual([
      'step 1 turns into a task here (step 1): its row takes it out and puts it back in (removed: [1], inserted: [1])',
    ]);
    expect(rowProblems(then, now, [{ id: 't', lesson: 'l', removed: [1], inserted: [1] }])).toEqual([]);
  });

  it('applies several rows in order', () => {
    const rows: StepMove[] = [
      { id: 't1', lesson: 'l72', inserted: [4] },
      { id: 't2', lesson: 'l72', removed: [5], inserted: [5] },
    ];
    expect(rowProblems(before, after, rows)).toEqual([]);
  });
});

describe('a lesson in every language it is live in', () => {
  const done = migration('l72', [[4, 5]], [[3, 4]]);

  it('passes when each language shows the change its rows describe, and checks the migration once', () => {
    const versions = [
      { lang: 'en', before, now: after },
      { lang: 'lt', before, now: after },
    ];
    expect(lessonProblems('l72', versions, [split], [done], 'main')).toEqual({ problems: [], notes: [] });
    expect(lessonProblems('l72', versions, [split], [], 'main').problems).toEqual([
      expect.stringMatching(/^l72: its rows move, drop or copy ticks, and no new migration/),
    ]);
  });

  it("names a language whose steps didn't change when the rows move them, and still checks the migration", () => {
    const versions = [
      { lang: 'en', before, now: before },
      { lang: 'lt', before, now: after },
    ];
    expect(lessonProblems('l72', versions, [split], [], 'main').problems).toEqual([
      "en/l72: its steps are main's, but the new rows (t-72) move them, as lt's changed: every language of a lesson keeps the same steps",
      expect.stringMatching(/^l72: its rows move, drop or copy ticks, and no new migration/),
    ]);
  });

  it('without rows, names each language whose steps changed places', () => {
    const versions = [
      { lang: 'en', before, now: before },
      { lang: 'lt', before, now: after },
    ];
    expect(lessonProblems('l72', versions, [], [], 'main').problems).toEqual([
      expect.stringMatching(/^lt\/l72: against main, 4 steps there, 5 here, and step 3 changed .* No new row in STEP_MOVES names it/),
    ]);
  });

  it("a row for steps that are already the base's gets a note, not a check", () => {
    expect(lessonProblems('l72', [{ lang: 'lt', before: after, now: after }], [split], [], 'main')).toEqual({
      problems: [],
      notes: ["l72: new rows (t-72) but its steps are main's: not checked (a change already there?)"],
    });
  });
});

describe("the server's migration does what the rows do", () => {
  it('only rows that move, drop or copy a tick need one', () => {
    expect(touchesServer(4, [{ id: 't', lesson: 'l', inserted: [5] }])).toBe(false);
    expect(touchesServer(4, [split])).toBe(true);
    expect(touchesServer(4, [{ id: 't', lesson: 'l', inserted: [5], copied: [[4, 5]] }])).toBe(true);
    expect(touchesServer(4, [{ id: 't', lesson: 'l', removed: [4], inserted: [] }])).toBe(true);
    expect(migrationProblems('l', 4, [{ id: 't', lesson: 'l', inserted: [5] }], [])).toEqual([]);
  });

  it("a migration like 1766801800_devices_23.js moves the server's ticks as the rows move a device's", () => {
    const ticks = sampleTicks(4);
    const done = migration('l72', [[4, 5]], [[3, 4]]);
    expect(serverTicks('l72', ticks, [done])).toEqual(deviceTicks(ticks, [split]));
    expect(deviceTicks(ticks, [split]).filter((t) => t.user === 'b')).toEqual([
      { user: 'b', step: 1, at: '2026-01-01 00:16:41.000Z', undone: true },
      { user: 'b', step: 3, at: '2026-01-01 00:16:43.000Z', undone: false },
      { user: 'b', step: 4, at: '2026-01-01 00:16:43.000Z', undone: false },
    ]);
    expect(migrationProblems('l72', 4, [split], [done])).toEqual([]);
  });

  it('names a missing migration, and one for another lesson', () => {
    const none = [expect.stringContaining('no new migration in server/pb_migrations names it')];
    expect(migrationProblems('l72', 4, [split], [])).toEqual(none);
    expect(migrationProblems('l72', 4, [split], [migration('other', [[4, 5]], [[3, 4]])])).toEqual(none);
  });

  it('names a migration that leaves the ticks elsewhere', () => {
    const [wrongWay] = migrationProblems('l72', 4, [split], [migration('l72', [[4, 5]], [[4, 3]])]);
    expect(wrongWay).toContain("the migration t_l72.js leaves the server's ticks elsewhere");
    expect(wrongWay).toContain('a device: a:1←1, a:2←2, a:3←3, a:4←3, a:5←4');
    expect(wrongWay).toContain('server:   a:1←1, a:2←2, a:3←3, a:5←4');
    expect(migrationProblems('l72', 4, [split], [migration('l72', [], [[3, 4]])])[0]).toContain('leaves the server');
  });

  it('keeps one row per learner, lesson and step, as PocketBase does', () => {
    const clash = {
      name: 't_clash.js',
      source:
        "migrate((app) => { app.db().newQuery('UPDATE progress SET step = 4 WHERE lesson = {:lesson} AND step = 3').bind({ lesson: 'l72' }).execute(); });",
    };
    expect(migrationProblems('l72', 4, [split], [clash])[0]).toMatch(/t_clash\.js did not run on a copy of the progress table \(.*UNIQUE/);
  });

  it('names a migration that needs more of PocketBase than a step move uses', () => {
    const other = { name: 't_other.js', source: "migrate((app) => { app.findCollectionByNameOrId('progress'); /* 'l72' */ });" };
    expect(migrationProblems('l72', 4, [split], [other])[0]).toContain('t_other.js did not run on a copy of the progress table');
  });
});

describe('what learners of a live site would lose with the next deploy', () => {
  const site = { siteId: 'my-site', url: 'https://site.example' };
  const gone = [
    { lang: 'lt', id: '12-a', here: false },
    { lang: 'en', id: '13-b', here: true },
  ];
  const none = new Set<string>();

  it('names a lesson that is gone and one that lost its steps, and how to say it is meant', () => {
    const problems = lossProblems(site, site, gone, none, 'main');
    expect(problems).toEqual([
      expect.stringMatching(/^lt\/12-a: live on main, gone here: .*section: Removed\) that names `12-a`$/),
      expect.stringMatching(/^en\/13-b: live on main, without its steps here/),
    ]);
    expect(lossProblems(site, site, gone, new Set(['12-a']), 'main')).toEqual([problems[1]]);
    expect(lossProblems(site, site, gone, new Set(['en', '12-a']), 'main')).toEqual([]);
  });

  it("another siteId: every learner's progress is out of sight", () => {
    expect(lossProblems(site, { ...site, siteId: 'my-new-site' }, [], none, 'main')).toEqual([
      'site.config.yaml: siteId is my-new-site here, my-site on main: every learner of this site would start from nothing',
    ]);
  });

  it("another address is another site (a fork's first setup): nobody loses anything there", () => {
    expect(lossProblems(site, { siteId: 'mi-sitio', url: 'https://sitio.example' }, gone, none, 'main')).toEqual([]);
  });
});
