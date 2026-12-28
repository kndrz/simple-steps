---
# Translated from the Lithuanian lesson. Talk lesson: in a video call your own small picture is shown like a mirror,
#   so writing on a sheet looks backwards to you; the others see it the right way round. Not learner text.
# Why: showing a document, a recipe or a label in a video call, people see the letters backwards and think the
#   others do too, so they fumble or give up. Recipe understand: an explanation, three read steps and one
#   action. Next door: 35 (video call), 119 (join a meeting from a link), 185 (call the whole family).
# Facts (read 2026-12-28): Microsoft Teams blog, "Turn off mirror my video in Microsoft Teams meetings"
#   (https://techcommunity.microsoft.com/t5/microsoft-teams-blog/turn-off-mirror-my-video-in-microsoft-teams-meetings-to-match/ba-p/3114332):
#   "By default, your video will look mirrored to you", "Your video does not appear mirrored for other people in the
#   meeting". Webex help, "Turn off mirror view in your self-view video" (https://help.webex.com/en-us/article/nf4dwou):
#   "Mirror view applies only to your self-view video. Your video isn't broadcast to other meeting participants in
#   mirror view." The help pages of Google Meet, WhatsApp, Viber and Messenger don't say it, so the lesson says
#   "most apps".
# Pictures: new wordless drawings in media/shared/mirror/ (yours, theirs, hold-computer, hold-phone) and the
#   explanation drawing explain/mirror.svg; the only lettering is the number 123.
id: 505-mirror-video
status: published
translatedFrom: {lang: lt, source: "c41a49c7f0d7", practice: "7764a4bf41bc"}
unverified: "the help of Google Meet, WhatsApp, Viber and Messenger says nothing on the mirrored picture: only Microsoft Teams' and Webex's help was checked"
order: 774
group: talk
reviewed: 2026-12-28
title: Writing looks backwards in a video call? Only to you
summary: In a video call, your own small picture is shown like a mirror, so writing on a sheet looks backwards to you. The others see it the right way round, so hold the sheet the way you read it.
minutes: 2
recipe: understand
level: everyday
teaches: [mirror-view]
uses: [video-call]
skills: {mirror-view: Show a sheet of paper in a video call}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - In a video call, your own small picture is shown like a mirror.
  - That's why writing on a sheet looks backwards to you. The others see it the right way round.
  - Hold the sheet the way you read it, close to the camera.
  - A lot of text? Take a photo of the sheet and send it in a message.
explain:
  image: media/shared/explain/mirror.svg
  alt: On the left, a sheet with the number 123 held up in two hands. On the right, a mirror showing the same sheet, with the number backwards.
  lines:
    - Your small picture in a call is like a mirror.
    - In a mirror, writing looks backwards, though it's right on the sheet.
    - The others in the call don't see you through a mirror.
    - So to them, the writing looks right.
steps:
  - title: What you see
    kind: read
    text: Your own small picture (1) shows you as in a mirror, so the numbers on the sheet look backwards.
    image:
      src: media/shared/mirror/yours.svg
      alt: 'A laptop in a video call. 1, your own small picture at the bottom right is ringed. Enlarged on the right: you hold up a sheet, and the number 123 on it looks backwards.'
  - title: What the others see
    kind: read
    text: On the others' screen, the same sheet looks right (1). Most video call apps work this way.
    image:
      src: media/shared/mirror/theirs.svg
      alt: 'The other person''s phone in a video call. You fill the screen, holding a sheet. 1, the sheet is ringed; the number 123 on it reads the right way round.'
  - title: What do you do?
    kind: read
    text: You're showing a recipe in a video call, and in your small picture the letters look backwards. What do you do?
    compare:
      - text: I don't show it; they couldn't read it anyway
        why: No. The others see the letters the right way round; they look backwards only in your small picture.
        good: false
      - text: I hold the sheet the way I read it
        why: This works. The others see the letters the right way round.
        good: true
  - title: Show the sheet
    kind: do
    away: none
    only: [windows, mac, chromebook]
    text: |
      Hold the sheet the way you read it, close to the camera, until it fills your small picture (1). Then ask: “Can you read it?”
    image:
      src: media/shared/mirror/hold-computer.svg
      alt: 'A laptop in a video call. 1, your own small picture is ringed. Enlarged on the right: the sheet, held close to the camera, fills most of it; the number 123 looks backwards.'
    tip: The camera is usually at the top of the screen, in the middle.
  - title: Show the sheet
    kind: do
    away: none
    only: [android, iphone]
    text: |
      Hold the sheet the way you read it, close to the camera, until it fills your small picture (1). Then ask: “Can you read it?”
    image:
      src: media/shared/mirror/hold-phone.svg
      alt: 'A phone in a video call, the other person filling the screen. 1, your own small picture at the top right is ringed. Enlarged on the right: you hold a sheet; 123 looks backwards.'
    tip: Lean the phone against something; then both hands are free for the sheet.
---
To make a video call, see the lesson [“Make a video call”](lesson:35-video-call).
