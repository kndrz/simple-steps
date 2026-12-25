/// <reference path="../pb_data/types.d.ts" />
/**
 * Lesson 22 per computer (src/lib/progress/moves.ts, row 2026-12-devices-22). The last step (6) stays the
 * phones'; a computer's (7) comes in after it, so no step moves, and each old tick of step 6 gets a twin on 7
 * (same time, same `undone`), unless the learner already has a row there. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    const plans = [{ lesson: '22-find-a-recipe', moves: [], twins: [[6, 7]] }];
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
