---
# Device lesson: scan old paper photos with the phone using PhotoScan, without glare. Not learner text.
# Translated from the Lithuanian lesson. Why: family photos in albums fade and exist only once; photographed the usual
#   way, they come out crooked and with a lamp's glare. PhotoScan takes several shots, removes the glare and
#   straightens the edges.
# Facts (read 2026-12-28): Google Photos Help (https://support.google.com/photos/answer/7177983, Android only): in
#   Google Photos, Create, Import from other places, PhotoScan; hold the phone directly above the photo, press the
#   button, move the phone so the circle covers each of the four dots; after processing, press the thumbnail to
#   rotate it, adjust the corners or delete it; the scan is saved on the device automatically; glare removal can be
#   turned off. On an iPhone, the same app, "PhotoScan by Google Photos", comes from the App Store (developer Google
#   LLC). Nobody has seen the app's words in Lithuanian (unverified), so the steps describe them by their signs.
# Pictures: lesson 34's apps/store-android.svg and apps/store-iphone.svg (with its alt texts) and new wordless drawings
#   in media/shared/photoscan/ (glare and a clean copy; the frame and the button; four dots; the thumbnail).
# Next door: 129 (scan a document), 36 (photo backup), 172 (crop and turn), 34 (apps).
id: 373-scan-old-photos
status: published
unverified: "Nobody has seen the PhotoScan app's words in Lithuanian; the steps come from Google Photos Help (Android)"
order: 642
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "6231e1b22ea2", practice: "6b7223f9199a"}
title: Old paper photos? Scan them with your phone, without glare
summary: Family photos in an album fade, and there's only one of each. The PhotoScan app scans them straight and without the lamp's glare.
minutes: 4
recipe: how-to
level: everyday
teaches: [scan-photos]
uses: [install-app]
skills: {scan-photos: Scan a paper photo with your phone}
platforms: [android, iphone]
short:
  - Install the free PhotoScan app (developer Google LLC).
  - Put the photo on a table and hold the phone directly above it.
  - Press the button, then move the phone slowly so the circle covers the four dots.
  - The photo is saved on the phone. Press the small photo at the bottom to turn or straighten it.
steps:
  - title: Why not just take a photo?
    kind: read
    text: Photographed the usual way, a print often comes out crooked, with a lamp's or a window's glare on it. PhotoScan takes several shots, removes the glare and straightens the edges.
    image:
      src: media/shared/photoscan/glare.svg
      alt: 'Two phones. On the left, an old photo taken at a slant, with a white cloud of glare and a red cross. On the right, the same photo straight and clean, with a green tick.'
  - title: Install PhotoScan
    kind: do
    only: [android]
    away: true
    text: Open **Play Store** (1). Press the magnifying glass (2), type **PhotoScan** and install the app whose developer is Google LLC.
    image:
      src: media/shared/apps/store-android.svg
      alt: 'Two Android phones. 1, on the home screen the icon of the store, a triangle, is ringed. 2, at the top of the opened store the search box with a magnifying glass is ringed.'
      marked: [Play Store, magnifying glass]
      unmarked: {PhotoScan: later}
    tip: The app is free. If one asks you to pay, it's not the right one.
  - title: Install PhotoScan
    kind: do
    only: [iphone]
    away: true
    text: Open **App Store** (1). At the bottom right, press the magnifying glass (2), type **PhotoScan** and install the app whose developer is Google LLC.
    image:
      src: media/shared/apps/store-iphone.svg
      alt: 'Two iPhones. 1, on the home screen the icon of the store, a letter A, is ringed. 2, at the bottom right of the opened store the round button with a magnifying glass is ringed.'
      marked: [App Store, magnifying glass]
      unmarked: {PhotoScan: later}
    tip: The app is free. If one asks you to pay, it's not the right one.
  - title: Point the phone at the photo
    kind: do
    away: true
    text: Put the photo on a table in a bright place. Hold the phone directly above it, so the photo fits in the frame (1). Press the button (2).
    image:
      src: media/shared/photoscan/frame.svg
      alt: 'An old photo on a table, on the phone screen. 1: the white frame around the photo is outlined. 2: at the bottom, the round white button is outlined.'
    tip: The app asks whether it may use the camera? Allow it; without the camera, scanning won't work.
  - title: Cover the four dots
    kind: do
    away: true
    text: Four white dots appear on the photo. Move the phone slowly so the circle (1) covers each dot (2).
    image:
      src: media/shared/photoscan/dots.svg
      alt: 'A photo on the phone screen with four dots in its corners, one already ticked. 1: the hollow circle in the middle is outlined. 2: the top right dot is outlined, with an arrow pointing to it.'
    tip: Take your time. When the circle covers a dot, the app takes the shot by itself.
  - title: Check the photo
    kind: do
    away: true
    text: Once every dot is covered, the photo is saved on the phone. Press the small photo at the bottom (1) to turn it or fix its corners.
    image:
      src: media/shared/photoscan/result.svg
      alt: 'The camera view on the phone with an empty frame. 1: at the bottom left, next to the button, the small scanned photo is outlined.'
    tip: You'll find the scanned photos in the phone's gallery, like your other photos.
---
It's worth keeping the scans in the cloud too, as the lesson [“Keep your photos if the phone breaks”](lesson:36-photo-backup) shows. To scan a letter or a bill, see the lesson [“Scan a document with your phone”](lesson:129-scan-document).
