section: Changed

**Site and backend sync only when they number the steps the same way.** Each sync now says its step numbering (the
number of rows in `src/lib/progress/moves.ts`); a backend built from another version answers 409 and stores nothing,
and the save page says the site and the server are being updated, while the progress stays on the device. Before,
a site updated ahead of its backend sent ticks the backend kept under the old numbers (ticks on tasks never done),
and a later migration could stop the backend from starting. For a fork that runs the backend: rebuild it with every
update that adds a row to `src/lib/progress/moves.ts` (docs/FORKING.md › Look after it). New words to translate:
`save.err.revision`.
