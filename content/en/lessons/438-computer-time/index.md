---
# Device lesson: the computer's clock shows the wrong time; turn on automatic time (Windows, Mac). Phones are lesson
#   431, so this one is for computers only. Not learner text.
# Why: with a clock that is off, reminders pop up at the wrong time, and the browser refuses websites ("Your clock is
#   behind"). One switch lets the computer take the time from the internet. Neighbours: 431 (phone), 432 (connection
#   warning), 125 (restart the computer), 337 (an email sent later).
# Facts (read 2026-12-28):
# - Chrome Help 95669: the errors "Your clock is behind", "Your clock is ahead" and NET::ERR_CERT_DATE_INVALID show
#   when the computer's date and time are wrong; check the clock settings (practice question only).
# - Microsoft Support "Set time, date, and time zone settings in Windows": "Settings" > "Time & language" > "Date &
#   time"; switches "Set time automatically" and "Set time zone automatically".
# - Apple Mac User Guide mchlp2996: "System Settings" > "General" > "Date & Time" > "Set time and date automatically";
#   "Set time zone automatically using your current location".
# Pictures: wordless drawings (media/shared/clocktime/).
id: 438-computer-time
status: published
translatedFrom: {lang: lt, source: "01a2357125d6", practice: "d8c7efaa3e48"}
order: 707
group: device
reviewed: 2026-12-28
title: The computer shows the wrong time? Turn on automatic time
summary: Reminders pop up at the wrong time, and some websites won't open? Turn on automatic time, and the computer takes it from the internet and keeps it right.
minutes: 2
recipe: how-to
level: everyday
teaches: [computer-time]
uses: [mouse-touchpad]
skills: {computer-time: Set the right time on the computer}
platforms: [windows, mac]
short:
  - Turn on automatic time. The computer takes the time from the internet and keeps it right.
  - On Windows, open “Settings” › “Time & language” › “Date & time”. Turn on “Set time automatically”.
  - On a Mac, open “System Settings” › “General” › “Date & Time”. Turn on “Set time and date automatically”.
  - Is the time off by exactly one hour or a few? Also turn on the automatic time zone in the same place.
steps:
  - title: Look at the clock
    kind: do
    only: [windows]
    text: Look at the clock at the bottom right of the screen (1) and compare it with your phone. Is it off? Turn on automatic time, and the computer takes the time from the internet.
    image:
      src: media/shared/clocktime/seen-windows.svg
      alt: 'A laptop with the Windows desktop. 1: the clock at the right end of the taskbar is ringed. It shows 10:41.'
    tip: A clock that is off matters. Reminders pop up at the wrong time, and some websites won't open at all.
  - title: Look at the clock
    kind: do
    only: [mac]
    text: Look at the clock at the top right of the screen (1) and compare it with your phone. Is it off? Turn on automatic time, and the computer takes the time from the internet.
    image:
      src: media/shared/clocktime/seen-mac.svg
      alt: 'A Mac laptop. 1: the clock at the right end of the menu bar at the top is ringed. It shows 10:41.'
    tip: A clock that is off matters. Reminders pop up at the wrong time, and some websites won't open at all.
  - title: Turn on automatic time
    kind: do
    away: true
    only: [windows]
    text: Open “Settings” and click **Time & language** on the left (1), then “Date & time”. Turn on **Set time automatically** (2).
    image:
      src: media/shared/clocktime/windows.svg
      alt: 'A Settings window. 1: in the list on the left, the line with a clock sign is ringed. 2: on the right, below a big line with the time, a line with a switch that is off is ringed.'
      marked: [Time & language, Set time automatically]
    tip: Is the time off by exactly one hour or a few? Also turn on “Set time zone automatically” in the same place.
  - title: Turn on automatic time
    kind: do
    away: true
    only: [mac]
    text: Open “System Settings” and click **General** on the left (1), then “Date & Time”. Turn on **Set time and date automatically** (2).
    image:
      src: media/shared/clocktime/mac.svg
      alt: 'A settings window. 1: in the list on the left, the blue highlighted line is ringed. 2: on the right, the top line with a switch that is off is ringed.'
      marked: [General, Set time and date automatically]
    tip: Is the time off by exactly one hour or a few? Also turn on “Set time zone automatically using your current location” in the same place.
  - title: Off by exactly one hour?
    kind: read
    text: |
      Automatic time is on, but the clock still shows exactly one hour more or less. What do you do?
    compare:
      - text: I set the clock by hand
        why: It works for a while, then the time is off again. The time zone is to blame, not the hour.
        good: false
      - text: I turn on the automatic time zone
        why: That's it. The computer picks the time zone for where you are.
        good: true
---
Is the time still wrong? Check that the computer is connected to the internet, and [restart it](lesson:125-restart-computer). The phone shows the wrong time? [Turn on automatic time there too](lesson:431-auto-time).
Is the time right now? You can [write an email that Gmail sends later](lesson:337-schedule-email).
