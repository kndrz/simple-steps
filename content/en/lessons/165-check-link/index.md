---
# Safety lesson: see where a link really goes before you press it. Not learner text.
# Why: scam texts and emails hide a fake address behind a friendly word or button.
# Lessons 04 (scams) and 12 (is it a scam? ask AI) are next door; this one teaches one action, reading the address.
# Sources (read 2026-12-26): on a phone, hold the link, the address shows at the top of the window
# (https://michigan.it.umich.edu/news/2018/11/27/check-links-on-your-smartphone-before-tapping); on a computer, point
# the mouse at it, the address shows at the bottom left; what counts is the end of the name before the first "/"
# (https://www.malwarebytes.com/cybersecurity/basics/how-to-check-if-a-link-is-safe).
# The example addresses are made up. Pictures: drawings without words (media/shared/safety/link-*.svg).
id: 165-check-link
status: published
translatedFrom: {lang: lt, source: "01b1b559dc20", practice: "24849d251e16"}
order: 405
group: safe
reviewed: 2026-12-26
unverified: "The window looks different in each app; the steps follow university and Malwarebytes advice. “Hide Preview” (iPhone) and View › “Show Status Bar” (Mac) are not yet checked on a real screen"
title: See where a link goes before you press it
summary: A message says “Your bank”, but the link goes somewhere else? You can read the address without pressing it.
minutes: 3
recipe: how-to
level: everyday
teaches: [check-link]
skills: {check-link: Read a link's address without pressing it}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - On a phone, hold your finger on the link; the address is at the top of the window.
  - On a computer, point the mouse at the link; the address is at the bottom left.
  - Skip “https://” and look at the end of the name, up to the next “/”; it must be the real site.
  - A strange address? Don’t press it.
steps:
  - title: How to read an address
    kind: read
    text: |
      Skip “https://” and look at the end of the name, up to the next “/”. Which goes to “bank.example”?
    compare:
      - text: '`https://bank.example/`'
        why: Fine.
        good: true
      - text: '`https://bank.example.gate.example/`'
        why: No; it ends in “gate.example”.
        good: false
  - title: On a phone, hold it
    kind: do
    away: true
    only: [android]
    text: Hold your finger on the link (1) until a window appears. Read the address at the top (2). Don’t press it; press beside the window to close it.
    image:
      src: media/shared/safety/link-phone.svg
      alt: 'Two phones. 1, in a message, a blue underlined link is outlined. 2, at the top of the window that pops up, the line with a globe sign is outlined.'
    tip: The messages app shows no window? Don’t press the link; if in doubt, delete the message.
  - title: On a phone, hold it
    kind: do
    away: true
    only: [iphone]
    text: Hold your finger on the link (1). A picture of the page appears? Don’t press it; at the top right, press **Hide Preview** (2). Then the address is above the menu.
    image:
      src: media/shared/safety/link-iphone.svg
      alt: 'Two phones. 1, in a message, a blue underlined link is outlined. 2, at the top right of the page picture that pops up, a blue word is outlined.'
      marked: [Hide Preview]
    tip: The page picture already loads the site, so hide the preview at once. Press beside the window to close it.
  - title: On a computer, point at it
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Point the mouse at the link, but don’t click (1). Read the address at the bottom left (2).
    tip: In a mail program, the address may pop up next to the pointer. Safari on a Mac shows nothing at the bottom? In the View menu, choose “Show Status Bar”.
    image:
      src: media/shared/safety/link-computer.svg
      alt: 'A computer screen with an email. 1, a blue link with the mouse pointer on it is outlined. 2, at the bottom left, the box with the address is outlined.'
---
A strange or unknown address? Don’t press it. Go to your bank or shop yourself, through your own bookmark or a search, not through the message. Not sure? The lesson “Is it a scam? Ask AI” helps.
