---
id: 112-computer-password
status: published
order: 352
group: safe
reviewed: 2026-12-26
sensitive: true
translatedFrom: {lang: lt, source: "ae67ed298ca9", practice: "312e47ca95d2"}
unverified: "The Windows and Chromebook row names come from the English help pages and are described; no one has seen them on a real screen"
title: Make the computer ask for a password
summary: Does your computer open without any password? Turn on a PIN or password, and the lock really protects it.
minutes: 3
recipe: how-to
level: everyday
teaches: [computer-password]
skills: {computer-password: Turn on a computer password}
platforms: [windows, mac, chromebook]
short:
  - "Windows: in Settings, open accounts, then sign-in options, and set up a PIN."
  - "Mac: in Settings, open the lock screen and ask for the password at once."
  - "Chromebook: in Settings, open security and turn on the lock screen when waking."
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
    text: Press the Windows key and I together. On the left, choose accounts (the person sign), then sign-in options. Next to the PIN, press the set-up button (1). Type a new PIN twice (2).
    image:
      src: media/shared/signin/signin-windows.svg
      alt: 'A settings window, the row with a person sign chosen on the left. 1: a button outlined in the row with a padlock sign. 2: four PIN boxes outlined.'
    tip: Asked for your current password first? Type it in. It's your account's password.
  - title: Ask for the password at once
    kind: do
    only: [mac]
    away: true
    text: Open **System Settings**, then **Lock Screen**. In the row that asks when to require the password, choose **Immediately** (1).
    image:
      src: media/shared/signin/signin-mac.svg
      alt: 'A settings window, the row with a padlock sign chosen on the left. 1: a drop-down list outlined on the right.'
      marked: [Immediately]
      unmarked: {System Settings: earlier, Lock Screen: earlier}
    tip: Your Mac has no password? In Settings, open **Users & Groups** and set one.
  - title: Turn on the lock screen
    kind: do
    only: [chromebook]
    away: true
    text: Press the clock, then the gear. On the left, choose security and privacy (shield sign), then the lock screen row, and type your password. Turn on the lock screen when waking (1). Choose PIN or password (2).
    image:
      src: media/shared/signin/signin-chromebook.svg
      alt: 'A settings window, the row with a shield sign chosen on the left. 1: a switch outlined. 2: one of two options outlined.'
    tip: The password here is the one you use to sign in to your Google account.
---
Lesson 3 shows how to choose a good password or PIN. Lesson 111 shows how to lock the computer when you step away.
