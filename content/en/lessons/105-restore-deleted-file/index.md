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
translatedFrom: {lang: lt, source: "2ee049b92e46", practice: "a5c701c602b8"}
order: 345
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
  - On a Mac, the Trash is at the end of the Dock. In the file's menu, choose **Put Back**.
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
  - title: Get the file back
    kind: do
    only: [windows]
    away: true
    text: On the desktop, double-click the **Recycle Bin** (1). Right-click the file (2) and choose **Restore** (3).
    image:
      src: media/shared/restore/restore-windows.svg
      alt: 'A computer desktop. 1: the bin sign at the top left, outlined. 2: a file in the window, outlined. 3: the first line of the menu beside it, outlined.'
      marked: [Recycle Bin, Restore]
    tip: No Recycle Bin on the desktop? Click the search box at the bottom of the screen and type “Recycle Bin”.
  - title: Get the file back
    kind: do
    only: [mac]
    away: true
    text: At the end of the Dock, click the Trash (1). Right-click the file (2) and choose **Put Back** (3).
    image:
      src: media/shared/restore/restore-mac.svg
      alt: 'A computer desktop. 1: the bin sign at the end of the Dock at the bottom, outlined. 2: a file in the window, outlined. 3: a line in the menu that opened, outlined.'
      marked: [Put Back]
    tip: A mouse with no right button? Hold the Control key and click the file.
  - title: Get the file back
    kind: do
    only: [chromebook]
    away: true
    text: Open the Files app. On the left, click **Trash** (1). Right-click the file (2) and choose **Restore from trash** (3).
    image:
      src: media/shared/restore/restore-chromebook.svg
      alt: 'A files window. 1: the line with a bin sign at the bottom left, outlined. 2: a file, outlined. 3: the first line of the menu that opened, outlined.'
      marked: [Trash, Restore from trash]
    tip: No mouse? Press the file with two fingers, and the same menu opens.
  - title: Find the file you got back
    kind: do
    away: true
    text: Open the folder you deleted the file from. The file is back there (1).
    image:
      src: media/shared/restore/restore-check.svg
      alt: 'A files window. 1: the file you got back, outlined in the list. Beside it, a green tick.'
    tip: Can't remember which folder? Most often it's Downloads or Documents.
---
Emptied the Recycle Bin? Then the file can't come back. A Chromebook empties its Trash by itself after 30 days. Files deleted from a USB stick don't go to the Recycle Bin, so delete them with care.
