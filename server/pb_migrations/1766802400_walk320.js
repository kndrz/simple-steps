/// <reference path="../pb_data/types.d.ts" />
/**
 * The small-phone walk (src/lib/progress/moves.ts, rows 2026-12-walk320-06, -08, -11 and -72). One step of each
 * lesson splits per phone: an iPhone's comes in right after Android's, so later steps move up by one, then each
 * old tick of the split step gets a twin on the new one (same time, same `undone`), unless the learner already
 * has a row there.
 * Step 0 (the lesson finished) stays. (Nothing at the top level: migration files may share one script engine.)
 */
migrate(
  (app) => {
    const plans = [
      { lesson: '06-letter-photo', moves: [[3, 4]], twins: [[2, 3]] },
      { lesson: '08-part-photo', moves: [], twins: [[2, 3]] },
      { lesson: '11-explain-document', moves: [[5, 6]], twins: [[4, 5]] },
      { lesson: '72-share-location', moves: [], twins: [[5, 6]] },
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
