/// <reference path="../pb_data/types.d.ts" />
/**
 * Lesson 5's first task (src/lib/progress/moves.ts, row 2026-12-ai-first-05). Step 1 was an example to read and is
 * a task now (send a question in a drawn AI chat), so its old rows go; no number moves. Step 0 (the lesson
 * finished) stays. (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step = 1').bind({ lesson: '05-first-ai-question' }).execute();
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
