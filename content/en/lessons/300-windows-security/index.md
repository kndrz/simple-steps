---
# Lesson: is the computer protected against viruses - Windows Security, Mac and Chromebook. Not learner text.
# Why: many people think virus protection must be bought, or don't know whether it is on. Windows has it free, and Mac
#   and Chromebook have it built in. Next door: lessons 141 (fake virus warning), 144 (updates).
# Facts (read 2026-12-27):
# - Microsoft support (article 17187, Windows 11 and Windows 10): Windows Security is built into Windows; open it by
#   searching from the Start menu; Virus & threat protection > Quick scan.
# - Microsoft support (article 4012987): when you install another compatible antivirus program, Microsoft Defender
#   Antivirus turns itself off.
# - HP support (2025-07-15): a green circle with a tick means on, nothing to do; a red circle with a cross means action
#   needed, click to turn protection on.
# - Apple Platform Security guide: macOS has the built-in antivirus XProtect, whose data updates automatically, daily.
# - Google admin help (1290515): a Chromebook updates automatically, has a sandbox and Verified Boot, which repairs a
#   damaged system by itself.
# Pictures: wordless drawings (media/shared/winsec/); the update steps for Mac and Chromebook as in lesson 144
#   (media/shared/computer-update/).
id: 300-windows-security
status: published
unverified: "the Windows words Windows Security, Virus & threat protection and Quick scan, and the Chromebook key Check for updates, come from Microsoft's and Google's help, not seen on a real screen"
translatedFrom: {lang: lt, source: "300553a65d76", practice: "f2d6ffc9172c"}
order: 569
group: device
reviewed: 2026-12-27
title: Check your computer is protected against viruses
summary: Windows has free virus protection – Windows Security. In a minute you'll see whether it's on.
minutes: 3
recipe: how-to
level: everyday
teaches: [antivirus-check]
skills: {antivirus-check: Check your computer is protected against viruses}
platforms: [windows, mac, chromebook]
short:
  - Windows already has free virus protection – the Windows Security app.
  - At the bottom, click the Windows sign, type “Windows Security” and open it.
  - Green ticks everywhere – all is well. A red cross – click the button under it.
  - Mac and Chromebook have protection built in, and it updates itself.
steps:
  - title: Open Windows Security
    kind: do
    only: [windows]
    away: true
    text: At the bottom, click the Windows sign (1) and type “Windows Security”. At the top, click **Windows Security** (2).
    image:
      src: media/shared/winsec/open.svg
      alt: 'A computer screen with a menu open. 1 marks the Windows sign of four squares at the bottom. 2 marks the first line at the top of the menu, under the search box, with a shield sign.'
      marked: [Windows Security]
    tip: Your keyboard has a Windows key with the same sign. Press it and start typing straight away.
  - title: Look at the signs
    kind: do
    only: [windows]
    away: true
    text: A green tick (1) means all is well. A red cross (2) means something is turned off. Click the button under it.
    image:
      src: media/shared/winsec/home.svg
      alt: 'The Windows Security window: a list on the left, six tiles on the right. 1 marks the green tick by the first tile''s sign. 2 marks the third tile, with a red cross and a blue button.'
    tip: Installed another antivirus program? Then Windows turns its own virus protection off – that's how it should be.
  - title: Check the computer
    kind: do
    only: [windows]
    away: true
    text: On the left, click the shield sign – **Virus & threat protection** (1). Then click **Quick scan** (2) and wait a few minutes.
    image:
      src: media/shared/winsec/scan.svg
      alt: 'The Windows Security window. 1 marks the second line on the left, with a shield sign. 2 marks a blue button on the right.'
      marked: [Virus & threat protection, Quick scan]
    tip: Windows Security also checks the computer by itself, all the time. Check yourself when something looks suspicious.
  - title: Mac and Chromebook
    kind: read
    only: [mac, chromebook]
    text: Here, virus protection is built in and updates itself – there's nothing to turn on. One job is left for you – don't put off system updates.
    image:
      src: media/shared/winsec/built-in.svg
      alt: 'Two laptops: on the left, one with a menu bar at the top and a row of apps at the bottom; on the right, one with a circle in the bottom left corner. Both screens show a green shield with a white tick.'
  - title: Check for updates
    kind: do
    only: [mac]
    away: true
    text: At the top left, click the apple, then System Settings. On the left, click **General** (1), then on the right **Software Update** (2).
    image:
      src: media/shared/computer-update/update-mac.svg
      alt: 'A settings window. 1: the line with a gear on the left outlined. 2: the second line on the right, with a round arrow sign, outlined.'
      marked: [General, Software Update]
    tip: Plug a laptop into the charger. On an older Mac, the apple, “System Preferences”, “Software Update”.
  - title: Check for updates
    kind: do
    only: [chromebook]
    away: true
    text: At the bottom right, click the time, then Settings. At the bottom left, click **About ChromeOS** (1), then on the right **Check for updates** (2).
    image:
      src: media/shared/computer-update/update-chromebook.svg
      alt: 'A settings window. 1: the line with a letter i sign at the bottom left outlined. 2: the white key with a blue edge at the top right outlined.'
      marked: [About ChromeOS, Check for updates]
    tip: It says the computer is up to date? Nothing to do. The key turned into “Restart”? Click it.
---
A website popped up a window saying “Viruses found!” with a phone number? That's not Windows Security, it's a scam – [lesson 141](lesson:141-fake-virus-page) shows what to do. [Lesson 144](lesson:144-update-computer) shows how to update your computer.
