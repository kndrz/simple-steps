/// <reference path="../pb_data/types.d.ts" />
/**
 * Lessons 12 and 26 per device (src/lib/progress/moves.ts, rows 2026-12-devices-12 and -26). The server's rows of
 * each lesson move as each device's numbers do, then each old tick gets a twin on the new versions of its task
 * (same time, same `undone`), unless the learner already has a row there. Step 0 (the lesson finished) stays.
 * Lesson 12: 3 → 4 and 4 → 7, then 2 → 3 and 4 → 5, 6. Lesson 26: 5 → 7, then 4 → 5, 6.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    const plans = [
      { lesson: '12-scam-check', moves: [[3, 4], [4, 7]], twins: [[2, 3], [4, 5], [4, 6]] },
      { lesson: '26-buy-cinema-ticket', moves: [[5, 7]], twins: [[4, 5], [4, 6]] },
    ];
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
