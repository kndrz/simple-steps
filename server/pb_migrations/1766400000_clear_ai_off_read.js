/// <reference path="../pb_data/types.d.ts" />
/**
 * Lesson 21 (src/lib/progress/moves.ts, row 2026-12-clear-21): a step to read, where Edge's switch
 * is, came in as step 9, before the one task "Switch it off" (old 9, now 10). Each device moves
 * its own numbers once; the server's rows of the lesson move the same way here: every step from 9
 * on goes one up, so the tick of "Switch it off" stays on it. Step 0 (the lesson finished) stays.
 * (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    const lesson = '21-ai-in-browser';
    // Two passes keep the unique (user, lesson, step) index: out of the way first, then into place.
    app.db().newQuery('UPDATE progress SET step = -(step + 1) WHERE lesson = {:lesson} AND step >= 9').bind({ lesson }).execute();
    app.db().newQuery('UPDATE progress SET step = -step WHERE lesson = {:lesson} AND step < 0').bind({ lesson }).execute();
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
