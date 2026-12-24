/// <reference path="../pb_data/types.d.ts" />
/**
 * Lesson 26 in the See, Do, Your own, Test pattern (src/lib/progress/moves.ts, row
 * 2026-12-pattern-26): every old step goes out, the five new ones start unticked. Step 0 (the
 * lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step >= 1').bind({ lesson: '26-buy-cinema-ticket' }).execute();
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
