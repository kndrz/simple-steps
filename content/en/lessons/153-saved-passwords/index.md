---
# Device lesson: find a password your phone saved. Not learner text.
# Why: a new computer or someone else's tablet asks for a password the phone fills in by itself, and nobody remembers it.
# Lessons 3 (safe passwords) and 76 (forgot your password) are next door.
# Sources (read 2026-12-26): iPhone, the Passwords app (iOS 18 and later), unlock with face, finger or passcode, choose a
# category and the website; iOS 17 and earlier, Settings › Passwords (https://support.apple.com/104955). Android, Google
# Password Manager, also passwords.google.com (https://support.google.com/accounts/answer/6208650); the path in Settings
# differs by maker, so the lesson uses the Settings search (as lesson 134 does).
# Pictures: drawings without words, shared by every language (media/shared/passwords/pw-*.svg).
id: 153-saved-passwords
status: published
translatedFrom: {lang: lt, source: "dcdea9adc8f3", practice: "821436bbaec3"}
order: 393
group: device
reviewed: 2026-12-26
unverified: "The words were checked against Apple's and Google's help (2026-12-26); nobody saw the screens"
title: Find a password your phone saved
summary: Your phone fills in a password by itself, and another device needs it? Find it on the phone in a minute.
minutes: 3
recipe: how-to
level: everyday
sensitive: true
teaches: [saved-passwords]
skills: {saved-passwords: Find a saved password}
platforms: [android, iphone]
short:
  - iPhone, the Passwords app (with a key), then the website and the dots.
  - Android, type “passwords” in the Settings search, then the website and the eye sign.
  - The phone first asks you to confirm it’s you, with your face, finger or code.
  - Never read a password out to a caller; your bank and Google never ask for it.
steps:
  - title: A password is only for you
    kind: read
    text: |
      Your phone keeps the passwords you typed on websites and in apps. Only you can see them, once you confirm it’s you.
    compare:
      - text: Look at it and type it on another computer
        why: Fine. If someone else’s device offers to save the password, say no, and sign out when you’re done.
        good: true
      - text: Read it out to a caller from “the bank”
        why: No. A real bank never asks for a password; it’s a scam.
        good: false
  - title: Find the password manager
    kind: do
    only: [android]
    away: true
    text: Open Settings and press the search at the top (1). Type “passwords” and press “Google Password Manager” (2).
    image:
      src: media/shared/passwords/pw-android-find.svg
      alt: 'Two phones. 1, the search box at the top of Settings is outlined. 2, in the search results, the first line, with a key sign, is outlined.'
    tip: On a Samsung, passwords may also be in Samsung Pass; type “Samsung Pass” in the search. Can’t find the manager? Settings, Google, All services, Autofill & passwords. Or, in a browser, open [passwords.google.com](https://passwords.google.com) and sign in.
  - title: Show the password
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Press the website or app (1) and confirm it’s you. Then press the eye sign (2), and the password appears in place of the dots.
    image:
      src: media/shared/passwords/pw-android-show.svg
      alt: 'Two phones. 1, the second website line in the list is outlined. 2, on the next screen, the eye sign by the dots is outlined.'
    tip: Once you’ve typed the password on the other device, close the manager.
    warning: First make sure nobody can see your screen.
  - title: Open Passwords
    kind: do
    only: [iphone]
    away: true
    text: Press the app with a key, Passwords (1). Confirm it’s you with your face, finger or code, and press “All” (2).
    image:
      src: media/shared/passwords/pw-iphone-find.svg
      alt: 'Two phones. 1, on the Home screen, a dark app with a key is outlined. 2, on the next screen, the first box, with a key, is outlined.'
    tip: Can’t find the app? Swipe down on the Home screen and type “Passwords”. On an older system (iOS 17), it’s Settings, Passwords.
  - title: Show the password
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Press the website or app (1). Then press the dots (2), and the password appears in their place.
    image:
      src: media/shared/passwords/pw-iphone-show.svg
      alt: 'Two phones. 1, the second website line in the list is outlined. 2, on the next screen, the password’s dots are outlined.'
    tip: Once you’ve typed the password on the other device, close the app.
    warning: First make sure nobody can see your screen.
---
The password isn’t in the list? On a Samsung, look in Samsung Pass too. Not there either? Make a new one, as in the lesson “Forgot your password? Make a new one”.
