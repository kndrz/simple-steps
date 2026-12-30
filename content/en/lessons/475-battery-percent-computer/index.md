---
# Computer lesson: how much charge a laptop has left, as a percentage (Windows, Mac, Chromebook). Twin of lesson 439
#   (phone). Not learner text.
# Why: the small battery sign on the taskbar is only rough; people leave with the laptop, and it turns off at the worst
#   moment. Neighbours: 439 (phone), 198 (make the laptop's battery last longer).
# Facts (read 2026-12-28):
# - Windows: hovering over the battery sign on the taskbar shows the charge left as a percentage; clicking the sign
#   opens the quick settings panel, with the battery sign and the percentage at its bottom left. General knowledge,
#   not a quoted help page; the lesson doesn't name the panel.
# - Mac (macOS User Guide mchlp1115): System Settings › Menu Bar (you may need to scroll down) › select Battery, click
#   Battery Options, turn on Show Percentage. On older versions of macOS the same settings are under Control Center
#   (osxdaily, macOS Tahoe). "Done" is the sheet's button.
# - Chromebook: clicking the time at the bottom right opens the quick settings panel with the battery percentage.
#   Chromebook Help 14428622 describes the battery sign at the bottom right; the panel's layout is unconfirmed.
# - 20 percent is a common threshold: Windows turns on battery saver at 20% by default. This is advice.
# Pictures: drawings with no words (media/shared/laptoppct/); the numbers 76 % and 15 % read the same in every
#   language. The switch being turned on is drawn off. Plugging in the charger is done by hand: a drawing with no screen.
id: 475-battery-percent-computer
status: published
unverified: "the Windows and Chromebook panels are drawn from memory, not from the help pages' pictures"
translatedFrom: {lang: lt, source: "65f13a7c2084", practice: "fe9913bf2b17"}
order: 744
group: device
reviewed: 2026-12-28
title: How much battery does the computer have left? See the percentage
summary: The small battery sign doesn't tell you whether it will last until evening. The computer can show you the exact percentage.
minutes: 2
recipe: how-to
level: everyday
teaches: [battery-percent-computer]
uses: [mouse-touchpad]
skills: {battery-percent-computer: See a computer's battery charge as a percentage}
platforms: [windows, mac, chromebook]
short:
  - Windows – point the mouse at the battery sign at the bottom right. A percentage appears.
  - Mac – System Settings › Menu Bar › Battery › Battery Options. Turn on “Show Percentage”.
  - Chromebook – click the clock at the bottom right. The panel shows the percentage.
  - Less than 20 percent left? Plug in the charger.
steps:
  - title: Will it last or not?
    kind: read
    text: You're heading out with the laptop, and the battery sign is small and unclear. Will it last two hours?
    compare:
      - text: Guess from the sign
        why: The sign is only rough. The computer may turn off at the worst possible moment.
        good: false
      - text: Look at the percentage
        why: Right. You'll see straight away how much is left.
        good: true
  - title: Point the mouse at the battery
    kind: do
    away: none
    only: [windows]
    text: At the bottom right of the screen, next to the clock, find the battery sign (1). Point the mouse at it and wait. A number appears, for example 76%.
    image:
      src: media/shared/laptoppct/windows.svg
      alt: 'A laptop. 1 – the battery sign on the right of the taskbar is circled, with a small box above it showing 76 %.'
  - title: Or click it
    kind: do
    away: none
    only: [windows]
    text: Click the battery sign (1). A panel opens, with the number at its bottom (2). To close the panel, click anywhere else.
    image:
      src: media/shared/laptoppct/windows-panel.svg
      alt: 'A laptop with a panel on the right. 1 – the battery sign on the taskbar is circled. 2 – the battery sign and the number 76 % at the bottom of the panel are circled.'
  - title: Open the menu bar settings
    kind: do
    away: true
    only: [mac]
    text: Open System Settings. On the left, click **Menu Bar** (1). On the right, select **Battery** (2) and click **Battery Options** (3).
    image:
      src: media/shared/laptoppct/mac-open.svg
      alt: 'The settings window. 1 – the highlighted blue line on the left is circled. 2 – on the right, the fourth line with a battery sign is circled. 3 – the button below the list is circled.'
      marked: [Menu Bar, Battery, Battery Options]
    tip: Can't see “Menu Bar” on the left? Scroll the list down. On an older Mac, look under “Control Center”.
  - title: Turn on the percentage
    kind: do
    away: true
    only: [mac]
    text: Turn on **Show Percentage** (1) and click **Done** (2). The number appears at the top of the screen, next to the battery sign.
    image:
      src: media/shared/laptoppct/mac-switch.svg
      alt: 'The battery options box. 1 – the first line, with its switch off, is circled. 2 – the blue button at the bottom right is circled.'
      marked: [Show Percentage, Done]
  - title: Click the clock
    kind: do
    away: none
    only: [chromebook]
    text: At the bottom right of the screen, click the clock (1). A panel opens, where you'll see the battery sign and the percentage (2).
    image:
      src: media/shared/laptoppct/chromebook.svg
      alt: 'A Chromebook with a panel on the right. 1 – the clock with signs at the bottom right is circled. 2 – the battery sign and the number 76 % at the bottom of the panel are circled.'
  - title: Running low? Plug in the charger
    kind: do
    away: none
    text: Less than 20 percent left? Plug in the charger (1). You can keep working while the computer charges.
    image:
      src: media/shared/laptoppct/plug.svg
      alt: 'A laptop whose screen shows an almost empty red battery and the number 15 %. 1 – the spot on the side where the charger cable is plugged in is circled.'
---
You can [see your phone's battery as a percentage](lesson:439-battery-percent) too. Battery running down too fast? [Make it last longer](lesson:198-laptop-battery-saver).
