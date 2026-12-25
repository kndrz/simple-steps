/// <reference path="../pb_data/types.d.ts" />
/**
 * A computer's own steps (src/lib/progress/moves.ts, rows 2026-12-computer-05, -11 and -31): each
 * came in right after the phone's version of the same task. The server's rows move as each device's
 * numbers do: lesson 5's steps from 3 on go one up; lesson 11's step 3 becomes 4 (the new steps are
 * 3 and 5); lesson 31 keeps its numbers (6 and 7 come after its last step). Then each tick row of the
 * phone's step gets a twin on the computer's step (same time, same `undone`), unless the learner
 * already has a row there. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    // Two passes keep the unique (user, lesson, step) index: out of the way first, then into place.
    for (const [lesson, from] of [
      ['05-first-ai-question', 3],
      ['11-explain-document', 3],
    ]) {
      app
        .db()
        .newQuery('UPDATE progress SET step = -(step + 1) WHERE lesson = {:lesson} AND step >= {:from}')
        .bind({ lesson, from })
        .execute();
      app.db().newQuery('UPDATE progress SET step = -step WHERE lesson = {:lesson} AND step < 0').bind({ lesson }).execute();
    }
    // The id is the table's own default (PocketBase's: "r" and 14 hex digits).
    for (const [lesson, from, to] of [
      ['05-first-ai-question', 2, 3],
      ['11-explain-document', 2, 3],
      ['11-explain-document', 4, 5],
      ['31-take-screenshot', 5, 6],
      ['31-take-screenshot', 5, 7],
    ]) {
      app
        .db()
        .newQuery(
          'INSERT INTO progress (user, lesson, step, done_at, undone) ' +
            'SELECT p.user, p.lesson, {:to}, p.done_at, p.undone FROM progress p ' +
            'WHERE p.lesson = {:lesson} AND p.step = {:from} AND NOT EXISTS ' +
            '(SELECT 1 FROM progress q WHERE q.user = p.user AND q.lesson = p.lesson AND q.step = {:to})',
        )
        .bind({ lesson, from, to })
        .execute();
    }
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
