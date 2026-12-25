/// <reference path="../pb_data/types.d.ts" />
/**
 * Lesson 25's copy step per device (src/lib/progress/moves.ts, row 2026-12-devices-25): step 2 becomes the phones',
 * and a computer's version comes right after it (3). The server's rows move one on: 3 → 4, 4 → 5, 5 → 6, 6 → 7.
 * Step 2 is a step to read, so no tick gets a twin. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    const lesson = '25-copy-paste';
    // Two passes keep the unique (user, lesson, step) index: out of the way first (negative), then into place.
    for (const [from, to] of [
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
    ]) {
      app
        .db()
        .newQuery('UPDATE progress SET step = {:to} WHERE lesson = {:lesson} AND step = {:from}')
        .bind({ lesson, from, to: -to })
        .execute();
    }
    app.db().newQuery('UPDATE progress SET step = -step WHERE lesson = {:lesson} AND step < 0').bind({ lesson }).execute();
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
