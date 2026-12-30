---
# Lesson: an Android phone started in safe mode; a label in the corner of the screen, the apps you installed switched off.
#   Restart; if needed, turn off airplane mode; the same again, take off the case. Not learner text.
# Translated from the Lithuanian lesson. Why: when apps disappear, people think the phone is broken or someone deleted
#   them, and they install them again. Next door: 56 (restart the phone), 124 (airplane mode).
# Facts (read 2026-12-28):
# - Samsung Lithuania "How to start my Galaxy device in safe mode"
#   (https://www.samsung.com/lt/support/mobile-devices/kaip-ijungti-mano-galaxy-prietaisa-saugiu-rezimu/, updated
#   2021-08-12): to leave, press and hold the power key, then press "Restart".
# - Samsung US (https://www.samsung.com/us/support/answer/ANS00062983/, 2025-01-30): "\"Safe mode\" will display on the bottom
#   left corner of the screen"; "your device won't run any third-party apps"; safe mode starts when "Volume down" is held
#   as the logo appears; to leave, restart, or press the "Safe mode is on" notification, then "Turn off".
# - Google Android Help (https://support.google.com/android/answer/7665064): "To exit safe mode, you can usually restart your
#   phone normally"; safe mode removes some Home screen widgets; then remove recently downloaded apps one by one.
# - Pixel (https://support.google.com/pixelphone/answer/2852139): "Safe mode" at the bottom of the screen; "Airplane mode is
#   automatically turned on when you enter safe mode".
# - A case pressing the volume down button as the phone starts is our conclusion from Samsung's way in; the sources don't
#   say it directly.
# Pictures: new wordless drawings in media/shared/safemode/; the restart is lesson 56's
#   media/shared/restart/restart-hold-android.svg; airplane mode is lesson 124's media/shared/airplane/airplane-android.svg.
id: 458-safe-mode
status: published
unverified: "Samsung's page shows the \"Safe mode\" label in the corner; other makers' phones may use other words"
order: 727
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "dad78c26c97f", practice: "568b64c20cdc"}
title: “Safe mode” in the corner of the screen? Restart the phone
summary: Some apps have gone, and the bottom of the screen says “Safe mode”? The phone has started in safe mode. The apps aren't deleted; they come back when you restart the phone.
minutes: 2
recipe: how-to
level: everyday
teaches: [safe-mode]
skills: {safe-mode: Get the phone out of safe mode}
uses: [restart-phone, airplane-mode]
platforms: [android]
short:
  - The “Safe mode” label means the apps you installed are switched off for now. They aren't deleted.
  - Restart the phone; the label goes away, and the apps come back.
  - A plane at the top? Turn off airplane mode.
  - The label is back? Take off the case and restart the phone again.
steps:
  - title: What is it?
    kind: read
    text: |
      The bottom left of the screen says “Safe mode” (1), and some apps have gone. The phone has started in safe mode. The apps you installed aren't deleted; they're just switched off for now.
    image:
      src: media/shared/safemode/label.svg
      alt: 'A phone home screen with a few apps and empty places. 1: a label at the bottom left, outlined.'
  - title: What do you do?
    kind: read
    text: |
      Your chat app has gone. What do you do?
    compare:
      - text: I install it again
        why: No. It isn't deleted; it comes back when you restart the phone.
        good: false
      - text: I restart the phone
        why: Right. The phone starts as usual, and the apps come back.
        good: true
  - title: Restart the phone
    kind: do
    away: true
    text: Press and hold the side button and a volume button (1). On a Samsung, volume down; on a Pixel, volume up. When big buttons appear on the screen, press **Restart** (2).
    image:
      src: media/shared/restart/restart-hold-android.svg
      alt: 'Two phones. 1: the buttons on the right side, outlined. 2: on the darkened screen, two round buttons; the lower one, with a circular arrow, outlined.'
      marked: [Restart]
    tip: The phone asked for your code? That's how it should be; enter it.
  - title: Check airplane mode
    kind: do
    away: true
    text: Look at the top of the screen. If there's a plane, swipe down from the top (1) and press the button with the plane (2). The plane at the top (3) goes away.
    image:
      src: media/shared/airplane/airplane-android.svg
      alt: 'A phone with quick settings buttons. 1: an arrow down from the top. 2: a blue button with a plane, outlined. On the right, the top of the screen enlarged; 3: the plane, outlined.'
    tip: Some phones turn on airplane mode when they go into safe mode. No plane? Skip this step.
  - title: The label is back?
    kind: do
    away: none
    text: The phone started in safe mode again? Take off the case (1); it may be pressing the volume down button (2). Then restart the phone once more.
    image:
      src: media/shared/safemode/case.svg
      alt: 'The side of a phone in a case. 1: the case being taken off the phone, outlined, with an arrow. 2: the lower volume button, outlined.'
    tip: No luck? A recently installed app may be to blame. Delete the newest one and restart the phone again.
---
How to restart a phone that's stuck is shown in the lesson [“Phone stuck? Restart it”](lesson:56-restart-phone).

How to turn airplane mode on and off is shown in the lesson [“Turn airplane mode on and off”](lesson:124-airplane-mode).
