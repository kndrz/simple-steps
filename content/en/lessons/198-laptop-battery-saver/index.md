---
# Computer lesson: energy saver on a laptop (Windows, Mac, Chromebook). Not learner text.
# Why: lesson 46 saves only a phone's battery, and a laptop runs flat in a meeting or on a train. One switch, no
# sign-in. Lesson 206 (what uses the battery) is next door.
# Sources (read 2026-12-26 and 2026-12-27):
# - Windows 11: the Quick Settings tile with a leaf; Settings › System › Power & battery › Energy saver
#   (https://support.microsoft.com/en-us/windows/0d6a2b6b-2e87-4611-9980-ac9ea2175734). The tile's name wasn't seen,
#   so the tip searches for the setting instead.
# - Mac: Apple menu › System Settings › Battery › Low Power Mode (https://support.apple.com/guide/mac-help/mchlfc3b7879/mac).
#   Some models show Energy Mode with an "On battery" menu: Low Power Mode, Automatic, High Power Mode
#   (https://support.apple.com/101613, 2026-11-05).
# - Chromebook (https://support.google.com/chromebook/answer/14428622): Settings › System preferences › Power ›
#   Battery saver; it can't be turned on while charging and turns off when the charger is plugged in.
# A fork: use the words your language's Windows and ChromeOS show; the Mac words stay as a Mac shows them.
# Pictures: drawings without words (media/shared/computer-battery/).
id: 198-laptop-battery-saver
status: published
translatedFrom: {lang: lt, source: "5746c791fd9f", practice: "bb50e0bda935"}
order: 456
group: device
reviewed: 2026-12-27
unverified: "No one has seen the Windows tile, the Chromebook switch or the Mac menu on a real computer"
title: Make your laptop's battery last longer
summary: Your laptop runs flat in a meeting or on a train? Turn on energy saver, and the battery lasts longer.
minutes: 3
recipe: how-to
level: everyday
teaches: [battery-saver-computer]
skills: {battery-saver-computer: Turn on energy saver on a laptop}
platforms: [windows, mac, chromebook]
short:
  - Energy saver dims the screen and limits what runs in the background, so the battery lasts longer.
  - On Windows, click the battery icon at the bottom right, then the tile with a leaf.
  - On a Mac, click the apple, System Settings, Battery, then choose Only on Battery next to Low Power Mode.
  - On a Chromebook, click the time, Settings, System preferences, Power, and turn on Battery saver.
  - Plug in the charger, and energy saver usually turns itself off.
steps:
  - title: What really saves the battery?
    kind: read
    text: A long train ride ahead, and your laptop's battery is only half full. What do you do?
    compare:
      - text: Turn on energy saver
        why: That's it. The laptop dims the screen and does less in the background, so it lasts longer.
        good: true
      - text: Download a battery saver app
        why: No need. Energy saver is already on your computer, and such apps are often a trick.
        good: false
      - text: Run the battery flat, then charge it
        why: No. That doesn't help a modern battery. Charge it whenever you like.
        good: false
  - title: Turn on energy saver
    kind: do
    only: [windows]
    away: true
    text: At the bottom right, click the network, sound and battery icons (1). In the panel that opens, click the tile with a leaf, **Energy saver** (2).
    image:
      src: media/shared/computer-battery/battery-windows.svg
      alt: 'A computer screen. 1: the network, sound and battery icons at the bottom right outlined. An arrow leads to the panel that opens. 2: the tile with a leaf outlined.'
      marked: [Energy saver]
    tip: No such tile? Click Start, type “energy saver” and open the setting it finds.
  - title: Turn on energy saver
    kind: do
    only: [mac]
    away: true
    text: At the top left, click the apple, then System Settings. On the left, click **Battery** (1). Next to **Low Power Mode**, open the menu (2) and choose **Only on Battery**.
    image:
      src: media/shared/computer-battery/battery-mac.svg
      alt: 'A settings window. 1: the line with a battery sign on the left outlined. 2: on the right, in the second line, a menu with two arrows outlined.'
      marked: [Battery, Low Power Mode]
      unmarked: {Only on Battery: later}
    tip: You see “Energy Mode” instead of “Low Power Mode”? Next to “On battery”, choose “Low Power Mode”.
  - title: Turn on energy saver
    kind: do
    only: [chromebook]
    away: true
    text: At the bottom right, click the time, then Settings. On the left, click System preferences, then Power on the right. Turn on the **Battery saver** switch (1).
    image:
      src: media/shared/computer-battery/battery-chromebook.svg
      alt: 'A settings window. On the left, the line with a gear is selected. 1: on the right, the switch in the line with a leaf outlined.'
      marked: [Battery saver]
    tip: While the laptop is charging, the switch won't turn on. Plug in the charger, and battery saver turns itself off.
---
Still running flat fast? Dim the screen and close programs you don't use. On a phone, [Make your battery last longer](lesson:46-battery-saver) shows how.
