---
# Computer lesson: every letter comes out a capital (Caps Lock), or the number block types no digits (Num Lock).
# Not learner text.
# Why: Caps Lock pressed by mistake turns every letter into a capital, and then the password is "wrong". One press
# fixes it; no sign-in is needed. Lessons 23 (type text) and 112 (computer password) are next door.
# Sources (read 2026-12-26):
# - Chromebook: "Turn Caps Lock on or off: Press Search + Alt. Or press Launcher + Alt" (Google, Chromebook keyboard
#   shortcuts, https://support.google.com/chromebook/answer/183101). A Chromebook has no Caps Lock key: in its place,
#   on the left above Shift, is the search (launcher) key with a magnifying glass or a circle.
# - Windows and Mac: Caps Lock is the key on the left, above Shift; on many keyboards a light on it shows that
#   capitals are on (green on Mac keyboards).
# - Num Lock: at the top left of the number block; when it's off, the block's keys move the cursor instead of typing
#   digits. Mac and Chromebook keyboards usually have none, so that step is Windows only.
# A fork: if your country's keyboards print Caps Lock or Num Lock under another name, use the name on the key.
# Pictures: drawings without words (media/shared/keyboard/caps-lock.svg, caps-lock-chromebook.svg, num-lock.svg).
id: 184-caps-lock
status: published
translatedFrom: {lang: lt, source: "dfbea35e6670", practice: "0d4158de2899"}
order: 453
group: device
reviewed: 2026-12-27
unverified: "No one has seen the key lights or the Chromebook search key's sign on a real keyboard"
title: Everything in capitals? Turn off Caps Lock
summary: Suddenly every letter is a CAPITAL and your password doesn't work? You most likely pressed Caps Lock by mistake. One press fixes it.
minutes: 2
recipe: how-to
level: start
teaches: [caps-lock]
skills: {caps-lock: Turn off capitals (Caps Lock)}
uses: [type-text]
platforms: [windows, mac, chromebook]
short:
  - Every letter a capital? Press Caps Lock once. It's the key on the left, above Shift.
  - A light on that key is on? Then capitals are on.
  - A Chromebook has no such key. Hold Alt and press the search key.
  - Password not accepted? Check Caps Lock first.
  - The number block on the right types no digits? Press Num Lock.
steps:
  - title: Why is everything in capitals?
    kind: read
    text: You're writing an email, and every letter is a CAPITAL. What most likely happened?
    compare:
      - text: Caps Lock was turned on by mistake
        why: That's it. This key keeps capitals on until you press it again.
        good: true
      - text: The keyboard is broken
        why: Rarely. First press Caps Lock once.
        good: false
      - text: The computer has a virus
        why: No. It's just one key, pressed by mistake.
        good: false
  - title: Turn Caps Lock on and off
    kind: do
    only: [windows, mac]
    away: none
    field: Type here
    text: Press Caps Lock (1) and type your name. It comes out in capitals. Press it again and type once more.
    image:
      src: media/shared/keyboard/caps-lock.svg
      alt: 'The left part of a keyboard. 1: the wide key above Shift, with an up arrow and a light dot, outlined.'
    tip: Caps Lock is on the left, above Shift. Its light is on (green on a Mac)? Capitals are on. Need just one capital? Hold Shift and press the letter.
  - title: Turn capitals on and off
    kind: do
    only: [chromebook]
    away: none
    field: Type here
    text: Hold Alt (1), press the search key (2) and type your name. It comes out in capitals. Press both again and type once more.
    image:
      src: media/shared/keyboard/caps-lock-chromebook.svg
      alt: 'The left part of a keyboard. 1: the second key in the bottom row outlined. 2: the key with a magnifying glass, above Shift, outlined.'
    tip: The search key is on the left, above Shift. It may show a circle instead of a magnifying glass. It's the same key.
  - title: The number block types nothing?
    kind: do
    only: [windows]
    away: none
    field: Type here
    text: Type 123 on the number block. No digits? Press Num Lock (1), the key at its top left.
    image:
      src: media/shared/keyboard/num-lock.svg
      alt: 'A number block. 1: the key at the top left, with a padlock sign and the digit 1, outlined; above the block, a light dot.'
    tip: Laptops often have no number block. Then the top row of keys types digits.
---
Password still not accepted? Maybe the keyboard is set to another language, so some keys type other letters. [Type your language's own letters on a computer](lesson:181-own-letters-computer) shows how to switch it.
