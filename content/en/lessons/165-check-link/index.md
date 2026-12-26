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
translatedFrom: {lang: lt, source: "6c291ebf6f06", practice: "761b9e3c3bcf"}
order: 405
group: safe
reviewed: 2026-12-26
unverified: "The window looks different in each app; the steps follow university and Malwarebytes advice"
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
      A link can show one thing and go somewhere else. What matters most is the end of the name: skip “https://” and look up to the next “/”. Which link goes to the bank “yourbank.com”?
    compare:
      - text: '`https://yourbank.com/sign-in`'
        why: Fine. The name ends in “yourbank.com”.
        good: true
      - text: '`https://yourbank.com.safe-gate.net/sign-in`'
        why: No. The name ends in “safe-gate.net”; that’s another site.
        good: false
  - title: On a phone, hold it
    kind: do
    away: true
    only: [android, iphone]
    text: Hold your finger on the link (1) until a window appears. Read the address at the top (2). Don’t press it; press beside the window to close it.
    image:
      src: media/shared/safety/link-phone.svg
      alt: 'Two phones. 1, in a message, a blue underlined link is outlined. 2, at the top of the window that pops up, the line with a globe sign is outlined.'
    tip: The iPhone shows a preview of the page instead? The address is written above it.
  - title: On a computer, point at it
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Point the mouse at the link, but don’t click (1). Read the address at the bottom left (2).
    tip: In a mail program, the address may pop up next to the pointer.
    image:
      src: media/shared/safety/link-computer.svg
      alt: 'A computer screen with an email. 1, a blue link with the mouse pointer on it is outlined. 2, at the bottom left, the box with the address is outlined.'
---
A strange or unknown address? Don’t press it. Go to your bank or shop yourself, through your own bookmark or a search, not through the message. Not sure? The lesson “Is it a scam? Ask AI” helps.
