/// <reference path="../pb_data/types.d.ts" />
/**
 * A task written once per device (src/lib/progress/moves.ts, rows 2026-12-twins-*): the earlier rows
 * left an old tick on the phone's version of the task only, so a learner who had finished the lesson
 * on a computer found the computer's version unticked. Each tick row of the phone's version gets a
 * twin on the computer's version (same time, same `undone`), unless the learner already has a row
 * there (their own tick on that device stays). (Nothing at the top level: migration files may share
 * one script engine.)
 */
migrate(
  (app) => {
    // Lesson id → [the phone's step, the computer's step], as the rows say.
    const twins = {
      '09-quote-invoice': [[6, 7]],
      '10-client-reply': [[7, 8]],
      '11-explain-document': [[1, 2]],
      '23-type-text': [
        [4, 5],
        [6, 7],
        [8, 9],
      ],
      '25-copy-paste': [
        [2, 3],
        [4, 5],
        [6, 7],
      ],
    };
    for (const [lesson, pairs] of Object.entries(twins)) {
      for (const [from, to] of pairs) {
        // The id is the table's own default (PocketBase's: "r" and 14 hex digits).
        app
          .db()
          .newQuery(
            'INSERT INTO progress (user, lesson, step, done_at, undone) ' +
              'SELECT p.user, p.lesson, {:to}, p.done_at, p.undone FROM progress p ' +
              'WHERE p.lesson = {:lesson} AND p.step = {:from} AND NOT EXISTS ' +
              '(SELECT 1 FROM progress q WHERE q.user = p.user AND q.lesson = p.lesson AND q.step = {:to})',
          )
          .bind({ lesson, from, to })
          .execute();
      }
    }
  },
  (_app) => {
    // Back: nothing. A copied tick is a tick on today's step; the device keeps it too.
  },
);
