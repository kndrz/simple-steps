---
# First-steps lesson: a parcel tracked from the shop's email and collected from a parcel locker with a code. Not learner text.
# Facts checked 2026-12-25:
# - Parcel lockers open with a code from a message. DPD: "tap the screen, click “Collect a parcel”, enter the PIN code
#   you received in an SMS message. A compartment will open with your parcel inside. Take out the parcel and close the
#   door." (https://www.dpd.com/lt/en/faq/kaip-atsiimti-siunta-is-siuntu-terminalo-tasko/). Omniva: the code comes "by SMS
#   or email", "Receive parcel" on the screen, the door opens; not collected in 7 days, it goes back to the sender
#   (https://www.omniva.lt/private/parcel/how_to_receive_a_parcel_from_parcel_machine). A locker with a keypad: "Press
#   START… Enter the 6-digit door code… Press OK" (https://www.omniva.lt/en/keypad-parcel-machine/).
# - The words on the locker differ by carrier, so the text names the place ("the key to collect a parcel"), not a word.
# - Fake "your parcel is held, pay a small fee" messages with a link are a known scam; "Omniva never asks customers for
#   credit card details" (https://omniva.ee/scam-messages). So tracking starts from the shop's email, not a texted link.
# Translating: use the carriers of your country for the facts, and keep the steps.
# Pictures: wordless drawings shared by every language (media/shared/parcel/*.svg).
id: 61-parcel-locker
status: published
translatedFrom: {lang: lt, source: "bca6707f7f35", practice: "8eb9bcb84bf4"}
order: 160
group: life
reviewed: 2026-12-25
title: Track a parcel and collect it from a parcel locker
summary: Ordered online? See where your parcel is, and open the locker door with the code from the message.
minutes: 4
recipe: how-to
level: everyday
teaches: [parcel-locker]
skills: {parcel-locker: Track a parcel and collect it from a parcel locker}
platforms: [android, iphone]
short:
  - Where is the parcel? Open the shop's email about your order and press the tracking link.
  - Parcel in the locker? You get a message with the locker's address and a code.
  - At the locker, press the key to collect a parcel and type the code. The door opens.
  - A message with a link asks you to pay for a parcel? Do not press it. Check the parcel in the shop's email or the delivery company's own app.
steps:
  - title: Why it helps
    kind: read
    text: A parcel in a locker waits for you at any time of day. When it arrives, you get a message with a code. That code opens the door.
    image:
      src: media/shared/parcel/parcel-idea.svg
      alt: 'On the left, a phone with a message holding a six-character code. An arrow leads to a parcel locker on the right: one door is open with a box inside.'
  - title: See where the parcel is
    kind: do
    away: true
    text: |
      Open the shop's email about your order. Press the tracking link (1). A page opens that shows where the parcel is now.
    image:
      src: media/shared/parcel/parcel-track.svg
      alt: 'Two phones. 1: in the order email, the blue button is outlined. Then a page with the parcel''s route: three green dots and one empty one.'
    tip: No email? Open your orders on the shop's website. No parcel yet? Come back to this lesson when it arrives.
  - title: Find the code
    kind: do
    away: true
    text: |
      Open your messages or email. The message from the delivery company has the locker's address and the code (1). Take your phone to that locker.
    image:
      src: media/shared/parcel/parcel-code.svg
      marked: [code]
      alt: 'A phone with messages. The bottom message holds a six-character code. On the right, that message is enlarged and the code is outlined (1).'
    tip: A parcel waits in the locker for a few days only. The message says how many.
    warning: 'A message with a link asks you to pay or enter a card? Do not press it. Check the parcel in the shop''s email or the delivery company''s own app.'
  - title: Open the door
    kind: do
    away: none
    text: |
      At the locker, press the key to collect a parcel (1). Type the code from the message (2). A door opens: take the parcel and close the door.
    image:
      src: media/shared/parcel/parcel-open.svg
      alt: 'A locker screen. 1: the top blue key is outlined. 2: on the next screen, the six-character code box above the number keys is outlined. On the right, an open door with a box inside.'
    tip: No screen, only a keypad? Press the big key, type the code and confirm. The code does not work? Check that you are at the locker whose address is in the message.
---
Collect the parcel within a few days, or it goes back to the sender. The message says how long it waits.
