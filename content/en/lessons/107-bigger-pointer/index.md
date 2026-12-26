---
id: 107-bigger-pointer
status: published
order: 347
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "acfa2e836866", practice: "9bb36979fe08"}
unverified: "Nobody has checked the Windows and Mac settings rows on a real computer"
title: Make the mouse pointer bigger on a computer
summary: Losing the small pointer on the screen? One setting makes it bigger.
minutes: 2
recipe: how-to
level: start
teaches: [bigger-pointer]
skills: {bigger-pointer: Make the mouse pointer bigger}
platforms: [windows, mac]
short:
  - "Windows: press the Windows key and U together, then choose the line about the mouse pointer."
  - "Mac: open **System Settings**, then **Accessibility** › **Display**."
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
      alt: 'A settings window. 1: one row on the right, outlined. 2: the slider, outlined, with a small and a big pointer next to it.'
    tip: You can choose a brighter pointer colour there too.
  - title: Make the pointer bigger
    kind: do
    only: [mac]
    away: true
    text: Open **System Settings**, then **Accessibility**. On the right, choose **Display** (1). Drag the **Pointer size** slider to the right (2).
    image:
      src: media/shared/pointer/pointer-mac.svg
      alt: 'A settings window. 1: one row on the right, outlined. 2: the slider, outlined, with a small and a big pointer next to it.'
      marked: [Display, Pointer size]
      unmarked: {System Settings: earlier, Accessibility: earlier}
    tip: You'll find System Settings under the apple at the top left of the screen.
---
Lost the pointer on a Mac? Move the mouse quickly and it grows for a moment.
