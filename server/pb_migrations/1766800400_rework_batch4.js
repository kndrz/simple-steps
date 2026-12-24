/// <reference path="../pb_data/types.d.ts" />
/**
 * Batch 4 rewritten whole (src/lib/progress/moves.ts, rows 2026-12-rework-04, -30 and
 * -29): every old step goes out. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    for (const lesson of ['04-scams', '30-fake-ads', '29-confirm-on-phone']) {
      app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step >= 1').bind({ lesson }).execute();
    }
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
