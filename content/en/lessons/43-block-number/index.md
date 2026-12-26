---
# First-steps lesson: an unwanted number is blocked from the calls list. Not learner text.
# Facts checked 2026-12-24:
# - Android (Phone app by Google): "Tap a call from the number you want to block. Tap Block / report spam"
#   (https://support.google.com/phoneapp/answer/6325463). The confirm box has "Block" next to a "Report call as spam"
#   tick (checked in review, high confidence). Samsung: "Phone › Recents › Details › Block"
#   (docs/ui-labels.md, medium, a 2022 Samsung page). Call history is a Google Phone tab at the bottom.
# - iPhone (iOS 26): in the calls list, tap the number or ⓘ, scroll down, tap "Block Caller"
#   (https://support.apple.com/en-gb/HT202747); the iOS 26 guide blocks a contact with "Block Contact"
#   (https://support.apple.com/guide/iphone/iphe4b3f7823/ios). The confirm key is the red "Block Contact".
# - A blocked number can no longer get through, but can leave a voicemail (https://support.apple.com/en-gb/HT202747);
#   scammers often change numbers, so the end says to hang up again.
# Translating: take the words in your language from the same help pages (?hl=<code> for Google,
# support.apple.com/<lang>-<country>/ for Apple).
# All pictures are wordless drawings shared by every language (media/shared/basics/block-*.svg).
id: 43-block-number
status: published
order: 112
group: safe
reviewed: 2026-12-24
translatedFrom: {lang: lt, source: "9a65436ede88", practice: "5e214e851e55"}
title: Block an unwanted number
summary: The same unknown number keeps calling? Block it in a minute, and it can no longer get through.
minutes: 3
recipe: how-to
level: everyday
teaches: [block-number]
skills: {block-number: Block an unwanted number}
platforms: [android, iphone]
short:
  - Open the **Phone** app and its calls list.
  - On Android, press the call, then **Block / report spam**. On Samsung, press ⓘ and then “Block”.
  - On iPhone, press ⓘ next to the number, or the number itself if there is no ⓘ. Scroll down and press the red **Block Caller**.
  - The phone asks once more. Confirm, and this number can no longer get through.
steps:
  - title: When it helps
    kind: read
    text: The same unknown number calls again and again, offering prizes or “investments”? Block it.
    example:
      call:
        - them: Hello, you have won a trip! Just tell us your card number so we can confirm.
        - me: No, thank you.
  - title: Find the call
    kind: do
    only: [android]
    away: true
    text: |
      Open the **Phone** app and its calls list. Press the call from that number (1), then **Block / report spam** (2).

      On a Samsung phone, press the call, then ⓘ (“Details”) and “Block” at the bottom.
    image:
      src: media/shared/basics/block-find-android.svg
      alt: 'Two Android phones. 1: in the calls list, the top call is outlined. 2: in the menu that opened under it, the line with a crossed-out circle is outlined.'
      marked: [Block / report spam]
      unmarked: {Phone: earlier}
    tip: No calls list? Press **Call history** at the bottom. Different words? Look for a crossed-out circle.
  - title: Find the call
    kind: do
    only: [iphone]
    away: true
    text: |
      Open the **Phone** app and its calls list. Press ⓘ next to that number (1). No ⓘ? Press the number itself, not the blue phone. Scroll down and press the red **Block Caller** (2).
    image:
      src: media/shared/basics/block-find-iphone.svg
      alt: 'Two iPhones. 1: in the calls list, the letter i in a circle next to the top number is outlined. 2: at the bottom of the page that opened, a red line is outlined.'
      marked: [Block Caller]
      unmarked: {Phone: earlier}
    tip: No red line? Scroll the page down.
  - title: Confirm
    kind: do
    only: [android]
    away: true
    text: |
      The phone asks once more. Press **Block** (1). In the list, a crossed-out circle appears next to the number.

      Blocked the wrong number? You can unblock it in the same place.
    image:
      src: media/shared/basics/block-confirm-android.svg
      alt: 'Two Android phones. 1: the keys at the bottom of a box with a crossed-out circle are enlarged, and the right one is outlined. Then, in the calls list, a red crossed-out circle next to the top number.'
      marked: [Block]
  - title: Confirm
    kind: do
    only: [iphone]
    away: true
    text: |
      The phone asks once more. Press the red **Block Contact** (1). The red line at the bottom turns blue and now offers to unblock.

      Blocked the wrong number? Press that blue line to unblock the number.
    image:
      src: media/shared/basics/block-confirm-iphone.svg
      alt: 'Two iPhones. 1: the box that came up at the bottom is enlarged above it, and its red line is outlined. Then, at the bottom of the page, that line is blue.'
      marked: [Block Contact]
---
Scammers sometimes call from another number. Then hang up and block that number the same way.
