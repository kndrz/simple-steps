---
# Computer lesson: turn off one program's notifications (Windows, Mac). Twin of lesson 55 (phone). Not learner text.
# Why: a game's, a shop's or a browser's notifications keep popping up in the corner and get in the way; people turn
#   everything off and miss the important ones (calendar reminders). Neighbours: 55 (phone), 88 (site notifications).
# Facts (read 2026-12-28):
# - Windows (Microsoft Support on notification settings): Settings › System › Notifications; below, a list of apps
#   and other senders, each with its own switch. The lesson doesn't quote the list's heading.
# - Mac (macOS User Guide mchl205da693): System Settings › Notifications › Application Notifications › the app › turn
#   off "Allow notifications".
# Pictures: drawings with no words (media/shared/compnotif/). The switches being turned off are drawn on.
id: 465-computer-notifications
status: published
unverified: "the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "ee8f968acf3a", practice: "b25154705927"}
order: 734
group: device
reviewed: 2026-12-28
title: Notifications keep popping up on the computer? Silence one program
summary: The same program's notifications keep popping up in the corner of the screen and get in the way? Turn off just its notifications, and the important reminders stay.
minutes: 3
recipe: how-to
level: everyday
teaches: [computer-notifications]
uses: [mouse-touchpad]
skills: {computer-notifications: Turn off one program's notifications on a computer}
platforms: [windows, mac]
short:
  - Turn off just the annoying program's notifications, not all of them, or you'll miss the important reminders too.
  - Windows – Settings › System › Notifications. In the list of apps, turn off that program's switch.
  - Mac – System Settings › Notifications. Click the program and turn off “Allow notifications”.
  - Changed your mind? Turn the same switch back on.
steps:
  - title: What do you turn off?
    kind: read
    text: Every few minutes, a game's notification pops up in the corner of the screen. It gets in the way of your work.
    compare:
      - text: Turn off all notifications
        why: Then you'll miss the important ones too, such as calendar reminders.
        good: false
      - text: Turn off just that game's notifications
        why: Right. The other programs still tell you what matters.
        good: true
  - title: Open the notification settings
    kind: do
    away: true
    only: [windows]
    text: Press the Windows key and I, and Settings opens. On the left, System should be chosen. On the right, click **Notifications** (1).
    image:
      src: media/shared/compnotif/windows-open.svg
      alt: 'The Settings window, with the first line of the list on the left chosen. 1: the third line on the right, with a bell sign, is circled.'
      marked: [Notifications]
  - title: Turn off one program's notifications
    kind: do
    away: true
    only: [windows]
    text: Further down, in the list of apps, find the annoying program. Click its switch (1) to turn it off.
    image:
      src: media/shared/compnotif/windows-off.svg
      alt: 'The notifications page with four app lines, each with its switch on. 1: the switch on the second line is circled.'
    tip: The big switch at the top turns off every notification at once. Leave it alone.
  - title: Open the notification settings
    kind: do
    away: true
    only: [mac]
    text: Open System Settings. On the left, click **Notifications** (1). On the right, in the list of apps, click the annoying program (2).
    image:
      src: media/shared/compnotif/mac-open.svg
      alt: 'The settings window. 1: a line with a red sign on the left is circled. 2: the second app in the list on the right is circled.'
      marked: [Notifications]
  - title: Turn off its notifications
    kind: do
    away: true
    only: [mac]
    text: At the top, click the **Allow notifications** switch (1) to turn it off.
    image:
      src: media/shared/compnotif/mac-off.svg
      alt: "The program's notifications page. 1: the first line at the top, with its switch on, is circled."
      marked: [Allow notifications]
---
Annoying notifications on your phone too? [Turn them off there](lesson:55-app-notifications). Notifications from a website? [Block them](lesson:88-site-notifications).
