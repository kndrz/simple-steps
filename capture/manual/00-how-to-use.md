# Lesson 0 (how this website works): real screenshot later (by a person)

Steps 1 to 7 are real screenshots of this website, made per language by
`npm run capture -- --lang <code> --lesson 00-how-to-use` (step 5 is a clip). Run it again when the
player, home or the lesson's text changes: `tests/e2e/capture-fresh.spec.ts` says when.

Steps 8 to 10 (do it for real on the same phone or computer, then come back) are one step written
per device: 8 for Android, 9 for an iPhone, 10 for computers. They show the browser's own tabs and
the phone's list of open apps. No script reaches them, so each shows a drawing, the same in every
language: `public/media/shared/how-to-use/new-tab-android.svg` (Chrome), `new-tab-iphone.svg`
(Safari) and `new-tab-computer.svg` (a row of tabs). In each, this lesson's tab carries the site's own
icon (`public/favicon.svg`, so a fork's drawings show its icon once it redraws them) and the other
website's tab a globe, so the learner can tell the two apart; the tabs square carries no number
(it stood beside marker 1 and read as "2 1").

Rules for every picture and how to save one: [README.md](README.md). Use a phone set to the
lesson's language, with this website open in its usual browser and one other tab.

| Step | Shows today | Real screenshot later (by a person) must show |
|---|---|---|
| 1 to 7 | real screenshots of this site (`media/<lang>/00-how-to-use/`) | nothing to do; run the capture again when the player changes |
| 8 (Android) | drawing `shared/how-to-use/new-tab-android.svg` | three Chrome screens side by side: this lesson with the square of tabs ringed (1); the open tabs, this lesson's card (2) and the website's card (3), each ringed; the list of open apps with the browser card (4) |
| 9 (iPhone) | drawing `shared/how-to-use/new-tab-iphone.svg` | the same in Safari: **⋯** at the bottom right (1) and **All Tabs** (2) in its menu; this lesson's card (3) and the website's card (4); the App Switcher with Safari (5) |
| 10 (computer) | drawing `shared/how-to-use/new-tab-computer.svg` | two browser windows: the website in a new tab, this lesson's tab ringed (1); the lesson again, the website's tab ringed (2) |

A real picture of Android's step differs by browser (Chrome or Samsung Internet): pick the most
used one in the site's country, and keep the text's numbers.
