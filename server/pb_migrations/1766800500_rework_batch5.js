/// <reference path="../pb_data/types.d.ts" />
/**
 * Batch 5 rewritten whole (src/lib/progress/moves.ts, rows 2026-12-rework-01, -03, -16,
 * -17, -18 and -19): every old step goes out. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    for (const lesson of ['01-email', '03-passwords', '16-chatgpt', '17-gemini', '18-claude', '19-copilot']) {
      app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step >= 1').bind({ lesson }).execute();
    }
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
