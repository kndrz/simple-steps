---
# Lesson: Word closed or the computer turned off before the document was saved; open Word again and save the copy it
#   saved by itself (Windows). Not learner text.
# Translated from the Lithuanian lesson. Why: half an hour of a written application vanishes because Word froze or the
#   computer turned off, and people write it all again, although Word kept a copy. Next door: 120 (a frozen program),
#   151 (free Google Docs save by themselves), 447 (the error screen).
# Facts (read 2026-12-28):
# - Microsoft Support "Recover your Word files and documents" (5851ef9c, updated 2026-09-25), also read in Lithuanian
#   (updated 2026-10-11): after an unexpected close, Document Recovery opens by itself the next time the app opens;
#   the list shows each file's date and time under its name, to help pick the newest. For Microsoft 365 subscribers,
#   the safest way is to keep files on OneDrive and use AutoSave.
# - The path File, Info, Manage Document, Recover Unsaved Documents comes from Microsoft's English descriptions; the
#   Lithuanian help doesn't show those words.
# Pictures: new drawings in media/shared/wordrec/ (the keyboard shows only outlined keys, no letters).
id: 449-word-recover
status: published
unverified: "Nobody has seen Word's Save, Don't Save, File, Info, Manage Document and Recover Unsaved Documents on a real screen in the source language"
order: 718
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "6d0bf99fc85e", practice: "bb8a5f36ba13"}
title: Word closed before you saved? Open Word again
summary: Word suddenly closed or the computer turned off, and the document wasn't saved? Word saves a copy by itself every few minutes. Open it again and save that copy.
minutes: 2
recipe: how-to
level: everyday
teaches: [word-recover]
skills: {word-recover: Get back a Word document you hadn't saved}
platforms: [windows]
short:
  - Word suddenly closed? Open it again; it saves a copy by itself every few minutes.
  - A list of saved copies appears on the left. Click the newest.
  - Press Ctrl and S together, and save the document.
  - So it doesn't happen again, save the document as soon as you start writing.
steps:
  - title: What do you do?
    kind: read
    text: |
      You were writing an application, and Word suddenly closed. You hadn't saved the document yet. What do you do?
    compare:
      - text: I write it all again
        why: Not yet. Word saves a copy by itself every few minutes; look for it first.
        good: false
      - text: I open Word again
        why: Right. It will show the saved copies by itself.
        good: true
  - title: Open Word again
    kind: do
    away: true
    text: Open Word. A list of saved copies appears on the left (1). Click the newest; the time is written under the name (2).
    image:
      src: media/shared/wordrec/pane.svg
      alt: 'A Word window. 1: a narrow list with two files on the left, outlined. 2: the time of the top file, outlined.'
  - title: Save the document
    kind: do
    away: true
    text: Press **Ctrl** (1) and **S** (2) together. Choose a place, type a name and click **Save**.
    image:
      src: media/shared/wordrec/keys-ctrl-s.svg
      alt: 'A keyboard. 1: the Ctrl key at the left of the bottom row, outlined. 2: the letter S in a row of letters, outlined.'
      marked: [Ctrl, S]
      unmarked: {Save: later}
    tip: So it doesn't happen again, save the document as soon as you start writing. Then save it again now and then with the same keys.
  - title: Clicked “Don't Save”?
    kind: do
    away: true
    text: You closed the document yourself and clicked **Don't Save**? A copy may still be there. Click **File**, **Info**, **Manage Document** (1), then **Recover Unsaved Documents** (2).
    image:
      src: media/shared/wordrec/unsaved.svg
      alt: 'A Word window with a blue column on the left. 1: on the right, the third big square button, outlined. 2: a line in the menu that opens next to it, outlined.'
      marked: [Manage Document, Recover Unsaved Documents]
      unmarked: {Don't Save: earlier, File: earlier, Info: earlier}
---
Word froze and doesn't respond? How to close it is shown in the lesson [“A program froze? Close it”](lesson:120-frozen-program).

No Word? Free Google Docs save the text by themselves; the lesson [“Write a letter on the computer and save it”](lesson:151-write-letter) helps.
