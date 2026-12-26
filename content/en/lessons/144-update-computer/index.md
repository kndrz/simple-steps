---
id: 144-update-computer
status: published
order: 384
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "50835f5f2b49", practice: "062b4091ecf0"}
unverified: "No one has seen Windows' “Check for updates” or the Chromebook's “Check for updates” key in this language on a real screen"
title: Update your computer
summary: Updates close the holes scammers use. Look for them in your computer's settings, not on websites.
minutes: 4
recipe: how-to
level: everyday
teaches: [update-computer]
skills: {update-computer: Update the computer's system}
platforms: [windows, mac, chromebook]
short:
  - Updates fix bugs and close the holes scammers get in through.
  - Look for them only in your computer's settings. A website's “Update now” window is a scam.
  - "Windows: Settings, “Windows Update”, “Check for updates”."
  - "Mac: the apple, “System Settings”, “General”, “Software Update”."
  - "Chromebook: the time, “Settings”, “About ChromeOS”, “Check for updates”."
steps:
  - title: Where to look for updates
    kind: read
    text: |
      While you browse, a window pops up: “Your computer is out of date, download the update.”
    compare:
      - text: Click it and download the update from the website
        why: That's how viruses often get in. Real updates don't come from websites.
        good: false
      - text: Close the window and check in the settings
        why: That works. The computer's settings only show real updates.
        good: true
  - title: Find the updates
    kind: do
    only: [windows]
    away: true
    text: Click Start, then Settings. At the bottom left, click **Windows Update** (1), then at the top right **Check for updates** (2).
    image:
      src: media/shared/computer-update/update-windows.svg
      alt: 'A settings window. 1: the line with a round arrow sign at the bottom left outlined. 2: the blue key at the top right outlined.'
      marked: [Windows Update, Check for updates]
    tip: Plug a laptop into the charger. On an older Windows, **Windows Update** is under “Update & Security”.
  - title: Find the updates
    kind: do
    only: [mac]
    away: true
    text: At the top left, click the apple, then System Settings. On the left, click **General** (1), then on the right **Software Update** (2).
    image:
      src: media/shared/computer-update/update-mac.svg
      alt: 'A settings window. 1: the line with a gear on the left outlined. 2: the second line on the right, with a round arrow sign, outlined.'
      marked: [General, Software Update]
    tip: Plug a laptop into the charger. On an older Mac, the apple, “System Preferences”, “Software Update”.
  - title: Find the updates
    kind: do
    only: [chromebook]
    away: true
    text: At the bottom right, click the time, then Settings. At the bottom left, click **About ChromeOS** (1), then on the right **Check for updates** (2).
    image:
      src: media/shared/computer-update/update-chromebook.svg
      alt: 'A settings window. 1: the line with a letter i sign at the bottom left outlined. 2: the white key with a blue edge at the top right outlined.'
      marked: [About ChromeOS, Check for updates]
    tip: It says the computer is up to date? Nothing to do. The key turned into “Restart”? Click it.
  - title: Install and restart
    kind: read
    text: |
      Found an update? Click the key that downloads and installs it. At the end, the computer asks to restart; say yes.
    warning: While it installs, don't turn the computer off or close the lid.
---
It says everything is up to date? Then there's nothing to do. The computer often offers to update by itself; say yes when you have time. Lesson 125 shows how to restart the computer.
