---
# Device lesson: connect wireless Bluetooth headphones to a computer. Not learner text.
# Why this lesson: the computer twin of lesson 58 (headphones and a phone): a film or a video call on the computer without
#   disturbing others. Most computers have Bluetooth built in, and no account is needed. Next door: 58 (headphones on a
#   phone), 137 (sound on a computer).
# Facts (read 2026-12-27):
# - Pairing mode: make the device "discoverable (also called pairing mode)"; how depends on the device, see its manual
#   (https://support.microsoft.com/windows/2be7b51f-6ae9-b757-a3b9-95ee40c3e242). The case button and the blinking light:
#   as in lesson 58.
# - Windows (same page): select the Network, Sound or Battery icons next to the time and date; on the Bluetooth quick
#   setting, select Manage Bluetooth devices (the arrow); under New devices, select the device, scrolling past Your
#   devices if needed; follow any more instructions, then select Done.
# - Mac: Apple menu › System Settings › Bluetooth in the sidebar; hold the pointer over the device in the list and click
#   Connect; if asked, click Accept or type the numbers and press Enter (https://support.apple.com/guide/mac-help/blth1004,
#   macOS 27).
# - Chromebook: select the time at the bottom right, the Bluetooth icon, turn it on, Pair new device, select the device;
#   a connected device shows under Currently connected (https://support.google.com/chromebook/answer/2587653).
# - Sound still from the computer: the arrow next to the volume slider and the line with headphones, as in lesson 137.
# Pictures: wordless drawings shared by every language: media/shared/bluetooth/earbuds-case.svg (from lesson 58),
#   bt-windows-*.svg, bt-mac-*.svg, bt-chromebook-*.svg (new), media/shared/sound/sound-output.svg (from lesson 137).
id: 238-headphones-computer
status: published
order: 507
group: device
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "44fa7a395566", practice: "40b01f1d8513"}
unverified: "The Windows, Chromebook and Mac words come from the makers' help pages; nobody has seen them on a real screen"
title: Connect wireless headphones to a computer
summary: Want to watch a film or make a video call without disturbing others? You pair the headphones with the computer once, and after that they connect by themselves.
minutes: 4
recipe: how-to
level: everyday
teaches: [pair-headphones-computer]
uses: [computer-sound]
skills: {pair-headphones-computer: Connect wireless headphones to a computer}
platforms: [windows, mac, chromebook]
short:
  - Turn on pairing on the headphones. Open the case and hold down its button until the light starts blinking.
  - On Windows, click the internet sign at the bottom right, then the arrow next to Bluetooth.
  - On a Mac, open **System Settings**, then **Bluetooth**.
  - On a Chromebook, click the time at the bottom right, then the arrow next to Bluetooth and **Pair new device**.
  - In the list, click the name of your headphones. Next time, opening the case is enough.
steps:
  - title: Turn on pairing on the headphones
    kind: do
    away: none
    text: Put the earbuds in their case and open the lid. Hold down the button on the case (1) until the light (2) starts blinking.
    image:
      src: media/shared/bluetooth/earbuds-case.svg
      alt: 'An open headphone case with two earbuds. 1: the button at the bottom, circled. 2: the blinking light at the front, circled.'
    tip: Over-ear headphones without a case? Hold down their power button until the light starts blinking. The headphones' manual says exactly how.
  - title: Open Bluetooth
    kind: do
    only: [windows]
    away: true
    text: At the bottom right, click the internet or speaker sign (1). Next to the Bluetooth tile, click the arrow (2).
    image:
      src: media/shared/bluetooth/bt-windows-open.svg
      alt: 'A screen. 1: at the bottom right, the internet, speaker and battery signs are outlined. 2: in the panel that pops up, the arrow on the right of the blue tile with the Bluetooth sign is outlined.'
    tip: The tile is grey? Click it to turn on Bluetooth. No tile at all? This computer may have no Bluetooth; wired headphones will do.
  - title: Choose your headphones
    kind: do
    only: [windows]
    away: true
    text: Further down, among the new devices, click the name of your headphones (1). If the computer asks anything, agree, and at the end click “Done”.
    image:
      src: media/shared/bluetooth/bt-windows-pick.svg
      alt: 'A list of Bluetooth devices in a panel. 1: under the second grey heading, the line with a headphones sign is outlined.'
    tip: Your headphones aren't in the list? Hold down the case button again. Can't see the new devices? Scroll down the list.
  - title: Open Bluetooth
    kind: do
    only: [mac]
    away: true
    text: At the top left, click the apple (1). In the menu, choose **System Settings** (2), then **Bluetooth** on the left (3).
    image:
      src: media/shared/bluetooth/bt-mac-open.svg
      alt: 'A screen. 1: at the top left, the apple is outlined. 2: in the menu that opens, the second line is outlined. 3: on the left of the settings window, the line with the Bluetooth sign is outlined.'
      marked: [System Settings, Bluetooth]
    tip: The switch next to Bluetooth is off? Click it to turn on Bluetooth.
  - title: Choose your headphones
    kind: do
    only: [mac]
    away: true
    text: Further down, among the nearby devices, hold the pointer over the name of your headphones and click **Connect** (1). If the computer asks, click **Accept**.
    image:
      src: media/shared/bluetooth/bt-mac-connect.svg
      alt: 'Bluetooth settings. 1: at the end of the line with a headphones sign, a button is outlined.'
      marked: [Connect]
      unmarked: {Accept: later}
    tip: Your headphones aren't in the list? Hold down the case button again and wait a few seconds.
  - title: Open Bluetooth
    kind: do
    only: [chromebook]
    away: true
    text: At the bottom right, click the time (1). Next to the Bluetooth tile, click the arrow (2).
    image:
      src: media/shared/bluetooth/bt-chromebook-open.svg
      alt: 'A screen. 1: at the bottom right, the time is outlined. 2: in the panel that opens, the arrow on the right of the blue tile with the Bluetooth sign is outlined.'
    tip: The tile is grey? Click it to turn on Bluetooth.
  - title: Choose your headphones
    kind: do
    only: [chromebook]
    away: true
    text: Click **Pair new device** (1). In the window that opens, click the name of your headphones (2).
    image:
      src: media/shared/bluetooth/bt-chromebook-pair.svg
      alt: 'A screen. 1: on the right, in the Bluetooth panel, the line with a plus is outlined. 2: on the left, in the window that opened, the line with a headphones sign is outlined.'
      marked: [Pair new device]
    tip: Your headphones aren't in the list? Hold down the case button again.
  - title: Listen
    kind: do
    away: true
    text: Put the headphones on and play a video or a song. The sound still comes from the computer? Open the sound panel, click the arrow next to the slider (1) and choose your headphones (2).
    image:
      src: media/shared/sound/sound-output.svg
      alt: 'A sound panel. 1: the arrow right of the slider outlined. 2: the line with a headphones sign in the list outlined.'
    tip: No arrow on a Mac? Click the sound panel itself. Next time, opening the case is enough; the headphones connect by themselves.
---
The headphones connected to your phone instead of the computer? Turn off Bluetooth on the phone for a moment and open the case again next to the computer.

[Set the sound on a computer](lesson:137-computer-sound) shows how to open the sound panel and turn the sound up.
