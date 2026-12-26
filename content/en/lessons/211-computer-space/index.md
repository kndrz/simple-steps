---
# Computer lesson: free up space on the disk. Not learner text. Lesson 33 (space on a phone) is its twin; lessons 105 (a file
# from the bin) and 53 (downloads) are next door.
# Why: the disk is full, so updates and new files no longer fit.
# Facts (every page opened and read 2026-12-26):
# - Windows, "Free up drive space" (https://support.microsoft.com/en-us/windows/free-up-drive-space-in-windows-85529ccb-c365-490d-b548-831022bc9b32,
#   Windows 10 and 11, no date): low space can mean slower performance and trouble installing updates; Videos, Music, Pictures and
#   Downloads usually contain the largest files; Sort by > Size; empty the Recycle Bin after deleting to free up the space.
# - Windows, "Manage drive space with Storage Sense" (https://support.microsoft.com/en-us/windows/manage-drive-space-with-storage-sense-654f6ada-7bfc-45e5-966b-e24aded96ad5):
#   Start > Settings > System > Storage > Temporary files > Remove files (the page removes a previous Windows version this way;
#   the same list is for every temporary file).
# - Downloads in the list of temporary files: no Microsoft help page that says so was found. On Microsoft's question site
#   (https://learn.microsoft.com/en-us/answers/questions/6085962/how-to-delete-extra-files-in-laptop-computer, written by users):
#   "Be careful with the Downloads option. It may delete your downloaded assignments, PDFs, pictures". So the step says "if",
#   and the lines are in unverified.
# - Windows Recycle Bin: right-click it on the desktop > Empty Recycle Bin; the files are gone for good
#   (https://support.microsoft.com/en-us/onenote/delete-onenote-notebook-from-your-windows-computer).
# - Mac (https://support.apple.com/en-us/102624, October 16, 2026): Apple menu > System Settings > General > Storage; delete files in
#   Downloads; the space is free only once the Trash is emptied. macOS clears temporary files itself when space is needed
#   (https://support.apple.com/guide/mac-help/optimize-storage-space-sysp4ee93ca4/mac); System Data is managed by macOS, "You can't
#   manage the contents of this category" (https://support.apple.com/guide/mac-help/find-and-delete-files-on-your-mac-syspf5a64aa6/27/mac/27).
#   The Trash: Empty at the upper right > Empty Trash; what is emptied is gone for good
#   (https://support.apple.com/guide/mac-help/delete-files-and-folders-on-mac-mchlp1093/mac).
# - Chromebook (https://support.google.com/chromebook/answer/1061547?hl=en): the time > Settings > System preferences > Storage
#   management; low on space, it might delete downloaded files by itself; files can be moved to Google Drive. Move to trash:
#   https://support.google.com/chromebook/answer/1700055?hl=en. "Empty trash now" is from the system's own strings
#   (chromium.googlesource.com, ui/chromeos/file_manager_strings.grdp).
# - The files window: as in lesson 53. The bin sign in the Windows menu: as in lesson 105.
# Translating: take the Windows and Chromebook words from the help pages in your language (the same addresses).
# Pictures: drawings without words, shared by every language (media/shared/space/): the way to the storage page, the downloads with
# one big file, and the bin on each computer; the Windows list of temporary files with the two ticks to take away; for question 1,
# a folder where one file's size bar is much longer.
id: 211-computer-space
status: published
translatedFrom: {lang: lt, source: "b273e32049c8", practice: "765906bacee2"}
order: 481
group: device
reviewed: 2026-12-26
unverified: "The words come from Microsoft's and Google's help pages and the system's strings; nobody has seen them on a real screen. No official help page says that Downloads and Recycle Bin are in the list of temporary files, or where the Empty trash now button is"
title: Free up space on your computer
summary: Does your computer say the disk is full? See what takes up the space, delete big files you don't need, and empty the bin.
minutes: 5
recipe: how-to
level: everyday
teaches: [computer-space]
uses: [find-download]
skills: {computer-space: Free up space on a computer}
platforms: [windows, mac, chromebook]
short:
  - 'On a Windows computer, open **Settings**, **System**, **Storage**, **Temporary files**. Untick “Downloads” and “Recycle Bin”, then click **Remove files**.'
  - A Mac clears temporary files by itself. To see what takes up the space, open **System Settings**, **General**, **Storage**.
  - On a Chromebook, open **Settings**, **System preferences**, **Storage management**.
  - In the Downloads folder, delete big files you recognise and no longer need.
  - Last, look through the bin and empty it. Only then do deleted files free up space.
explain:
  diagram: flow
  parts:
    - {show: files, look: blue}
    - {show: trash, look: amber}
    - {show: house, mark: tick}
  alt: 'From left to right: blue files, a yellow bin, and a house with a green tick.'
  lines:
    - A deleted file is like a thing you put in the bin at home.
    - Until you take the bin out, the thing is still in the house and takes up space.
    - So you can still get it back. Once the bin is out, you can't.
steps:
  - title: What can you delete?
    kind: read
    text: The disk is full, so new files and updates no longer fit. Delete only what you recognise and no longer need.
    compare:
      - text: A downloaded film you have already watched
        why: That works. Films are big, so deleting one frees up a lot of space.
        good: true
      - text: A file you don't recognise in the “Windows” or “System” folder
        why: Leave it. These folders belong to the computer itself.
        good: false
      - text: A “cleaner” program from an ad
        why: You don't need one. The computer itself shows what takes up space, and the program would take even more.
        good: false
  - title: See what takes up the space
    kind: do
    only: [windows]
    away: true
    text: At the bottom, click the Windows sign, then the cogwheel, **Settings**. On the left, click **System** (1), then **Storage** on the right (2). You see what takes up the most space.
    image:
      src: media/shared/space/storage-windows.svg
      alt: 'The settings window. 1: on the left, the line with a screen sign, outlined. 2: on the right, the line with a disk sign, outlined.'
      marked: [System, Storage]
      unmarked: {Settings: earlier}
    tip: No cogwheel? In the same window, type “Settings” and press Enter.
  - title: Delete the temporary files
    kind: do
    only: [windows]
    away: true
    text: Click **Temporary files** (1). If “Downloads” or “Recycle Bin” has a tick (2), untick it, as your own files may be there. Don't add other ticks. Click **Remove files** (3).
    image:
      src: media/shared/space/temp-windows.svg
      alt: 'Two windows. 1: in the left one, the line with a clock, outlined. 2: in the right one, two lines with ticks, outlined: one with an arrow down, one with a bin. 3: the blue button over them, outlined.'
      marked: [Temporary files, Remove files]
    tip: No “Temporary files” line? Scroll down the page.
  - title: Delete big downloaded files
    kind: do
    only: [windows]
    away: true
    text: At the bottom, click the yellow folder, then **Downloads** on the left (1). Right-click a big file you recognise and no longer need (2). Choose the **bin sign** or “Delete” (3).
    image:
      src: media/shared/space/downloads-windows.svg
      alt: 'A files window. 1: on the left, the line with an arrow down, outlined. 2: the file with a film strip and the longest bar, outlined. 3: at the top of the menu that opened, the bin sign, outlined.'
      marked: [Downloads, bin sign]
    tip: Want the biggest files at the top? Right-click an empty spot, then “Sort by” and “Size”. No mouse? Click the touchpad with two fingers.
  - title: Last, empty the Recycle Bin
    kind: do
    only: [windows]
    away: true
    text: Press the Windows and D keys together to see the desktop. Double-click the **Recycle Bin** (1). Need anything in it? Once emptied, it can't come back. Close it, right-click the bin, choose **Empty Recycle Bin** (2) and confirm.
    image:
      src: media/shared/space/bin-windows.svg
      alt: 'A computer desktop. 1: the full bin at the top left, outlined. 2: in the menu that opened, the line with a bin sign, outlined.'
      marked: [Recycle Bin, Empty Recycle Bin]
    tip: Found a file you need? [Put it back](lesson:105-restore-deleted-file) first.
  - title: Open the settings
    kind: do
    only: [mac]
    away: true
    text: At the top left of the screen, click the apple (1), then **System Settings** (2).
    image:
      src: media/shared/space/settings-mac.svg
      alt: 'The top of the screen. 1: the apple on the left, outlined. 2: a line in the menu that opened under it, outlined.'
      marked: [System Settings]
    tip: No apple? Move the mouse to the very top of the screen.
  - title: See what takes up the space
    kind: do
    only: [mac]
    away: true
    text: On the left, click **General** (1), then **Storage** on the right (2). You see what takes up the most space. The Mac clears temporary files by itself when it needs space.
    image:
      src: media/shared/space/storage-mac.svg
      alt: 'The settings window. 1: on the left, the line with a cogwheel, outlined. 2: on the right, the line with a disk sign, outlined.'
      marked: [General, Storage]
    tip: Does “System Data” take up a lot? Those are the computer's own files, and it looks after them itself.
  - title: Delete big downloaded files
    kind: do
    only: [mac]
    away: true
    text: In the Dock, click the two-coloured face, then **Downloads** (1). Right-click a big file you recognise and no longer need (2). Choose **Move to Trash** (3).
    image:
      src: media/shared/space/downloads-mac.svg
      alt: 'A files window. 1: on the left, the line with an arrow down, outlined. 2: the file with a film strip and the longest bar, outlined. 3: in the menu that opened, the line with a bin sign, outlined.'
      marked: [Downloads, Move to Trash]
    tip: A mouse with no right button? Hold down Control and click the file.
  - title: Last, empty the Trash
    kind: do
    only: [mac]
    away: true
    text: Only now does the space become free. At the end of the Dock, click the Trash (1). Anything you need in it? Once emptied, it can't come back. Click **Empty** (2), then **Empty Trash** (3).
    image:
      src: media/shared/space/bin-mac.svg
      alt: 'The Trash window. 1: the bin at the end of the Dock, outlined. 2: a button at the top right of the window, outlined. 3: the red button in a small window, outlined.'
      marked: [Empty, Empty Trash]
    tip: Found a file you need? [Put it back](lesson:105-restore-deleted-file) first.
  - title: Open the settings
    kind: do
    only: [chromebook]
    away: true
    text: At the bottom right, click the time (1). In the window that opens, click the cogwheel, **Settings** (2).
    image:
      src: media/shared/space/settings-chromebook.svg
      alt: 'A corner of the screen. 1: the time, 10:42, at the bottom right, outlined. 2: the cogwheel in the window that opened over it, outlined.'
      marked: [Settings]
  - title: See what takes up the space
    kind: do
    only: [chromebook]
    away: true
    text: Click **System preferences** (1), then **Storage management** (2). You see what takes up space. When very little is left, a Chromebook may delete downloaded files itself. Keep the ones you need in Google Drive.
    image:
      src: media/shared/space/storage-chromebook.svg
      alt: 'The settings window. 1: on the left, the line with a cogwheel, outlined. 2: on the right, the line with a disk sign, outlined.'
      marked: [System preferences, Storage management]
    tip: Can't find it? Type “storage” in the search box at the top of Settings.
  - title: Delete big downloaded files
    kind: do
    only: [chromebook]
    away: true
    text: In the Files app, click **Downloads** (1). Right-click a big file you recognise and no longer need (2). Choose **Move to trash** (3).
    image:
      src: media/shared/space/downloads-chromebook.svg
      alt: 'A files window. 1: on the left, the line with an arrow down, outlined. 2: the file with a film strip and the longest bar, outlined. 3: in the menu that opened, the line with a bin sign, outlined.'
      marked: [Downloads, Move to trash]
    tip: Where is Files? At the bottom left, click the circle and find the app with a folder. No mouse? Click the touchpad with two fingers.
  - title: Last, empty the Trash
    kind: do
    only: [chromebook]
    away: true
    text: In the Files app, click **Trash** (1). Anything you need in it? Once emptied, it can't come back. Click **Empty trash now** (2) and confirm.
    image:
      src: media/shared/space/bin-chromebook.svg
      alt: 'A files window. 1: at the bottom left, the line with a bin sign, outlined. 2: at the top right, a button, outlined.'
      marked: [Trash, Empty trash now]
    tip: Found a file you need? [Put it back](lesson:105-restore-deleted-file) first.
---
Still not enough space? Look through your videos and pictures folders too. Files you want to keep can go on a USB stick.
