---
# Safety lesson: after ordering a ride in an app, check the plate and the driver before you get in. Not learner text.
# Translated from the Lithuanian lesson. Why: at a station or an airport several cars wait, and sometimes a driver
# offers a ride himself; the app shows which car came for you, so that's the only one to get into.
# Facts (read 2026-12-27): Uber's rider safety tips (uber.com/info/rider-safety-tips): wait inside until the app
# shows the driver has arrived; match the licence plate, the car's make and model and the driver's photo with the
# app; ask "Who are you here to pick up?"; sit in the back; share the trip. Bolt's safety page says the same. The
# app screen is made up and wordless; the lesson names no app's keys.
# Next door: 65 (a bus or train ticket), 72 (show someone close where you are).
# Pictures: wordless drawings (media/shared/ridecheck/): the app with the plate and the driver; the car's plate and
# the phone.
id: 333-ride-check
status: published
order: 602
group: life
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "9fdb2441a4ba", practice: "dba27613ee6d"}
title: Ordered a ride in an app? Check the plate first
summary: Several cars wait at the station, and one driver offers you a ride? The app shows which car is yours; get into that one only.
minutes: 2
recipe: stay-safe
level: everyday
teaches: [ride-check]
skills: {ride-check: Check the car you ordered before you get in}
platforms: [android, iphone]
short:
  - In the app, look at the car's plate, its make and the driver's name.
  - Compare the plate on the car with the plate in the app; only then get in.
  - 'Ask: “Who are you picking up?” The driver should say your name.'
  - The plate doesn't match? Don't get in; it isn't your car.
steps:
  - title: Which car is yours?
    kind: read
    text: 'Several cars wait at the station, and one driver waves: “Taxi?” Your car is the one the app shows.'
    compare:
      - text: Go with the driver who offered
        why: That isn't your booking. The app won't see the trip or the price.
        good: false
      - text: Compare the plate with the app
        why: Good. You get into the very car you ordered.
        good: true
  - title: Look in the app
    kind: do
    away: true
    text: Open your booking in the app. It shows the car's plate (1), its make and the driver's name with a photo (2).
    image:
      src: media/shared/ridecheck/app.svg
      alt: 'A phone with a map and a car sign. At the bottom, a card. 1: a big plate number is marked. 2: the driver''s photo and name are marked.'
  - title: Compare and ask
    kind: do
    away: true
    text: Compare the plate on the car (1) with the plate in the app (2). Ask “Who are you picking up?”; the driver should say your name.
    image:
      src: media/shared/ridecheck/plate.svg
      alt: 'On the left, the back of a car; 1: its plate is marked. On the right, a phone; 2: the same plate is marked.'
    tip: It's better to sit in the back.
---
The plate doesn't match? Don't get in; it isn't your car. Cold or raining outside? Wait inside until the app shows the car has arrived.

In many apps you can share the trip with someone close, so they see where you are. To show someone close where you are, see [“Show someone close where you are”](lesson:72-share-location).
