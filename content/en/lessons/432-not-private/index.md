---
# Safety lesson: the browser's "Your connection is not private" warning. Not learner text.
# Translated from the Lithuanian lesson. Why: Chrome's red warning frightens some people, and others get round it
#   through "Advanced" and type a password or card details into a page the browser couldn't check. The right move is
#   back. When every site shows the warning, a wrong clock on the device is the usual cause. Next door: 431 (automatic
#   time), 38 (is this shop real), 125 (restart the computer).
# Facts (read 2026-12-28):
# - Chrome Help, "Fix common error messages in Chrome" (https://support.google.com/chrome/answer/95669): the error
#   "Your connection is not private" (NET::ERR_CERT_...); the errors "Your clock is behind", "Your clock is ahead" or
#   NET::ERR_CERT_DATE_INVALID are fixed by checking the device's date and time.
# - The strings of a real Chromium 159 (locales): "Your connection is not private", "Attackers might be trying to steal
#   your information from ... (for example, passwords, messages, or credit cards)", the buttons "Back to safety" and
#   "Advanced", the link "Proceed to ... (unsafe)"; the clock error "Your clock is behind" / "Your clock is ahead" with
#   the button "Update date and time".
# - Safari's warning is worded differently, so the tip doesn't quote it.
# Pictures: new wordless drawings in media/shared/notprivate/. No country facts.
id: 432-not-private
status: published
order: 701
group: safe
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "ca95b309f831", practice: "c35bc51e7280"}
title: The browser says “Your connection is not private”? Don't go on
summary: The browser is warning you that it can't check the website. Go back and open the website yourself. Every website shows it? Check the device's clock.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [connection-warning]
skills: {connection-warning: Understand a warning about an unsafe connection}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - A red sign and the words “Your connection is not private”; the browser can't check that the website is real.
  - Press **Back to safety**. Don't type a password or card details on such a page.
  - Open your bank's or a shop's website yourself, by typing its address or through its app.
  - Every website shows the warning? Check the device's date and time.
steps:
  - title: What is it?
    kind: read
    text: |
      You open a website and see a red sign with the words “Your connection is not private” (1). The browser can't check that the website is real, so it doesn't open it.
    image:
      src: media/shared/notprivate/warning.svg
      alt: 'A phone and a computer browser window with the same page: a red sign with an exclamation mark, a heading and text below it, a blue button at the bottom. 1: on both, the heading, outlined.'
    tip: On an iPhone, Safari words the warning differently, but the advice is the same; don't go on.
  - title: What do you do?
    kind: read
    text: |
      You want to sign in to your bank, and the browser shows this warning. What do you do?
    compare:
      - text: I press “Advanced” and go on
        why: No. If the website is fake, your password goes to scammers.
        good: false
      - text: I go back and open the website another way
        why: Right. Type the bank's address yourself, or open the bank's app.
        good: true
  - title: Go back
    kind: read
    text: |
      Press the blue **Back to safety** button (1). The browser goes back to the page before. Open the website again by typing its address yourself.
    image:
      src: media/shared/notprivate/back.svg
      alt: 'The same warning on a phone and a computer. 1: on both, the blue button, outlined.'
      marked: [Back to safety]
    tip: The blue button says “Close page”? Press it; it's the same.
  - title: Check the clock
    kind: do
    text: If every website shows the warning, a wrong time is the usual cause. Check that the clock in the corner of the screen (1) shows the right date and time.
    image:
      src: media/shared/notprivate/clock.svg
      alt: 'A phone and a laptop. 1: the clocks at the top of the phone screen and at the bottom right of the computer screen, outlined.'
    tip: The browser says “Your clock is behind” or “Your clock is ahead”? Fix the time on the device and open the website again.
  - title: Don't get round the warning
    kind: read
    text: |
      A bank, a shop or a government office never asks you to open a website the browser warns about. Don't type a password or card details on such a page.
    warning: Someone calls or writes and tells you to press “Advanced”? They're scammers; end the conversation.
---
The lesson [“The phone shows the wrong time? Turn on automatic time”](lesson:431-auto-time) shows how to fix the phone's time.

Want to make sure an online shop is real? The lesson [“Is this online shop real?”](lesson:38-check-shop) helps.
