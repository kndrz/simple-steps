/// <reference path="../pb_data/types.d.ts" />
/**
 * Batch 3 rewritten whole (src/lib/progress/moves.ts, rows 2026-12-rework-07, -13, -09 and
 * -10): every old step goes out. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    for (const lesson of ['07-family-message', '13-what-is-ai', '09-quote-invoice', '10-client-reply']) {
      app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step >= 1').bind({ lesson }).execute();
    }
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
