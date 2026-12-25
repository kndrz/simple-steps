---
# New topic: the phone is locked with a PIN, so a lost phone opens for nobody. Not learner text.
# Facts checked 2026-12-24:
# - Android: "Open your phone's Settings app. Tap Security. To pick a kind of screen lock, tap Screen lock. Tap the
#   screen lock option you'd like to use. Follow the on-screen instructions"; "PIN: Enter 4 or more numbers, but a 6
#   digit PIN is recommended" (https://support.google.com/android/answer/9079129). Makers' menus differ, so the
#   lesson teaches searching in Settings (as lessons 27 and 37 do) for "screen lock". With a lock already set,
#   the phone first asks for the current one (the same page).
# - iPhone: Settings > Face ID & Passcode (Touch ID & Passcode on a phone with a Home button) > Turn Passcode On
#   (https://support.apple.com/guide/iphone/set-a-passcode-iph14a867ae/ios). The same guide: a forgotten passcode
#   means erasing the phone from a computer, so the lesson says to write it down and keep it at home.
# - The sources do not say the code is typed twice: the lesson says "type it again when asked".
# Translating: take the words of Settings in your language from the same help pages (?hl=<code> for Google,
# support.apple.com/<lang>-<country>/ for Apple); the search word is what Settings calls the screen lock.
# All pictures are wordless drawings shared by every language (media/shared/lock/).
id: 49-screen-lock
status: published
order: 118
group: device
reviewed: 2026-12-24
translatedFrom: {lang: lt, source: "099b33ffc55a", practice: "7087c26c6f81"}
title: Lock your phone with a PIN
summary: Lost your phone? If it is locked with a code, nobody can read your messages or open your bank.
minutes: 3
recipe: how-to
level: everyday
teaches: [screen-lock]
platforms: [android, iphone]
short:
  - On Android, open **Settings**, search for “screen lock” and choose **PIN**.
  - On iPhone, open **Settings**, **Face ID & Passcode**, then **Turn Passcode On**.
  - Type 6 digits you will remember, and type them again when asked.
  - Write the code down and keep it at home, not with the phone.
steps:
  - title: Which code works
    kind: read
    text: The code should be easy for you and hard for anyone else to guess. A birth year or 123456 are the first ones people try.
    compare:
      - text: 123456 or 111111
        why: Guessed in a few seconds.
        good: false
      - text: Your birth year
        why: Easy to find in documents or on social media.
        good: false
      - text: Six digits that mean something to you and nothing to others
        why: Easy to remember, hard to guess.
        good: true
  - title: Find the screen lock
    kind: do
    only: [android]
    away: true
    text: Open **Settings** and press the magnifying glass (1). Type “screen lock” and press the first line (2).
    image:
      src: media/shared/lock/lock-find-android.svg
      alt: 'Two phones. 1: at the top of Settings, the search box with a magnifying glass, circled. 2: in the search results, the first line with a lock sign, circled.'
      marked: [magnifying glass]
      unmarked: {Settings: earlier}
    tip: The phone asks for your current code? A lock is already set. Type the code and you can change it.
  - title: Type your PIN
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Press **PIN** (1). Type 6 digits (2) and press the button at the bottom. Type them again and press the button at the bottom again. Asked about notifications? Choose any of them.
    image:
      src: media/shared/lock/lock-pin-android.svg
      alt: 'Two phones. 1: in the list of lock types, the line with the numbers 123, circled. 2: on the next screen, six dots above the number keys, circled.'
      marked: [PIN]
    tip: Write the code down and keep it at home, not with the phone. If you forget it, the phone would have to be erased.
  - title: Turn on the passcode
    kind: do
    only: [iphone]
    away: true
    sensitive: false
    text: Open **Settings**. Press **Face ID & Passcode** (1), then **Turn Passcode On** (2).
    image:
      src: media/shared/lock/lock-open-iphone.svg
      alt: 'Two iPhone screens. 1: in the Settings list, the line with a face sign, circled. 2: on the next screen, the blue line, circled.'
      marked: [Face ID & Passcode, Turn Passcode On]
      unmarked: {Settings: earlier}
    tip: A round button at the bottom of your phone? Look for the line **Touch ID & Passcode**. It asks for a code? The passcode is already on.
  - title: Type the code
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Type 6 digits (1), and type them again when asked. Asked for your Apple Account password? Type it in, that is normal.
    image:
      src: media/shared/lock/lock-pin-iphone.svg
      alt: 'An iPhone screen with round number keys. 1: six circles above them, two already filled, circled.'
    tip: Write the code down and keep it at home, not with the phone. If you forget it, the phone would have to be erased.
---
Now the phone asks for the code every time you turn it on or wake it up. Don't tell anyone the code.
