---
# Computer lesson: find the computer's model and system version (Windows, Mac, Chromebook). Not learner text.
# Why: lesson 189 does it on a phone, and repair shops, stores and help pages ask "which computer and which
# system?". No sign-in is needed. Lesson 144 (update the computer) is next door.
# Sources (read 2026-12-26):
# - Windows 11 (Microsoft's help page a66d52c8, read in Lithuanian): right-click Start › Settings › System ›
#   About; the model is under the device name, "Windows specifications" (edition, version),
#   "Device specifications".
# - Mac: Apple menu › About This Mac: the model (for example "MacBook Air"), the chip, the macOS version.
# - Chromebook (https://support.google.com/chromebook/answer/177889): the time › Settings › at the bottom left "About
#   ChromeOS" › the version under "Google ChromeOS"; "Additional details" › "Update schedule" (until when it gets
#   updates). The model is on the sticker underneath.
# A fork: use the words your language's Windows and ChromeOS show; the Mac words stay as a Mac shows them.
# Pictures: drawings without words (media/shared/computer-about/).
id: 199-which-computer
status: published
translatedFrom: {lang: lt, source: "2da51e0d6d60", practice: "58c34733d904"}
order: 459
group: device
reviewed: 2026-12-27
unverified: "No one has seen the Windows and Chromebook windows on a real computer"
title: Find your computer's model and system
summary: A repair shop or a help page asks which computer and which system you have? The answer is in settings, in a minute.
minutes: 2
recipe: how-to
level: everyday
teaches: [which-computer]
skills: {which-computer: Find the computer's model and system version}
platforms: [windows, mac, chromebook]
short:
  - Repair shops, stores and help pages ask for the computer's model and system version.
  - On Windows, click Start, Settings, System, then About.
  - On a Mac, click the apple, then About This Mac.
  - On a Chromebook, click the time, Settings, then About ChromeOS. The model is on the sticker underneath.
  - Take a photo of that window with your phone, and there's nothing to copy out.
steps:
  - title: What does the repair shop ask?
    kind: read
    text: On the phone, the repair shop asks which computer you have and which system it runs. How do you answer?
    compare:
      - text: Look it up in the computer's settings
        why: That's it. Both the model and the system version are written there.
        good: true
      - text: Say what colour the computer is
        why: Nice, but the shop needs the model and the system.
        good: false
      - text: Give them your password so they can look
        why: No. Never give your password to anyone. You'll find the model and system yourself.
        good: false
  - title: Find the model and system
    kind: do
    only: [windows]
    away: true
    text: Click Start, then Settings. On the left, click System, then About at the bottom right. The model is under the computer's name (1), the system version under **Windows specifications** (2).
    image:
      src: media/shared/computer-about/about-windows.svg
      alt: 'The About window. 1: the grey line under the computer name at the top outlined. 2: the second section, with the Windows sign, outlined.'
      marked: [Windows specifications]
    tip: About is at the very bottom of the list. Can't see it? Scroll down.
  - title: Find the model and system
    kind: do
    only: [mac]
    away: true
    text: At the top left, click the apple (1), then the first line, **About This Mac** (2). The window shows the model, for example “MacBook Air”, and the macOS version.
    image:
      src: media/shared/computer-about/about-mac.svg
      alt: 'A computer screen. 1: the apple sign at the top left outlined. An arrow leads to a menu. 2: its first line outlined.'
      marked: [About This Mac]
  - title: Find the model and system
    kind: do
    only: [chromebook]
    away: true
    text: At the bottom right, click the time, then Settings. At the bottom left, click **About ChromeOS** (1). The version is written under “Google ChromeOS” (2).
    image:
      src: media/shared/computer-about/about-chromebook.svg
      alt: 'A settings window. 1: the line with a letter i sign at the bottom left outlined. 2: the grey line under the heading at the top right outlined.'
      marked: [About ChromeOS]
    tip: The model name is on the sticker underneath the laptop. “Additional details” shows until when the computer gets updates.
---
The shop needs the model and the system version, never your password. On a phone, [Find your phone's model name](lesson:189-phone-model) shows how.
