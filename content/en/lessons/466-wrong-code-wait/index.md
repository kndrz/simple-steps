---
# Lesson: after several wrong codes the phone makes you wait; wait, type the code slowly, don't guess, and write the
#   code on a note. Not learner text.
# Translated from the Lithuanian lesson. Why: a child played with the phone, or cold fingers hit the wrong digits, and
#   the phone won't take a code for a minute or longer. People think it's broken, or keep guessing and the wait grows.
#   Next door: 49 (lock the phone with a PIN), 87 (fingerprint and face), 36 (photo backup), 291 (a phone for a child).
# Facts (read 2026-12-28):
# - Apple Platform Security, "Passcodes and passwords" (https://support.apple.com/guide/security/sec20230a10d/web): the
#   wait grows after wrong codes (1 min, 5 min, 15 min, 1 h, 3 h, 8 h); after 10 wrong codes the iPhone needs a computer,
#   or is erased if Erase Data is on; the same wrong code typed again in a row counts once.
# - Apple, "If you forgot your iPhone ... passcode, reset your device without a computer" (https://support.apple.com/105090,
#   published 2026-08-11): after too many wrong codes the Lock Screen says "iPhone Unavailable"; "Forgot Passcode?"
#   erases the phone (it needs the internet, Find My and the Apple Account password); a backup brings the data back.
# - The Lithuanian iPhone and Android (AOSP keyguard) strings are named in the Lithuanian lesson's header; Samsung and
#   other makers may word it differently.
# - Google, "Can't unlock your Android device" (https://support.google.com/android/answer/7663172): with the code
#   forgotten, the phone has to be erased and set up again; a Google Account backup brings the data back.
# Pictures: new wordless drawings media/shared/lockout/screen.svg, wait.svg, slow.svg and note.svg (the note: no screen).
id: 466-wrong-code-wait
status: published
unverified: "nobody has seen the words Samsung and other Android phones show after wrong codes; they may differ"
order: 735
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "4446d20be256", practice: "059e38b58461"}
title: The phone makes you wait after wrong codes? Wait, then type the code slowly
summary: The code was typed wrong a few times, and the phone tells you to try later? It's protection against thieves, not a fault. Wait, then type the code slowly; each new mistake makes the wait longer.
minutes: 2
recipe: how-to
level: everyday
teaches: [wrong-code-wait]
skills: {wrong-code-wait: Unlock the phone after a few wrong codes}
uses: [screen-lock]
platforms: [android, iphone]
short:
  - The code was typed wrong a few times? The phone won't take another try for a while; it's protecting your data.
  - Wait until the time on the screen runs out.
  - Then type the code slowly and look at each key.
  - Don't guess; each mistake makes the wait longer.
steps:
  - title: What is it?
    kind: read
    text: |
      An iPhone says “iPhone Unavailable” and how long to wait (1). An Android phone says “Try again in 30 seconds”. The code was typed wrong a few times, so the phone won't take another try for a while.
    image:
      src: media/shared/lockout/screen.svg
      alt: 'A phone Lock Screen. At the top, a padlock and grey lines. 1: under them, a clock, outlined. At the bottom, greyed-out number keys.'
  - title: What do you do?
    kind: read
    text: |
      A child played with your phone. Now the phone tells you to wait 5 minutes. What do you do?
    compare:
      - text: I try other codes; one might work
        why: No. Each mistake makes the wait longer.
        good: false
      - text: I wait, then type my code slowly
        why: Right. When the time runs out, the phone lets you try again.
        good: true
  - title: Wait
    kind: do
    away: none
    text: Put the phone down and wait until the time on the screen runs out (1). There's nothing to press; the phone will take the code again by itself.
    image:
      src: media/shared/lockout/wait.svg
      alt: 'A phone showing its Lock Screen, and a big stopwatch next to it. 1: the stopwatch, outlined, its hand going round.'
    tip: Battery running low? Plug in the charger while you wait.
  - title: Type the code slowly
    kind: do
    away: none
    text: When the time runs out, type the code slowly (1). Press one digit at a time and look at each key. Cold or wet fingers easily press the wrong digit.
    image:
      src: media/shared/lockout/slow.svg
      alt: 'A phone number pad. 1: a finger pressing one key, outlined. At the top, four circles, two already filled.'
  - title: Write the code down
    kind: do
    away: none
    text: So you never have to guess the code, write it on a note (1). Keep the note at home, not with the phone.
    image:
      src: media/shared/lockout/note.svg
      alt: 'An open drawer with a notebook in it. 1: a note with four dots in place of the digits, outlined.'
---
Can't remember the code at all? Stop guessing; the phone will have to be erased and set up again. Your photos come back if a copy is kept online. The lesson [“Keep your photos if the phone breaks”](lesson:36-photo-backup) shows how to keep one.

Often hand your phone to a child? See the lesson [“Handing your phone to a child? Leave them just one app”](lesson:291-one-app).
