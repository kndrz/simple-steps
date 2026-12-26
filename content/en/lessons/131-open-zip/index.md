---
id: 131-open-zip
status: published
order: 371
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "280f2460bebc", practice: "03908ce90e63"}
title: Open a ZIP file on a computer
summary: Downloaded a ZIP file? Extract it into a folder, and then you can open, fill in and save the files.
minutes: 3
recipe: how-to
level: everyday
teaches: [open-zip]
skills: {open-zip: Extract a ZIP file}
platforms: [windows, mac, chromebook]
short:
  - A ZIP is several files packed into one.
  - "Windows and Chromebook: right-click the ZIP, then **Extract All**."
  - "Mac: double-click the ZIP. A folder appears next to it."
  - Work with the files from that new folder.
steps:
  - title: Someone sent a ZIP with forms
    kind: read
    text: |
      An office sent a ZIP with two forms. You need to fill them in.
    tip: "Don't open a ZIP from someone you don't know or an email you didn't expect: they often hide viruses. Lesson 4 shows how to spot a scam."
    compare:
      - text: Open a form straight from the ZIP
        why: It opens, but your changes may not be saved.
        good: false
      - text: Extract first, then fill in
        why: That works. The files sit in a plain folder and save normally.
        good: true
  - title: Extract the ZIP
    kind: do
    only: [windows]
    away: true
    text: Find the ZIP file (1), a yellow folder with a zipper. Right-click it and choose **Extract All** (2). In the window, confirm with the key at the bottom. The new folder opens by itself.
    image:
      src: media/shared/zip/zip-windows.svg
      alt: 'A file window. 1: the yellow folder with a zipper outlined. 2: the second line of the menu that popped up, outlined.'
      marked: [Extract All]
    tip: Your downloads are in the Downloads folder. Lesson 53 shows how to find it.
  - title: Extract the ZIP
    kind: do
    only: [mac]
    away: true
    text: Find the ZIP file (1), a white page with a zipper. Double-click it. A plain folder (2) with all the files appears next to it.
    image:
      src: media/shared/zip/zip-mac.svg
      alt: 'A file window. 1: the white page with a zipper outlined. An arrow to the right, 2: a plain yellow folder outlined.'
    tip: Your downloads are in the Downloads folder. Lesson 53 shows how to find it.
  - title: Extract the ZIP
    kind: do
    only: [chromebook]
    away: true
    text: In the Files app, find the ZIP file (1). Right-click it and choose **Extract all** (2). A folder with the files appears next to it.
    image:
      src: media/shared/zip/zip-chromebook.svg
      alt: 'A file window. 1: the yellow folder with a zipper outlined. 2: one line of the menu that popped up, outlined.'
      marked: [Extract all]
    tip: On a touchpad, a right-click is a click with two fingers.
  - title: Open a file from the new folder
    kind: do
    away: true
    text: New folder not open yet? Double-click it (1). Then double-click a file in it. You can fill it in and save it.
    image:
      src: media/shared/zip/zip-open.svg
      alt: 'A file window. 1: a plain yellow folder outlined.'
---
The plain folder appears where the ZIP is, with the same name. You don't need the ZIP after that; you can delete it.
