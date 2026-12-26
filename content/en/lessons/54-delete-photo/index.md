---
# A first-steps lesson: delete a photo and get it back from the trash. Not learner text.
# Facts checked 2026-12-25:
# - Android (Google Photos): "Tap and hold a photo or video that you want to move to the trash", "At the bottom,
#   tap Trash"; items stay in the trash for 30 days (https://support.google.com/photos/answer/6128858).
#   Restore: Collections > Trash, hold the item, "tap Restore" (https://support.google.com/photos/answer/9343482).
#   As in lesson 36, the Android path goes through Google Photos, which Samsung phones have as well as their own Gallery.
# - iPhone: the trash sign deletes; Collections > Recently Deleted (Utilities / Other albums), View Album, unlock,
#   tap the photo, Recover; 30 days (https://support.apple.com/124460, iPhone User Guide "Delete or hide photos").
# - The practice is safe: the learner first takes a photo of something they don't need and deletes only that one.
# Translating: take the words from the same help pages in your language (?hl=<code> for Google,
# support.apple.com/<lang>-<country>/ for Apple).
# All pictures are wordless drawings shared by every language (media/shared/deletephoto/*.svg).
id: 54-delete-photo
status: published
order: 117
group: device
reviewed: 2026-12-25
translatedFrom: {lang: lt, source: "c92231f9838e", practice: "0361d4b559f4"}
title: Delete a photo and get it back
summary: You delete a photo you don't need in a few presses. Deleted the wrong one? For 30 days you can still bring it back.
minutes: 4
recipe: how-to
level: everyday
teaches: [delete-photo]
uses: [take-photo]
skills: {delete-photo: Delete a photo and get it back}
platforms: [android, iphone]
short:
  - A deleted photo stays in the trash for 30 days. During that time you can bring it back.
  - On an Android phone, in Google Photos, hold your finger on the photo and press **Trash** at the bottom.
  - On an iPhone, open the photo in the **Photos** app and press the trash sign.
  - 'Bring it back: press **Collections**, the trash (on an iPhone, **Recently Deleted**), the photo, then **Restore** (**Recover** on an iPhone).'
steps:
  - title: What it's for
    kind: read
    text: Blurry and repeated photos take up space. A deleted photo also leaves your backup. It stays in the trash for 30 days, so a mistake can be undone. You'll practise on a photo you don't need.
    image:
      src: media/shared/deletephoto/deletephoto-idea.svg
      alt: 'A phone with a grid of photos. A dashed arrow leads to a trash can, a green arrow leads back to the phone.'
  - title: Delete a photo
    kind: do
    only: [android]
    away: true
    text: First take a photo of something you don't need, for example a table. Open Google Photos. Hold your finger on that photo (1), then press **Trash** at the bottom (2).
    image:
      src: media/shared/deletephoto/deletephoto-delete-android.svg
      alt: 'Two phones with a grid of photos. 1, the first photo, ringed. 2, it has a tick, and the trash sign at the bottom right is ringed.'
      marked: [Trash]
    tip: If the phone asks whether to move it to the trash, confirm.
  - title: Bring it back
    kind: do
    only: [android]
    away: true
    text: At the bottom, press **Collections** (1), then **Trash** (2). Hold your finger on the photo and press **Restore** at the bottom (3).
    image:
      src: media/shared/deletephoto/deletephoto-restore-android.svg
      alt: 'A phone with the collections. 2, the tile with a trash sign, ringed. 1, the second tab at the bottom, ringed, bigger on the right. An arrow to the trash: 3, the bring-back sign, bigger and ringed.'
      marked: [Collections, Trash, Restore]
    tip: Deleted it in Samsung's **Gallery**? There, press the three-line **Menu** button, then **Recycle bin**. Don't need the photo you brought back? You can delete it again.
  - title: Delete a photo
    kind: do
    only: [iphone]
    away: true
    text: First take a photo of something you don't need, for example a table. Open **Photos**, then that photo. At the bottom right, press the trash sign (1), then the red button that deletes it (2).
    image:
      src: media/shared/deletephoto/deletephoto-delete-iphone.svg
      alt: 'Two iPhone screens with a photo open. 1, the trash sign at the bottom right, ringed. 2, in the box that pops up, the button with red words, ringed.'
      marked: [trash sign]
      unmarked: {Photos: earlier}
    tip: No trash sign? Press the photo once and the buttons appear.
  - title: Bring it back
    kind: do
    only: [iphone]
    away: true
    text: Press **Collections**, scroll down and press **Recently Deleted** (1). Press “View Album” and look at the screen (or type your phone code). Press the photo, then **Recover** (2), and confirm.
    image:
      src: media/shared/deletephoto/deletephoto-restore-iphone.svg
      alt: 'An iPhone screen with the list of albums. Shown bigger on the right: 1, the line with a trash sign, ringed. An arrow leads to the open photo: 2, the blue button at the bottom, shown bigger and ringed.'
      marked: [Recently Deleted, Recover]
      unmarked: {Collections: earlier}
    tip: No **Collections** at the bottom? Swipe up past all your photos; **Recently Deleted** is near the end. Don't need the photo you brought back? You can delete it again.
---
After 30 days a photo leaves the trash for good. A [backup](lesson:36-photo-backup) does not protect it from deletion: the photo also goes from the backup and from your other devices.
