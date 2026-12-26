---
id: 118-photos-cable
status: published
order: 358
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "5e7cd10babff", practice: "c9171bc2ac3b"}
unverified: "The phone's questions and the Windows Photos buttons are described from the English help; no one has seen the Lithuanian words on a real screen"
title: Photos from your phone to a computer with a cable
summary: Want to print your photos or look at them on a big screen? Copy them to the computer with a cable.
minutes: 4
recipe: how-to
level: everyday
teaches: [photos-cable]
skills: {photos-cable: Copy photos with a cable}
platforms: [windows, mac]
short:
  - Connect the phone to the computer with a cable and unlock the phone.
  - On the phone, let the computer see the photos (Android, file or photo transfer; iPhone, trust).
  - "Windows: in the Photos app, press import and choose the phone."
  - "Mac: in the Photos app, choose the phone and import the new photos."
steps:
  - title: You want your photos on the computer
    kind: read
    text: |
      There are a hundred holiday photos on your phone. You want to keep them on the computer and print a few.
    compare:
      - text: Email them to yourself one by one
        why: Slow, and lots of photos won't fit in one email.
        good: false
      - text: Take a photo of the phone's screen
        why: Poor quality, and still one at a time.
        good: false
      - text: Connect the phone with a cable
        why: That works. All the photos at once, at full quality.
        good: true
  - title: Connect the cable
    kind: do
    away: true
    sensitive: true
    text: Connect the phone to the computer with its charging cable and unlock it. When the phone asks (1), press “Allow” or pick “File transfer” on Android (photo transfer for a Mac). On an iPhone, press “Trust” and type the unlock code.
    image:
      src: media/shared/photocable/cable-connect.svg
      alt: 'A laptop connected to a phone with a cable. The window that popped up on the phone is shown again, enlarged. 1: the first option in it outlined.'
    tip: Android asks nothing? Swipe down from the top and press the USB notification. Still only charging? Some cables only charge. Try another one.
  - title: Import the photos
    kind: do
    only: [windows]
    away: true
    text: Open the Photos app. At the top right, press the import button (1) and choose your phone. Select the photos and press the add button (2).
    image:
      src: media/shared/photocable/import-windows.svg
      alt: 'The Photos app window. 1: the button with a down arrow at the top right, outlined. Three photos ticked. 2: the blue button at the bottom right, outlined.'
    tip: Got an iPhone? First install the Apple Devices app from the Microsoft Store. Without it, Windows may not see the phone.
  - title: Import the photos
    kind: do
    only: [mac]
    away: true
    text: Open the Photos app. On the left, choose your phone (1). At the top, press **Import All New Items** (2).
    image:
      src: media/shared/photocable/import-mac.svg
      alt: 'The Photos app window. 1: the row with a phone sign in the sidebar, outlined. 2: the blue button at the top right, outlined.'
      marked: [Import All New Items]
    tip: Android phone not there? On the phone, choose photo transfer, not file transfer. Only want a few photos? Select them and press **Import Selected**.
---
The photos stay on the phone: copying doesn't delete them. Rather not use cables? A backup in the cloud is lesson 36.
