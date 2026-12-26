---
id: 164-rename-file
status: published
order: 404
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "94de4c67a3c6", practice: "e8b139154c64"}
title: Rename a file
summary: Your file is called “IMG_2034”, and an office asks you to name it after yourself? Rename it; it takes a few seconds.
minutes: 2
recipe: how-to
level: everyday
teaches: [rename-file]
skills: {rename-file: Rename a file}
platforms: [windows, mac, chromebook]
short:
  - Click the file once.
  - "Windows: press F2; Mac: Return; Chromebook: Ctrl and Enter together."
  - Type the new name and press Enter (Mac, Return).
  - Keep the letters after the dot (.pdf, .jpg).
steps:
  - title: A file with an strange name
    kind: read
    text: |
      You scanned a certificate, and the file is called “IMG_2034”. The office asks you to name it with your surname. You can rename it; what's inside stays the same.
    compare:
      - text: “document(3)”
        why: In a month you won't know what's in it.
        good: false
      - text: “Smith certificate 2026”
        why: That works. You see at once whose it is and what.
        good: true
      - text: “aaa”
        why: Nobody will find a name like that.
        good: false
  - title: Rename the file
    kind: do
    only: [windows]
    away: true
    text: Open the folder with the file and click the file once. Press F2. Type the new name (1) and press Enter. Keep the letters after the dot.
    image:
      src: media/shared/rename/rename-windows.svg
      alt: 'A file window. One file is selected, and under it is a box with the name selected. 1: that box, outlined.'
    tip: Nothing happened? On some laptops, hold Fn and press F2. The computer asks if you really want to change the letters after the dot? Press No.
  - title: Rename the file
    kind: do
    only: [mac]
    away: true
    text: Open the folder with the file and click the file once. Press Return. Type the new name (1) and press Return again. Keep the letters after the dot.
    image:
      src: media/shared/rename/rename-mac.svg
      alt: 'A file window. One file is selected, and under it is a box with the name selected. 1: that box, outlined.'
    tip: Double-clicked and the file opened? Close it and click just once.
  - title: Rename the file
    kind: do
    only: [chromebook]
    away: true
    text: In the Files app, click the file once. Press Ctrl and Enter together. Type the new name (1) and press Enter. Keep the letters after the dot.
    image:
      src: media/shared/rename/rename-chromebook.svg
      alt: 'A file window. One file is selected, and under it is a box with the name selected. 1: that box, outlined.'
    tip: Can't find the app? Press the search key and type “files”.
  - title: Now your own file
    kind: do
    away: true
    text: Find a file with a strange name, a scanned document or a photo. Rename it (1) so that in a year you'll know what's in it.
    image:
      src: media/shared/rename/rename-done.svg
      alt: 'A file window. Under one file is a bold, dark new name. 1: that name, outlined.'
    tip: No such file? Rename any file of yours, then put the old name back if you like.
---
The letters after the dot (.pdf, .jpg) tell the computer what to open the file with. Deleted them and the file won't open? Rename it again and put them back.
