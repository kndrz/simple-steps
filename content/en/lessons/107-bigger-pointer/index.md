---
id: 107-bigger-pointer
status: published
order: 347
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "3475278ee7e3", practice: "9bb36979fe08"}
unverified: "Nobody has checked the Windows and Mac settings rows on a real computer"
title: Make the mouse pointer bigger on a computer
summary: Losing the small pointer on the screen? One setting makes it bigger.
minutes: 2
recipe: how-to
level: start
teaches: [bigger-pointer]
skills: {bigger-pointer: Make the mouse pointer bigger}
platforms: [windows, mac, chromebook]
short:
  - "Windows: press the Windows key and U together, then choose the line about the mouse pointer."
  - "Mac: open **System Settings**, then **Accessibility** › **Display**."
  - "Chromebook: in Settings, open **Accessibility** › **Cursor and touchpad** and turn on the large cursor."
  - Drag the pointer size slider to the right.
  - The pointer gets bigger at once. There's nothing to save.
steps:
  - title: How do you keep track of the pointer?
    kind: read
    text: |
      The small mouse pointer is hard to find on the screen.
    compare:
      - text: Search for it with your eyes every time
        why: Slow, and tiring for your eyes.
        good: false
      - text: Make the whole screen bigger
        why: Pages and windows won't fit.
        good: false
      - text: Make only the pointer bigger
        why: That works. You see it at once, and everything else stays as it was.
        good: true
  - title: Make the pointer bigger
    kind: do
    only: [windows]
    away: true
    text: Press the Windows key and U together. Choose the line about the mouse pointer (1). Drag the size slider to the right (2).
    image:
      src: media/shared/pointer/pointer-windows.svg
      alt: 'Two settings windows. 1: one row in the left one, outlined. 2: the slider in the right one, outlined, with a small and a big pointer next to it.'
    tip: You can choose a brighter pointer colour there too.
  - title: Make the pointer bigger
    kind: do
    only: [mac]
    away: true
    text: Open **System Settings**, then **Accessibility**. On the right, choose **Display** (1). Drag the **Pointer size** slider to the right (2).
    image:
      src: media/shared/pointer/pointer-mac.svg
      alt: 'Two settings windows. 1: one row in the left one, outlined. 2: the slider in the right one, outlined, with a small and a big pointer next to it.'
      marked: [Display, Pointer size]
      unmarked: {System Settings: earlier, Accessibility: earlier}
    tip: You'll find System Settings under the apple at the top left of the screen.
  - title: Make the pointer bigger
    kind: do
    only: [chromebook]
    away: true
    text: At the bottom right, press the clock, then the cogwheel. Open the **Accessibility** section, then **Cursor and touchpad** (1). Turn on the large cursor and drag the size slider to the right (2).
    image:
      src: media/shared/pointer/pointer-chromebook.svg
      alt: 'Two settings windows. 1: one row in the left one, outlined. 2: the switch and the slider in the right one, outlined, with a small and a big pointer next to them.'
      marked: [Cursor and touchpad]
      unmarked: {Accessibility: earlier}
---
Lost the pointer on a Mac? Move the mouse quickly and it grows for a moment.
