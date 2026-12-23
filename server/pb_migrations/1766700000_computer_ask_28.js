/// <reference path="../pb_data/types.d.ts" />
/**
 * Lesson 28 (src/lib/progress/moves.ts, row 2026-12-computer-28): step 3, ask what to press, got a
 * computer's version (step 8) right after the phone's (step 7). The server's rows of that lesson move
 * as each device's numbers do: every step from 8 on goes one up; then each tick row of step 7 gets a
 * twin on step 8 (same time, same `undone`), unless the learner already has a row there. Step 0 (the
 * lesson finished) stays. (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    const lesson = '28-ask-ai-screen';
    // Two passes keep the unique (user, lesson, step) index: out of the way first, then into place.
    app
      .db()
      .newQuery('UPDATE progress SET step = -(step + 1) WHERE lesson = {:lesson} AND step >= {:step}')
      .bind({ lesson, step: 8 })
      .execute();
    app.db().newQuery('UPDATE progress SET step = -step WHERE lesson = {:lesson} AND step < 0').bind({ lesson }).execute();
    // The id is the table's own default (PocketBase's: "r" and 14 hex digits).
    app
      .db()
      .newQuery(
        'INSERT INTO progress (user, lesson, step, done_at, undone) ' +
          'SELECT p.user, p.lesson, {:to}, p.done_at, p.undone FROM progress p ' +
          'WHERE p.lesson = {:lesson} AND p.step = {:from} AND NOT EXISTS ' +
          '(SELECT 1 FROM progress q WHERE q.user = p.user AND q.lesson = p.lesson AND q.step = {:to})',
      )
      .bind({ lesson, from: 7, to: 8 })
      .execute();
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
