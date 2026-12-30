---
# Phone lesson: select several photos at once, then send or delete them (Google Photos on Android, Photos on the
#   iPhone). Not learner text.
# Why: sending or deleting photos one by one is slow and dull, and not everyone knows how to select several.
#   Lesson 54 teaches deleting one photo; this one, several at once.
# Facts (read 2026-12-28):
# - Google Photos help 6128858 (Android): touch and hold a photo to select it; you can select several; "Trash" is at
#   the bottom.
# - Apple iPhone User Guide iphf28f17237 (iOS 27): tap "Select", then the photo thumbnails; the share button is at the
#   bottom.
# Pictures: wordless drawings (media/shared/multiselect/).
id: 393-select-photos
status: published
unverified: "the keys at the bottom are drawn from the help pages and may sit elsewhere"
translatedFrom: {lang: lt, source: "026dcbe16eb9", practice: "b10a67e62728"}
order: 662
group: device
reviewed: 2026-12-28
title: Select several photos at once
summary: No need to send or delete photos one by one. Select several and send or delete them all at once.
minutes: 3
recipe: how-to
level: everyday
teaches: [select-photos]
uses: [take-photo]
skills: {select-photos: Select several photos at once}
platforms: [android, iphone]
short:
  - On an Android phone, in Google Photos, hold your finger on the first photo, then press the others.
  - On an iPhone, in the Photos app, press “Select” at the top, then the photos.
  - Ticks appear on the selected ones. At the bottom, press the share sign or the trash – it works on all of them.
steps:
  - title: When it helps
    kind: read
    text: Selecting several photos helps when you'll do the same thing with all of them. When does it help?
    compare:
      - text: Send a friend ten holiday photos
        why: Yes. They all go at once.
        good: true
      - text: Delete five blurry photos
        why: Yes. One press deletes them all.
        good: true
      - text: Crop one photo
        why: No. For that, open the photo itself.
        good: false
  - title: Select the photos
    kind: do
    away: true
    only: [android]
    text: Open Google Photos. Hold your finger on the first photo (1), then press the others (2) – ticks appear on them.
    image:
      src: media/shared/multiselect/pick-android.svg
      alt: 'Two phones with a grid of photos. 1 – the first photo under a finger, circled. 2 – two more photos, both with blue ticks.'
    tip: Selected one too many? Press it again – the tick goes away.
  - title: Send or delete
    kind: do
    away: true
    only: [android]
    text: At the bottom, press the share sign (1) to send them. The trash (2) deletes all the selected ones.
    image:
      src: media/shared/multiselect/send-android.svg
      alt: 'A phone with a grid of photos, three of them with ticks. 1 – the share sign at the bottom left, circled. 2 – the trash at the bottom right, circled.'
    tip: Deleted photos stay in the trash for 30 more days.
  - title: Select the photos
    kind: do
    away: true
    only: [iphone]
    text: Open the Photos app. At the top right, press **Select** (1), then the photos you want (2).
    image:
      src: media/shared/multiselect/pick-iphone.svg
      alt: 'Two iPhone screens with a grid of photos. 1 – a key at the top right, circled. 2 – two photos, both with blue ticks.'
      marked: [Select]
    tip: Selected one too many? Press it again – the tick goes away.
  - title: Send or delete
    kind: do
    away: true
    only: [iphone]
    text: At the bottom left, press the share sign (1) to send them. The trash on the right (2) deletes them.
    image:
      src: media/shared/multiselect/send-iphone.svg
      alt: 'An iPhone screen with a grid of photos, three of them with ticks. 1 – the share sign at the bottom left, circled. 2 – the trash at the bottom right, circled.'
    tip: Deleted photos stay in the “Recently Deleted” album for 30 more days.
---
Deleted too many? You'll find how to get a photo back in the [delete lesson](lesson:54-delete-photo).
