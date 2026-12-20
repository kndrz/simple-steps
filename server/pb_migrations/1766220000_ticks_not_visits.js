/// <reference path="../pb_data/types.d.ts" />
/**
 * Sync keeps explicit completions only (finding 14 of the 2026-12-20 review; council 2026-12-20):
 *   progress  step 0 = the lesson's end reached; any other step = its "I did it" tick, done_at =
 *             when it last changed, `undone` = the tick was taken away then (kept so the
 *             learner's other devices learn it).
 * Until now a row with a step above 0 was a step the learner had only seen: the privacy notice
 * never allowed keeping those, and they would now read as ticks. They are deleted; the steps
 * seen stay on each device, which sends its ticks with the next sync. Rows of step 0 stay.
 */
migrate(
  (app) => {
    const progress = app.findCollectionByNameOrId('progress');
    if (!progress.fields.getByName('undone')) progress.fields.add(new BoolField({ name: 'undone' }));
    app.save(progress);
    app.db().newQuery('DELETE FROM progress WHERE step > 0').execute();
  },
  (app) => {
    // Back: the tick rows go (an older server would read them as steps seen), the field too.
    app.db().newQuery('DELETE FROM progress WHERE step > 0').execute();
    const progress = app.findCollectionByNameOrId('progress');
    if (progress.fields.getByName('undone')) progress.fields.removeByName('undone');
    app.save(progress);
  },
);
