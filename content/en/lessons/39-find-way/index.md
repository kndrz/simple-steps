---
# Facts checked 2026-12-24:
# - Android, Google Maps (https://support.google.com/maps/answer/144339?hl=en&co=GENIE.Platform%3DAndroid): "Search for
#   your destination or tap it on the map", "At the bottom left, tap Directions", choose a travel mode (Driving,
#   Transit, Walking …); the starting point is your location. Navigation
#   (https://support.google.com/maps/answer/3273406?co=GENIE.Platform%3DAndroid): tap Start; to stop, Close.
# - iPhone, Maps (https://support.apple.com/guide/iphone/get-driving-directions-ipha84a94043/ios): "Enter an address
#   in the search field", "Tap the directions button, then tap Go or Steps for the route you want". The directions
#   button shows the way of travelling and the travel time, so step 3 teaches its look, not a word.
# - Both apps: search, directions, the way of travelling, start.
# The app screens are wordless drawings shared by every language (media/shared/maps/).
# Translating: Directions and Start are the maps apps' own labels: copy them from the app in your language
#   (docs/ui-labels.md), don't translate them. Write distances the way your maps app says them (100 m or 300 ft).
id: 39-find-way
status: published
translatedFrom: {lang: lt, source: "cb8b4163bfd6", practice: "420fd239a68f"}
order: 155
group: life
reviewed: 2026-12-24
unverified: "the button words and drawings follow Google's and Apple's help pages (read 2026-12-24), not a real screen. Still to see: the iPhone's start button by the route and how to end a route, Android's Directions, Start and Close, and the row of ways to travel"
title: Find your way with your phone
summary: Your phone shows the way on foot, by car or by bus. The maps app already on it is all you need.
minutes: 5
recipe: how-to
level: everyday
teaches: [find-way]
uses: [type-text]
platforms: [android, iphone]
short:
  - Open the Maps app and type where you want to go in the search.
  - "Press the directions button and choose how you travel: by car, by bus or on foot."
  - Press **Start** and follow the directions. On an iPhone, it is the green button.
  - The first time, try it with a place you know.
steps:
  - title: This is how your phone shows the way
    kind: read
    text: |
      The blue dot (1) is you, and the pin (2) is where you are going. The bar at the top (3) says what to do now: “In 100 m, turn left”.
    image:
      src: media/shared/maps/route.svg
      alt: 'A map on a phone with a blue route line across it. 1: a blue dot at the start of the route. 2: a red pin at its end. 3: a green bar with a turn arrow.'
  - title: Find the place
    kind: do
    only: [android]
    away: true
    text: |
      Open Maps. In the search box at the top, type a place you know and choose it in the list.

      Your phone asks for permission to use your location? Allow it while you use the app: then it knows where you are.
    image:
      src: media/shared/maps/search-android.svg
      alt: 'A map on an Android phone. The search box at the top is circled.'
    tip: Can't find the app? Look for Maps in the list of all apps or in the Google folder.
  - title: Find the place
    kind: do
    only: [iphone]
    away: true
    text: |
      Open Maps. In the search box at the bottom, type a place you know and choose it in the list.

      Your phone asks for permission to use your location? Allow it while you use the app: then it knows where you are.
    image:
      src: media/shared/maps/search-iphone.svg
      alt: 'A map on an iPhone. The search box at the bottom is circled.'
    tip: Can't find the app? Swipe down on the Home Screen and type Maps.
  - title: Choose how you travel
    kind: do
    only: [android]
    away: true
    text: |
      Press **Directions** (1), the blue button with an arrow. At the top, choose how you travel (2).
    image:
      src: media/shared/maps/directions-android.svg
      alt: 'Two Android phones. 1: on the place card, the blue button with an arrow in a diamond is circled. 2: on the route screen, the row with a car, a bus, a walking person and a bike is enlarged and circled.'
      marked: [Directions]
    tip: The time and the distance are at the bottom. They change when you choose another way.
  - title: Choose how you travel
    kind: do
    only: [iphone]
    away: true
    text: |
      Press the blue button with a car (1). On the card, above the routes, choose how you travel (2).
    image:
      src: media/shared/maps/directions-iphone.svg
      alt: 'Two iPhones. 1: on the place card, the blue button with a car is circled. 2: on the route card, the row with a car, a walking person, a bus and a bike is enlarged and circled.'
    tip: The time and the distance are shown by each route. They change when you choose another way.
  - title: Start and check
    kind: do
    only: [android]
    away: true
    text: |
      Press **Start** (1). The bar at the top shows the first direction. Is it right? Then, on the navigation screen, press ✕ at the bottom left (2) and come back here.
    image:
      src: media/shared/maps/start-android.svg
      alt: 'Two Android phones. 1: on the route screen, the blue button with an arrow at the bottom is circled. 2: on the navigation screen, the ✕ button at the bottom left is enlarged and circled.'
      marked: [Start]
    tip: Went the wrong way? The app finds a new way by itself.
  - title: Start and check
    kind: do
    only: [iphone]
    away: true
    text: |
      By the route, press the green button. The bar at the top shows the first direction. Is it right? Then press the card at the bottom, end the route and come back here.
    image:
      src: media/shared/maps/start-iphone.svg
      alt: 'Routes on an iPhone. The green button with an arrow by the first route is enlarged beside the phone and circled.'
    tip: Went the wrong way? The app finds a new way by itself.
---
You find a new place the same way: the doctor's, a friend's home or the station.
