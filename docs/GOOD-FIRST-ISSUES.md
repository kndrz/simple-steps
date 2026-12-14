# Good first issues

Small tasks with a clear end, for a first pull request. Each one is written so a maintainer can
copy it into an issue with the `good first issue` label. Taking one? Say so in its issue (or open
one with this text) so two people don't do the same work. How to send a change:
[CONTRIBUTING.md](../CONTRIBUTING.md).

## Lessons and words (no programming)

**Read an English lesson aloud and fix what trips you up.**
Pick a published lesson in `content/en/lessons/`. Read it aloud as if to a neighbour who has never
used the app. Every sentence you stumble over, every step with two actions, every word a beginner
won't know: fix it, following [TRANSLATING.md › Writing for beginners of any age](TRANSLATING.md#writing-for-beginners-of-any-age).
*Done when:* `npm run lessons:check -- --lesson <id>` shows no new hints and the pull request says
what you changed and why.

**Check the alt texts of one lesson.**
Open each picture of a lesson (`npm run dev`, then the lesson) and compare it with its `alt:` line.
Does the text say what the picture shows, in one short sentence, without "image of"?
*Done when:* every `alt:` of that lesson matches its picture, in every language you read.

**Write an "Explain it simply" for one lesson.**
Pick a published lesson whose idea stays abstract (a scam that hurries you, what a browser is) and
that has no `explain:` yet. Find one everyday comparison, write it in 2 to 4 lines in every
language you speak, and use a drawing from `public/media/shared/explain/` or draw one in the same
style ([LESSONS.md › Explain it simply](LESSONS.md#explain-it-simply),
[DESIGN.md](../DESIGN.md#explain-simply-illustrations)).
*Done when:* `npm run lessons:check -- --lesson <id>` and `npm test` are green, and someone who
does not know the topic can tell you the idea back after reading only your lines.

**Translate the UI into your language.**
`npm run new-locale -- <code> --from en`, then translate the values in `locales/<code>.json` only
(not the lessons yet). [TRANSLATING.md](TRANSLATING.md).
*Done when:* every value is in your language (`npm run dev`, then click through every page) and
a second speaker has read it.

## Code (small and contained)

**Screenshots tool: names of the shared-device learners from the test data.**
`scripts/screenshots.mjs` (`addLearners`) types two Lithuanian names. Read them from
`capture/test-data.yaml` for the site's default language instead (add a second person there), so a
fork's screenshots show names from its own country.
*Done when:* `npm run build && npm run shots` works for `lt` and for a fork whose default is `en`.

**Turn one `.mjs` script into TypeScript.**
`scripts/` mixes older `.mjs` files with `.ts` ones that Node runs directly. Convert one, for
example `scripts/check-media.mjs` (and its helper `scripts/lib/media.mjs` if you like), with types,
and update `package.json` and the docs that name it.
*Done when:* the gate is green and nothing else changed.

**Outside links in the docs: an optional online check.**
The gate checks relative links offline (`npm run check:docs`, `scripts/lib/doc-links.mjs`). Add
`npm run check:docs -- --online` that also sends a `HEAD` request to every `https:` link in the docs
and lists the ones that fail. Not part of the gate (it needs the network).
*Done when:* it reports a made-up dead link in a test file, and the README says how to run it.

**Diagrams in the docs: catch a Mermaid typo.**
`docs/LESSONS.md`, `docs/DEPLOY.md` and `docs/ARCHITECTURE.md` have Mermaid diagrams that GitHub
draws. A typo shows as plain text. Find a light way to check their syntax (without a second
browser download) and add it to the gate, or explain in the issue why it is not worth it.

## Before you start

- Run the gate once before you change anything: `scripts/in-container.sh npm run gate`.
- One change per pull request; sign off every commit (`git commit -s`).
- Anything learners will see: screenshots in the pull request (phone + desktop, light + dark).
