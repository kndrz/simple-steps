---
# Lesson: after a new Wi-Fi password or router, the phone won't connect; forget the network and join again.
#   Not learner text.
# Translated from the Lithuanian lesson. Why: a technician changed the router or someone changed the password, and
#   the phone keeps trying the old one and says it can't connect. People press the network again and again. Once the
#   network is forgotten, the phone asks for the new password. Next door: 37 (connect to Wi-Fi), 140 (find the
#   password), 142 (a computer and Wi-Fi).
# Facts (read 2026-12-28):
# - Android Help "Connect to Wi-Fi networks on your Android device"
#   (https://support.google.com/android/answer/9075847): touch and hold a saved network, then tap Forget. Samsung's
#   words in the source language weren't found (unverified).
# - The iPhone's words come from the source language's iOS 26.7.1 strings (applelocalization.com): Forget This
#   Network (WiFiSettingsKit, WiFiKitUI) and the Forget button that confirms it.
# - Opening the Wi-Fi list and joining a network: as in lesson 37, with the same drawings and alt texts; the password
#   is on the router's sticker (37, 140).
# Pictures: new wordless drawings in media/shared/forgetwifi/; the others in media/shared/wifi/. No country facts.
id: 443-wifi-new-password
status: published
unverified: "Nobody has seen it on a real screen: the order of the Android window's lines comes from the Android code, and on a Samsung, Forget may be in another place"
order: 712
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "f2acd7c35e36", practice: "3d38021a4a6c"}
title: The phone won't join the Wi-Fi after a new password? Forget the network
summary: After a new Wi-Fi password or router, the phone keeps trying the old password. Tell the phone to forget the network, then join again with the new password.
minutes: 3
recipe: how-to
level: everyday
teaches: [wifi-new-password]
skills: {wifi-new-password: Join the Wi-Fi with a new password}
uses: [connect-wifi]
platforms: [android, iphone]
short:
  - A new Wi-Fi password or router? The phone keeps trying the old password.
  - On Android, in the Wi-Fi list, hold your finger on your network and press **Forget**.
  - On an iPhone, press the blue “i” next to the network, then **Forget This Network** and **Forget**.
  - Then press your network and type the new password.
steps:
  - title: What happened?
    kind: read
    text: |
      A technician changed your router, and the phone says it can't connect to the Wi-Fi. What do you do?
    compare:
      - text: I press the network again and again
        why: It won't help; the phone keeps trying the old password.
        good: false
      - text: I tell the phone to forget the network
        why: Right. Then you can type the new password.
        good: true
    tip: Look for the new password on the router's sticker.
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
    only: [android]
    away: true
    text: Hold your finger on your network's name (1). In the small window that opens, press **Forget** (2).
    image:
      src: media/shared/forgetwifi/android.svg
      alt: 'Two phones. 1: in the list of networks, the first network, outlined, with a finger on it. 2: in the small window that opens, the middle line, outlined.'
      marked: [Forget]
    tip: No window? Press the cog next to the network and look for the “Forget” button.
  - title: Forget the network
    kind: do
    only: [iphone]
    away: true
    text: Next to your network, press the blue “i” (1). Press **Forget This Network** (2), then **Forget** (3).
    image:
      src: media/shared/forgetwifi/iphone.svg
      alt: 'Two iPhone screens. 1: the blue “i” next to the first network, outlined. 2: on the network''s page, the first line, outlined. 3: in the window that opens, the red word on the right, outlined.'
      marked: [Forget This Network, Forget]
  - title: Join again
    kind: do
    sensitive: true
    only: [android]
    away: true
    text: Press your network's name (1). Type the new password (2) and press **Connect** (3).
    image:
      src: media/shared/wifi/android-join.svg
      alt: 'Two phones. 1: in the list of networks, the first network with a lock sign, circled. 2: in the window that opens, the password box, circled. 3: the dark button under it, circled.'
      marked: [Connect]
  - title: Join again
    kind: do
    sensitive: true
    only: [iphone]
    away: true
    text: Press your network's name (1). Type the new password (2) and press **Join** at the top right (3).
    image:
      src: media/shared/wifi/iphone-join.svg
      alt: 'Two iPhone screens. 1: in the list of networks, the first network with a lock sign, circled. 2: the password box, circled. 3: the word at the top right, circled.'
      marked: [Join]
---
Don't know the new password? Where to find it is shown in the lesson [“Find your Wi-Fi password”](lesson:140-wifi-password).

Joining Wi-Fi for the first time? Start with the lesson [“Connect to Wi-Fi”](lesson:37-connect-wifi).
