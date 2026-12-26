---
id: 112-computer-password
status: published
order: 352
group: safe
reviewed: 2026-12-26
sensitive: true
translatedFrom: {lang: lt, source: "63d204360c8f", practice: "e649ec7a2d42"}
unverified: "No one has seen the Lithuanian word on the Windows PIN set-up button, so it is described"
title: Make the computer ask for a password
summary: Does your computer open without any password? Turn on a PIN or password, and the lock really protects it.
minutes: 3
recipe: how-to
level: everyday
teaches: [computer-password]
skills: {computer-password: Turn on a computer password}
platforms: [windows, mac, chromebook]
short:
  - "Windows: in Settings, open **Accounts** › **Sign-in options** and set up a PIN."
  - "Mac: in **System Settings**, open **Lock Screen** and choose **Immediately**."
  - "Chromebook: in Settings, open **Privacy and security** › **Lock screen and sign-in** and turn on the lock."
  - From then on, the computer asks for the PIN or password every time.
steps:
  - title: Does your computer ask for a password?
    kind: read
    text: |
      You open your laptop and your emails are right there. Anyone else who opens it sees them too.
    compare:
      - text: Leave it without a password
        why: Whoever opens the computer sees everything.
        good: false
      - text: Write the password on a note by the screen
        why: Anyone who walks up can read it.
        good: false
      - text: Turn on a PIN or password
        why: That works. Only you can open the computer.
        good: true
  - title: Set up a PIN
    kind: do
    only: [windows]
    away: true
    text: Press the Windows key and I together. On the left, choose **Accounts**, then **Sign-in options**. Press **PIN (Windows Hello)** and the set-up button (1). Type a new PIN twice (2).
    image:
      src: media/shared/signin/signin-windows.svg
      alt: 'A settings window, the row with a person sign chosen on the left. 1: a button outlined in the row with a padlock sign. 2: four PIN boxes outlined.'
      marked: [PIN (Windows Hello)]
      unmarked: {Accounts: earlier, Sign-in options: earlier}
    tip: Asked for your current password first? Type it in. It's your account's password (a Microsoft account password works too). Windows says you must add a password first? On the same page, add one in the password row, then come back to PIN.
  - title: Ask for the password at once
    kind: do
    only: [mac]
    away: true
    text: At the top left, press the apple and choose **System Settings**, then **Lock Screen**. In the row that asks when to require the password, choose **Immediately** (1).
    image:
      src: media/shared/signin/signin-mac.svg
      alt: 'A settings window, the row with a padlock sign chosen on the left. 1: a drop-down list outlined on the right.'
      marked: [Immediately]
      unmarked: {System Settings: earlier, Lock Screen: earlier}
    tip: Your Mac has no password? In System Settings, open **Users & Groups** and set one.
  - title: Turn on the lock screen
    kind: do
    only: [chromebook]
    away: true
    text: Press the time, then the gear. On the left, choose **Privacy and security**, then **Lock screen and sign-in**, and type your password. Turn on **Lock when sleeping or lid is closed** (1). Choose **PIN or password** (2).
    image:
      src: media/shared/signin/signin-chromebook.svg
      alt: 'A settings window, the row with a shield sign chosen on the left. 1: a switch outlined. 2: one of two options outlined.'
      marked: [Lock when sleeping or lid is closed, PIN or password]
      unmarked: {Privacy and security: earlier, Lock screen and sign-in: earlier}
    tip: The password here is your Google account's. Then press the button to set up a PIN; a PIN has at least 6 digits.
---
Lesson 3 shows how to choose a good password or PIN. Lesson 111 shows how to lock the computer when you step away.
