---
# This is the general version every fork starts from: it names no clinic, no booking site and no country. The
# source language's lesson opens its country's own booking site for doctors' visits, read live on a phone,
# signed out, on 2026-12-24: a search form (area, clinic, kind of doctor, a search button), under it a list of
# free visits that is wider than a phone's screen (one line for each clinic, with its earliest time and the
# number of free times), then a calendar with the first free day chosen and the times of that day, each with
# its own button at the end of its line; booking asks to sign in. Nobody signed in and nothing was booked.
# Translating: step 2's Open key is the place for your country's or your clinic's booking page (country: step 2
# open). Give it its own name (name:), say that name in step 2's text, write the buttons' real words in bold,
# and add its cookie window to meta.cookieWindows if it shows one. Keep name: short, about twelve letters (the
# word of the page's logo will do): with a longer one the line about the tab takes four rows on the smallest phone. Steps 3 and 4 say how the page's list and
# its calendar work: read your page on a phone first, and rewrite them if it works another way.
# The pictures are general drawings without words (media/shared/services/doctor-*.svg).
id: 32-book-doctor
status: published
countryChecked: [short 1, short 5, step 2 open, step 3 tip, step 4 tip]
translatedFrom: {lang: lt, source: "84a95780cb7f", practice: "b16db3f009ab"}
order: 250
group: services
reviewed: 2026-12-24
title: Book a doctor's visit online
summary: Find a free time with a doctor in a few minutes, without phoning the clinic.
minutes: 5
recipe: how-to
level: confident
teaches: [book-doctor]
uses: [confirm-on-phone]
platforms: [android, iphone]
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 tip: 'which family doctor people go to, and where the list says whether a referral is needed'
  step 4 tip: how people sign in to the booking page, and where it lists a booked visit
short:
  - 'Press **Open google.com**, search for your clinic and open its page for booking a visit.'
  - Choose your area and the kind of doctor, then press the search button.
  - The list may be wider than the screen. Slide it to the left to see the times.
  - Choose a day and a time, press the button that books it, and sign in.
  - Later you find the visit on the same page, in the list of your visits.
open: https://www.google.com
explain:
  diagram: flow
  parts:
    - {show: you, look: blue}
    - {show: calendar, look: amber}
    - {show: building, mark: tick}
  alt: 'From left to right: you, a yellow calendar, and a building with a green tick.'
  lines:
    - It is the same front desk, only online and with no queue.
    - You say where you live and which doctor you need. It shows you the free times.
    - You choose the time yourself, even late in the evening.
steps:
  - title: See what the search shows
    kind: read
    text: The search will show lines like these. You need a family doctor and you have no referral. Which one fits?
    compare:
      - text: Family doctor. No referral needed. Earliest time, tomorrow at 07:00.
        why: The right doctor, no referral needed, and the time is tomorrow.
        good: true
      - text: Family doctor. No referral needed. Earliest time, in three weeks.
        why: The right doctor, but a long wait. Look at the other lines first.
        good: false
      - text: Heart doctor. Referral needed. Earliest time, tomorrow at 09:00.
        why: Another kind of doctor. And this visit needs a referral, which you do not have.
        good: false
  - title: Find the free times
    kind: do
    open: {url: https://www.google.com, name: Google}
    text: In the Google tab, search for your clinic and open its booking page. Often you do not need to sign in yet.
    there: There, choose your area (1) and the kind of doctor (2), then press the search button (3).
    image:
      src: media/shared/services/doctor-search.svg
      alt: 'A booking page on a phone, its search form enlarged on the right. 1 is the first box. 2 is the fourth box, with letters typed and an offered line under it. 3 is the button with a magnifying glass.'
    tip: The list of areas is long, so type the first letters of yours. No free time, or it is far off? Search in the area next to yours.
  - title: Look through the list
    kind: do
    # The tab now shows the clinic's booking page, not Google: the way-back lines say so.
    inTab: booking page
    text: Wait for the list and slide it to the left (1). You see the earliest time (2). At the end of your clinic's line, press the blue number (3).
    image:
      src: media/shared/services/doctor-list.svg
      alt: 'A phone: 1 is a finger sliding the list of clinics to the left. On the right, the list after that, enlarged: 2 is the day and time in the first line, 12-17 07:00, 3 the blue number 12 at its end.'
    tip: Choose your family doctor at your own clinic. The list also says whether a visit needs a referral. An empty list? Phone the front desk.
  - title: Need a visit? Book it
    kind: do
    text: The calendar shows the first free day (1). Slide the list of times to the left (2). In the line of your time, press the button that books it (3).
    image:
      src: media/shared/services/doctor-time.svg
      alt: 'A phone: 1 is the chosen day in the calendar, 2 a finger sliding the list of times to the left. On the right, the list after that, enlarged: 3 is the dark button at the end of the second line.'
    tip: No visit needed yet? Do not book, just come back here. To book, you sign in, often through your bank, and give your phone number. The page lists your visits, and you can cancel one there.
---
In this lesson you look for a time with a family doctor. Any other doctor is found the same way.

The pictures are general drawings without words. A real page looks a little different, but the order is the same.
