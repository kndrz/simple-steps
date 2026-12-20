/// <reference path="../pb_data/types.d.ts" />
/**
 * Word codes in any alphabet (finding 16 of the 2026-12-20 review): a Greek, Cyrillic or Korean
 * site makes codes like "μηλο-γατα-ηλιοσ-42" (src/lib/progress/card.ts makeWordCode, folded as
 * server/pb_hooks/lib/core.js normalizeWordCode does). The code field took only a-z until now.
 * Codes kept before are a-z and still match. (Nothing at the top level: migration files may share
 * one script engine.)
 */
migrate(
  (app) => {
    const snapshots = app.findCollectionByNameOrId('snapshots');
    snapshots.fields.getByName('code').pattern = '^[\\p{L}\\p{M}0-9]+(-[\\p{L}\\p{M}0-9]+)+$';
    app.save(snapshots);
  },
  (app) => {
    // Back: codes in another alphabet go first (the old pattern would refuse to keep them).
    app.db().newQuery("DELETE FROM snapshots WHERE code GLOB '*[^a-z0-9-]*'").execute();
    const snapshots = app.findCollectionByNameOrId('snapshots');
    snapshots.fields.getByName('code').pattern = '^[a-z0-9]+(-[a-z0-9]+)+$';
    app.save(snapshots);
  },
);
