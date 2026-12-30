---
id: 226-find-imei
status: published
order: 495
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "dfd5bfc263d2", practice: "ddef748d6c5f"}
unverified: "The code *#06# and the way in Settings come from help pages; nobody has checked them on a real phone"
title: Find and save your phone's IMEI
summary: If your phone is stolen, your mobile operator or the police will ask for its IMEI. Find it now; it takes a minute.
minutes: 2
recipe: how-to
level: everyday
teaches: [find-imei]
uses: [screenshot]
skills: {find-imei: Find and save your phone's IMEI}
platforms: [android, iphone]
short:
  - The IMEI is a 15-digit number that belongs to your phone alone.
  - Open the Phone app and dial *#06#. The number appears at once.
  - Take a screenshot, or write the number down and keep it with your phone papers.
  - If your phone is stolen, it can be blocked by its IMEI.
steps:
  - title: Where to keep the IMEI?
    kind: read
    text: |
      With the IMEI, your mobile operator or the police can block a stolen phone. A repair shop can identify it too. The IMEI is not a secret, but keep it with your other phone papers.
    compare:
      - text: Only on the phone itself
        why: If the phone is gone, you can't see the number.
        good: false
      - text: Written down with your phone papers
        why: That works. You'll find it when you need it.
        good: true
      - text: Posted on social media
        why: No need. Only you need it.
        good: false
  - title: Dial *#06#
    kind: do
    away: true
    text: Open the Phone app and its keypad. Dial *#06# (1). The IMEI appears at once (2).
    image:
      src: media/shared/imei/imei-dial.svg
      alt: 'A phone with a number keypad. 1: at the top, *#06# typed in, outlined. 2: beside it, an enlarged window with a 15-digit number, outlined.'
    tip: The keypad is the sign made of nine dots. Code doesn't work? Android, Settings, About phone; iPhone, Settings, General, the top row. Two numbers? Save both.
  - title: Save the number
    kind: do
    away: true
    text: Take a screenshot (1). Or write the number down and keep it with your phone papers (2).
    image:
      src: media/shared/imei/imei-save.svg
      alt: 'A phone with the IMEI window. 1: the small picture of the screenshot in the corner, outlined. 2: beside it, a note with the same number written on it, outlined.'
    detour: {lesson: 31-take-screenshot, label: 'Not sure how to take a screenshot?'}
    tip: The screenshot stays on the phone, so it's worth writing the number down too. The IMEI is often on the phone's box as well.
---
Phone missing? First try to find it: [Get ready to find a lost phone](lesson:41-find-phone) shows how. If it was stolen, call your mobile operator and give them the IMEI.
