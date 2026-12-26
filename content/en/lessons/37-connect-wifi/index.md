---
# New topic (2026-12-24): the phone on Wi-Fi at home or as a guest. Not learner text.
# Facts checked 2026-12-24:
# - Android: "Open your device's Settings app. Tap Network & internet, then Internet. Tap a listed network. Networks
#   that require a password have a lock icon"; "tap Connect" (https://support.google.com/android/answer/9075847).
#   Makers name the way to that line differently, so the step teaches searching, as lesson 27 does (the magnifier
#   in Settings).
# - iPhone: "In Settings, tap Wi-Fi, then turn on Wi-Fi. Tap the name of the Wi-Fi network that you want to join",
#   enter the password if asked; connected: a blue checkmark next to the name and the Wi-Fi icon in the upper corner
#   of the screen (https://support.apple.com/111107, https://support.apple.com/guide/iphone/iphd1cf4268/ios). The
#   word on the key of the password screen was not read in the source language, so the lesson gives its place (at
#   the top right), not its word.
# - Both phones join a known network by themselves (the same pages).
# Translating: take the words in your language from the same help pages (?hl=<code> for Google,
# support.apple.com/<lang>-<country>/ for Apple).
# Step 1: keep "SSID", "WLAN", "Password" and "Key" as stickers print them (usually in English); if your language
# is not English, add that they are often written in English.
# All pictures are wordless drawings shared by every language (media/shared/wifi/).
id: 37-connect-wifi
status: published
translatedFrom: {lang: lt, source: "134a104c7419", practice: "296ac92a4ca1"}
order: 105
group: device
reviewed: 2026-12-24
title: Connect to Wi-Fi
summary: Your phone on Wi-Fi at home or as a guest, in a minute. Choose the network, type the password and see the sign on the screen.
minutes: 3
recipe: how-to
level: everyday
teaches: [connect-wifi]
platforms: [android, iphone]
short:
  - At home, the network's name and password are often on a sticker on the router (the internet box). As a guest, ask your hosts.
  - On an Android phone, open **Settings**, press the magnifying glass, type Wi-Fi and press the first line **Wi-Fi**.
  - On an iPhone, open **Settings** and press **Wi-Fi**.
  - Press the network's name and type the password.
  - A Wi-Fi sign, a few curved lines, at the top of the screen? Then you are connected. Next time, the phone connects by itself.
steps:
  - title: Find the name and password
    kind: read
    text: Look at the sticker on your router (the internet box). The name (1) is often marked “SSID” or “WLAN”, the password (2) “Password” or “Key”. As a guest, ask your hosts.
    image:
      src: media/shared/wifi/router-label.svg
      alt: 'A router with two aerials, and its sticker enlarged. 1: the line with the Wi-Fi sign, the network name. 2: the line with a key sign, the password.'
    tip: 'Some stickers show signs instead of words: the Wi-Fi curves by the name and a key by the password.'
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
    tip: Wi-Fi is off? Turn on the switch at the top of the list.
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
    tip: Wi-Fi is off? Turn on the switch at the top of the list.
  - title: Join the network
    kind: do
    sensitive: true
    only: [android]
    away: true
    text: Press your network (1), the same name as on the sticker. A lock next to it means it needs a password. Type it (2) and press **Connect** (3).
    image:
      src: media/shared/wifi/android-join.svg
      alt: 'Two phones. 1: in the list of networks, the first network with a lock sign, circled. 2: in the window that opens, the password box, circled. 3: the dark button under it, circled.'
      marked: [Connect]
    tip: It does not connect? Type the password again. Capital and small letters are not the same.
  - title: Join the network
    kind: do
    sensitive: true
    only: [iphone]
    away: true
    text: Press your network (1), the same name as on the sticker. A lock next to it means it needs a password. Type it (2) and press **Join** at the top right (3).
    image:
      src: media/shared/wifi/iphone-join.svg
      alt: 'Two iPhone screens. 1: in the list of networks, the first network with a lock sign, circled. 2: the password box, circled. 3: the word at the top right, circled.'
      marked: [Join]
    tip: It does not connect? Type the password again. Capital and small letters are not the same.
  - title: Look for the sign
    kind: do
    away: true
    text: A Wi-Fi sign, a few curved lines, at the top of the screen? Then you are connected. Next time, the phone connects by itself.
    image:
      src: media/shared/wifi/done.svg
      alt: A list of networks on a phone, a blue tick next to the first one. The Wi-Fi sign at the top of the screen is circled. On the right, it is enlarged.
    tip: No sign, but a tick next to the name in the list? Then you are connected. On some phones the sign is small.
---
At a friend's or in a hotel it works the same: ask for the network's name and password.
