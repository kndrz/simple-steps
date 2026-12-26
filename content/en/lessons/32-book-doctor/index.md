---
# This is the general version every fork starts from: it names no clinic, no booking site and no country. The
# source language's lesson opens its country's own booking site for doctors' visits, read live on a phone,
# signed out, on 2026-12-24: a search form (area, clinic, kind of doctor, a search button), under it a list of
# free visits that is wider than a phone's screen (one line for each clinic, with its earliest time and the
# number of free times), then a calendar with the first free day chosen and the times of that day, each with
# its own button at the end of its line; booking asks to sign in. Nobody signed in and nothing was booked.
# A site whose country has one booking website for doctors names it in site.config.yaml (countrySites ›
# doctorBooking): then both Open keys open it (site: doctorBooking) and short 1 and step 2 say its name
# (countrySites.doctorBooking.name); without it they open a search engine and say to look for the clinic.
# Translating: step 2's Open key is the place for your country's or your clinic's booking page (country: step 2
# open). Give it its own name (name:), say that name in step 2's text, write the buttons' real words in bold,
# and add its cookie window to meta.cookieWindows if it shows one. Keep name: short, about twelve letters (the
# word of the page's logo will do): with a longer one the line about the tab takes four rows on the smallest phone. Steps 3 and 4 say how the
# page's list and its calendar work: read your page on a phone first, and rewrite them if it works another way. Step 5
# is the sign-in: its tip is the place for your page's own words.
# The pictures are general drawings without words (media/shared/services/doctor-*.svg).
id: 32-book-doctor
status: published
countryChecked: [short 1, short 5, step 2 open, step 3 tip, step 4 tip, step 5 tip]
translatedFrom: {lang: lt, source: "2d1ccdc9e362", practice: "0010feff01ef"}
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
  short 1: the country's website that books doctors' visits
  short 5: where that website lists a booked visit
  step 3 tip: 'which family doctor people go to, and where the list says whether a referral is needed'
  step 4 tip: where the booking page lists a booked visit
  step 5 tip: in what ways people sign in to the booking page
short:
  - '{{#if countrySites.doctorBooking.url}}Press **Open {{countrySites.doctorBooking.address}}**. You do not need to sign in yet.{{else}}Press **Open google.com**, search for your clinic and open its page for booking a visit.{{/if}}'
  - Choose your area and the kind of doctor, then press the search button.
  - The list may be wider than the screen. Slide it to the left to see the times.
  - Choose a day and a time, press the button that books the time, and sign in.
  - Later you find the visit on the same page, in the list of your visits.
open: {url: https://www.google.com, site: doctorBooking}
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
    text: The search will show lines like these. You need a family doctor and you have no referral. Here is the one that fits, and why.
    compare:
      - text: Family doctor at your own clinic. No referral needed. Earliest time, in three days.
        why: It is your clinic, and no referral is needed.
        good: true
      - text: Family doctor at another clinic. No referral needed. Earliest time, tomorrow at 07:00.
        why: The time is sooner, but you go to a family doctor at the clinic where you are registered.
        good: false
      - text: Heart doctor. Referral needed. Earliest time, tomorrow at 09:00.
        why: Another kind of doctor. And this visit needs a referral, which you do not have.
        good: false
  - title: Find the free times
    kind: do
    open: {url: https://www.google.com, name: Google, site: doctorBooking}
    text: '{{#if countrySites.doctorBooking.url}}On {{countrySites.doctorBooking.name}}, look for a time with a family doctor. No need to sign in yet.{{else}}Press **Open google.com**, search for your clinic and open its booking page. Often you don''t need to sign in yet.{{/if}}'
    there: There, choose your area (1) and the kind of doctor (2), then press the search button (3).
    image:
      src: media/shared/services/doctor-search.svg
      alt: 'A booking page on a phone, its search form enlarged on the right. 1 is the first box. 2 is the fourth box, with letters typed and an offered line under it. 3 is the button with a magnifying glass.'
    tip: The list of areas is long, so type the first letters of yours. Looking for a specialist, not a family doctor? You can also search in the area next to yours.
  - title: Look through the list
    kind: do
    # The tab now shows the clinic's booking page, not Google: the way-back lines say so. Short, as name: (see the top).
    inTab: clinic
    text: |
      On many pages the list is wide: slide it to the left (1). Look for the earliest time (2).

      In the line of the clinic where you are registered, open its free times (3).
    image:
      src: media/shared/services/doctor-list.svg
      alt: 'A phone: 1 is a finger sliding the list of clinics to the left. On the right, the list after that, enlarged: 2 is the day and time in the first line, 2026-12-17 07:00, 3 the blue number 12 at its end.'
    tip: The list also says whether a visit needs a referral. Not registered at a clinic yet, or the list is empty? Phone the front desk.
  - title: Need a visit? Book it
    kind: do
    text: Choose a day (1), then a time. Is the list of times wide? Slide it to the left (2). Press the button that books the time (3).
    image:
      src: media/shared/services/doctor-time.svg
      alt: 'The calendar and list of times, up close: 1 is the chosen day, 2 a finger sliding the list of times to the left. On the right, the list after that: 3 is the dark button at the end of the second line.'
    tip: No visit needed yet? Don't book it. Just come back here. The page lists your visits, and you can cancel one there.
  - title: Then you sign in
    kind: read
    sensitive: true
    text: |
      The page asks you to sign in. Many pages let you do it through your bank: choose the phone (1) and compare the code (2).

      Back on the booking page, give your phone number and confirm the visit.
    image:
      src: media/shared/services/login-choose.svg
      alt: 'Two pages. Left, three ways to sign in; the middle one, with a phone, is circled and marked 1. Right, the code 4827 is circled and marked 2.'
    tip: See how to confirm with your phone in [the lesson about logging in to your bank](lesson:29-confirm-on-phone). Some pages have other ways too, such as an identity card.
---
In this lesson you look for a time with a family doctor. Any other doctor is found the same way.

The pictures are general drawings without words. A real page looks a little different, but the order is the same.
