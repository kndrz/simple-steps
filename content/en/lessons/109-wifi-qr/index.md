---
id: 109-wifi-qr
status: published
order: 349
group: device
reviewed: 2026-12-26
sensitive: true
translatedFrom: {lang: lt, source: "bd1be2fe0f2d", practice: "5ab596e1aae2"}
unverified: "Nobody has checked where the Android and iPhone keys are on a real phone"
title: Let a guest on your Wi-Fi without the password
summary: A guest asks for your Wi-Fi password? Show a code on your phone. They scan it and they're on.
minutes: 3
recipe: how-to
level: everyday
teaches: [wifi-qr]
uses: [scan-qr, connect-wifi]
skills: {wifi-qr: Show your Wi-Fi as a code to a guest}
platforms: [android, iphone]
short:
  - On an Android phone, open your Wi-Fi network and press the code sign.
  - "iPhone: in the **Passwords** app, choose the network, then **Show Network QR Code**."
  - The guest points their camera at the code and joins.
  - No need to say or write the password.
steps:
  - title: How do you share your Wi-Fi?
    kind: read
    text: |
      A guest asks for your Wi-Fi password, and it's long and tricky.
    compare:
      - text: Read the password out
        why: Easy to get wrong, and everyone nearby hears it.
        good: false
      - text: Write it on a piece of paper
        why: The paper lies around, and copying it brings mistakes.
        good: false
      - text: Show a code on your phone
        why: That works. The guest scans it and joins at once.
        good: true
  - title: Show the code
    kind: do
    only: [android]
    away: true
    text: Open Settings and the Wi-Fi list. Next to your network, press the cogwheel (1). Press the code sign (2) and unlock your phone. The code appears.
    image:
      src: media/shared/wifiqr/wifiqr-android.svg
      alt: 'Two phones. 1: in the Wi-Fi list, the cogwheel next to the first network, outlined. 2: on the network page, the key with a code sign, outlined.'
    tip: On a Samsung phone, the code key is at the bottom of the page.
  - title: Show the code
    kind: do
    only: [iphone]
    away: true
    text: Open the **Passwords** app, then **Wi-Fi**. Choose your network (1). Press **Show Network QR Code** (2).
    image:
      src: media/shared/wifiqr/wifiqr-iphone.svg
      alt: 'Two phones. 1: the first network in a list, outlined. 2: on the network page, a blue line, outlined.'
      marked: [Show Network QR Code]
      unmarked: {Passwords: earlier, Wi-Fi: earlier}
    tip: Guest has an iPhone too? When they choose your network, your iPhone offers **Share Password**. No Passwords app? Update your phone (lesson 48).
  - title: The guest scans the code
    kind: do
    away: true
    text: The guest points their phone's camera at the code. An offer to join appears on the screen (1). Once they press it, the Wi-Fi works.
    image:
      src: media/shared/wifiqr/wifiqr-guest.svg
      alt: 'Two phones. On the left, the code on the screen. On the right, the camera showing that code, with a yellow button with a Wi-Fi sign under it, outlined.'
    tip: The code contains your password, so only show it to people you choose.
---
Guest already joined? Next time, their phone joins your Wi-Fi by itself.
