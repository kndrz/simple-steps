/// <reference path="../pb_data/types.d.ts" />
/**
 * Lessons 17, 18 and 19 get a "Your own" step at the end, step 4 (src/lib/progress/moves.ts, rows
 * 2026-12-step4-17, -18 and -19). No step moves. Since batch 5 (1766800500_rework_batch5) these
 * lessons had 3 steps, so a row on step 4 or later can only be left over: it goes, so the new step
 * starts unticked. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    for (const lesson of ['17-gemini', '18-claude', '19-copilot']) {
      app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step >= 4').bind({ lesson }).execute();
    }
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
