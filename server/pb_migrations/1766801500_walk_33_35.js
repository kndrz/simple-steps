/// <reference path="../pb_data/types.d.ts" />
/**
 * Lessons 33 and 35 after the beginner walk (src/lib/progress/moves.ts, rows 2026-12-walk-33 and 2026-12-walk-35).
 * Lesson 33: emptying the trash (6 and 7) goes to the end, so its old rows go, and removing an app moves up: 8 → 6,
 * 9 → 7. Lesson 35: step 4 (show what you see) is a step to read now, so its old rows go. Step 0 (the lesson
 * finished) stays. (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step IN (6, 7)').bind({ lesson: '33-free-space' }).execute();
    // 6 and 7 are free now, so the unique (user, lesson, step) index holds.
    for (const [from, to] of [
      [8, 6],
      [9, 7],
    ]) {
      app
        .db()
        .newQuery('UPDATE progress SET step = {:to} WHERE lesson = {:lesson} AND step = {:from}')
        .bind({ lesson: '33-free-space', from, to })
        .execute();
    }
    app.db().newQuery('DELETE FROM progress WHERE lesson = {:lesson} AND step = 4').bind({ lesson: '35-video-call' }).execute();
  },
  (_app) => {
    // Back: nothing. The numbers stay today's.
  },
);
