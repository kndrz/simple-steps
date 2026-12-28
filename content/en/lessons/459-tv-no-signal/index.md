---
# Lesson: the TV says there's no signal. Check that the set-top box is on, choose the right source (the HDMI port) with the
#   remote, plug the HDMI cable in again. Not learner text.
# Translated from the Lithuanian lesson. Why: someone pressed the wrong button on the remote or turned the box off, and the
#   TV "stopped working". People call the provider or a repair person. Next door: 242 (the computer on the TV over HDMI),
#   73 (programmes online).
# Facts (read 2026-12-28):
# - LG (https://www.lg.com/us/support/help-library/lg-tv-no-signal-CT10000030-20153218939810, 2026-07-17): "If the set-top
#   box is turned off, the 'No Signal' message appears on the TV screen"; "Press the External Input button on the TV remote
#   to change the external input mode"; turn off the TV and the external device, unplug the HDMI cable at the back of the
#   TV and plug it in again.
# - LG Lithuania (https://www.lg.com/lt/parama/produktas-pagalba/CT20172005-20153415085649, 2025-10-22): the same, for a
#   set-top box.
# - Samsung UK (https://www.samsung.com/uk/support/tv-audio-video/my-tv-does-not-detect-a-device-connected-via-hdmi/,
#   2022-05-26): the device must be on; if it is on HDMI 1, the source must be HDMI 1 too ("Connected Device" > "Source
#   list"); unplug the cables for at least 10 seconds and plug them in again, the external device first, then the TV; try
#   another port and cable.
# - The source button on a remote often says SOURCE or INPUT, as in lesson 242. The TV's own words are not quoted.
# Pictures: new wordless drawings in media/shared/tvsource/; the list of sources is lesson 242's
#   media/shared/hdmi/hdmi-source.svg.
id: 459-tv-no-signal
status: published
unverified: "the TV's message is not quoted; remote buttons and the list of sources differ from TV to TV"
order: 728
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "3fb11139089f", practice: "18118c33de66"}
title: The TV says there's no signal? Choose the right source with the remote
summary: The TV is on, but it shows only a message that there's no signal? Usually it's looking at the wrong port, or the set-top box is off. You can fix it with the remote.
minutes: 2
recipe: how-to
level: everyday
teaches: [tv-source]
skills: {tv-source: Choose the TV's source with the remote}
short:
  - Check that the set-top box is on; its light is lit.
  - On the remote, press the source button, often marked SOURCE or INPUT.
  - Choose the port the box is plugged into, for example HDMI 1.
  - Still no picture? Pull out the HDMI cable, wait 10 seconds and plug it back in.
steps:
  - title: What is it?
    kind: read
    text: |
      The TV is on, but the screen shows only a message that there's no signal (1). The TV gets no picture from the port it's looking at. The box is off, or the wrong port is chosen.
    image:
      src: media/shared/tvsource/nosignal.svg
      alt: 'A TV with a dark screen. 1: a small box with a line of text in the middle, outlined. Under the TV, a set-top box.'
  - title: What do you do?
    kind: read
    text: |
      Yesterday the TV worked; today it says there's no signal. What do you do?
    compare:
      - text: I call the TV provider straight away
        why: Not straight away. The remote is often enough; try it yourself first.
        good: false
      - text: I check the box and choose the source with the remote
        why: Right. That's usually all it takes.
        good: true
  - title: Check the box
    kind: do
    away: none
    text: Look at the set-top box or another device connected to the TV. Its light (1) should be on. It's off? Turn it on.
    image:
      src: media/shared/tvsource/box.svg
      alt: 'A set-top box, a flat box under the TV. 1: a green light on its front, outlined.'
    tip: The set-top box is the box the TV gets its channels through. The box often has its own remote.
  - title: Choose the source
    kind: do
    away: none
    text: On the remote, press the source button (1), often marked SOURCE or INPUT. In the list, choose the port the box is plugged into (2), for example HDMI 1.
    image:
      src: media/shared/hdmi/hdmi-source.svg
      alt: 'A TV remote and a TV. 1: a button with an arrow into a rectangle, at the top of the remote, outlined. 2: on the TV screen, in a list, the second line with a port sign, outlined.'
    tip: Which port? Its name is written on the back of the TV, next to the cable. No such button on the remote? Press the button with a little house and look for connected devices.
  - title: Plug the cable in again
    kind: do
    away: none
    text: Still no picture? Pull the HDMI cable out of the TV (1) and out of the box (2). Wait 10 seconds and push it back in all the way.
    image:
      src: media/shared/tvsource/cable.svg
      alt: 'The back of a TV and a set-top box, joined by a cable. 1: the plug pulled out of the TV, outlined. 2: the plug pulled out of the box, outlined. Next to them, a clock.'
    tip: No luck? Call your TV provider.
---
The lesson [“Show your computer on the TV”](lesson:242-computer-on-tv) shows how to connect a computer with an HDMI cable.
