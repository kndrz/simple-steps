---
id: 197-remote-access-scam
status: published
order: 433
group: safe
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "7598a9f15565", practice: "fedb39ad1155"}
countryChecked: [step 3 warning, step 3 tip]
title: A caller says to install a program? Hang up
summary: The “bank” or a “technician” asks you to install a program so they can help. Then they see your screen and can take your money.
minutes: 3
sensitive: true
recipe: stay-safe
level: everyday
teaches: [remote-access-scam]
skills: {remote-access-scam: Install nothing a caller asks for}
uses: [spot-scam]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - A caller tells you to install a program? Hang up.
  - No bank or company asks you to install anything over the phone.
  - With such a program, a stranger sees your screen and can use your bank.
  - Already installed it? Switch the device off and call your bank on the number on your card.
steps:
  - title: The “bank” calls
    kind: read
    text: |
      The voice is polite and in a hurry. The program's name sounds harmless, but it hands your screen to a stranger.
    example:
      call:
        - them: Good afternoon, bank security department. Someone is trying to rob your account. Install AnyDesk, and we'll sort it all out.
        - me: Thank you. I'll call the bank on the number on my card.
  - title: What do you do?
    kind: read
    text: |
      He says there's no time and the money will vanish any minute.
    compare:
      - text: Install the program and tell him its code
        why: Then he sees your screen and moves the money himself.
        good: false
      - text: Hang up and call the bank yourself
        why: That works. A real bank sorts out your account without any programs.
        good: true
  - title: Call the bank yourself
    kind: do
    away: true
    text: Call your bank on the number written on the back of your card. Tell them who called.
    image:
      src: media/shared/safety/call-back.svg
      alt: The back of a payment card, with the bank's phone number outlined. An arrow points to a phone dialling this number.
    warning: Already installed it and let them in? Switch the device off, then call the bank from another phone. Then the police.
    tip: Before using the device again, remove that program and have a technician check it. Change your bank and email passwords from another device. Then report it to the police.
country:
  step 3 warning: the police
  step 3 tip: where to report a scam
---
The caller may also be “Microsoft”, “your internet provider” or an “investment manager”. The words differ; the request is the same. Install a program a caller names only if you asked for help yourself and know who you're talking to. More signs of scams are in [lesson 4](lesson:04-scams).
