---
# Device lesson: put apps on the Home screen into folders. Not learner text.
# Translated from the Lithuanian lesson. Why: several screens of icons, while only a few are needed every day; banks,
#   photos and games in folders tidy the screen, and nothing needs deleting.
# Facts (read 2026-12-28):
# - Android Help (https://support.google.com/android/answer/9450271): touch and hold an app, drag it onto another app,
#   lift your finger; drag more items onto the group; to name it, touch the group, then the suggested folder name, or
#   type your own; an app dragged to Remove is removed.
# - Apple's iPhone User Guide (https://support.apple.com/guide/iphone/iph822ece7dd/ios): touch and hold the Home
#   Screen background until the apps jiggle; drag an app onto another; drag other apps into the folder; to rename,
#   touch and hold the folder, Rename, type a name; when finished, Done.
# Pictures: new wordless drawings in media/shared/folders/.
# Next door: 52 (a website on the Home screen), 33 (free up space), 34 (apps).
id: 375-app-folders
status: published
order: 644
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "c9e5db8e42e3", practice: "f650dde32961"}
title: Too many apps on the screen? Put them in folders
summary: Banks in one folder, photos in another. You'll find the apps you use every day faster, and you won't need to delete anything.
minutes: 3
recipe: how-to
level: everyday
teaches: [app-folders]
skills: {app-folders: Put apps into folders}
platforms: [android, iphone]
short:
  - Hold your finger on an app and drag it onto another one; a folder appears.
  - On an iPhone, first hold your finger on an empty part of the screen until the apps start to jiggle.
  - Drag other similar apps onto the same folder.
  - Give the folder a name, such as “Banks”.
steps:
  - title: How do you clean up the screen?
    kind: read
    text: There are dozens of icons on the screen, but you only need a few every day. What do you do?
    compare:
      - text: Delete the apps I don't recognise
        why: Risky. You might delete something you need, such as your bank's app.
        good: false
      - text: Put similar apps into folders
        why: Good. Nothing disappears, and the screen is cleaned up.
        good: true
  - title: Make a folder
    kind: do
    only: [android]
    away: true
    text: Hold your finger on an app (1) and drag it onto another app (2). Lift your finger, and a folder appears.
    image:
      src: media/shared/folders/drag-android.svg
      alt: 'An Android Home screen with colourful apps. 1: a lifted app is outlined, with an arrow from it to another one. 2: the app it is dragged onto is outlined.'
    tip: “Remove” appeared at the top of the screen? Don't drag the app there; drag it onto another app.
  - title: Make a folder
    kind: do
    only: [iphone]
    away: true
    text: Hold your finger on an empty part of the screen until the apps start to jiggle. Then drag an app (1) onto another (2).
    image:
      src: media/shared/folders/drag-iphone.svg
      alt: 'An iPhone Home Screen, with minus signs next to the apps. 1: a lifted app is outlined, with an arrow from it to another one. 2: the app it is dragged onto is outlined.'
    tip: Don't press the minus sign next to an app; it offers to remove the app.
  - title: Add more
    kind: do
    away: true
    text: Drag other similar apps onto the folder (1), and they go inside.
    image:
      src: media/shared/folders/add.svg
      alt: 'A Home screen with a folder holding two small apps. An arrow goes from a lifted app to the folder. 1: the folder is outlined.'
    tip: To take an app out of a folder, hold your finger on it. Then drag it out onto the Home screen.
  - title: Name the folder
    kind: do
    only: [android]
    away: true
    text: Press the folder (1), then the name box at the top (2). Choose a suggested name or type your own, such as “Banks”.
    image:
      src: media/shared/folders/name-android.svg
      alt: 'Two Android phones. 1: on the left one, the folder is outlined. 2: on the right one, at the top of the opened folder, the name box is outlined.'
  - title: Name the folder
    kind: do
    only: [iphone]
    away: true
    text: Hold your finger on the folder and press **Rename** (1). Type a name, such as “Banks”. When you're done, press **Done** (2).
    image:
      src: media/shared/folders/name-iphone.svg
      alt: 'Two iPhones. 1: on the left one, in the menu under the folder, the first line, with a pencil, is outlined. 2: on the right one, at the top right, the white button is outlined.'
      marked: [Rename, Done]
---
A website you visit often can sit next to your apps too. The lesson [“A website on your Home screen”](lesson:52-home-screen) shows how.
