/// <reference path="../pb_data/types.d.ts" />
/**
 * Lessons 0 and 12 in the See, Do, Your own, Test pattern (src/lib/progress/moves.ts, rows
 * 2026-12-pattern-00 and 2026-12-pattern-12). Lesson 0: step 3, the "I did it" box, is now a step
 * to read: its ticks go. Lesson 12: every old step goes out. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step = 3').bind({ lesson: '00-how-to-use' }).execute();
    app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step >= 1').bind({ lesson: '12-scam-check' }).execute();
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
