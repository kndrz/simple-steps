/// <reference path="../pb_data/types.d.ts" />
/**
 * Lessons 9, 10, 11 and 22 (src/lib/progress/moves.ts, rows 2026-12-clear-09, -10, -11, -22): new
 * step entries came in (a copy step of its own; a phone's and a computer's version of a step). Each
 * device moves its own numbers once; the server's rows of those lessons move the same way here,
 * one new step after the other: every step from it on goes one up. Step 0 (the lesson finished)
 * stays. (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    // Lesson id → the new steps, by their number after the move, ascending (as the rows say).
    const inserted = {
      '09-quote-invoice': [5, 7],
      '10-client-reply': [6, 8],
      '11-explain-document': [2],
      '22-find-a-recipe': [6],
    };
    for (const [lesson, steps] of Object.entries(inserted)) {
      for (const step of steps) {
        // Two passes keep the unique (user, lesson, step) index: out of the way first, then into place.
        app
          .db()
          .newQuery('UPDATE progress SET step = -(step + 1) WHERE lesson = {:lesson} AND step >= {:step}')
          .bind({ lesson, step })
          .execute();
        app.db().newQuery('UPDATE progress SET step = -step WHERE lesson = {:lesson} AND step < 0').bind({ lesson }).execute();
      }
    }
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
