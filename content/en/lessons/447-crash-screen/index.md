---
# Lesson: Windows stopped because of an error; the whole screen is blue or black with white text. Wait until the
#   computer restarts; if it keeps happening, unplug a new device and update Windows. Not learner text.
# Translated from the Lithuanian lesson. Why: such a screen is frightening; people pull the plug, press keys or think
#   the computer is broken. Usually it restarts by itself and carries on. Next door: 141 (a fake "virus" page with a
#   phone number), 144 (update the computer), 449 (the Word copy after an error).
# Facts (read 2026-12-28):
# - Microsoft Support "Troubleshooting Windows unexpected restarts and stop code errors" (17075; read in Lithuanian,
#   updated 2026-10-04, and in English, updated 2026-11-26): the message "Your device ran into a problem and needs to
#   restart", with a stop code at the bottom (for example MEMORY_MANAGEMENT); newer versions of Windows 11 show a black
#   screen, older ones a blue one; Windows restarts automatically, and in most cases no further action is needed. If it
#   repeats: remove any new hardware, install updates, keep 10 to 15% of the disk free.
# Pictures: new wordless drawings in media/shared/crash/; the second "do" step uses lesson 449's drawing
#   media/shared/wordrec/pane.svg. No country facts.
id: 447-crash-screen
status: published
order: 716
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "71f6ec31136e", practice: "ad485ff431d9"}
title: The whole screen turned blue or black? Wait; the computer will restart
summary: The screen suddenly turns blue or black, with white text about a problem? Windows has stopped because of an error. Don't press anything; the computer will restart by itself.
minutes: 2
recipe: how-to
level: everyday
teaches: [crash-screen]
skills: {crash-screen: Know what to do when Windows stops with an error}
uses: [update-computer]
platforms: [windows]
short:
  - The whole screen is blue or black, with white text? Windows has stopped because of an error.
  - Don't press anything; the computer will restart by itself.
  - Then open the program you were working in and check that your work is still there.
  - It keeps happening? Unplug any device you connected recently and update Windows.
steps:
  - title: What is it?
    kind: read
    text: |
      The whole screen suddenly turned blue or black. On it, white text says: “Your device ran into a problem and needs to restart” (1). Windows has stopped because of an error.
    image:
      src: media/shared/crash/screen.svg
      alt: 'Two computer screens: the left one blue, the right one black. Both have lines of white text. 1: the top lines on the right screen, outlined.'
  - title: What do you do?
    kind: read
    text: |
      You're writing an email, and the screen suddenly turns like this. What do you do?
    compare:
      - text: I pull the computer's plug out of the socket
        why: No. The computer is sorting itself out; let it finish.
        good: false
      - text: I wait until the computer restarts
        why: Right. Usually everything works afterwards, and nothing more is needed.
        good: true
  - title: Wait
    kind: do
    away: none
    text: Don't press anything. The computer will collect information about the error and restart by itself (1).
    image:
      src: media/shared/crash/wait.svg
      alt: 'On the left, a computer with a black error screen. An arrow to the right. On the right, the same computer with the Windows sign on the screen. 1: the spinning dots under it, outlined.'
  - title: Check that your work is still there
    kind: do
    away: true
    text: Once the computer has restarted, open the program you were working in. Word shows the saved copies on the left (1); click the newest (2).
    image:
      src: media/shared/wordrec/pane.svg
      alt: 'A Word window. 1: a narrow list with two files on the left, outlined. 2: the time of the top file, outlined.'
    tip: Whatever the program didn't manage to save may have to be written again.
  - title: It keeps happening?
    kind: do
    away: none
    text: The screen comes back again and again? Unplug the device you connected recently (1), such as a printer cable, a camera or a USB stick.
    image:
      src: media/shared/crash/unplug.svg
      alt: 'A laptop. 1: a USB stick being pulled out of its side, outlined.'
    tip: Then update Windows. Didn't help? Take a photo of the error screen with your phone. Then take the computer to a repair shop; the error code at the bottom helps the technician.
---
How to update Windows is shown in the lesson [“Update your computer”](lesson:144-update-computer).

Word closed before you could save? The lesson [“Word closed before you saved? Open Word again”](lesson:449-word-recover) helps.

A blue window in the browser shows a phone number and tells you to call? That's a scam; a real Windows error screen shows no phone number. How to close such a window is shown in the lesson [“A page says your computer has a virus? Close it”](lesson:141-fake-virus-page).
