---
id: 164-rename-file
status: published
order: 404
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "a5ac557c58c5", practice: "e8b139154c64"}
title: Rename a file
summary: Your file is called “IMG_2034”, and an office asks you to name it after yourself? Rename it; it takes a few seconds.
minutes: 2
recipe: how-to
level: everyday
teaches: [rename-file]
uses: [find-download]
skills: {rename-file: Rename a file}
platforms: [windows, mac, chromebook]
short:
  - Click the file once.
  - "Windows: press F2 (laptop: Fn and F2); Mac: Return; Chromebook: Ctrl and Enter together."
  - Type the new name and press Enter (Mac, Return).
  - If the name ends in a dot and letters (.pdf, .jpg), keep them.
steps:
  - title: A file with a strange name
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
    text: Find the file with the strange name and click it once. Press F2 (on a laptop you may need to hold Fn). Type the new name (1) and press Enter. If the name ends in a dot and letters (.pdf), keep them.
    image:
      src: media/shared/rename/rename-windows.svg
      alt: 'A file window. One file is selected, and under it is a box with the name selected. 1: that box, outlined.'
    tip: Key does nothing? Right-click the file and, at the top of the menu, choose the rename sign. The computer asks if you really want to change the letters after the dot? Press No.
  - title: Rename the file
    kind: do
    only: [mac]
    away: true
    text: Find the file with the strange name and click it once. Press Return. Type the new name (1) and press Return again. If the name ends in a dot and letters (.pdf), keep them.
    image:
      src: media/shared/rename/rename-mac.svg
      alt: 'A file window. One file is selected, and under it is a box with the name selected. 1: that box, outlined.'
    tip: Double-clicked and the file opened? Close it and click just once. The Mac asks whether to change the letters after the dot? Press “Keep .pdf”.
  - title: Rename the file
    kind: do
    only: [chromebook]
    away: true
    text: In the Files app, click the file with the strange name once. Press Ctrl and Enter together. Type the new name (1) and press Enter. If the name ends in a dot and letters (.pdf), keep them.
    image:
      src: media/shared/rename/rename-chromebook.svg
      alt: 'A file window. One file is selected, and under it is a box with the name selected. 1: that box, outlined.'
    tip: Can't find the app? Press the search key and type “files”.
  - title: Check it
    kind: do
    away: true
    text: The new name is now under the file (1). Open the file; it's the same as before.
    image:
      src: media/shared/rename/rename-done.svg
      alt: 'A file window. Under one file is a bold, dark new name. 1: that name, outlined.'
    tip: Still the old name? Maybe you pressed Esc. Rename it again.
---
The letters after the dot (.pdf, .jpg) tell the computer what to open the file with. Deleted them and the file won't open? Rename it again and put them back.
