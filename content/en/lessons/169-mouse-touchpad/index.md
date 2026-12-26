---
# Computer lesson: a mouse and a touchpad, to click once, twice, with the right button, and to scroll. Not learner text.
# Why: computer lessons (105, 122, 131, 164…) say "right-click" and "double-click", but none teaches them, and the
# first level had no computer lesson. Lesson 100 (two fingers on a phone) is its twin; lesson 25 (drag to select
# text) is next door.
# Facts (2026-12-26):
# - Windows (Microsoft, "Touch gestures for Windows", https://support.microsoft.com/help/17210): select an item, "Tap
#   touchpad"; like a right-click, "Tap the touchpad with two fingers or press down in the lower-right corner"; scroll,
#   "Place two fingers on the touchpad and slide horizontally or vertically". Some gestures need a precision touchpad.
# - Mac (Apple, "Use Multi-Touch gestures on Mac", https://support.apple.com/102482): "Secondary click (right-click):
#   Click or tap with two fingers"; "Scroll: Slide two fingers up or down"; Magic Mouse, "Click the right side of the
#   mouse" and "Slide one finger up or down" to scroll. Tap to click is off on a new Mac, so the lesson says "press"
#   the touchpad.
# - Chromebook ("Use your Chromebook touchpad", https://support.google.com/chromebook/answer/1047367): click, "Press
#   or tap the lower half of the touchpad"; right-click, "Press or tap the touchpad with two fingers" (or Alt and a
#   click); scroll, two fingers up and down.
# - On this site a double-click selects a word of the step's text (no user-select: none), and the right button opens
#   the browser's menu (only the Try it screen holds it back); Esc closes it. The link tab:lessons opens the lessons
#   list in a new tab; it is long (about 15,000 px on a 1366 × 768 screen), so there is something to scroll.
# - Which way the wheel scrolls depends on a setting (natural scrolling on a Mac), so the lesson only says "turn it".
# Pictures: drawings without words, shared by every language (media/shared/mouse/): a window with a selected word and
# a mouse with its left button outlined; a menu, the right button and the top left key; a browser with two tabs, the
# cross and the mouse wheel; a window of folders with the pointer (for the question).
id: 169-mouse-touchpad
status: published
translatedFrom: {lang: lt, source: "946ceb59f180", practice: "da07c94286ba"}
order: 409
group: device
reviewed: 2026-12-26
title: Use a mouse or a touchpad
summary: When to click once, when twice, and when with the right button. And how to do the same on a laptop's touchpad.
minutes: 4
recipe: how-to
level: start
teaches: [mouse-touchpad]
skills: {mouse-touchpad: Use a mouse and a touchpad}
platforms: [windows, mac, chromebook]
short:
  - To click is to press the left mouse button once. That opens links and presses buttons on websites.
  - Two quick clicks open a file or a folder, and in text they select a word.
  - The right button opens a menu with more actions, and Esc closes it.
  - The wheel between the buttons scrolls the page.
  - 'On a touchpad, a press with one finger is a click, with two the right button. Slide two fingers up or down, and the page scrolls.'
steps:
  - title: How many clicks?
    kind: read
    text: You want to open a link on a website. How do you click it?
    compare:
      - text: Twice, quickly
        why: No need. Files and folders take two clicks, not links.
        good: false
      - text: Once
        why: Right. Links and buttons on websites open with one click.
        good: true
      - text: With the right button
        why: A menu with more actions opens, not the page.
        good: false
  - title: Click a word twice
    kind: do
    away: none
    text: Move the pointer with the mouse, or a finger on the touchpad. Put it on any word here, such as **mouse** (1). Quickly click the left button twice (2), or press the touchpad twice. That's a double-click, and the word is selected.
    image:
      src: media/shared/mouse/mouse-double.svg
      alt: 'A window with lines of text, and a mouse. 1, a word selected in blue is outlined, the pointer on it. 2, the left mouse button is outlined, with two short arcs beside it.'
      marked: [mouse]
    tip: Not selected? Click faster, and keep the pointer still between the clicks. Click next to the word, and the selection goes.
  - title: Click with the right button
    kind: do
    away: none
    text: Click this sentence with the right mouse button (1), or press the touchpad with two fingers at once. A menu opens (2). Don’t choose anything in it; press Esc (3), and the menu closes.
    image:
      src: media/shared/mouse/mouse-right.svg
      alt: 'A mouse, a window and a keyboard. 1, the right mouse button is outlined. 2, a menu that popped up in the window is outlined, the pointer at its corner. 3, the top left key of the keyboard is outlined.'
    tip: No menu? Windows, press the lower-right corner of the touchpad. Mac, hold Control and click. Chromebook, hold Alt and click. In a folder, the same menu lets you rename or delete a file, for example.
  - title: Scroll a long page
    kind: do
    text: Click the [**list of lessons**](tab:lessons); it opens in a new tab. Turn the mouse wheel (1), or slide two fingers up or down the touchpad, and the list scrolls. Then close that tab with its cross (2).
    image:
      src: media/shared/mouse/mouse-scroll.svg
      alt: 'A browser window with two tabs and a long list, a mouse beside it. 1, the mouse wheel between the buttons is outlined, with arrows up and down beside it. 2, the cross on the second tab is outlined.'
      marked: [mouse wheel, cross]
      unmarked: {list of lessons: earlier}
    tip: A mouse with no wheel (Apple)? Slide one finger along it.
---
Do this lesson on a computer; a phone has no mouse.

One more move is dragging: press the button, keep it down and move the mouse. That’s how you select text (lesson 25) and move files.
