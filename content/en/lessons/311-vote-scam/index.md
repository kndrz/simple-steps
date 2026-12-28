---
# Safety lesson: a friend's message asks you to vote in a contest, and the page takes over WhatsApp. Not learner text.
# Translated from the Lithuanian lesson. Why: scammers take over one person's WhatsApp and write to their friends:
# "Could you vote for my daughter?" The voting page asks for a code, a QR code or a "confirmation"; in fact this links
# the scammer's device to the victim's account. They read the chats, write in the victim's name and ask for money
# (Malwarebytes, 2026-08, "WhatsApp account takeover scam asks you to vote for my friend"; Kaspersky and Bitdefender
# warnings in Europe). Their advice: check another way, log out unknown devices under Linked devices, turn on two-step
# verification. Words: "Linked devices" as in lesson 258; nobody has seen "Log out" on a real phone. The message and
# address are made up (Ana, vote-for-emma.example). Next door: 258 (WhatsApp on a computer, the linking-code scam),
# 259 (PIN), 75 (a "relative" calls). Pictures: lesson 75's drawing (media/shared/safety/call-relative.svg) and two
# new ones (media/shared/votescam/), whose first phone comes from lesson 258's drawings.
id: 311-vote-scam
status: published
order: 580
group: safe
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "31f2b776baf3", practice: "1d7e9cce1627"}
unverified: "The steps come from WhatsApp's English help pages; nobody has checked the in-app words on a real phone"
title: Asked to vote in a contest? It's how WhatsApp accounts get stolen
summary: A friend's message asks you to vote for a child, and the page asks for a code? That's how scammers take over WhatsApp. Voting never needs a code.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [vote-scam]
uses: [spot-scam]
skills: {vote-scam: Spot a request to vote that takes over your account}
platforms: [android, iphone]
short:
  - A friend asks you to vote, and the page asks for a code or to link a device? It's a scam.
  - Voting never needs a code, a QR code or a sign-in.
  - Call your friend and ask if they really wrote.
  - Already typed the code? In WhatsApp, under **Linked devices**, log out devices you don't know.
steps:
  - title: A request from a friend
    kind: read
    text: |
      Scammers take over one person's WhatsApp and write to their friends in that name. The message comes from a number you know, so people trust it.
    example:
      got:
        from: Ana
        text: 'Hi! My daughter is in a dance contest 🙏 **Could you vote for her?** It takes a minute: **vote-for-emma.example**'
  - title: What do you do?
    kind: read
    text: |
      A voting page opens. To count your vote, it asks you to type a code in the WhatsApp app.
    compare:
      - text: Type the code; your friend asked, after all
        why: This code links the scammers' device to your WhatsApp. They'll read your chats and write in your name.
        good: false
      - text: Close the page and call your friend
        why: Right. Voting never needs a code.
        good: true
  - title: Call your friend
    kind: do
    away: true
    text: Open your contacts and find your friend (1). Call them with an ordinary call (2) and ask if they really wrote.
    image:
      src: media/shared/safety/call-relative.svg
      alt: 'Two phones. 1, in the contacts list, the row with a heart is outlined. 2, on the next screen, the green key with a handset is outlined.'
    tip: Don't answer that message; the scammers would reply. Your friend wrote nothing? Tell them their WhatsApp has been taken over.
  - title: Check your linked devices
    kind: do
    only: [android]
    away: true
    text: Open WhatsApp. At the top right, press the three dots (1), then **Linked devices** (2). See a device you don't know? Press it (3), then **Log out** (4).
    image:
      src: media/shared/votescam/logout-android.svg
      alt: 'Two phones. 1, the three dots at the top right of the chats list are outlined. 2, the fourth line of the menu. On the right, a list of devices: 3, the first device. 4, a red key at the bottom.'
      marked: [Linked devices, Log out]
  - title: Check your linked devices
    kind: do
    only: [iphone]
    away: true
    text: Open WhatsApp. At the bottom right, press your photo or the cogwheel, then **Linked devices** (1). See a device you don't know? Press it (2), then **Log out** (3).
    image:
      src: media/shared/votescam/logout-iphone.svg
      alt: 'Two phones. On the left, the settings: 1, the line with a computer sign is outlined. On the right, a list of devices: 2, the first device is outlined. 3, at the bottom, a red key is outlined.'
      marked: [Linked devices, Log out]
---
A real vote never asks for a code from a message, a QR code or to link a device. If a page asks for one, close it.

A PIN protects the account even if someone gets the code from a text message. [“Lock WhatsApp with a PIN so nobody can take it over”](lesson:259-whatsapp-pin) shows how to turn it on. Account already taken over? Warn your friends another way; call them or send a text message.
