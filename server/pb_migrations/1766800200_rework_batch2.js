/// <reference path="../pb_data/types.d.ts" />
/**
 * Batch 2 rewritten whole (src/lib/progress/moves.ts, rows 2026-12-rework-24, -06, -08 and
 * -11): every old step goes out. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    for (const lesson of ['24-take-photo', '06-letter-photo', '08-part-photo', '11-explain-document']) {
      app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step >= 1').bind({ lesson }).execute();
    }
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
