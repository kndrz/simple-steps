---
# A first-steps lesson (review 2026-12-20, finding 10): copy and paste, before the AI lessons need it
# (lessons 7, 9, 10 and 12). Not learner text. Copy and Paste are the words iOS 26 (UIKitCore.framework,
# applelocalization.com) and Android (frameworks/base strings: copy, paste) show when you hold a finger on
# text. Some apps show two small sheets instead of the word. On a computer: select with the mouse, Ctrl and C,
# Ctrl and V; on a Mac, Cmd. Translating: write Copy and Paste in bold as your phone shows them.
# Every picture is a drawing without words, shared by all languages (media/shared/phone/, media/shared/basics/).
id: 25-copy-paste
status: published
translatedFrom: {lang: lt, source: "10ba40a75a28", practice: "1a53c45ad725"}
order: 25
group: device
title: Copy and paste
summary: Hold a finger on a text, choose Copy, then Paste somewhere else. Practise first on a copy of a messages app.
minutes: 5
recipe: how-to
practiceFirst: true
level: start
teaches: [copy-paste]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Hold your finger on a message until a menu opens. Choose **Copy**.
  - Hold your finger in the box where the text should go. Choose **Paste**.
  - On a computer, select the text with the mouse. Hold Ctrl and press C, then hold Ctrl and press V. On a Mac, press Cmd instead of Ctrl.
explain:
  diagram: flow
  parts: [message-square, {show: files, look: amber}, sticky-note]
  alt: 'From left to right: a message, a yellow stack of copies, and a note.'
  lines:
    - Copying works like a photocopier.
    - The message stays where it is. The phone keeps a copy of it.
    - Paste puts that copy where you hold your finger.
    - The phone keeps one copy. Copy something new and the old one is gone.
steps:
  - title: Practise on a copy of a messages app
    kind: do
    text: |
      Try it right away, on a copy of a messages app.

      The next steps do the same for real. On a computer, click where it says to hold your finger.
  - title: Copy a message
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Now for real, all on one device. Open a message someone sent you. Hold your finger on it until a menu opens. Choose **Copy**, or the two small sheets (they may be at the top of the screen).
    image:
      src: media/shared/phone/copy-message.svg
      alt: 'A messaging app on a phone. A finger is held on a message, and a menu appeared under it. Enlarged on the right: the line with two small sheets, to copy, is circled.'
      marked: [Copy]
  - title: Copy a message
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: |
      Now for real, all on one computer. Open an email someone sent you. Press at the first word of its text, hold the mouse button and move to the last word (1).

      Then hold Ctrl and press C (Mac: Cmd and C).
    image:
      src: media/shared/basics/computer-copy.svg
      alt: 'An email open on a computer. 1: three lines of its text selected in blue, the mouse pointer at their end, circled.'
  - title: Paste it into a note
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Open your notes app and start a new note. No notes app? Use the box of a chat, but do not send. Hold your finger in it, then let go: a bubble appears. Choose **Paste**.
    image:
      src: media/shared/basics/note-paste.svg
      alt: 'A new, empty note on a phone. A finger is held in the note, a dark bubble above it. Enlarged on the right: the first part of the bubble, to paste, is circled.'
      marked: [Paste]
    tip: The notes app is called Notes on an iPhone; on an Android phone, Keep or Samsung Notes.
  - title: Paste it into a note
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: |
      Open Notepad: press Start, type Notepad, then Enter. Mac: Cmd and space, type Notes, Enter, then Cmd and N. Chromebook: a new message in your email. Click in the white page.

      Hold Ctrl and press V (Mac: Cmd and V): the text appears (1).
    image:
      src: media/shared/basics/computer-paste.svg
      alt: 'A Notepad window on a computer. 1: three pasted lines at the top of its white page, circled.'
  - title: Copy only a part
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Where you pasted it, double-tap a word. Drag the two markers (1) over the words you need. Choose **Copy** (2).
    image:
      src: media/shared/basics/select-markers.svg
      alt: 'A note on a phone, two words selected. 1: the two blue markers at their ends, circled. 2: a dark menu above them, its second part, to copy, circled.'
      marked: [Copy]
    tip: Paste the words where you need them, as in step 3. The phone keeps one copy until you copy something else.
  - title: Copy only a part
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: |
      Where you pasted it, select a few words with the mouse, the same way (1). Then hold Ctrl and press C (Mac: Cmd and C).
    image:
      src: media/shared/basics/computer-select.svg
      alt: 'Typed lines on a computer. 1: two words of the second line selected in blue, the mouse pointer at their end, circled.'
    tip: Paste the words where you need them, as in step 3. The computer keeps one copy until you copy something else.
---
The AI lessons need this. There you copy a text into the AI app, and its answer back out.
