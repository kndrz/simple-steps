---
# Phone lesson: move the blinking line with the space bar and fix a letter in the middle of a word. Not learner text.
# Why: when you tap between letters, your finger covers them and the line lands in the wrong place. Lesson 23 teaches
#   tapping after a word and retyping it; this one moves the line exactly, one letter at a time.
# Facts (read 2026-12-28):
# - Gboard help 2842292: move the cursor by swiping left or right on the space bar.
# - iPhone (Apple guide "Type with the onscreen keyboard"): "Touch and hold the Space bar until the keyboard turns light
#   gray, then drag". The Lithuanian guide does not describe the gesture.
# - When the space bar doesn't move the line: on Android, drag the blue drop under it; on an iPhone, hold a finger on
#   the text.
# The sentences in the boxes are made-up examples. Pictures: wordless drawings (media/shared/cursor/).
id: 358-move-cursor
status: published
unverified: "the iPhone gesture is not in Apple's Lithuanian guide, so the English one is the source; on a Samsung keyboard the gesture may be off"
translatedFrom: {lang: lt, source: "6d93b2b5e469", practice: "3aa6d3875243"}
order: 627
group: device
reviewed: 2026-12-28
title: Your finger misses between letters? Slide on the space bar
summary: Want to fix one letter, but your finger covers the text? The space bar moves the blinking line exactly.
minutes: 2
recipe: how-to
level: everyday
teaches: [move-cursor]
uses: [type-text]
skills: {move-cursor: Move the blinking line with the space bar}
platforms: [android, iphone]
short:
  - Your finger covers the letters, so it's hard to press exactly between them.
  - On an Android phone, slide your finger along the space bar – the blinking line moves with it.
  - On an iPhone, hold the space bar until the letters disappear, then slide.
  - The line is right after a wrong letter? Delete it with the arrow with a cross and type the right one.
steps:
  - title: Your finger covers the letters
    kind: read
    text: When you press between letters, your finger covers them, and the blinking line lands in the wrong place. The space bar moves it exactly – one letter at a time.
    image:
      src: media/shared/cursor/miss.svg
      alt: 'A phone shows a chat and the keyboard, with words in the box. On the right, the box is enlarged: a finger covers some of the letters.'
  - title: Move the blinking line
    kind: do
    away: none
    only: [android]
    field: Try it here
    fieldText: We're going to the market tomorrow.
    text: Press the box. Slide your finger along the space bar (1) – the blinking line moves with it (2).
    image:
      src: media/shared/cursor/slide-android.svg
      alt: 'A phone shows a chat and the keyboard. 1 – the space bar is circled, with a finger and arrows both ways. Enlarged on the right: 2 – a blue line between letters, an arrow to the left.'
    tip: The line doesn't move? Press the text – a blue drop shows under the line. Drag it with your finger.
  - title: Fix the letter
    kind: do
    away: none
    only: [android]
    field: Fix it here
    fieldText: See you on Fridey.
    text: In “Fridey”, move the line to just after the “e” (1). Delete it (2) and type “a”.
    image:
      src: media/shared/cursor/fix-android.svg
      alt: 'A phone shows a chat and the keyboard. Enlarged on the right: 1 – the line right after a red, wrong letter is circled. 2 – the arrow with a cross on the keyboard is circled.'
    tip: The arrow with a cross (2) deletes the letter before the line.
  - title: Move the blinking line
    kind: do
    away: none
    only: [iphone]
    field: Try it here
    fieldText: We're going to the market tomorrow.
    text: Press the box. Hold the space bar (1) until the letters disappear, then slide left (2).
    image:
      src: media/shared/cursor/hold-iphone.svg
      alt: 'A phone shows a chat; the keyboard is grey, with no letters. 1 – the space bar is circled, with a finger and arrows both ways. Enlarged on the right: 2 – a blue line, an arrow to the left.'
    tip: The space bar doesn't respond? Hold your finger right on the text and drag the line.
  - title: Fix the letter
    kind: do
    away: none
    only: [iphone]
    field: Fix it here
    fieldText: See you on Fridey.
    text: In “Fridey”, move the line to just after the “e” (1). Delete it (2) and type “a”.
    image:
      src: media/shared/cursor/fix-iphone.svg
      alt: 'A phone shows a chat and the keyboard. Enlarged on the right: 1 – the line right after a red, wrong letter is circled. 2 – the arrow with a cross on the keyboard is circled.'
    tip: The arrow with a cross (2) deletes the letter before the line.
---
The space bar moves the line in any app: messages, emails, notes. To retype a whole word, see [Type and fix a message](lesson:23-type-text).
