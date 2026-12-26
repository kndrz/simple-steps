---
# A first-steps lesson: copy and paste, before the AI lessons need it (05, 07, 12). Not learner text.
# Facts checked:
# - Copy and Paste are the words iOS 26 (UIKitCore.framework, applelocalization.com) and Android
#   (frameworks/base strings: copy, paste) show when you hold a finger on text. Some apps show two small
#   sheets instead of the word. Translating: write Copy and Paste in bold as your phone shows them.
# - On a computer: select with the mouse, Ctrl and C, Ctrl and V; on a Mac, Cmd.
# - 2026-12-23, rewritten (See, Do, Your own, Test): step 2's message is copied right on the page (example
#   › got), step 3 pastes it into the page's own box (field:). NOT tried on a real phone yet: whether one long
#   press takes the whole message (Android / Chrome, iPhone / Safari) depends on shared job S2
#   (user-select: all on .example-got). Until then a long press takes one word: step 2's tip says what to do.
# - The format: a step with example: cannot have a picture, and a do step without one is refused (rule
#   kind), so step 2 is a read step. away: none on step 3 means "stays on the lesson's page" (no come-back
#   card): its drawing shows another app, but the paste happens here.
# Every picture is a drawing without words, shared by all languages (media/shared/phone/, media/shared/basics/).
id: 25-copy-paste
status: published
translatedFrom: {lang: lt, source: "8e962de01af7", practice: "19721a455a7f"}
order: 25
group: device
title: Copy and paste
summary: Pass on an address or a number without retyping a word. Copy the message, then paste it somewhere else, on a phone or a computer.
minutes: 4
recipe: how-to
level: start
teaches: [copy-paste]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - On a phone, hold your finger on a message until a menu opens. Press **Copy**.
  - Then hold your finger on the text box where the text should go. Press **Paste**.
  - On a computer, select the text with the mouse. Hold down Ctrl (on a Mac, Cmd) and press C. Where it should go, hold down Ctrl (on a Mac, Cmd) and press V.
explain:
  diagram: flow
  parts: [message-square, {show: files, look: amber}, sticky-note]
  alt: 'From left to right: a message, a yellow stack of copies, and a note.'
  lines:
    - Copying works like a photocopier.
    - The message stays where it is. Your phone or computer keeps a copy of it.
    - Paste puts that copy where you want it.
    - Only one copy is kept. Copy something new and the old one is gone.
steps:
  - title: Why it helps
    kind: read
    text: You can send a message like this on to someone close to you without retyping a word.
    example:
      got:
        from: Ana
        text: 'The new address of the clinic: 12 Linden Street, second floor.'
  - title: Copy this message
    kind: read
    only: [android, iphone]
    text: Hold your finger on the message until a menu opens. Press **Copy**.
    example:
      got:
        from: Ana
        text: 'The new address of the clinic: 12 Linden Street, second floor.'
    image:
      src: media/shared/phone/copy-message.svg
      alt: 'A messaging app on a phone. A finger is held on a message, and a menu has opened under it. Enlarged on the right: the line with two small sheets, to copy, is circled.'
    tip: Only one word selected? Drag both blue markers to the start and the end of the message, then press **Copy**.
  - title: Copy this message
    kind: read
    only: [windows, mac, chromebook]
    text: 'Click before the first word, hold down the mouse button and drag to the end (1). Then hold down Ctrl (on a Mac, Cmd) and press C.'
    example:
      got:
        from: Ana
        text: 'The new address of the clinic: 12 Linden Street, second floor.'
    image:
      src: media/shared/basics/computer-copy.svg
      alt: 'An email open on a computer. 1: three lines of its text selected in blue, the mouse pointer at their end, circled.'
    tip: Not all of it selected? Click an empty spot and drag again. A laptop with no mouse? Press the touchpad down and, without lifting your finger, slide to the end.
  - title: Paste the message
    kind: do
    only: [android, iphone]
    away: none
    field: Paste here
    text: Hold your finger on the text box and press **Paste**. Did the message appear? You did it.
    image:
      src: media/shared/phone/paste.svg
      alt: 'A finger is held in an empty text box on a phone. Enlarged on the right: in the small dark menu above the finger, the first choice, to paste, is circled.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again.
  - title: Paste the message
    kind: do
    only: [windows, mac, chromebook]
    away: none
    field: Paste here
    text: 'Click in the white box “Paste here” (1). Then hold down Ctrl (on a Mac, Cmd) and press V. Did Ana’s message appear? You did it.'
    image:
      src: media/shared/basics/computer-paste-field.svg
      alt: 'A white box with a label above it. Inside: three pasted lines, a blinking line and the mouse pointer. The box is circled and marked 1.'
    tip: Nothing appeared? Go back and copy the message once more.
  - title: Now, a real message
    kind: do
    only: [android, iphone]
    away: true
    text: Find a message with an address or a phone number. Copy it, paste it into a chat with someone close to you, and send it.
    image:
      src: media/shared/phone/copy-message.svg
      alt: 'A messaging app on a phone. A finger is held on a message, and a menu has opened under it. Enlarged on the right: the line with two small sheets, to copy, is circled.'
    tip: Does the app show two small sheets instead of the word **Copy**? Press them. They may be at the top of the screen.
  - title: Now, a real email
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: 'Find an email with an address or phone number. Click before the first word and drag to the end: it turns blue (1). Hold down Ctrl (Mac: Cmd) and press C. Paste it into an email to someone close.'
    image:
      src: media/shared/basics/computer-copy.svg
      alt: 'An email open on a computer. 1: three lines of its text selected in blue, the mouse pointer at their end, circled.'
    tip: 'Paste: click where you write the email, then hold down Ctrl (on a Mac, Cmd) and press V. A laptop without a mouse? Press the touchpad and, without lifting your finger, slide to the end.'
---
You will need this in the AI lessons. There you copy text into the AI app and copy its answer back out.
