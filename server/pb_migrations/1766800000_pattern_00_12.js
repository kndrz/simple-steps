/// <reference path="../pb_data/types.d.ts" />
/**
 * Lessons 0 and 12 in the See, Do, Your own, Test pattern (src/lib/progress/moves.ts, rows
 * 2026-12-pattern-00 and 2026-12-pattern-12). Lesson 0: old steps 1 to 7 go out, old 8 to 10 (the
 * tab round trip, one per device) become 1 to 3, step 4 is new. Lesson 12: every old step goes
 * out. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    const zero = '00-how-to-use';
    app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step >= 1 AND step <= 7').bind({ lesson: zero }).execute();
    app.db().newQuery('UPDATE progress SET step = step - 7 WHERE lesson = {:lesson} AND step >= 8').bind({ lesson: zero }).execute();
    app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step >= 1').bind({ lesson: '12-scam-check' }).execute();
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
