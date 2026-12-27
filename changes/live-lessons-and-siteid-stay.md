section: Changed

**Learners' saved progress is guarded when a site or a lesson changes.** `npm run setup` keeps the site's `siteId` when its
name or its address stays the same: progress is saved under it, and a second run used to give a new one. On a pull request
`npm run step-moves:needed` also fails when `siteId` changes on a live site, or when a live lesson is gone or shows no
steps any more. A fork that takes a lesson out on purpose adds a file in `changes/` with `section: Removed` and the lesson's
id in backticks. A new site on the address of an old one: give setup its own `--id`.
