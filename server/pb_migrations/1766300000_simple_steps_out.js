/// <reference path="../pb_data/types.d.ts" />
/**
 * Steps out again (owner 2026-12-21, "simple first"; src/lib/progress/moves.ts, the rows
 * 2026-12-simple-*): lessons 6 and 11 lost their first step, lessons 10 and 12 the cover-up steps
 * they got on 2026-12-20, lesson 8 its last step and lesson 9 its first (notes on paper). Each
 * device moves its own numbers once; the server's rows of those lessons (ticks and taken-away
 * ticks since 1766220000_ticks_not_visits) move the same way here: the removed step's row goes,
 * every later step moves one down.
 * Step 0 (the lesson finished) stays. A card printed before keeps its old numbers (moves.ts, the
 * limits). (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    // Lesson id → the steps that went out, by their number before this move.
    const removed = {
      '06-letter-photo': [1],
      '08-part-photo': [6],
      '09-quote-invoice': [1],
      '10-client-reply': [2],
      '11-explain-document': [1],
      '12-scam-check': [3],
    };
    for (const [lesson, steps] of Object.entries(removed)) {
      // Highest first, so each number below it is still the old one.
      for (const step of [...steps].sort((a, b) => b - a)) {
        app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step = {:step}').bind({ lesson, step }).execute();
        // Two passes keep the unique (user, lesson, step) index: out of the way first, then one down.
        app
          .db()
          .newQuery('UPDATE progress SET step = -(step - 1) WHERE lesson = {:lesson} AND step > {:step}')
          .bind({ lesson, step })
          .execute();
        app.db().newQuery('UPDATE progress SET step = -step WHERE lesson = {:lesson} AND step < 0').bind({ lesson }).execute();
      }
    }
  },
  (_app) => {
    // Back: nothing. A removed step's row cannot come back, and the later numbers are today's.
  },
);
