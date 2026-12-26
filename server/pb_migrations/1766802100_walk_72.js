/// <reference path="../pb_data/types.d.ts" />
/**
 * Lesson 72's walk (src/lib/progress/moves.ts, row 2026-12-walk-72). "How long" (3) splits per phone: an
 * iPhone's comes in as 4, so "stop" goes from 4 to 5, then each old tick of 3 gets a twin on 4 (same time,
 * same `undone`), unless the learner already has a row there.
 * Step 0 (the lesson finished) stays. (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    const plans = [{ lesson: '72-share-location', moves: [[4, 5]], twins: [[3, 4]] }];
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
