---
# Device lesson: get back a file deleted by mistake from the Recycle Bin or Trash on a computer. Not learner text.
# Lesson 54 (a photo deleted on the phone) is next door.
# Facts (2026-12-26):
# - Windows: the Recycle Bin sits at the top left of the desktop; right-click the file › Restore. Files deleted from
#   a USB stick don't go to the Recycle Bin. (Microsoft, "Recover lost files on Windows"; the lt word „Atkurti“ is
#   from the lt menu, which nobody has read on a real screen, hence `unverified:` in lt.)
# - Mac: the Trash is at the right end of the Dock; the file › Put Back (Apple, Mac User Guide, mchlp2919).
# - Chromebook (Google, Chromebook help 1700055): "most files go straight to Trash"; files in Trash are deleted for
#   good after 30 days; the file › Restore from trash. The Files app (lesson 53).
# A fork: take the Windows and Chromebook words from your language's help pages; macOS has no Lithuanian interface,
# so lt keeps the Mac's English words, and your language may have its own.
# Pictures: drawings without words, shared by every language (media/shared/restore/).
id: 105-restore-deleted-file
status: published
translatedFrom: {lang: lt, source: "8aba5b62463b", practice: "51af0d1a0ddd"}
order: 159
group: device
reviewed: 2026-12-26
title: Get back a file you deleted on a computer
summary: Deleted a document or a photo by mistake? On a computer it still waits in the Recycle Bin. Three clicks bring it back.
minutes: 3
recipe: how-to
level: everyday
teaches: [restore-file]
uses: [find-download]
skills: {restore-file: Get back a deleted file}
platforms: [windows, mac, chromebook]
short:
  - A deleted file goes to the Recycle Bin first.
  - On a Windows computer, open the **Recycle Bin** on the desktop. Right-click the file and choose **Restore**.
  - On a Mac, the **Trash** is at the end of the Dock. Right-click the file and choose **Put Back**.
  - On a Chromebook, open the Files app, **Trash** on the left, then **Restore from trash**.
  - The file goes back to the folder you deleted it from.
steps:
  - title: Where a deleted file goes
    kind: read
    text: Deleted a bill or a photo by mistake? It isn't gone yet.
    compare:
      - text: Ask for it to be sent again
        why: You could, but it takes time, and nobody can send you your own photo.
        good: false
      - text: Search the whole computer
        why: You won't find it; the file isn't in its folder any more.
        good: false
      - text: Open the Recycle Bin
        why: That works. Deleted files wait there until you empty it.
        good: true
  - title: Delete a file you don't need
    kind: do
    only: [windows]
    away: true
    text: First delete a file you don't need, so you have something to get back. Open the **Downloads** folder. Right-click an old file (1) and choose the bin sign at the top of the menu (2).
    image:
      src: media/shared/restore/restore-delete-windows.svg
      alt: 'A files window. 1: a file in the list, outlined. 2: at the top of the menu that opened, in its row of signs, the red bin sign, outlined.'
      marked: [bin sign]
      unmarked: {Downloads: earlier}
    tip: No mouse? Click the touchpad with two fingers. Can't find Downloads? Lesson 53 shows where it is.
  - title: Delete a file you don't need
    kind: do
    only: [mac]
    away: true
    text: First delete a file you don't need, so you have something to get back. Open the **Downloads** folder. Right-click an old file (1) and choose **Move to Trash** (2).
    image:
      src: media/shared/restore/restore-delete-mac.svg
      alt: 'A files window. 1: a file in the list, outlined. 2: in the menu that opened, the red line with a bin sign, outlined.'
      marked: [Move to Trash]
      unmarked: {Downloads: earlier}
    tip: No mouse? Click the touchpad with two fingers. Can't find Downloads? Lesson 53 shows where it is.
  - title: Delete a file you don't need
    kind: do
    only: [chromebook]
    away: true
    text: First delete a file you don't need, so you have something to get back. In the Files app, open **Downloads**. Right-click an old file (1) and choose **Move to trash** (2).
    image:
      src: media/shared/restore/restore-delete-chromebook.svg
      alt: 'A files window. 1: a file in the list, outlined. 2: in the menu that opened, the red line with a bin sign, outlined.'
      marked: [Move to trash]
      unmarked: {Downloads: earlier}
    tip: No mouse? Click the touchpad with two fingers. Can't find Downloads? Lesson 53 shows where it is.
  - title: Get the file back
    kind: do
    only: [windows]
    away: true
    text: On the desktop, double-click the **Recycle Bin** (1). Right-click the file you just deleted (2) and choose **Restore** (3).
    image:
      src: media/shared/restore/restore-windows.svg
      alt: 'A computer desktop. 1: the bin sign at the top left, outlined. 2: a file in the window, outlined. 3: the first line of the menu beside it, outlined.'
      marked: [Recycle Bin, Restore]
    tip: No Recycle Bin on the desktop? Click the search box at the bottom of the screen and type “Recycle Bin”.
  - title: Get the file back
    kind: do
    only: [mac]
    away: true
    text: At the end of the Dock, click the Trash (1). Right-click the file you just deleted (2) and choose **Put Back** (3).
    image:
      src: media/shared/restore/restore-mac.svg
      alt: 'A computer desktop. 1: the bin sign at the end of the Dock at the bottom, outlined. 2: a file in the window, outlined. 3: a line in the menu that opened, outlined.'
      marked: [Put Back]
    tip: A mouse with no right button? Hold Control and click the file.
  - title: Get the file back
    kind: do
    only: [chromebook]
    away: true
    text: Open the Files app. On the left, click **Trash** (1). Right-click the file you just deleted (2) and choose **Restore from trash** (3).
    image:
      src: media/shared/restore/restore-chromebook.svg
      alt: 'A files window. 1: the line with a bin sign at the bottom left, outlined. 2: a file, outlined. 3: the first line of the menu that opened, outlined.'
      marked: [Trash, Restore from trash]
  - title: Find the file you got back
    kind: do
    away: true
    text: Open the Downloads folder. The file is back there (1). Don't need it? You can delete it again.
    image:
      src: media/shared/restore/restore-check.svg
      alt: 'A files window. 1: the file you got back, outlined in the list. Beside it, a green tick.'
    tip: Getting back another file? It goes back to the folder you deleted it from.
---
Emptied the Recycle Bin? Then the file can't come back. Don't wait too long. A Chromebook empties its Trash by itself after 30 days. Windows and Mac can do it too, if it's switched on. Files deleted from a USB stick don't go to the Recycle Bin, so delete them with care.
