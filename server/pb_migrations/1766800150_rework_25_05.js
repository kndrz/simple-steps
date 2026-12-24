/// <reference path="../pb_data/types.d.ts" />
/**
 * Lessons 25 and 05 rewritten whole (src/lib/progress/moves.ts, rows 2026-12-rework-25 and
 * 2026-12-rework-05): every old step goes out. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    for (const lesson of ['25-copy-paste', '05-first-ai-question']) {
      app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step >= 1').bind({ lesson }).execute();
    }
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
