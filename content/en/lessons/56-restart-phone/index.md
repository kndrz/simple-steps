---
# A first-steps lesson: restart a phone that's stuck. Not learner text.
# Facts checked 2026-12-25:
# - Samsung ("How to reboot a frozen Galaxy device", samsung.com support): press and hold the volume down and side
#   keys together.
# - Pixel (https://support.google.com/pixelphone/answer/7374159): Pixel 6 and later, hold Power and Volume up, then
#   tap Restart; earlier models, hold Power. Frozen: hold Power for up to 60 seconds.
# - iPhone (https://support.apple.com/118259): with Face ID, hold either volume button and the side button until the
#   power-off slider appears, drag it, wait 30 seconds, then hold the side button until the Apple logo appears.
#   With a Home button, the side button alone.
# - After a restart the phone asks for the code, not the face or finger: so the lesson reminds the learner of it.
# Translating: take the words from the same help pages in your language (?hl=<code> for Google,
# support.apple.com/<lang>-<country>/ for Apple).
# All pictures are wordless drawings shared by every language (media/shared/restart/*.svg).
id: 56-restart-phone
status: published
order: 129
group: device
reviewed: 2026-12-25
translatedFrom: {lang: lt, source: "625dfe2636f9", practice: "b994f2625031"}
title: Phone stuck? Restart it
summary: An app froze, the phone is slow or acting oddly? A restart usually clears it. Nothing gets deleted.
minutes: 3
recipe: how-to
level: everyday
teaches: [restart-phone]
skills: {restart-phone: Restart your phone}
platforms: [android, iphone]
short:
  - A restart clears a lot of trouble. Your photos, messages and apps stay.
  - On Android, hold the side button (often with a volume button) and press **Restart**.
  - On an iPhone, hold the side button and a volume button. When the slider appears, let go of the buttons and drag the slider. Half a minute later, hold the side button.
  - After the restart the phone asks for its code, and sometimes for the SIM card's PIN. These are two different codes, so have both ready.
steps:
  - title: Why bother
    kind: read
    text: A phone sometimes gets stuck. A restart usually clears it, and your photos and messages stay. Remember your phone's code. You'll need it.
    sensitive: false
    warning: Asked for the SIM PIN? That's the SIM card's code, not the phone's. Three wrong tries lock it.
    image:
      src: media/shared/restart/restart-idea.svg
      alt: 'A stuck phone showing an hourglass, a round arrow, and the same phone with a clean Home screen.'
  - title: Restart
    kind: do
    only: [android]
    away: true
    text: Hold the side button together with a volume button (1). On a Samsung, volume down; on a Pixel, volume up. When big buttons appear on the screen, press **Restart** (2), twice if it asks. After the restart, type your code and open the browser. This lesson will be right there.
    image:
      src: media/shared/restart/restart-hold-android.svg
      alt: 'Two phones. 1: the buttons on the right side are ringed. 2: on the darkened screen, two round buttons; the lower one, with a round arrow, is ringed.'
      marked: [Restart]
    tip: Another phone? Try one volume button, then the other. Nothing shows up? Hold the side button alone. The screen doesn't react at all? Keep holding until it goes dark (on a Pixel, the side button alone, up to a minute, until the G appears).
  - title: Type your code
    kind: do
    only: [android]
    away: true
    text: 'The screen went dark and came back on. Did the phone ask for your code (1)? That is how it should be: right after a restart, your face or finger doesn''t work the first time. See this lesson again? The phone has restarted.'
    image:
      src: media/shared/restart/restart-code-android.svg
      alt: 'Two phones. The first is dark with a spinning circle. 1: on the second, the number keys for the code are ringed.'
      marked: [code]
  - title: Turn the phone off
    kind: do
    only: [iphone]
    away: true
    text: Hold the side button and either volume button (1). When a slider appears at the top, let go and drag it right (2). Half a minute later, hold the side button until the screen lights up, then open the browser. This lesson will be right there.
    image:
      src: media/shared/restart/restart-hold-iphone.svg
      alt: 'Two iPhone screens. 1: the side button on the right and a volume button on the left are ringed. 2: at the top, a slider with a red circle and an arrow to the right is ringed.'
      marked: [slider]
    tip: Heard a signal? Let go of the buttons, and no call is made. A call started anyway? Stay on the line and say it was a mistake. Your phone has a round button at the bottom? Hold the side button alone. The screen doesn't react? Quickly press and let go of volume up, then volume down, then hold the side button until the Apple logo appears.
  - title: Turn it on and type your code
    kind: do
    only: [iphone]
    away: true
    text: 'The screen lit up when you held the side button (1). Did it ask for your code (2)? That is how it should be: right after a restart, your face or finger doesn''t work the first time. See this lesson again? The phone has restarted.'
    image:
      src: media/shared/restart/restart-on-iphone.svg
      alt: 'Two iPhone screens. 1: a dark phone, its side button ringed. 2: the number keys for the code are ringed.'
      marked: [side button, code]
---
A restart helps even when nothing is stuck: once a week keeps the phone running smoothly. If the trouble comes back every day, check whether the phone has [free space](lesson:33-free-space).
