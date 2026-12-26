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
translatedFrom: {lang: lt, source: "156e707f79fd", practice: "84c191072595"}
title: Lock your phone with a PIN
summary: Lost your phone? If it is locked with a code, nobody can open your phone, your messages or your banking app.
minutes: 3
recipe: how-to
level: everyday
teaches: [screen-lock]
skills: {screen-lock: Lock your phone with a PIN}
platforms: [android, iphone]
short:
  - On Android, open **Settings**, search for “screen lock” and choose **PIN**.
  - On iPhone, open **Settings**, **Face ID & Passcode**, then **Turn Passcode On**.
  - Type 6 digits you will remember, and type them again when the phone asks.
  - Asked what to show on the lock screen? Choose to hide what messages say.
  - Write the code down and keep it at home, not with the phone.
steps:
  - title: Which code works
    kind: read
    text: The code should be hard for anyone else to guess. A birth year, other dates that matter to you and 123456 are the first codes anyone tries.
    compare:
      - text: 123456 or 111111
        why: Guessed in a few seconds.
        good: false
      - text: Your birth year
        why: Easy to find in documents or on social media.
        good: false
      - text: Six digits with no pattern and no date in them
        why: Hard to guess, and you will learn it in a few days.
        good: true
  - title: Find the screen lock
    kind: do
    only: [android]
    away: true
    text: Open **Settings** and press the magnifying glass (1). Type “screen lock” and press the first line (2). The phone asks for your current code or pattern? A lock is already set, so you don't need a new one – press **Continue** twice in this lesson.
    image:
      src: media/shared/lock/lock-find-android.svg
      alt: 'Two phones. 1: at the top of Settings, the search box with a magnifying glass, circled. 2: in the search results, the first line with a lock sign, circled.'
      marked: [magnifying glass]
      unmarked: {Settings: earlier}
    tip: The first line has a different name, for example “Screen lock type”? Press it.
  - title: Type your PIN
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: First write the code down on a slip of paper. If you forget it, the phone has to be erased, with all your photos. Press **PIN** (1). Type 6 digits (2) and press the button at the bottom right (3). Type them again and press it again.
    image:
      src: media/shared/lock/lock-pin-android.svg
      alt: 'Two phones. 1: in the list of lock types, the line with the numbers 123, circled. 2: on the next screen, six dots above the number keys, circled. 3: the blue button at the bottom right, circled.'
      marked: [PIN]
    tip: Asked what to show on the lock screen? Choose to hide what messages say. Otherwise whoever finds the phone can read your text-message codes. Keep the slip with the code at home, not with the phone.
  - title: Turn on the passcode
    kind: do
    only: [iphone]
    away: true
    sensitive: false
    text: Open **Settings**. Press **Face ID & Passcode** (1), then **Turn Passcode On** (2). The phone asks for your current code? A lock is already set, so you don't need a new one – press **Continue** twice in this lesson.
    image:
      src: media/shared/lock/lock-open-iphone.svg
      alt: 'Two iPhone screens. 1: in the Settings list, the line with a face sign, circled. 2: on the next screen, the blue line, circled.'
      marked: [Face ID & Passcode, Turn Passcode On]
      unmarked: {Settings: earlier}
    tip: A round button at the bottom of the screen, or an iPad whose top button reads your finger? Look for the line **Touch ID & Passcode**.
  - title: Type the code
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: First write the code down. If you forget it, the phone has to be erased, with all your photos. Type 6 digits (1), and type them again when the phone asks. Asked for your Apple Account password? Type it in; that's normal.
    image:
      src: media/shared/lock/lock-pin-iphone.svg
      alt: 'An iPhone screen with the number keypad at the bottom. 1: six circles, two already filled, circled.'
    tip: Keep the slip with the code at home, not with the phone. Don't know your Apple Account password? Press “Cancel”; your code is already set.
---
A locked phone asks for the code every time you turn it on or wake it up. Don't tell anyone the code.

You can also hide what messages say later: [Hide your messages and codes on the lock screen](lesson:191-lock-screen-previews).
