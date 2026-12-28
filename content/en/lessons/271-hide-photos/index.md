---
# Device lesson: hide private photos (Google Photos' Locked Folder, the iPhone's Hidden album). Not learner text.
# Why this lesson: we often hand our phone to someone to look at photos, and among them are photos of documents or test results.
# Facts (Android, Google Photos help, https://support.google.com/photos/answer/10694388, read 2026-12-27): "Collections"
# > "Locked" > "Set up Locked Folder", then unlock the device; the folder can't be used without a screen lock. To move:
# "Photos" > select the photo > "Add to" > "Move to Locked Folder" > "Move". To open: "Collections" > "Locked", unlock
# with the screen lock. If backup is off, items stay on this device only; uninstalling the app, clearing its data or
# resetting the phone removes them. No screenshots. The selection bar is at the bottom, as in lesson 54.
# iPhone (Apple's guide, https://support.apple.com/en-gb/104987, read 2026-12-27): "Tap and hold the photo… Tap Hide,
# then confirm"; to bring it back, "More" > "Unhide". The Hidden album is under "Collections", among the utility albums;
# "View Album", unlocked with Face ID, Touch ID or the passcode (the default since iOS 16).
# The drawings have no words and are shared by every language (media/shared/hidephoto/*.svg).
id: 271-hide-photos
status: published
unverified: "The steps come from Google's and Apple's help pages; nobody has seen these screens on a real phone"
order: 540
group: device
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "3bf3afcbe858", practice: "a5ca4a933c0b"}
title: Hide private photos on your phone
summary: Photos on your phone you'd rather not show anyone? Hide them, and only you can open them.
minutes: 4
recipe: how-to
level: everyday
teaches: [hide-photo]
skills: {hide-photo: Hide a photo}
uses: [screen-lock]
platforms: [android, iphone]
short:
  - On an Android phone, open Google's Photos app. At the bottom, press **Collections**, then **Locked**, and set up the folder.
  - Then hold your finger on a photo and press **Add to**, then **Move to Locked Folder**.
  - On an iPhone, in the **Photos** app, hold your finger on a photo and press **Hide**.
  - Hidden photos no longer show with the others. Only someone who can unlock the phone can open them.
steps:
  - title: What's worth hiding
    kind: read
    text: A hidden photo stays on the phone but no longer shows with the others. Only you can open it.
    compare:
      - text: A photo of your passport or of test results
        why: Hide it, so nobody looking through your holiday photos comes across it.
        good: true
      - text: A birthday present you've already bought
        why: Hide it, so the surprise stays a surprise.
        good: true
      - text: Photos from a family party
        why: No need to hide those; they're for everyone to see.
        good: false
  - title: Turn on Locked Folder
    kind: do
    only: [android]
    away: true
    text: |
      Open Google's Photos app. At the bottom, press **Collections**, then **Locked** (1) and **Set up Locked Folder** (2). Unlock the phone as usual.
    image:
      src: media/shared/hidephoto/locked-setup-android.svg
      alt: 'Two Android phones. 1: at the top of Collections, the button with a padlock is outlined. 2: at the bottom of the page that opens, a blue button is outlined.'
      marked: [Locked, Set up Locked Folder]
      unmarked: {Collections: earlier}
    tip: No screen lock on your phone? Set one up first; the folder can't be turned on without it.
  - title: Hide the photo
    kind: do
    only: [iphone]
    away: true
    text: |
      Open the **Photos** app. Hold your finger on the photo you want to hide (1). In the menu that opens, press **Hide** (2) and confirm.
    image:
      src: media/shared/hidephoto/hide-iphone.svg
      alt: 'Two iPhones. 1: in the grid of photos, one photo is outlined. 2: in the menu that rose above it, the line with a crossed-out eye is outlined.'
      marked: [Hide]
      unmarked: {Photos: earlier}
    tip: Want to hide several at once? Press **Select** at the top, pick them, then press the three dots and **Hide**.
  - title: Move the photo
    kind: do
    only: [android]
    away: true
    text: |
      Go back to **Photos** at the bottom. Hold your finger on the photo you want to hide (1). Press **Add to** (2), then **Move to Locked Folder** (3) and **Move**.
    image:
      src: media/shared/hidephoto/move-android.svg
      alt: 'Two Android phones. 1: in the photo grid, a photo with a tick is outlined. 2: the plus in the bottom bar is outlined. 3: in the list that rose from the bottom, the line with a padlock is outlined.'
      marked: [Add to, Move to Locked Folder]
      unmarked: {Photos: earlier, Move: later}
    tip: No **Add to**? Look for a plus sign, or press the three dots.
  - title: Where is that photo now?
    kind: do
    only: [iphone]
    away: true
    text: |
      It's gone from the others. At the bottom, press **Collections** and scroll down to **Hidden**, the crossed-out eye (1). Press it, then **View Album**, and unlock the phone (2).
    image:
      src: media/shared/hidephoto/find-iphone.svg
      alt: 'Two iPhones. 1: in the list of collections, the line with a crossed-out eye is outlined. 2: in the middle of the locked album, blue words are outlined.'
      marked: [Hidden, View Album]
      unmarked: {Collections: earlier}
    tip: No **Collections** at the bottom? Scroll your photos up to the end; the **Hidden** album is there.
  - title: Where is that photo now?
    kind: do
    only: [android]
    away: true
    text: |
      It's gone from the others. Press **Collections**, then **Locked** (1), and unlock the phone. The photo is here (2).
    warning: If Locked Folder backup is off, these photos are only on this phone.
    image:
      src: media/shared/hidephoto/find-android.svg
      alt: 'Two Android phones. 1: at the top of Collections, the button with a padlock is outlined. 2: in the dark folder that opens, a photo is outlined.'
      marked: [Locked]
      unmarked: {Collections: earlier}
---
Want a photo back? On an iPhone, open it in the **Hidden** album, press the three dots and **Unhide**. On an Android phone, hold your finger on it in Locked Folder and press **Move**.

Hidden photos open with the phone's lock, so don't tell anyone your phone's PIN. No lock yet? [Lock your phone with a PIN](lesson:49-screen-lock).
