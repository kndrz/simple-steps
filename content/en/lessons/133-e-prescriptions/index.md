---
# Services lesson: see your own e-prescriptions in the national health app. Not learner text.
# Why: paper prescriptions are gone in many countries, so people don't know which prescriptions are still valid, and
# worry at the pharmacy without a slip. Lesson 32 (book a doctor) is the neighbour; signing in by phone is lesson 29.
# Source country facts (Lithuania, read 2026-12-26): the "esveikata" app user guide v1.1 (esveikata.lt), sections 1
# and 5. A fork rewrites the places under country: for its own health app.
# The screens after sign-in were never seen (a real person is needed), so the drawings are general.
id: 133-e-prescriptions
status: published
order: 373
group: services
reviewed: 2026-12-26
unverified: "The words come from the health app's user guide; nobody saw the screens after sign-in"
countryChecked: [short 1, short 2, short 3, step 1 tip, step 2 tip, step 3 tip, step 4 tip]
translatedFrom: {lang: lt, source: "32e6e91a8905", practice: "001c0a1d4db1"}
title: See your e-prescriptions
summary: Which prescriptions are still valid, and until when? The health app shows it once you sign in.
minutes: 4
recipe: how-to
level: confident
teaches: [e-prescriptions]
uses: [confirm-on-phone]
platforms: [android, iphone]
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  short 1: the name of the country's health app
  short 2: how people sign in to the country's health app
  short 3: what the prescriptions section is called in the app
  step 1 tip: what to show at the pharmacy so they find the prescription
  step 2 tip: the country's health app and its ways to sign in
  step 3 tip: what the prescriptions section is called in the app
  step 4 tip: what the app calls the button that shows all prescriptions, and its filters
short:
  - Install your country’s official health app.
  - Sign in the way you sign in to your bank.
  - On the home screen, press the prescriptions section.
  - The section shows each medicine’s active ingredient and how long the prescription is valid.
steps:
  - title: The prescription is in the system, not on paper
    kind: read
    text: |
      Your doctor writes the prescription into the system. The pharmacy finds it there, and you see yours in the app.
    compare:
      - text: Bring a paper slip to the pharmacy
        why: Not needed. The prescription is already in the system.
        good: false
      - text: Check in the app what is still valid
        why: Good. Before you go, you know whether the prescription is still valid.
        good: true
    tip: At the pharmacy, show your ID card or passport. The pharmacist finds the prescription.
  - title: Sign in
    kind: do
    away: true
    sensitive: true
    text: Open the health app and choose to sign in with your phone (1). Check the code (2) and confirm.
    image:
      src: media/shared/services/login-choose.svg
      alt: 'Two pages. On the left, three ways to sign in; the middle one, with a phone, is outlined and marked 1. On the right, the code 4827 is outlined, marked 2.'
    tip: Find your country’s official health app in Google Play or the App Store (lesson 34). You sign in the same way as to your bank (lesson 29). The first time, accept the rules and make up a PIN, if the app asks.
  - title: Find your prescriptions
    kind: do
    away: true
    sensitive: true
    text: On the home screen, press the prescriptions section (1). It opens.
    image:
      src: media/shared/health/rx-home.svg
      alt: 'A health app’s home screen on a phone: a list of sections. 1: the prescriptions line is outlined.'
    tip: It may be called “Prescriptions” or “E-prescriptions”.
  - title: See what is valid
    kind: do
    away: true
    sensitive: true
    text: The section shows your newest valid prescriptions. Each one shows the medicine’s active ingredient and until when it is valid (1). The button at the bottom shows them all (2).
    image:
      src: media/shared/health/rx-list.svg
      alt: 'The prescriptions section opened on a phone, with three prescriptions; the first one is shown again, enlarged, beside the phone. 1: in it, the line with a calendar sign is outlined. 2: on the phone, at the bottom, a button is outlined.'
    tip: On the page with all of them, you can choose which ones to see – valid, bought or other. The active ingredient is printed on the medicine’s box too.
---
A prescription runs out and you still need the medicine? Ask your doctor. Never tell anyone your sign-in codes, even if they call “from the health system”.
