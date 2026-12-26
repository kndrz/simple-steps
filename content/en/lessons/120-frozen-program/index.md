---
id: 120-frozen-program
status: published
order: 360
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "8960f2d07cb7", practice: "2e82703921be"}
unverified: "The Windows and Chromebook Task Manager buttons are described from the English help; no one has seen the Lithuanian words on a real screen"
title: A program froze? Close it
summary: A window stopped responding and won't close? Close just that program. No need to turn the computer off.
minutes: 3
recipe: how-to
level: everyday
teaches: [force-quit]
skills: {force-quit: Close a frozen program}
platforms: [windows, mac, chromebook]
short:
  - First wait a minute. Sometimes a program is only thinking.
  - "Windows: press Ctrl, Shift and Esc together."
  - "Mac: press Option, Command and Esc together."
  - "Chromebook: press the search key and Esc together."
  - Choose the frozen program and close it. The other programs stay.
steps:
  - title: The window stopped responding
    kind: read
    text: |
      You're writing an email, and suddenly the program freezes. It won't type and won't close.
    compare:
      - text: Turn the computer off with its button
        why: Unsaved work in your other open programs is lost too.
        good: false
      - text: Click everywhere, one after another
        why: A frozen program doesn't notice the clicks.
        good: false
      - text: Close just that program
        why: That works. The other programs stay as they were.
        good: true
  - title: Open the list of programs
    kind: do
    only: [windows]
    away: true
    text: Press Ctrl, Shift and Esc together (1). Task Manager opens. You'd choose the frozen program in the list (2) and press the end task button (3). Don't close anything now. Just close this window.
    image:
      src: media/shared/frozen/frozen-windows.svg
      alt: 'A keyboard and a list of programs. 1: three keys outlined, one at the top left and two at the bottom left. 2: the chosen line in the list outlined. 3: the button at the bottom right outlined.'
    tip: Did the frozen program not save your email? Its unsaved work is lost, but not the others'.
  - title: Open the list of programs
    kind: do
    only: [mac]
    away: true
    text: Press Option, Command and Esc together (1). You'd choose the frozen program in the list (2) and press **Force Quit** (3). Don't close anything now. Just close this window.
    image:
      src: media/shared/frozen/frozen-mac.svg
      alt: 'A keyboard and a list of programs. 1: three keys outlined, one at the top left and two at the bottom left. 2: the chosen line in the list outlined. 3: the button at the bottom right outlined.'
      marked: [Force Quit]
    tip: A frozen program is often marked in the list as not responding.
  - title: Open the list of programs
    kind: do
    only: [chromebook]
    away: true
    text: Press the search key and Esc together (1). Task Manager opens. You'd choose the frozen program in the list (2) and press the end process button (3). Don't close anything now. Just close this window.
    image:
      src: media/shared/frozen/frozen-chromebook.svg
      alt: 'A keyboard and a list of programs. 1: two keys outlined, one at the top left and the search key on the left. 2: the chosen line in the list outlined. 3: the button at the bottom right outlined.'
    tip: The search key is where other keyboards have Caps Lock.
---
Programs freezing more and more often? Restart the computer, after saving your work. Phone stuck? See lesson 56.
