---
# Safety lesson: a text about an "unpaid fine" or road toll with a link is a scam. Not learner text.
# Translated from the Lithuanian lesson. Why: the message threatens that the fine will double, so people hurry and type
#   their card into a page that looks like a government one; especially people who really did drive too fast or park
#   in town lately.
# Facts (read 2026-12-28):
# - The US Federal Trade Commission, "Got a text about unpaid tolls? It's probably a scam" (17 January 2025,
#   https://www.consumer.ftc.gov/consumer-alerts/2025/01/got-text-about-unpaid-tolls-its-probably-scam): don't click
#   links in, or respond to, unexpected texts; check with the agency using a number or website you know is real;
#   report and delete the text.
# - The source country's police and road agency warn about the same texts (fake fines, fines for a road vignette); the
#   page behind the link looks like a state portal and asks for the card number, expiry date and CVV. The source lesson
#   names the place where that country's fines can be seen (country: step 3 tip).
# - What to do after typing in a card and where to report: as in lesson 195 (the bank, the police).
# The sender and the address are made up (….example). Picture: a new wordless drawing, media/shared/finesms/check.svg.
# Next door: 195 (a parcel text), 12 (is it a scam).
id: 386-fine-text-scam
status: published
order: 655
group: safe
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "a11b523c743a", practice: "e3000254a71a"}
countryChecked: [short 3, short 4, step 3 tip, step 4 tip]
title: A text about an unpaid fine? Don't press the link
summary: The message threatens that the fine will double and offers a link to pay it. That's how scammers get card details. Check your fines yourself.
minutes: 3
sensitive: true
recipe: stay-safe
level: everyday
teaches: [fine-text-scam]
skills: {fine-text-scam: Spot a fake message about a fine}
uses: [spot-scam]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - A message about an unpaid fine or road toll, with a link? Don't press it; usually it's a scam.
  - Check for yourself whether you really have a fine, on the official website you open without the link.
  - Not sure where? Call the police or the office that issues fines, on the number from its own website.
  - Already entered your card? Call your bank right away, then the police.
country:
  short 3: who can tell you about your fines
  short 4: the police
  step 3 tip: who can tell you about your fines
  step 4 tip: where to report a scam
steps:
  - title: The fine “will double”
    kind: read
    text: |
      Thousands of people get this message at once. The threat that the fine will grow is there to rush you. The link leads to a fake page that looks like a government one and asks for your card.
    example:
      got:
        from: Fines
        text: 'You have an unpaid fine: **24.50**. If you don''t pay by tomorrow, the fine will double: **fines-pay.example**'
  - title: What do you do?
    kind: read
    text: |
      A month ago, you really did drive faster than allowed. Do you pay through the link in the message?
    compare:
      - text: Press the link and pay before the fine grows
        why: Scammers want your card details, and the fine in the message is made up.
        good: false
      - text: Don't press it, and check the fine yourself
        why: That works. A real fine shows up on the official website without the link.
        good: true
  - title: Check the fine yourself
    kind: do
    away: true
    text: Open the official website yourself; type its address in the browser (1). Sign in and look at the list of fines (2). No fine there? Delete the message.
    image:
      src: media/shared/finesms/check.svg
      alt: 'Two phones. 1: on the left, at the top of the browser, the address bar, outlined. 2: on the right, an empty list with a green tick, outlined.'
    tip: Not sure which website? Ask the police or the office that issues fines, on the number from its own website.
  - title: Already entered your card?
    kind: read
    text: |
      Call your bank right away on the number on your card and ask them to block it. Don't delete the message. Then report it to the police.
    tip: You can usually also report it on the police website.
    warning: A “bank” calls and asks for a code to “cancel the payment”? Hang up. It's the same scammers.
---
Scammers write the same way about an “unpaid road toll”, an “expired vignette” or a “tax refund”. The rule is the same: don't press the link; check for yourself.

A message about a parcel? The lesson [“A text says “pay for your parcel”? Check first”](lesson:195-parcel-fee-scam) helps.
