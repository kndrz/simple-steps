---
id: 104-undo
status: published
order: 344
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "40219407371c", practice: "bed4eb20b7b9"}
title: Undo a mistake on a computer
summary: Deleted some text or moved a file by accident? Two keys put everything back the way it was.
minutes: 2
recipe: how-to
level: start
teaches: [undo]
uses: [type-text]
skills: {undo: Undo the last action}
platforms: [windows, mac, chromebook]
short:
  - Press Ctrl and Z together. Your last action is undone.
  - Press them again to undo the one before.
  - On a Mac, use Cmd instead of Ctrl.
  - It works when typing, in emails, in documents and with files.
steps:
  - title: What happened?
    kind: read
    text: |
      You deleted half an email by accident.
    compare:
      - text: Type it all again
        why: Slow, and you won't remember all of it.
        good: false
      - text: Close the window without saving
        why: You lose what was left too.
        good: false
      - text: Press Ctrl and Z together (on a Mac, Cmd and Z)
        why: That works. The text comes back as it was.
        good: true
  - title: Try it on this page
    kind: do
    only: [windows, chromebook]
    away: none
    field: Type here
    text: Type two words in the box and delete one. Then press Ctrl and Z together (1). The word comes back (2).
    image:
      src: media/shared/undo/undo-keys-windows.svg
      alt: 'A keyboard and a text box. 1: two keys outlined, one at the bottom left and one with the letter Z. 2: the word that came back, outlined in the box.'
    tip: Not working? Hold down Ctrl first, then press Z.
  - title: Try it on this page
    kind: do
    only: [mac]
    away: none
    field: Type here
    text: Type two words in the box and delete one. Then press Cmd and Z together (1). The word comes back (2).
    image:
      src: media/shared/undo/undo-keys-mac.svg
      alt: 'A keyboard and a text box. 1: two keys outlined, one with a four-leaf sign next to the space bar and one with the letter Z. 2: the word that came back, outlined in the box.'
    tip: Not working? Hold down Cmd first, then press Z.
  - title: It works with files too
    kind: read
    only: [windows, mac]
    text: Moved or deleted a file in a folder by accident? Press the same keys together straight away. The file goes back where it was (1).
    image:
      src: media/shared/undo/undo-file.svg
      alt: 'A folder window with files. 1: a file with an arrow coming back to it, outlined.'
---
Undid too much? On Windows, Ctrl and Y bring it back; on a Mac, Cmd, Shift and Z; on a Chromebook, Ctrl, Shift and Z. These keys can't bring back an email you've already sent.
