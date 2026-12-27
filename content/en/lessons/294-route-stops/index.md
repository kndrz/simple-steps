---
# Everyday lesson: several places in one Google Maps route. Not learner text.
# This is the general version every fork starts from: it names no country and no person.
# Why: a tradesperson visits three clients in a morning, someone else stops at the pharmacy and the shop on the way
# home; one route in the right order instead of three searches. Lessons 39 (the way to one place) and 281 are next door.
# Facts (read 2026-12-27, https://support.google.com/maps/answer/144339, the Android, iPhone and computer tabs,
# section "Add multiple destinations"):
# - Phone: "Search for your destination or tap it on the map", "At the bottom left, tap Directions", "At the top
#   right, tap More" › "Edit stops", "When you're finished, tap Done"; to reorder, touch and hold, then drag.
# - Computer: "Click Directions", "Click Add destination" under the destinations you entered, "To get directions,
#   click on the route".
# - "You can add up to 9 stops, which includes the final destination"; every travel mode except public transport and
#   flights.
# - Help gives no names for the row with a plus and the two short lines: the lesson shows where they are in the drawing.
# Translating: take Google's words in your language from the same help page (choose your language at the bottom).
# Pictures: wordless drawings (media/shared/stops/): a route through several places; on a phone, the place card and
# directions, the menu and the list with a plus, dragging and the key; on a computer, the card, the boxes, the routes.
id: 294-route-stops
status: published
order: 563
group: life
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "d2aa123867d3", practice: "fda246dd9875"}
unverified: "The steps come from Google Maps' help page; nobody has seen the row with a plus or the two short lines on a real screen"
title: Several places in one trip? Put them in one route
summary: Three clients in a morning, or the pharmacy, the shop and your mum on the way home? The map takes you through every place in turn.
minutes: 3
recipe: how-to
level: everyday
teaches: [route-stops]
uses: [type-text, find-way]
skills: {route-stops: Put several places in one route}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - In Google Maps, find the first place and press **Directions**.
  - On a phone, press the three dots at the top right, then **Edit stops**, and add the other places.
  - On a computer, click **Add destination**.
  - Put the places in order. Up to nine places fit in one route.
steps:
  - title: One route instead of three
    kind: read
    text: Instead of searching for each place on its own, put them all in one route. The map shows the whole way and how long it takes. It works by car, on foot and by bike, but not by public transport.
    image:
      src: media/shared/stops/idea.svg
      alt: 'A map where one line joins a blue dot and three red pins: the way through several places in turn.'
  - title: Find the first place
    kind: do
    only: [android, iphone]
    away: true
    text: Open Google Maps and find the first place. Press **Directions** (1), then the three dots at the top right (2).
    image:
      src: media/shared/stops/directions-phone.svg
      alt: 'Two phones. 1: in the place card, the blue key, outlined. 2: on the next screen, above two boxes, the three dots at the top right, outlined.'
      marked: [Directions]
    tip: No app? On an iPhone, install Google Maps from the App Store.
  - title: Add another place
    kind: do
    only: [android, iphone]
    away: true
    text: Press **Edit stops** (1). Then press the row with a plus (2) and type the next place.
    image:
      src: media/shared/stops/stops-phone.svg
      alt: 'Two phones. 1: the first line of the menu, outlined. 2: in the list of places, under two places, the row with a plus, outlined.'
      marked: [Edit stops]
    tip: Add as many places as you need this way. Up to nine fit in all.
  - title: Put them in order
    kind: do
    only: [android, iphone]
    away: true
    text: Hold your finger on the two short lines next to a place (1) and drag it up or down. When you're done, press **Done** (2).
    image:
      src: media/shared/stops/order-phone.svg
      alt: 'A phone with a list of four places. 1: the two short lines next to the third place, outlined, with an arrow pointing up. 2: the blue key at the bottom, outlined.'
      marked: [Done]
  - title: Find the first place
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://www.google.com/maps, name: Google Maps}
    text: |
      Google Maps opens in a new tab.
    there: There, type the first place and in its card click **Directions** (1).
    image:
      src: media/shared/stops/directions-computer.svg
      alt: 'A browser window with a map and a pin. On the left, the place card; 1: the blue key in it, outlined.'
      marked: [Directions]
  - title: Add another place
    kind: do
    only: [windows, mac, chromebook]
    text: Under the two boxes, click **Add destination** (1) and type the next place (2). Add every place this way.
    image:
      src: media/shared/stops/add-computer.svg
      alt: 'A browser window. On the left, two boxes; 1: the row with a plus under them, outlined. 2: a new empty box, outlined.'
      marked: [Add destination]
  - title: Put them in order and pick the route
    kind: do
    only: [windows, mac, chromebook]
    text: Drag a place up or down with the mouse (1) until they are in order. Then click the route (2) to see the whole way.
    image:
      src: media/shared/stops/route-computer.svg
      alt: 'A browser window. On the left, four boxes; 1: the third one, outlined, with an arrow pointing up. 2: the route box under them, outlined; on the map, a line through every place.'
---
On a phone, press **Start** and the map guides you from one place to the next. Lesson [Find your way with your phone](lesson:39-find-way) shows how guidance works.

Before you set off, check that every place is open at that time: [Check opening hours before you go](lesson:117-opening-hours).
