/// <reference path="../pb_data/types.d.ts" />
/**
 * Lesson 28 rewritten whole (src/lib/progress/moves.ts, row 2026-12-rework-28): every old step
 * goes out. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step >= 1').bind({ lesson: '28-ask-ai-screen' }).execute();
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
