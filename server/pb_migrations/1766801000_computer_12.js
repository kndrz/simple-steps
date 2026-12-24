/// <reference path="../pb_data/types.d.ts" />
/**
 * Lesson 12 (src/lib/progress/moves.ts, row 2026-12-computer-12): a computer's own version of steps
 * 2 and 3 comes right after the phone's, so the new steps are 3 and 5: old step 4 becomes 6, old
 * step 3 becomes 4. Then each tick row of a phone step gets a twin on the computer's step (same
 * time, same `undone`), unless the learner already has a row there. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    const lesson = '12-scam-check';
    // Two passes keep the unique (user, lesson, step) index: out of the way first, then into place.
    for (const [from, by] of [
      [4, 2],
      [3, 1],
    ]) {
      app
        .db()
        .newQuery('UPDATE progress SET step = -(step + {:by}) WHERE lesson = {:lesson} AND step = {:from}')
        .bind({ lesson, from, by })
        .execute();
    }
    app.db().newQuery('UPDATE progress SET step = -step WHERE lesson = {:lesson} AND step < 0').bind({ lesson }).execute();
    // The id is the table's own default (PocketBase's: "r" and 14 hex digits).
    for (const [from, to] of [
      [2, 3],
      [4, 5],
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
