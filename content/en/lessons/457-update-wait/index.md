---
# Lesson: Windows installs updates while it restarts the computer; dots spin, a percentage climbs and the screen asks you
#   not to turn the computer off. Plug in the charger and wait; if it stays stuck for hours, turn it off with the button
#   and on again. Not learner text.
# Translated from the Lithuanian lesson. Why: the screen seems endless, and people turn the computer off in the middle of an
#   update or pull the plug. Next door: 144 (update the computer), 447 (the error screen), 211 (disk space).
# Facts (read 2026-12-28):
# - Microsoft "Windows Update: FAQ" (https://support.microsoft.com/windows/windows-update-faq-8a903416-6f45-0718-f5c7-375e92dddeb2,
#   updated 2026-11-26): to finish installing an update, the device needs to restart; keep laptops plugged in so that "your
#   device will have enough power to complete the installation".
# - Microsoft "Troubleshoot problems updating Windows" (read in Lithuanian,
#   https://support.microsoft.com/lt-LT/Windows/Deployment/Updates-Lifecycle/troubleshoot-problems-updating-windows, updated
#   2026-10-04): make sure the device is plugged into power and connected to the internet; the time mainly depends on the
#   connection speed; stuck at 0% or 100%: restart the device, check the connection and free space.
# - Microsoft gives no time to wait. Two hours is our careful choice, so that nobody stops an update too early.
# - The screen's words are not quoted: the lesson says "asks you not to turn it off".
# Pictures: new wordless drawings in media/shared/updatewait/ (percentages are numbers only). No country facts.
id: 457-update-wait
status: published
unverified: "the update screen's words are not quoted; Microsoft gives no two-hour limit"
order: 726
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "821bb7432036", practice: "5d473b1826ac"}
title: The computer is installing updates and asks you not to turn it off? Wait, with the charger in
summary: Dots spinning, a percentage climbing, and a line asking you not to turn the computer off? Windows is installing updates. Plug in the charger and wait until they're installed.
minutes: 2
recipe: how-to
level: everyday
teaches: [update-wait]
skills: {update-wait: Wait while Windows installs updates}
uses: [update-computer]
platforms: [windows]
short:
  - Dots spinning and a percentage climbing? Windows is installing updates.
  - Don't turn the computer off. If it's a laptop, plug in the charger.
  - Do something else and come back in half an hour.
  - The percentage hasn't moved for more than two hours? Press and hold the power button until the computer turns off, then turn it on again.
steps:
  - title: What's happening?
    kind: read
    text: |
      Dots spin on the screen (1), and a percentage climbs below them. A line asks you not to turn the computer off. Windows is installing updates; it can take a while.
    image:
      src: media/shared/updatewait/screen.svg
      alt: 'A computer screen with a blue background. 1: a ring of dots, outlined. Below it, a percentage and two lines of text.'
    tip: The screen went dark and came back a few times? That's how it should be.
  - title: What do you do?
    kind: read
    text: |
      The percentage hasn't moved for ten minutes. What do you do?
    compare:
      - text: I turn the computer off with the button; it's taking too long
        why: No. The screen asks you not to turn it off; let the updates install.
        good: false
      - text: I leave the computer alone and come back later
        why: Right. Updates sometimes take a long time.
        good: true
  - title: Plug in the charger
    kind: do
    away: none
    text: A laptop? Plug in the charger (1), so that the battery doesn't run out in the middle of the updates.
    image:
      src: media/shared/updatewait/charger.svg
      alt: 'A laptop showing the update screen. 1: the charger plug in its side, outlined. The cable goes to a wall socket.'
    tip: A desktop computer runs on mains power; just don't pull out its cable.
  - title: Wait
    kind: do
    away: none
    text: Don't press any buttons. Do something else and come back in half an hour. Has the percentage gone up (1)? The updates are installing; keep waiting.
    image:
      src: media/shared/updatewait/wait.svg
      alt: 'Two update screens. On the left, 30%; between them, an arrow and a clock. 1: on the right, 70%, outlined.'
    tip: The computer has started and asks you to sign in? The updates are installed; use it as usual.
  - title: Not moving for hours?
    kind: do
    away: none
    text: More than two hours have passed, and the percentage is still the same? Press and hold the power button (1) until the computer turns off. Then turn it on again.
    image:
      src: media/shared/updatewait/hold.svg
      alt: 'A keyboard. 1: the power button in the top right corner, outlined, with a finger on it. Next to it, a clock.'
    tip: Updates on the screen again? Let them finish. The same thing happens every day? Take the computer to a repair shop.
---
How to install updates when it suits you is shown in the lesson [“Update your computer”](lesson:144-update-computer).

Updates won't install because the disk is full? The lesson [“Free up space on the computer”](lesson:211-computer-space) helps.
