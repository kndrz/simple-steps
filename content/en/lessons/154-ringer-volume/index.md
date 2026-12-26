---
# Turn up the ringer: calls get missed in a workshop, on the street or in a bag, because the side button turned up
# something else. Not reader text.
# Facts (read 2026-12-26):
# - Android help, "Change volume, sound & vibrate settings" (https://support.google.com/android/answer/9082609):
#   "Press a volume button.", "At the right, tap the Menu" (its label is "More"), "Slide the volume levels to where
#   you want them"; "If you press your volume buttons when you're not listening to anything, your media volume
#   changes." The sliders are Media, Call, Ring, Notification and Alarm volume; the lesson names the ring slider by
#   its bell. The Settings path is "Sound & vibration" (same page).
# - Samsung: Settings › Sounds and vibration › Volume controls "ringtone, media, notifications, and system sounds"
#   (https://www.samsung.com/ca/support/mobile-devices/sounds-vibrations-and-notifications-on-your-samsung-galaxy-devices/,
#   2026-08-21). The panel's three dots on a Samsung haven't been seen on a real screen: hence unverified.
# - iPhone User Guide (iOS 27): when nothing is playing, the volume buttons control the ringer and alerts, but "When
#   Change with Buttons is turned off, the volume buttons control only media playback"
#   (https://support.apple.com/guide/iphone/iphb71f9b54d/ios); Settings › Sounds & Haptics, Ringtone: drag the volume
#   slider, and turn Change with Buttons on or off (https://support.apple.com/guide/iphone/iph07c867f28/ios).
# - On a Pixel the sliders under "More" lie flat and move to the right, on a Samsung they stand and move up; the small
#   Pixel panel also has a bell above the media slider (the ring-mode key, lesson 50). Hence "Several sliders appear.
#   Drag the one with a bell (3) all the way", with no direction (walk round 24). An older Samsung shows an arrow down
#   (the tip).
# - iPhone User Guide, "Silence iPhone" (https://support.apple.com/guide/iphone/iph81c7fd7d1/ios): Silent mode can be
#   turned on or off in Settings › Sounds & Haptics; Focus (with Do Not Disturb) silences calls too, as Android's Do Not
#   Disturb does, whatever the slider says.
# - A silenced phone doesn't ring at any volume: that's lesson 50 (uses: silent-mode; short line 4, question 2).
# Translating: the steps name signs and places; take the Settings words from your language's Google, Samsung and
#   Apple help pages.
# All pictures are wordless drawings shared by every language (media/shared/ringer/), in the style of lesson 50's.
id: 154-ringer-volume
status: published
order: 394
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "532e3d3e1dec", practice: "8f7f12f00b6f"}
title: Missing calls? Turn up the ringer
summary: The phone rings too quietly, even after you pressed the volume button? The ringer has a volume slider of its own. You turn it up in half a minute.
minutes: 2
recipe: how-to
level: everyday
teaches: [ringer-volume]
skills: {ringer-volume: Turn up the phone's ringer}
uses: [silent-mode]
platforms: [android, iphone]
unverified: "The three dots of a Samsung's volume panel and its Sounds and vibration › Volume path come from Google's and Samsung's help; nobody has seen them on a real Samsung"
short:
  - The volume button on the side changes the sound of what's playing. When nothing plays, on Android it changes music and video volume, not the ringer.
  - On Android, press the volume button, then the three dots by the slider. Drag the slider with the bell all the way.
  - On iPhone, open “Settings” › “Sounds & Haptics” and drag the volume slider to the right.
  - The phone doesn't ring at all? Check that it isn't silenced.
steps:
  - title: Why the button doesn't help
    kind: read
    text: The volume button on the side changes the sound of whatever is playing. The ringer has a slider of its own, and the button doesn't always change it.
    example:
      call:
        - them: I called you three times!
        - me: My phone was in my bag, I didn't hear a thing. And I'd turned it up with the button.
  - title: Turn up the ringer
    kind: do
    only: [android]
    away: none
    text: Press the volume button (1), then the three dots (2). Several sliders appear. Drag the one with a bell (3) all the way.
    image:
      src: media/shared/ringer/ringer-android.svg
      alt: 'Two Android phones. 1: the button on the side, outlined. 2: under the slider, a button with three dots, outlined. On the other, four sliders; 3: the slider with the bell and an arrow up, outlined.'
    tip: An arrow pointing down instead of three dots? Press it. The bell slider is grey and won't move? The phone may be silenced, so turn the sound back on first. The slider disappeared while you were reading? Press the button again, or open “Settings” › “Sound & vibration” (on a Samsung, “Sounds and vibration” › “Volume”).
  - title: Turn up the ringer
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings** and press **Sounds & Haptics** (1). Silent Mode on at the top? Turn it off. Drag the volume slider (2) to the right.
    image:
      src: media/shared/ringer/ringer-iphone.svg
      alt: 'Two iPhones. 1: in Settings, the row with a speaker sign, outlined. 2: on the next page, the volume slider, outlined; above it, a grey switch that is off; under it, one that is on.'
      marked: [Sounds & Haptics]
      unmarked: {Settings: earlier}
    tip: Want the side buttons to change the ringer too? On the same page, under the slider, turn on “Change with Buttons”.
---
You'll hear how loud it is the next time someone calls. The phone doesn't ring at all, even with the slider full? It may be silenced: turn the sound back on. Or Do Not Disturb is on (on an iPhone, Focus): turn it off.
