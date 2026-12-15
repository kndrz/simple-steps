# Lesson 20 (browser extensions): real screenshot later (by a person)

Steps 3 to 5 are real screenshots of the Chrome Web Store without signing in, made per language by
`npm run capture -- --lang <code> --lesson 20-browser-extensions` (the script declines the cookie
page, looks at the front page and at one extension's page, and never presses "Add to Chrome").

Steps 6 to 8 show windows and menus of the browser itself. They are no web pages, so a script cannot
reach them, and showing them means installing an extension. They are drawings of a generic browser
(`public/media/shared/browser/`). Steps 1, 2 and 9 are ideas and stay drawings.

Rules for every picture and how to save one: [README.md](README.md). Use a fresh browser profile
with no account, install one well-known extension for the pictures and remove it afterwards.

| Step | Shows today | Real screenshot later (by a person) must show |
|---|---|---|
| 1, 2, 9 | drawings of an idea | nothing to do |
| 3 to 5 | real screenshots (`third-party/<lang>/20-browser-extensions/`) | nothing to do; run the capture again when the store changes |
| 6 | drawing `shared/browser/extension-asks.svg` | the small window that lists what the extension may do; the list ringed |
| 7 | drawing `shared/browser/extension-pin.svg` | the puzzle key (1), the pin next to the extension (2) |
| 8 | drawing `shared/browser/extension-remove.svg` | the three dots next to the extension (1), the line that removes it (2) |

The trademark line: `credit: Chrome is a trademark of Google LLC.` (in the lesson's language).
