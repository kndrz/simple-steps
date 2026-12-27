/// <reference path="../pb_data/types.d.ts" />
/**
 * The small-phone drawings (src/lib/progress/moves.ts, rows 2026-12-devices-07, -09, -10, -13, -22 and -53). A step
 * splits per device: the new version comes in right after the old one, so later steps move up, then each old
 * tick of the split step gets a twin on the new one (same time, same `undone`), unless the learner already has a
 * row there.
 * Step 0 (the lesson finished) stays. (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    const plans = [
      { lesson: '07-family-message', moves: [[3, 4], [4, 5]], twins: [[2, 3]] },
      { lesson: '09-quote-invoice', moves: [[3, 4]], twins: [[2, 3]] },
      { lesson: '10-client-reply', moves: [[3, 4]], twins: [[2, 3], [4, 5]] },
      { lesson: '13-what-is-ai', moves: [[3, 4]], twins: [[2, 3]] },
      { lesson: '22-find-a-recipe', moves: [[3, 4], [4, 5], [5, 6], [6, 7]], twins: [[2, 3]] },
      { lesson: '53-find-download', moves: [[3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18]], twins: [[2, 3]] },
    ];
    for (const { lesson, moves, twins } of plans) {
      // Two passes keep the unique (user, lesson, step) index: out of the way first (negative), then into place.
      for (const [from, to] of moves) {
        app
          .db()
          .newQuery('UPDATE progress SET step = {:to} WHERE lesson = {:lesson} AND step = {:from}')
          .bind({ lesson, from, to: -to })
          .execute();
      }
      app.db().newQuery('UPDATE progress SET step = -step WHERE lesson = {:lesson} AND step < 0').bind({ lesson }).execute();
      for (const [from, to] of twins) {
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
    // Back: nothing. The numbers stay today's.
  },
);
