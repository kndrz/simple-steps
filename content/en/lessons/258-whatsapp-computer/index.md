---
# Chat lesson: WhatsApp on the computer – link the phone to the computer's browser and type on the keyboard. Not learner text.
# Why: a long message, a work matter or a photo already on the computer is easier to send from the computer, and many
# people don't know WhatsApp works in a browser. With it, protection against the linking-code scam.
# Next door: lesson 44 (scan a QR code), lesson 259 (WhatsApp PIN).
# Facts (read 2026-12-27):
# - On the computer, open web.whatsapp.com (or the WhatsApp desktop app): it shows a QR code. Android: ⋮ › Linked
#   devices › Link a device; iPhone: Settings › Linked Devices › Link a Device; the phone may ask for biometrics or
#   its unlock code; point the camera at the code (WhatsApp Help "How to link a device", search summary;
#   faq.whatsapp.com can't be reached from here).
# - The iPhone's Settings tab is gradually moving to your profile photo at the bottom right since 2026
#   (https://www.macrumors.com/2026/03/18/whatsapp-gets-new-profile-tab/), so the text says "your photo or the gear",
#   as lesson 166 does.
# - Linked devices work without the phone; they are logged out when the phone isn't used for over 14 days. Log out:
#   on the phone, Linked devices › the device › Log out (WhatsApp Help "About linked devices", search summary).
# - The scam: a scammer sends the QR code or linking code of their own computer ("see the photo"), the victim scans it
#   with WhatsApp's linking, and the scammer's computer gets all the chats (ESET, Gen "GhostPairing" reports, late
#   2025).
# Translating: take WhatsApp's words in your language from its own pages; in-app names may differ, so check a phone.
# Pictures: wordless drawings (media/shared/waweb/): a computer with the code; Android's menu and the linking screen;
# the iPhone's Settings and the linking screen; a phone camera in front of the computer's code; a computer with chats;
# for the test, a chat with a square code sent as a picture (no marks).
id: 258-whatsapp-computer
status: published
order: 527
group: talk
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "e527f7f3a98c", practice: "f9d4f9d65e39"}
unverified: "The steps come from WhatsApp's English help pages; nobody has checked the in-app words on a real phone"
title: 'WhatsApp on the computer: type on a real keyboard'
summary: A long message is easier to type on a computer. Link WhatsApp to your computer's browser – it takes a minute.
minutes: 3
recipe: how-to
level: everyday
teaches: [whatsapp-computer]
uses: [scan-qr]
skills: {whatsapp-computer: Use WhatsApp on the computer}
platforms: [android, iphone]
short:
  - On the computer, press **Open web.whatsapp.com** – you'll see a square code.
  - On the phone, in WhatsApp, press **Linked devices**, then **Link a device**. On an Android phone they're under the three dots at the top; on an iPhone, in Settings.
  - Scan the code on the computer screen with the phone. Your chats appear on the computer.
  - Scan only your own computer's code, never one someone sent you.
open: {url: https://web.whatsapp.com, name: WhatsApp}
steps:
  - title: Open WhatsApp on the computer
    sensitive: true
    kind: do
    open: {url: https://web.whatsapp.com, name: WhatsApp}
    text: On the computer, press **Open web.whatsapp.com**. In a new tab, WhatsApp shows a code (1).
    image:
      src: media/shared/waweb/code.svg
      alt: 'A laptop with the WhatsApp page. On the left, three lines; on the right, 1 – a square code is circled.'
    tip: Reading this lesson on your phone? On the computer, type **web.whatsapp.com** in the browser. Have the WhatsApp app on the computer? You can open it instead – it shows the code the same way.
  - title: Link a device on the phone
    kind: do
    only: [android]
    away: true
    text: On the phone, open WhatsApp. At the top right, press the three dots (1), then **Linked devices** (2). Press the green key **Link a device** (3).
    image:
      src: media/shared/waweb/link-android.svg
      alt: 'Two phones. 1 – at the top right of the chat list, the three dots are circled. 2 – in the menu, the fourth line is circled. On the right, a screen with a computer sign; 3 – a green key is circled.'
      marked: [Linked devices, Link a device]
  - title: Link a device on the phone
    kind: do
    only: [iphone]
    away: true
    text: On the phone, open WhatsApp. At the bottom right, press your photo or the gear. Then press **Linked Devices** (1) and the green key **Link a Device** (2).
    image:
      src: media/shared/waweb/link-iphone.svg
      alt: 'Two phones. On the left, Settings: 1 – a line with a computer sign is circled. On the right, a screen with a computer sign; 2 – a green key is circled.'
      marked: [Linked Devices, Link a Device]
  - title: Scan the code
    sensitive: true
    kind: do
    away: true
    text: If the phone asks, unlock it. Point the camera at the code on the computer screen (1) – soon your chats appear there.
    image:
      src: media/shared/waweb/scan.svg
      alt: 'A phone whose camera shows a square code, with a laptop next to it. 1 – the square code on the computer screen is circled.'
    warning: Never scan a code someone sent or showed you – that person would get all your chats.
    tip: The camera won't read the code? Hold the phone further away, so the whole code fits on the screen.
  - title: Type
    kind: do
    away: true
    text: On the left of the computer screen, press a chat (1). In the box at the bottom (2), type on the keyboard and press Enter. The message goes out just as it would from the phone.
    image:
      src: media/shared/waweb/chat.svg
      alt: 'A laptop with WhatsApp chats. 1 – on the left, the first chat is circled. 2 – at the bottom, the box for a message is circled.'
    tip: Next time no code is needed – this computer remembers you until you log out.
---
Used someone else's computer? Log out when you're done: on the phone, open **Linked devices**, press that computer and **Log out**. There you see all your linked devices – unlink one you don't know right away.
