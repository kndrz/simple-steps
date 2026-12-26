---
# Not learner text. Facts checked:
# - Edge (step 2 tip): the puzzle piece in the same place, the menu line "Remove from Microsoft Edge": unverified,
#   not seen in a real Edge on 2026-12-24 (as in the lesson's earlier version).
# - The list of extensions and removing one, Google's help page (read again 2026-12-24):
#   https://support.google.com/chrome_webstore/answer/2664769 – the Extensions button "looks like a puzzle piece",
#   the extension's menu **Remove from Chrome**, confirm with **Remove**; the other way: More at the top right,
#   **Extensions**, **Manage extensions** (step 2 tip).
# - The same words in the browser itself: Chrome 160 (Chrome for Testing) string files (locales/en-US.pak, read
#   2026-12-24): "Extensions", "More actions" (the three dots), "Remove from Chrome", "Remove "$1"?" with the
#   button "Remove", "Manage extensions". No screenshot: the menu is part of the browser, not a web page, so
#   the pictures are drawings.
# - 2026-12-24, rewritten (See, Do, Your own, Test): 9 steps → 3. Gone: the store visit, reviews, permissions,
#   pinning, Edge, the warning about victims, the Try it. Step 1's extension names, but Google Translate, are
#   made up.
# Translating: write every button name in bold as Chrome shows it in your language. Google's help page above
# exists in most languages (add ?hl=<code> to the address). This lesson has no country facts.
# Pictures: wordless drawings of a generic browser (public/media/shared/browser/).
id: 20-browser-extensions
status: published
translatedFrom: {lang: lt, source: "3789522a17ac", practice: "2bf62d639a9c"}
unverified: "Edge's menu line (Remove from Microsoft Edge) comes from Microsoft's help page (read 2026-12-22), not a real Edge screen; Chrome's words were read in Chrome's string files and on Google's help page"
order: 333
group: internet
reviewed: 2026-12-24
title: 'Ads everywhere? Remove an extension'
summary: Ads pop up on every page? An extension is often to blame. Open the list and remove the ones you don’t know.
minutes: 3
recipe: stay-safe
level: confident
teaches: [browser-extension]
platforms: [windows, mac, chromebook]
short:
  - An extension is a small extra program in a computer’s browser. One you don’t know is often the one showing ads.
  - In Chrome, at the top right, press the puzzle piece. The list of your extensions opens.
  - 'Next to an extension you don’t know, press the three dots, **Remove from Chrome**, then **Remove**.'
explain:
  image: media/shared/explain/toolbox.svg
  alt: A blue toolbox with a hammer and a screwdriver stands on the floor. A person stands on one side. On the other, another person holds out one more tool, a yellow wrench.
  lines:
    - Your browser is your toolbox. An extension is a tool somebody put in it.
    - The tools you use, you know yourself.
    - A tool in the box you don’t know? Take it out.
    - Need it again? Put it back from the browser’s store.
steps:
  - title: What is installed here?
    kind: read
    text: |
      A browser has a list like this. What you don’t remember adding, you can remove.

      Signs of a bad one: it came when a website pushed you to install something. Or your search page changed, and ads appear everywhere.
    compare:
      - text: Google Translate
        why: You added it yourself and use it.
        good: true
      - text: Password manager
        why: You added it yourself.
        good: true
      - text: Quick Search Pro
        why: You don’t remember where it came from. Ones like this often show the ads.
        good: false
  - title: Open your list
    kind: do
    away: browser
    text: In Chrome, at the top right, press the puzzle piece. The list of your extensions opens.
    image:
      src: media/shared/browser/extension.svg
      alt: A browser window. On the page, a big puzzle piece. An arrow leads from it to the puzzle-piece button at the top right, which is circled.
    tip: No puzzle piece? At the top right, press the three dots, then **Extensions** and **Manage extensions**. There, under the extension you don’t know, press **Remove**, then **Remove** again. Using Edge? Its puzzle piece is in the same place; only the menu line says **Remove from Microsoft Edge**.
  - title: Remove what you don’t know
    kind: do
    away: browser
    text: Next to an extension you don’t know, press the three dots (1), **Remove from Chrome** (2), then **Remove**.
    image:
      src: media/shared/browser/extension-remove.svg
      alt: The list of extensions. The three dots next to the first one are circled and marked 1. In the menu that opened, the line with a bin is circled and marked 2.
      marked: [Remove from Chrome]
      unmarked: {Remove: later}
    tip: 'Signed in to your bank or email while an unknown extension was there? Change that password: [the lesson about passwords](lesson:03-passwords). No unknown extensions? The ads may come from [site notifications](lesson:88-site-notifications). Removed the wrong one? Add it again from the Chrome Web Store.'
---
An extension is a small extra program for your browser. Removing one you don’t know takes a minute, and you see fewer ads.

You need a computer with the Chrome browser.
