---
# Not learner text. Facts checked:
# - A box opens the keyboard when you press it once: Gboard Help (https://support.google.com/gboard/answer/2842292,
#   read 2026-12-24): "Tap where you want to enter text. The keyboard will show at the bottom of the screen."
# - Letters with marks (é, ñ…) on a phone's keyboard: touch and hold the plain letter (Gboard Help, same page;
#   iPhone: hold the letter, read 2026-12-24 on the source language's help pages). Not tried on a real phone.
# - On a computer: Backspace (above Enter); on a Mac it is called delete.
# - 2026-12-24, rewritten (See, Do, Your own, Test). Step 1 is the Try it (practiceFirst: "Start here" opens it at
#   once, decision 010). The fix step: prompt: with its Copy key and field: without open: (pasted and fixed on the
#   lesson's own page, away: none). The reply step: Ana's question is in the text, not in example: (a do step needs
#   a picture, and example: and a picture cannot go together: rules kind and example).
# - 2026-12-25 (merged with main): the fix and reply steps have two versions each, for phones and for computers
#   (only:), so a computer's keys never show on a phone (review round 23, A8). Every device types on the lesson's
#   page, so a Mac or a Chromebook needs no path of its own.
# Translating: use a word of your language with a typo the learner can see; the reply step's letter is one your
#   language's keyboard hides under a plain letter. Without such letters, drop that sentence.
# Every picture is a drawing without words, shared by all languages (media/shared/basics/).
id: 23-type-text
status: published
translatedFrom: {lang: lt, source: "c73796329768", practice: "efb4e41e6a69"}
order: 23
group: device
reviewed: 2026-12-24
title: Type and fix a message
summary: Fix one wrong word without typing the whole message again, and write a short reply.
minutes: 3
recipe: how-to
practiceFirst: true
level: start
teaches: [type-text]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press the box once. On a phone, the keyboard appears.
  - A mistake? Press right after the wrong word, delete it and type it again. On a phone the arrow with a cross deletes, on a computer Backspace.
  - Can't find “é” on your phone? Hold your finger on “e”.
explain:
  diagram: flow
  parts: [you, {show: pen-line, look: amber}, file-pen-line]
  alt: 'From left to right: you, a yellow pen, and a form being filled in.'
  lines:
    - Typing in a box is like filling in a paper form.
    - First you put your pen on the right line. That is pressing the box.
    - The blinking line is the tip of your pen. Letters appear there.
    - You delete the wrong word and write it again. The rest stays as it was.
steps:
  - title: Practise in a messages app
    kind: do
    text: This is a practice chat with your friend Ana, who is inviting you over on Saturday. Answer her, fix a mistake and send. The message goes to nobody.
  - title: A mistake and its fix
    kind: read
    text: You fix a mistake where it is. One word is fixed, the rest stays.
    compare:
      - text: We'll come on Fridya.
        why: The word “Fridya” has a mistake.
        good: false
      - text: We'll come on Friday.
        why: One word fixed, the rest stayed.
        good: true
  - title: Fix one word
    kind: do
    only: [android, iphone]
    away: none
    field: Fix it here
    fieldText: We'll come on Fridya.
    text: The box below has a sentence with a mistake. Press right after “Fridya” (1). Press the arrow with a cross until the word is gone (2), then type “Friday”.
    image:
      src: media/shared/basics/note-fix.svg
      alt: 'Text and the keyboard on a phone. 1: the blinking line right after an underlined word. 2: the arrow with a cross, circled.'
    tip: The arrow with a cross deletes the letter before the blinking line. Pressed in the wrong place? Press again, right after the word.
  - title: Fix one word
    kind: do
    only: [windows, mac, chromebook]
    away: none
    field: Fix it here
    fieldText: We'll come on Fridya.
    text: The box below has a sentence with a mistake. Press right after “Fridya” (1). Press Backspace until the word is gone (2), then type “Friday”.
    image:
      src: media/shared/basics/computer-fix.svg
      alt: 'Left, lines on a computer; 1: the blinking line after an underlined word, circled. Right, a corner of the keyboard; 2: a long key with an arrow to the left, circled.'
    tip: On a Mac, the delete key does what Backspace does.
  - title: Write a reply
    kind: do
    only: [android, iphone]
    away: none
    field: Your reply
    text: |
      Your friend Ana asks: “Are you coming over on Saturday?” Write her a reply in the box below.
    image:
      src: media/shared/basics/type-box.svg
      alt: A messages app on a phone. The box with a blinking line is circled. The keyboard is open under it.
    tip: The space is the longest key at the bottom. The up arrow is for a capital letter. Can't find “é”? Hold your finger on “e”.
  - title: Write a reply
    kind: do
    only: [windows, mac, chromebook]
    away: none
    field: Your reply
    text: |
      Your friend Ana asks: “Are you coming over on Saturday?” Write her a reply in the box below.
    image:
      src: media/shared/basics/computer-type.svg
      alt: A window on a computer. Three typed lines with a blinking line are circled.
    tip: For a capital letter, hold down Shift and press the letter. Letters with marks depend on your keyboard's language.
---
You will fix words and write replies every day: in messages, emails and questions to AI.
