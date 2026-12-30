---
# Device lesson: call a number straight from a message or a website. Not learner text.
# Why: people copy numbers by hand and mistype them; pressing an underlined number opens the dialler with it filled
# in. Facts (2026-12-26): Android – pressing a number opens the Phone app with it typed in; the call starts only
# when you press the green handset. iPhone – a bar with the number and a handset sign appears at the bottom; the
# call starts when you press it. The text names no key's words.
# Safety: never press a number from a suspicious message; take the bank's number from your card or its website
# (lesson 04).
# All pictures are wordless drawings shared by every language (media/shared/callnumber/); +000 600 00000 is made up.
id: 101-call-from-message
status: published
order: 340
group: talk
reviewed: 2026-12-26
unverified: "Nobody has checked on a real phone whether Samsung and other Android phones show a menu before the dialler"
translatedFrom: {lang: lt, source: "58214b90c0ed", practice: "ba762639bee8"}
title: Call a number from a message
summary: No need to copy a number from a message or a website. Press it, the phone types it in for you, and you only have to call.
minutes: 2
recipe: how-to
level: start
teaches: [call-from-message]
uses: [phone-call]
skills: {call-from-message: Call a number from a message}
platforms: [android, iphone]
short:
  - In a message or on a website, press the underlined phone number.
  - On an Android phone, the dialler opens with the number in it. Press the green handset.
  - On an iPhone, press the bar with the number at the bottom.
  - Don't press a number from a suspicious message.
steps:
  - title: Why it helps
    kind: read
    text: When you copy a number by hand, it's easy to miss or swap a digit. A pressed number types itself in, with no mistakes.
    example:
      got:
        from: Reception
        text: Your appointment is tomorrow at 10:30. To change it, call **+000 600 00000**.
  - title: Press the number
    kind: do
    only: [android]
    away: true
    text: In a message or on a website, press the underlined number (1). The dialler opens with the number already in it. Check it and press the green handset (2).
    warning: Don't press a number from a suspicious message. Find the organisation's real number yourself.
    image:
      src: media/shared/callnumber/call-android.svg
      alt: 'Two Android phones. 1: the blue underlined number in a message, outlined. 2: on the dialler, under the number, the green handset key, outlined.'
    tip: The call doesn't start until you press the handset. A small menu came up first? Choose to call.
  - title: Press the number
    kind: do
    only: [iphone]
    away: true
    text: In a message or on a website, press the underlined number (1). A bar with the number and a handset sign appears at the bottom. Press it (2).
    warning: Don't press a number from a suspicious message. Find the organisation's real number yourself.
    image:
      src: media/shared/callnumber/call-iphone.svg
      alt: 'Two iPhones. 1: the blue underlined number in a message, outlined. 2: in the bar at the bottom, the line with a handset sign and the number, outlined.'
    tip: Changed your mind? Press the key under the bar, or anywhere above it.
  - title: Number not underlined?
    kind: read
    text: Sometimes a number is plain text. Press and hold it. In the menu that appears, choose to call or to copy (1).
    image:
      src: media/shared/callnumber/call-hold.svg
      alt: 'A phone with a message, the number in black. 1: the menu under it with a handset sign and a copy sign, outlined.'
    tip: No menu? Select the number, copy it and paste it into the Phone app.
---
It works in emails, the calendar and maps too: where a number is blue, you can press it.
