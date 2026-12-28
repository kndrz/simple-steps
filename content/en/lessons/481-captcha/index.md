---
# Translated from the Lithuanian lesson. Why: forms, ticket shops and sign-ins show a box to tick or a picture task.
#   Beginners stop, think something is wrong, or get lost when the pictures change. Next door: 167 (a fake check that
#   tells you to press keys).
# Facts (read 2026-12-28):
# - Google, "How do I use reCAPTCHA?" (https://support.google.com/recaptcha/answer/6081880): "Just click the
#   checkbox"; a green checkmark means you passed; if more is needed, solve the puzzle by following the on-screen
#   instructions.
# - The page has no Lithuanian version, so the lesson describes the box and the buttons instead of quoting their words.
# - A real check never asks for key combinations or pasting, as in lesson 167.
# Pictures: new wordless media/shared/captcha/box.svg, tick.svg, pictures.svg.
id: 481-captcha
status: published
order: 750
group: internet
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "fe99f227fb95", practice: "9da04df5b147"}
title: Asked to prove you're not a robot? Tick the box
summary: Filling in a form or buying a ticket, and the page asks you to prove you're not a robot? It's a normal check. Tick the box; if pictures appear, choose the ones it asks for.
minutes: 2
recipe: how-to
level: everyday
teaches: [captcha]
skills: {captcha: Prove to a website you're not a robot}
short:
  - The page asks you to prove you're not a robot? It's a normal check, not a virus.
  - Tick the box; often that's enough.
  - Pictures appeared? Press every one it asks for, then the button at the bottom.
  - The pictures changed? That happens; choose again.
  - Told to press keys or paste something? It's a scam; close the page.
steps:
  - title: What is it?
    kind: read
    text: |
      You're filling in a form or buying a ticket, and a box appears saying you're not a robot (1). That's how the website checks that a person, not a program, is filling in the form.
    image:
      src: media/shared/captcha/box.svg
      alt: 'A browser window with a form. Below the fields, a card with an empty box and a line of text. 1: the card, outlined.'
  - title: What do you do?
    kind: read
    text: |
      You're filling in a sign-up form, and the page asks you to prove you're not a robot. What do you do?
    compare:
      - text: I close the page; it might be a virus
        why: No. It's a normal check; it does you no harm.
        good: false
      - text: I tick the box
        why: Right. Often that's all it takes.
        good: true
  - title: Tick the box
    kind: do
    away: true
    text: Press the empty box (1). Wait a few seconds; a green tick appears in it (2). The check is done; keep filling in the form.
    image:
      src: media/shared/captcha/tick.svg
      alt: 'Two identical cards with an arrow between them. 1: on the left, the empty box, outlined. 2: on the right, the green tick in the box, outlined.'
    tip: The tick vanished and the box is empty again? Tick it again.
    warning: Told to press keys or paste something? It's a scam; press nothing and close the page.
  - title: Choose the pictures
    kind: do
    away: true
    text: Sometimes a window of pictures appears. The top says what to look for, for example traffic lights. Press every such picture (1), then the button at the bottom (2).
    image:
      src: media/shared/captcha/pictures.svg
      alt: 'Nine pictures under a blue strip; some show traffic lights. At the bottom left, a round arrow. 1: the pictures with traffic lights, outlined. 2: the blue button at the bottom right, outlined.'
    tip: New pictures appeared? That happens; choose again. If they're hard to see, press the round arrow at the bottom to get others.
---
Told to press keys or paste something? See the lesson [“A page tells you to press keys to prove you're not a robot? It's a scam”](lesson:167-fake-captcha).
