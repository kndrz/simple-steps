/// <reference path="../pb_data/types.d.ts" />
/**
 * Lesson 28 per phone (src/lib/progress/moves.ts, row 2026-12-devices-28): steps 3 and 5, written once for both
 * phones, become Android's, and each gets an iPhone's version right after it (4 and 7). The server's rows move as each
 * device's numbers do: 4 → 5, 5 → 6, 6 → 8; then each old tick gets a twin on the iPhone's version (same time, same
 * `undone`): 3 → 4, 6 → 7, unless the learner already has a row there. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    const lesson = '28-ask-ai-screen';
    // Two passes keep the unique (user, lesson, step) index: out of the way first (negative), then into place.
    for (const [from, to] of [
      [4, 5],
      [5, 6],
      [6, 8],
    ]) {
      app
        .db()
        .newQuery('UPDATE progress SET step = {:to} WHERE lesson = {:lesson} AND step = {:from}')
        .bind({ lesson, from, to: -to })
        .execute();
    }
    app.db().newQuery('UPDATE progress SET step = -step WHERE lesson = {:lesson} AND step < 0').bind({ lesson }).execute();
    for (const [from, to] of [
      [3, 4],
      [6, 7],
    ]) {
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
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
