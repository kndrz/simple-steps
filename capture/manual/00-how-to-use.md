# Lesson 0 (how this website works): real screenshot later (by a person)

Steps 1 to 7 are real screenshots of this website, made per language by
`npm run capture -- --lang <code> --lesson 00-how-to-use` (step 5 is a clip). Run it again when the
player, home or the lesson's text changes: `tests/e2e/capture-fresh.spec.ts` says when.

Step 8 (do it for real on the same phone or computer, then come back) shows the browser's own tab
overview and the phone's list of open apps. No script reaches them, so the step shows a drawing of a
generic phone (`public/media/shared/how-to-use/new-tab.svg`), the same in every language.

Rules for every picture and how to save one: [README.md](README.md). Use a phone set to the
lesson's language, with this website open in its usual browser and one other tab.

| Step | Shows today | Real screenshot later (by a person) must show |
|---|---|---|
| 1 to 7 | real screenshots of this site (`media/<lang>/00-how-to-use/`) | nothing to do; run the capture again when the player changes |
| 8 | drawing `shared/how-to-use/new-tab.svg` | three phone screens side by side: this lesson in the browser with the tabs button ringed (1); the open tabs with the new-tab key (2) and this lesson's tab (3); the list of open apps with the browser card (4) |

A real picture of step 8 differs by browser and phone (Chrome or Samsung Internet on Android,
Safari on an iPhone): pick the most used one in the site's country, and keep the text's numbers.
