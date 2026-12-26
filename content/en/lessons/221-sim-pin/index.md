---
# Lesson: after a restart the phone asks for a SIM PIN, or already for a PUK. Not learner text.
# Why: people take the SIM PIN for the screen-lock code, guess, and block the card for good.
# Sources (pages opened and read 2026-12-26):
# - The SIM PIN is not the screen lock (Samsung, https://www.samsung.com/hk_en/support/mobile-devices/what-is-puk-code/): "only
#   required when you turn on your device, which is different from the screen lock for your device". Google (Pixel, "Protect your
#   SIM with a PIN", https://support.google.com/pixelphone/answer/15146908): asked "whenever you turn on your device"; it keeps
#   others from controlling your phone number. Apple (https://support.apple.com/en-us/118228): after a restart the SIM locks and the
#   status bar shows "Locked SIM"; the PIN is needed "for phone calls and cellular-data usage". It doesn't mention Wi-Fi, so the
#   lesson only says that Wi-Fi may work.
# - Don't guess (Apple, https://support.apple.com/en-ae/150214): "Never try to guess a SIM PIN or Personal Unlocking Key (PUK)
#   code. The wrong guess can permanently lock your SIM card or eSIM"; contact the carrier that gave you the SIM.
# - Three wrong PINs, a PUK of 8 digits, 10 tries, then a new card; the PUK on the plastic card (it may be under a grey layer) or
#   in the self-service, which may confirm the login by text message; after the PUK, a new PIN twice (Vodafone in Czechia,
#   https://www.vodafone.cz/pece/en/my-number/pin-and-puk/pin-and-puk-codes/). The same numbers, and "a PIN is valid until you
#   change it": Bite (https://www.bite.lt/skubi-pagalba, in Lithuanian). 10 tries: Samsung too
#   (https://www.samsung.com/africa_en/support/mobile-devices/how-to-fix-if-sim-card-is-blocked/).
# - A new PIN of "four or more digits" (Tele2, in Lithuanian,
#   https://tele2.lt/pagalba/sos/iranga-sim-kortele/ka-daryti-jei-uzblokavau-korteles-pin-puk-kodus). The operator tells the code to
#   the number's owner after checking who they are (Bite, https://www.bite.lt/profai/kaip-nuimti-pin).
# - A caller asks for codes (O2, https://www.o2.co.uk/help/safety-and-security/fraud-scams-and-unwanted-calls/scam-calls-and-messages):
#   "we'd never call you and ask for one-time passcodes, passwords, PINs"; in doubt, hang up and call them yourself.
# The lesson doesn't teach switching the SIM PIN on or off, and never asks anyone to try a code for practice.
# Pictures: wordless drawings shared by every language (media/shared/sim/), no one maker's screens: which-code.svg (the SIM PIN and
#   the screen-lock screens), tries.svg (three mistakes, a locked SIM; 10 mistakes, a crossed-out SIM), card.svg (the plastic card
#   with the SIM's empty place and the codes), puk.svg (the PUK, then a new PIN), at-home.svg (a note and a drawer at home),
#   ask-pin.svg (the SIM PIN screen without marks, for a question). The codes in them are made up.
id: 221-sim-pin
status: published
unverified: "nobody saw the SIM PIN and PUK screens on a real phone: they are drawn in general, and an Android phone's and an iPhone's screens and buttons may look different; no source says directly whether Wi-Fi works while the SIM is locked"
translatedFrom: {lang: lt, source: "a88de930338c", practice: "b6a37a32613c"}
order: 490
group: device
reviewed: 2026-12-26
title: The phone asks for a SIM PIN or PUK
summary: After a restart, the phone may ask for a code you don't remember. Don't guess. Find out where it is written.
minutes: 4
recipe: stay-safe
level: everyday
teaches: [sim-pin]
skills: {sim-pin: Find your SIM card's PIN and PUK without blocking the card}
platforms: [android, iphone]
sensitive: true
short:
  - Is the phone locked right now? Read this lesson on another device.
  - The SIM PIN is not your screen code. The phone asks for it only when it is switched on or restarted.
  - Don't guess. After three mistakes you usually need the PUK, and too many mistakes with that make the card useless for good.
  - Both codes are often on the plastic card the SIM came in. If not, look in your operator's self-service or call them.
  - Find that card today and keep it at home. Don't tell the codes to a stranger who calls.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 tip: the country's mobile operators and the names of their self-service sites
countryChecked: [step 3 tip]
steps:
  - title: Which code does the phone want?
    kind: spot
    text: After a restart, the phone may ask for two different codes. The SIM PIN (1) protects your phone number; look for the word “SIM”. The screen code (2) is the one you use every day. One can't replace the other.
    image:
      src: media/shared/sim/which-code.svg
      alt: 'Two phones. 1: on the first, a SIM card sign with a padlock is ringed. 2: the second has only a padlock at the top, and the place for the screen code is ringed.'
    tip: Stuck right now? Read this on another device. Once the screen is unlocked, Wi-Fi may work on the phone too.
  - title: Don't guess
    kind: read
    text: Don't know the SIM PIN? Don't guess. Three mistakes usually block the SIM card. Then the phone asks for the PUK, an 8-digit code that unblocks it.
    image:
      src: media/shared/sim/tries.svg
      alt: 'On the left, three crosses above a SIM card with a padlock. An arrow to the right: the number 10 with a cross above a crossed-out SIM card.'
    warning: Don't guess the PUK either. Usually after 10 mistakes the card stops working for good.
    tip: Has the card already stopped working? Ask your operator for a new one.
  - title: Find the codes today
    kind: do
    away: none
    text: Find the plastic card your SIM came in (1). The PIN and PUK are often on it or in its papers (2). Not there, or you have an eSIM? Look in your operator's self-service, or call them from another phone.
    image:
      src: media/shared/sim/card.svg
      alt: 'A plastic card. 1: on the left, the empty place where the SIM was is ringed. 2: on the right, two codes are ringed, one of four digits and one of eight.'
    tip: The self-service is your operator's website or app. If it sends a login code by text message to the blocked phone, call instead. The operator will check who you are.
  - title: When the phone asks for a code
    kind: read
    text: If it asks for the PIN, type the one you found. If it asks for the PUK, type that (1), then make up a new 4-digit PIN (2) and repeat it. Wrong code? Stop and call your operator.
    image:
      src: media/shared/sim/puk.svg
      alt: 'Two phones with a SIM card sign. 1: on the first, the place for the eight digits of the PUK is ringed. 2: on the second, the place for the four digits of the new PIN is ringed.'
    tip: Did you ever change the PIN? Then the old one on the plastic card no longer works. Use the one you made up.
  - title: Write them down, keep them at home
    kind: do
    away: none
    text: Write down the SIM PIN and PUK (1). Keep the note and the plastic card at home (2), not with the phone. A stranger calls and asks for these codes? Don't tell them. Hang up.
    image:
      src: media/shared/sim/at-home.svg
      alt: '1: two codes are ringed on a note with a SIM card sign. An arrow to a house. 2: a chest of drawers with the note in it is ringed.'
    tip: When you need a code, call the operator yourself. Take the number from their website or your bill.
---
While your phone works, take a few minutes to find your SIM card's codes. If it's already locked, read this lesson on another device.
