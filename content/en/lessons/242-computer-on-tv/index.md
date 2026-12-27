---
# Device lesson: the computer and the TV are joined with an HDMI cable, and the TV shows the same as the computer. Not
#   learner text.
# Why this lesson: a film, photos or a video call are nicer on a big screen, and a cable works without Wi-Fi and without
#   a smart TV. Next door: 212 (phone photos on the TV without a cable), 137 (sound on a computer).
# Facts (read 2026-12-27):
# - Windows: the Windows key + P changes what the screens show; the choices are PC screen only, Duplicate (the same thing
#   on every screen), Extend and Second screen only (read in Lithuanian:
#   https://support.microsoft.com/lt-LT/Windows/Hardware/Display-Graphics/how-to-use-multiple-monitors-in-windows).
# - Mac: Apple menu › System Settings › Displays in the sidebar › click the display's name › the "Use as" pop-up menu
#   (https://support.apple.com/guide/mac-help/mchlb5f905a1, macOS 27). Apple's page doesn't spell out the lines of the
#   menu, so the text says "the line that starts with Mirror".
# - Chromebook: connect with an HDMI or USB-C cable (with an adapter if needed); at the bottom right, the time › Settings
#   › Device › Displays › Mirror Built-in Display, a line that shows only when a display is connected (read in Lithuanian:
#   https://support.google.com/chromebook/answer/1060909?hl=lt).
# - The TV's source button often says SOURCE or INPUT, so the text describes it by that and by its sign.
# - Sound output: the same sound panel as lessons 137 and 238 (media/shared/sound/sound-output.svg, here with a TV).
# Pictures: wordless drawings shared by every language (media/shared/hdmi/).
id: 242-computer-on-tv
status: published
order: 511
group: device
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "082c16819b12", practice: "82ab30baf768"}
unverified: "Nobody has seen on a real device what the mirroring line in the Mac's Use as menu is called, or whether the Duplicate tile on Windows is the second one"
title: Show your computer on the TV
summary: Want to see a film, photos or a video call on a big screen? An HDMI cable between the computer and the TV is all it takes.
minutes: 4
recipe: how-to
level: everyday
teaches: [computer-on-tv]
uses: [computer-sound]
skills: {computer-on-tv: Show the computer's screen on a TV with a cable}
platforms: [windows, mac, chromebook]
short:
  - Plug one end of an HDMI cable into the computer and the other into the TV.
  - On the TV remote, press the source button (SOURCE or INPUT) and choose HDMI.
  - On Windows, hold down the Windows key, press P and choose “Duplicate”.
  - On a Mac or a Chromebook, you choose the same picture in the “Displays” settings.
  - Sound coming from the computer? In the sound panel, choose the TV.
steps:
  - title: Connect the cable
    kind: do
    away: none
    text: Plug one end of the HDMI cable into the computer's socket (1) and the other into the TV's socket (2). The sockets say HDMI. The plug goes in only one way round, so don't force it.
    image:
      src: media/shared/hdmi/hdmi-connect.svg
      alt: 'A laptop and a TV joined by a cable. 1: the plug in the side of the laptop is ringed. 2: the plug in the back of the TV is ringed.'
    tip: Your computer has only small oval sockets (USB-C)? You'll need a USB-C to HDMI adapter. Tell the shop your computer's model.
  - title: Choose HDMI on the TV
    kind: do
    away: none
    text: Turn on the TV. On the remote, press the source button (1); it often says SOURCE or INPUT. In the list, choose the HDMI (2) with the number written by the socket.
    image:
      src: media/shared/hdmi/hdmi-source.svg
      alt: 'A TV remote and a TV. 1: at the top of the remote, a button with an arrow into a rectangle is ringed. 2: on the TV screen, in a list, the second line with a socket sign is ringed.'
    tip: The TV already shows the computer? Skip this step; some TVs switch by themselves.
  - title: Choose what to show
    kind: do
    only: [windows]
    away: true
    text: Hold down the Windows key and press P. In the panel that appears, choose **Duplicate** (1). The TV shows the same as the computer screen.
    image:
      src: media/shared/hdmi/hdmi-windows.svg
      alt: 'A screen. At the bottom right, a panel with four tiles. 1: the second tile, with two identical screens, is ringed.'
      marked: [Duplicate]
    tip: The TV shows only the desktop background, with no windows? “Extend” is chosen; choose “Duplicate”.
  - title: Choose what to show
    kind: do
    only: [mac]
    away: true
    text: Click the Apple at the top left and open **System Settings**. On the left, click **Displays** (1), then the TV (2). In the **Use as** menu (3), choose the line that starts with “Mirror”.
    image:
      src: media/shared/hdmi/hdmi-mac.svg
      alt: 'The settings window. 1: on the left, a line with a screen sign is ringed. 2: at the top, a tile with a TV is ringed. 3: below it, a pop-up menu is ringed.'
      marked: [Displays, Use as]
      unmarked: {System Settings: earlier}
    tip: The TV shows only the desktop background, with no windows? It's working as a second screen; choose “Mirror”.
  - title: Choose what to show
    kind: do
    only: [chromebook]
    away: true
    text: At the bottom right, click the time, then “Settings”. Under “Device”, click **Displays** (1). Tick **Mirror Built-in Display** (2). The TV shows the same as the computer.
    image:
      src: media/shared/hdmi/hdmi-chromebook.svg
      alt: 'The settings window. 1: the line with the name of the displays is ringed. 2: in the front window, below the computer and TV tiles, a line with a tick is ringed.'
      marked: [Displays, Mirror Built-in Display]
    tip: No such line? It appears only when the TV is connected. Check that the cable is pushed all the way in.
  - title: Get the sound from the TV
    kind: do
    away: true
    text: Play a video. Sound coming from the computer, not the TV? Open the sound panel, click the arrow next to the slider (1) and choose the TV (2).
    image:
      src: media/shared/hdmi/sound-tv.svg
      alt: 'The sound panel. 1: the arrow to the right of the slider is ringed. 2: in the list, the line with a TV sign is ringed.'
    tip: No arrow on a Mac? Click the sound panel itself. The TV still silent? Turn it up with the remote.
---
Everyone in the room sees whatever is on the computer screen, even pop-up notifications. When you're done, just pull out the cable. The same source button on the remote brings back the usual channels.

Want to show phone photos without a cable? See [Show your phone's photos on the TV](lesson:212-photos-on-tv). [Set the sound on a computer](lesson:137-computer-sound) shows how to open the sound panel.
