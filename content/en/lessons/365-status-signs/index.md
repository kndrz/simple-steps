---
# Device lesson: what the signs at the top of the phone screen mean (signal, plane, silent, Do Not Disturb, battery).
#   Not learner text.
# Translated from the Lithuanian lesson. Why: a plane, a crossed bell or a moon explains why the phone doesn't ring
#   or the internet doesn't work, and beginners don't know the signs and think the phone is broken. Recipe understand:
#   signs only, nothing to press but a look at your own phone.
# Facts (read 2026-12-28): Apple, "Learn the meaning of the iPhone status icons"
#   (https://support.apple.com/en-asia/guide/iphone/iphef7bb57dc/ios): Wi-Fi, connected to the internet over Wi-Fi;
#   bars, the strength of the mobile signal; Airplane Mode, "you can't make phone calls"; 5G, LTE, 4G, the carrier's
#   network the phone connects to the internet over; a yellow battery, "Low Power Mode is on"; a Focus that is on
#   shows its icon at the top. Engadget, 2026-07-07 (https://engadget.com/2208629/what-android-status-bar-icons-mean):
#   on Android, a Wi-Fi wedge, bars, 4G or 5G letters, a plane, Do Not Disturb as a circle with a dash, silent as a
#   crossed speaker, and a battery that changes colour when it saves power; makers change the signs.
#   The words for the signs follow lessons 124, 50 and 46.
# Pictures: new wordless drawings in media/shared/statusbar/ (signal; plane, bell, moon; battery) and the
#   explanation's drawing explain/dashboard.svg (a car's dashboard); the last step uses lesson 124's
#   airplane-check.svg with the same alt text.
# Next door: 124 (airplane mode), 50 (silence the phone), 46 (battery), 84 (mobile data).
id: 365-status-signs
status: published
unverified: "The silent, Do Not Disturb and power-saving signs differ from maker to maker; nobody has seen them on a real Samsung phone or iPhone"
order: 634
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "1dead6811723", practice: "272268d4e018"}
title: What do the signs at the top of the phone screen mean?
summary: A plane, a crossed bell or a moon at the top of the screen explains why the phone doesn't ring or the internet doesn't work. Learn the few signs that matter.
minutes: 3
recipe: understand
level: everyday
teaches: [status-signs]
skills: {status-signs: Understand the signs at the top of the phone screen}
platforms: [android, iphone]
short:
  - Curved lines are Wi-Fi, bars are the mobile signal. The more are filled in, the better the signal.
  - A plane means airplane mode is on. You can't call, and nobody can call you.
  - A crossed bell means the phone is silent. A moon means Do Not Disturb is on.
  - A lightning bolt in the battery means it's charging. A yellow battery means the phone is saving power.
explain:
  image: media/shared/explain/dashboard.svg
  alt: A car's dashboard. Two round dials, below them a row of small grey lights, and the middle one is lit amber. At the bottom, the steering wheel and the hands holding it.
  lines:
    - The signs at the top are like the lights on a car's dashboard.
    - Most of them only show that all is well.
    - A few, like that amber light, explain why something isn't working.
    - Knowing those few is enough.
steps:
  - title: The signal
    kind: read
    text: The Wi-Fi sign (1) shows that the phone is connected to Wi-Fi. The signal bars (2) are the mobile signal. The more bars are filled in, the better the signal.
    image:
      src: media/shared/statusbar/connection.svg
      alt: 'The top of a phone screen, enlarged. 1: the Wi-Fi sign with its curved lines, outlined. 2: four signal bars, outlined. On the right, the battery.'
    tip: 4G or 5G next to the bars? Then the internet comes over the mobile network, not over Wi-Fi.
  - title: Why the phone doesn't ring
    kind: read
    text: A plane (1) means airplane mode is on, so you can't call. A crossed bell (2) means the phone is silent. A moon (3) means Do Not Disturb is on, so calls come in quietly.
    image:
      src: media/shared/statusbar/quiet.svg
      alt: 'The top of a phone screen, enlarged. 1: a plane, outlined. 2: a crossed bell, outlined. 3: a moon, outlined. On the right, the battery.'
    tip: On some Android phones, a circle with a dash stands for the moon, and a crossed speaker for the bell.
  - title: The battery
    kind: read
    text: A lightning bolt in the battery (1) shows that the phone is charging. A yellow or orange battery (2) means the phone is saving power, so it lasts longer.
    image:
      src: media/shared/statusbar/power.svg
      alt: 'The tops of two phone screens, enlarged. 1: on the left, a battery with a lightning bolt, outlined. 2: on the right, a battery with a yellow bar, outlined.'
  - title: Look at your own phone
    kind: do
    away: true
    text: Look at the top of your phone's screen (1). Find the signal bars and the Wi-Fi sign.
    image:
      src: media/shared/airplane/airplane-check.svg
      alt: 'The top of a phone screen, enlarged. 1: the signal bars and the Wi-Fi sign, outlined; no plane. Next to it, a green tick.'
    tip: A plane, a crossed bell or a moon you don't want? Swipe down from the top of the screen; on an iPhone, from the right corner. Then press the lit button with the same sign.
---
How to turn airplane mode on and off: the lesson [“Turn airplane mode on and off”](lesson:124-airplane-mode). How to silence the phone and bring the sound back: the lesson [“Silence your phone”](lesson:50-silent-mode).
