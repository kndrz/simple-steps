/// <reference path="../pb_data/types.d.ts" />
/**
 * Lesson 23 per computer (src/lib/progress/moves.ts, row 2026-12-devices-23). The computer's step 5 stays
 * Windows'; a Mac's (6) and a Chromebook's (7) come in after it, so steps 6 to 9 become 8 to 11, then each old
 * tick of step 5 gets a twin on 6 and 7 (same time, same `undone`), unless the learner already has a row there.
 * Step 0 (the lesson finished) stays. (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    const plans = [{ lesson: '23-type-text', moves: [[6, 8], [7, 9], [8, 10], [9, 11]], twins: [[5, 6], [5, 7]] }];
    for (const { lesson, moves, twins } of plans) {
      // Two passes keep the unique (user, lesson, step) index: out of the way first (negative), then into place.
      for (const [from, to] of moves) {
        app
          .db()
          .newQuery('UPDATE progress SET step = {:to} WHERE lesson = {:lesson} AND step = {:from}')
          .bind({ lesson, from, to: -to })
          .execute();
      }
      app.db().newQuery('UPDATE progress SET step = -step WHERE lesson = {:lesson} AND step < 0').bind({ lesson }).execute();
      for (const [from, to] of twins) {
        // The id is the table's own default (PocketBase's: "r" and 14 hex digits).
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
    }
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
