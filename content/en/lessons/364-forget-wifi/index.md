---
# Device lesson: the phone no longer joins the home Wi-Fi because the password or the router changed; forget the
#   network and join again. Not learner text.
# Translated from the Lithuanian lesson. Why: the provider swaps the router, or someone at home changes the password,
#   and the phone keeps trying the old one. People restart the router again and again, call the provider, or think
#   the phone is broken.
# Facts (read 2026-12-28): Android Help "Connect to Wi-Fi networks on your Android device"
#   (https://support.google.com/android/answer/9075847), "Remove a saved network": Settings, Network & internet,
#   Internet, touch and hold a saved network, tap Forget. The list opens as in lesson 37 (search for Wi-Fi), which works
#   on Samsung and Pixel alike. Apple Support "Forget a Wi-Fi network…" (https://support.apple.com/en-gb/HT208941):
#   Settings, Wi-Fi, the More Info button (a blue "i") next to the network, Forget This Network, confirm with Forget.
#   As in lesson 37, the Lithuanian lesson doesn't name the iPhone's join button.
# The join steps name the password, so they are sensitive.
# Pictures: new wordless drawings in media/shared/forgetwifi/ (the long press and its window; the "i" and the
#   network's page); the others come from lesson 37 with the same alt texts.
# Next door: 37 (join Wi-Fi), 140 (find the password), 210 (the internet is down).
id: 364-forget-wifi
status: published
unverified: "Nobody has seen the iPhone's Forget This Network button in Lithuanian, and the Android window after the long press is drawn in general"
order: 633
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "610234d2c3a9", practice: "e62387ae5550"}
title: New Wi-Fi password? Connect your phone again
summary: A new router or a new password, and the phone keeps trying the old one and won't connect? Tell it to forget the network, then join with the new password.
minutes: 3
recipe: how-to
level: everyday
teaches: [forget-wifi]
uses: [connect-wifi]
skills: {forget-wifi: Forget a Wi-Fi network and join it again}
platforms: [android, iphone]
short:
  - Open the Wi-Fi list, as when you joined the first time.
  - On an Android phone, hold your finger on your network and press **Forget**.
  - On an iPhone, press the blue “i” next to the network, then **Forget This Network**.
  - Press the network again and type in the new password.
steps:
  - title: Why won't the phone connect?
    kind: read
    text: The phone remembers the old password and tries to connect with it. Once the password has changed, it can't get in. What do you do?
    compare:
      - text: Restart the router several times
        why: It won't help; the phone keeps trying the old password.
        good: false
      - text: Tell the phone to forget the network, then join again
        why: Good. The phone asks for the new password, and everything works.
        good: true
  - title: Open the Wi-Fi list
    kind: do
    only: [android]
    away: true
    text: Open **Settings** and press the magnifying glass (1). Type Wi-Fi and press the first line **Wi-Fi** (2).
    image:
      src: media/shared/wifi/android-open.svg
      alt: 'Two phones. 1: at the top of Settings, the search box with a magnifying glass, circled. 2: in the search results, the line with the Wi-Fi sign, circled.'
      marked: [magnifying glass, Wi-Fi]
      unmarked: {Settings: earlier}
  - title: Forget the network
    kind: do
    only: [android]
    away: true
    text: Hold your finger on your network's name (1). In the window that opens, press **Forget** (2).
    image:
      src: media/shared/forgetwifi/android-forget.svg
      alt: 'Two phones. 1: in the list of networks, the first network with a lock sign, circled. 2: in the window that opens, the line under the network name, circled.'
      marked: [Forget]
  - title: Join again
    kind: do
    sensitive: true
    only: [android]
    away: true
    text: Press the same network (1). Type in the new password (2) and press **Connect** (3).
    image:
      src: media/shared/wifi/android-join.svg
      alt: 'Two phones. 1: in the list of networks, the first network with a lock sign, circled. 2: in the window that opens, the password box, circled. 3: the dark button under it, circled.'
      marked: [Connect]
    tip: Still no luck? Check the password on the router's sticker, or ask whoever changed it. Capital and small letters count.
  - title: Open the Wi-Fi list
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings** and press **Wi-Fi** (1).
    image:
      src: media/shared/wifi/iphone-open.svg
      alt: 'The iPhone''s Settings. 1: the line with the Wi-Fi sign, circled. On the right, the same line enlarged.'
      marked: [Wi-Fi]
      unmarked: {Settings: earlier}
  - title: Forget the network
    kind: do
    only: [iphone]
    away: true
    text: On your network's line, press the blue “i” (1). Then press **Forget This Network** (2) and confirm.
    image:
      src: media/shared/forgetwifi/iphone-forget.svg
      alt: 'Two iPhone screens. 1: in the list of networks, at the end of the first network''s line, the blue “i” in a circle, circled. 2: on the network''s page, the blue line at the top, circled.'
      marked: [Forget This Network]
  - title: Join again
    kind: do
    sensitive: true
    only: [iphone]
    away: true
    text: Press the same network (1). Type in the new password (2) and press **Join** at the top right (3).
    image:
      src: media/shared/wifi/iphone-join.svg
      alt: 'Two iPhone screens. 1: in the list of networks, the first network with a lock sign, circled. 2: the password box, circled. 3: the word at the top right, circled.'
      marked: [Join]
    tip: Still no luck? Check the password on the router's sticker, or ask whoever changed it. Capital and small letters count.
---
Don't know the new password? The lesson [“Find your Wi-Fi password”](lesson:140-wifi-password) helps. No device connects at all? Then the trouble is most likely the router: see the lesson [“No internet at home? Find the problem”](lesson:210-internet-down).
