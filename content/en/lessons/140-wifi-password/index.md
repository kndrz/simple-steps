---
# Device lesson: find your home Wi-Fi password, on the router's sticker or on a phone that is already connected. Not learner text.
# Why: a new phone or a guest needs the password and nobody remembers it. Lesson 37 (connect to Wi-Fi) only mentions the
# sticker; lesson 109 (a code for a guest) is the neighbour.
# Sources (read 2026-12-26): iPhone, iOS 16 or later, Settings › Wi-Fi › the Info button by the network › Password,
# unlocked with the passcode, Face ID or Touch ID (Apple 104961); Pixel, Android 10 or later, the network › Share with
# a code sign, the password under the code (xda-developers, Pixel 7); Samsung, the gear by the network › QR code
# (samsung.com), and since One UI 7 (2025) an eye sign there shows the password (SamMobile).
# Nobody saw the screens on a real phone, so the lesson is unverified. Drawings without words (media/shared/wifi/).
id: 140-wifi-password
status: published
order: 380
group: device
reviewed: 2026-12-26
unverified: "The steps come from Apple's and Google's phone help; nobody saw the screens on a real phone"
translatedFrom: {lang: lt, source: "9b847010e286", practice: "8f7b12ab6693"}
title: Find your Wi-Fi password
summary: A new phone or a guest needs the password and nobody remembers it? It's on the router, or on a phone that's already connected.
minutes: 3
recipe: how-to
level: everyday
teaches: [wifi-password]
uses: [connect-wifi]
skills: {wifi-password: Find your own Wi-Fi password}
platforms: [android, iphone]
short:
  - Look at the sticker on your router (the internet box), next to “Password” or “Key”.
  - The sticker's password doesn't work? A phone that's already connected shows it.
  - iPhone, Settings, Wi-Fi, the “i” by your network, then “Password”.
  - Android, Settings, Wi-Fi, your network, then the code sign.
steps:
  - title: Look at the router's sticker
    kind: read
    text: |
      On the side or bottom of your router (the internet box) is a sticker. The network name (1) and the password (2) are on it.
    image:
      src: media/shared/wifi/router-label.svg
      alt: 'A router with two antennas, its sticker enlarged. 1: the line with a Wi-Fi sign, the network name. 2: the line with a key sign, the password.'
    tip: The password is marked “Password”, “Key” or with a key sign. Type it exactly; capital and small letters differ, and 0 (zero) is not O (the letter).
  - title: Look on a phone
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: The sticker's password doesn't work? On a phone that's already connected, open the Wi-Fi settings. By your network, press “i” (1), then the password line (2).
    image:
      src: media/shared/wifi/wifi-pass-iphone.svg
      alt: 'Two phones. On the left, the Wi-Fi list, with the connected network’s line shown again, enlarged, beside it; 1: in it, a blue “i” is outlined. On the right, the network details; 2: the line with dots is outlined.'
    tip: The phone asks you to unlock it with your face, finger or passcode. Then the password replaces the dots. This needs iOS 16 or later.
  - title: Look on a phone
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: The sticker's password doesn't work? On a phone that's already connected, open the Wi-Fi settings and your network. Press the code sign (1). The password is under the code (2).
    image:
      src: media/shared/wifi/wifi-share-android.svg
      alt: 'Two phones. On the left, the network details, with its two buttons shown again, enlarged, beside it; 1: the button with a code sign is outlined. On the right, a big code; 2: the line under it is outlined.'
    tip: On a Samsung, press the gear by the network. An eye sign shows the password, and “QR code” shows a code for a guest (lesson 109).
---
Can't find it anywhere? Call your internet provider. Don't press the “Reset” button on the router; it erases all its settings.
