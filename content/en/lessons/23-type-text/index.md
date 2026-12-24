---
# Not learner text. Facts checked:
# - A box opens the keyboard when you press it once: Gboard Help (https://support.google.com/gboard/answer/2842292,
#   read 2026-12-24): "Tap where you want to enter text. The keyboard will show at the bottom of the screen."
# - Letters with marks (é, ñ…) on a phone's keyboard: touch and hold the plain letter (Gboard Help, same page;
#   iPhone: hold the letter, read 2026-12-24 on the source language's help pages). Not tried on a real phone.
# - On a computer: Backspace (above Enter); on a Mac it is called delete.
# - 2026-12-24, rewritten (See, Do, Your own, Test): 9 entries → 3 steps. Step 2: prompt: with its Copy key and
#   field: without open: (pasted and fixed on the lesson's own page, away: none). Step 3: Ana's question is in the
#   text, not in example: (a do step needs a picture, and example: and a picture cannot go together: rules kind
#   and example).
# Translating: use a word of your language with a typo the learner can see; step 3's letter is one your
#   language's keyboard hides under a plain letter. Without such letters, drop that sentence.
# Every picture is a drawing without words, shared by all languages (media/shared/basics/).
id: 23-type-text
status: published
translatedFrom: {lang: lt, source: "a75de3268a5f", practice: "71fced31512a"}
order: 23
group: device
reviewed: 2026-12-24
title: Type and fix a message
summary: Fix one wrong word without typing the whole message again, and write a short reply.
minutes: 3
recipe: how-to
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
  - title: A mistake and its fix
    kind: read
    text: You fix a mistake where it is. One word is fixed, the rest stays.
    compare:
      - text: We'll come on Fridya at about six.
        why: The word “Fridya” has a mistake.
        good: false
      - text: We'll come on Friday at about six.
        why: One word fixed, the rest stayed.
        good: true
  - title: Fix one word
    kind: do
    away: none
    prompt: We'll come on Fridya at about six.
    field: Paste and fix it here
    text: Paste the sentence below. Press right after “Fridya” (1), delete it (2) and type it correctly.
    image:
      src: media/shared/basics/note-fix.svg
      alt: 'A note and the keyboard on a phone. 1: the blinking line right after an underlined word. 2: the arrow with a cross, circled.'
    tip: 'On a phone: hold your finger in the box and press **Paste**; the arrow with a cross deletes. On a computer: Ctrl and V pastes, Backspace deletes (on a Mac: Cmd and V, delete).'
  - title: Write a reply
    kind: do
    away: none
    field: Your reply
    text: |
      Ana asks: “Are you coming on Saturday?” Write her a reply in the box below.
    image:
      src: media/shared/basics/type-box.svg
      alt: A messages app on a phone. The box under the messages, with a blinking line in it, is circled. Under it, the keyboard is open.
    tip: Can't find “é”? Hold your finger on “e”. No keyboard? Press the box once. On a computer keyboard, letters with marks depend on the keyboard's language.
---
You will fix words and write replies every day: in messages, emails and questions to AI.
