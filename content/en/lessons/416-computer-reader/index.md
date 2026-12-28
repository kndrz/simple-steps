---
# Computer lesson: the computer started reading everything aloud: turn off the screen reader (Narrator on Windows,
#   VoiceOver on a Mac, ChromeVox on a Chromebook). Not learner text.
# Why: one key combination switches the screen reader on, the computer talks nonstop, a frame appears around buttons,
#   and the computer seems broken. Lesson 235 is the phone twin.
# Facts (read 2026-12-28):
# - Microsoft Support 14234: the Windows logo key + Ctrl + Enter starts Narrator, "To stop the narrator, press these
#   keys once more"; the Windows logo key + Ctrl + N opens its settings, with the "Use Narrator" switch.
# - Apple VoiceOver User Guide vo2682: "Press Command-F5"; with Touch ID, "press and hold the Command key, then quickly
#   press Touch ID three times"; System Settings > Accessibility > VoiceOver.
# - Chromebook Help 7031755: turn ChromeVox on or off from any page with Ctrl + Alt + z.
# Pictures: wordless drawings (media/shared/readaloud/).
id: 416-computer-reader
status: published
unverified: "the name of the Narrator switch wasn't checked on a real screen; the keyboards are drawn from the help pages"
translatedFrom: {lang: lt, source: "8912f1184746", practice: "b2fd27e1ff3b"}
order: 685
group: device
reviewed: 2026-12-28
title: The computer reads everything aloud? Turn off the screen reader
summary: The computer started reading every button aloud, and a frame appeared around it? It isn't broken. The screen reader came on, and the same keys turn it off.
minutes: 3
recipe: how-to
level: everyday
teaches: [computer-reader-off]
skills: {computer-reader-off: Turn off a computer screen reader that came on by accident}
platforms: [windows, mac, chromebook]
short:
  - Your computer isn't broken. The screen reader came on by accident, and the same keys turn it off.
  - On Windows, hold Ctrl and the Windows key, then press Enter.
  - On a Mac, hold Command (⌘) and press F5.
  - On a Chromebook, hold Ctrl and Alt, then press Z.
  - When the computer is quiet, leave these keys alone. That's how the screen reader comes on.
steps:
  - title: What it looks like
    kind: read
    text: The computer reads everything on the screen aloud, and a frame appears around a button or a box. That's the screen reader, a help for people who can't see the screen. It usually comes on after a key combination pressed by accident. The same keys turn it off.
    image:
      src: media/shared/readaloud/talking.svg
      alt: 'A laptop with an open window: one box has a blue frame around it. Next to the screen, a speaker sign with sound waves.'
  - title: Turn it off with keys
    kind: do
    away: true
    only: [windows]
    text: Hold down Ctrl (1) and the Windows key (2), then press Enter (3). The computer goes quiet.
    image:
      src: media/shared/readaloud/windows-keys.svg
      alt: 'A keyboard. 1: the Ctrl key at the bottom left is ringed. 2: the Windows key with four squares is ringed. 3: on the right, the wide Enter key with a bent arrow is ringed.'
    tip: Still talking? Hold the Windows key and Ctrl, then press N to open the Narrator settings. Turn off the switch at the top.
  - title: Turn it off with keys
    kind: do
    away: true
    only: [mac]
    text: Hold down Command (1) and press F5 in the top row (2). The computer goes quiet. Command has the ⌘ sign on it.
    image:
      src: media/shared/readaloud/mac-keys.svg
      alt: 'A keyboard. 1: in the bottom row, next to the space bar, the key with the ⌘ sign is ringed. 2: in the top row, the F5 key is ringed.'
    tip: Your keyboard has a Touch ID button? Hold Command and quickly press Touch ID three times. Or open “System Settings” › “Accessibility” › “VoiceOver” and turn off the switch.
  - title: Turn it off with keys
    kind: do
    away: true
    only: [chromebook]
    text: Hold down Ctrl (1) and Alt (2), then press Z (3). The computer goes quiet, and the frame disappears.
    image:
      src: media/shared/readaloud/chromebook-keys.svg
      alt: 'A keyboard. 1: the Ctrl key at the bottom left is ringed. 2: the Alt key next to it is ringed. 3: one row up, the Z key is ringed.'
---
Is it your phone that reads everything aloud? That's another setting: [turn off the phone screen reader](lesson:235-screen-reader-off).
