/// <reference path="../pb_data/types.d.ts" />
/**
 * Lessons 23 and 20 rewritten whole (src/lib/progress/moves.ts, rows 2026-12-rework-23 and
 * 2026-12-rework-20): every old step goes out. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    for (const lesson of ['23-type-text', '20-browser-extensions']) {
      app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step >= 1').bind({ lesson }).execute();
    }
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
