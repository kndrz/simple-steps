---
# Computer lesson: a panel of news pops up when the mouse touches the weather on the taskbar: turn off the Windows 11
#   widgets. Not learner text.
# Why: Windows 11 shows the weather at the left of the taskbar; moving the mouse over it opens the widgets board with
#   news and ads. Beginners think it is a virus, or read the scary headlines.
#   Neighbours: 426 (taskbar gone), 465 (computer notifications), 141 (fake virus page).
# Facts (read 2026-12-28):
# - Microsoft Support, "Customize the taskbar in Windows" (read in Lithuanian and English): right-click the taskbar and
#   select Taskbar settings; under Taskbar items, toggle the Widgets switch to On or Off. The widgets board opens when
#   the mouse hovers over the Widgets button on the taskbar, or with the Windows key and W.
# Pictures: wordless drawings (media/shared/newspanel/).
id: 406-news-panel
status: published
unverified: "the menu and switch names come from Microsoft's help; drawn from it, not checked on a real screen"
translatedFrom: {lang: lt, source: "9fda2e4809e9", practice: "351a772d889a"}
order: 675
group: device
reviewed: 2026-12-28
title: A news panel pops up when the pointer is over the weather? Turn it off
summary: Windows 11 shows the weather on the taskbar. Move the pointer over it, and a big panel of news and ads pops up. It isn't a virus, and you can turn it off.
minutes: 2
recipe: how-to
level: everyday
teaches: [news-panel]
uses: [mouse-touchpad]
skills: {news-panel: Turn off the Windows news panel (widgets)}
platforms: [windows]
short:
  - The news panel is Windows widgets, not a virus.
  - Right-click an empty part of the taskbar and choose “Taskbar settings”.
  - Switch off “Widgets”. The weather and the news stop popping up.
steps:
  - title: What it is
    kind: read
    text: The weather shows at the left of the taskbar (1). Move the mouse over it, and a news panel pops up (2). These are Windows widgets. The headlines are often scary or tempting, but they're only news and ads.
    image:
      src: media/shared/newspanel/board.svg
      alt: 'A laptop. 1: at the left of the taskbar, the weather is ringed: a sun, a cloud and the temperature. 2: above it, a big panel is ringed, with a weather card, a line chart and two news items.'
  - title: Open the taskbar settings
    kind: do
    away: true
    text: Right-click an empty part of the taskbar (1). In the menu that opens, click **Taskbar settings** (2).
    image:
      src: media/shared/newspanel/menu.svg
      alt: 'A desktop. 1: an empty part of the taskbar with the mouse pointer is ringed. 2: above it, the only menu line, with a gear, is ringed.'
      marked: [Taskbar settings]
    tip: Using a touchpad? Instead of the right button, press the touchpad with two fingers at once.
  - title: Switch off the widgets
    kind: do
    away: true
    text: Under **Taskbar items**, switch off **Widgets** (1). The weather leaves the taskbar, and the news panel stops popping up.
    image:
      src: media/shared/newspanel/switch.svg
      alt: 'The Settings window, with the pencil chosen on the left. On the right, rows; 1: the third one is ringed, with a four-square sign and a switch that is on.'
      marked: [Taskbar items, Widgets]
    tip: Want the weather back? Switch the same switch on again.
---
The whole bar with your apps vanished from the bottom of the screen? [Bring the bottom bar back](lesson:426-taskbar-gone). Notifications keep popping up in the corner? [Silence one program](lesson:465-computer-notifications).
