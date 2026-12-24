/// <reference path="../pb_data/types.d.ts" />
/**
 * Lesson 8 (src/lib/progress/moves.ts, row 2026-12-try-08): a new step 2 ("try the same"), so every
 * step from 2 on goes one up. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    const lesson = '08-part-photo';
    // Two passes keep the unique (user, lesson, step) index: out of the way first, then into place.
    app
      .db()
      .newQuery('UPDATE progress SET step = -(step + 1) WHERE lesson = {:lesson} AND step >= {:step}')
      .bind({ lesson, step: 2 })
      .execute();
    app.db().newQuery('UPDATE progress SET step = -step WHERE lesson = {:lesson} AND step < 0').bind({ lesson }).execute();
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
