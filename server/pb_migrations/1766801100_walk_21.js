/// <reference path="../pb_data/types.d.ts" />
/**
 * Lesson 21 after the first beginner walk-through (src/lib/progress/moves.ts, row 2026-12-walk-21):
 * step 9 (switch it off in Edge) is a step to do now, so its old rows go. Step 0 (the lesson
 * finished) stays. (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step = 9').bind({ lesson: '21-ai-in-browser' }).execute();
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
