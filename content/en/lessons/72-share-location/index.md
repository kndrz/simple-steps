---
# Device lesson: showing where you are to someone close. Not learner text.
# Why: a common ask is "show me where you are" (a walk, a hospital trip, meeting up).
# Facts (2026-12-25):
# - Android, Google Maps: profile picture or initial › Location sharing › New share › how long › the person ›
#   Share; stop: Location sharing › the person › Stop (https://support.google.com/maps/answer/15437054).
# - iPhone, Find My: People › the plus › Share My Location, the person, Send, how long (one hour, until the end of
#   the day, indefinitely); stop: People › the person › Stop Sharing My Location; the person is not told
#   (https://support.apple.com/105104).
# The steps show signs and places rather than words, and unverified: says no one saw them on a real phone.
# Pictures: drawings without words, shared by every language (media/shared/basics/loc-*.svg).
id: 72-share-location
status: published
translatedFrom: {lang: lt, source: "d0b08f8ed17f", practice: "5f36cfe869df"}
order: 301
group: device
reviewed: 2026-12-25
unverified: "The flow comes from Google's and Apple's English help pages; no one has seen the words or where the buttons sit on a real phone"
title: Show someone close where you are
summary: Going for a walk or to hospital? Your phone shows someone close where you are on a map, for as long as you choose.
minutes: 4
recipe: how-to
level: everyday
teaches: [share-location]
skills: {share-location: Show someone close where you are}
uses: [find-way]
platforms: [android, iphone]
short:
  - On an Android phone, open Google Maps; on an iPhone, Find My.
  - Start sharing your location and choose someone close.
  - Choose how long to show it, such as an hour.
  - Show your location only to people you trust. Done? Stop it.
steps:
  - title: Start sharing your location
    kind: do
    only: [android]
    away: true
    text: Open Google Maps. At the top right, press your round picture or initial (1). Then press the line with a location pin (2) and the key for a new share.
    image:
      src: media/shared/basics/loc-open-android.svg
      alt: 'Two Android phones. 1, at the top right of the map, a round picture, outlined. 2, in the list that opens, the line with a location pin, outlined.'
    tip: Look for the words “Location sharing” and “New share”.
  - title: Start sharing your location
    kind: do
    only: [iphone]
    away: true
    text: Open the Find My app, a green circle with a dot. At the bottom left, press the people tab (1). Press the plus and the line with a location pin (2). Type the person's name and send it.
    image:
      src: media/shared/basics/loc-open-iphone.svg
      alt: 'Two iPhones. 1, at the bottom left, the first tab, outlined. 2, after the plus, the line with a location pin, outlined.'
    tip: You find Find My on the Home Screen or with search.
  - title: Choose how long
    kind: do
    away: true
    text: The phone asks how long to show your location. Choose, for example, an hour (1). Then press the blue key (2).
    image:
      src: media/shared/basics/loc-time.svg
      alt: 'A phone with choices. 1, the first choice, with a clock, outlined. 2, at the bottom, a blue key, outlined.'
    tip: Pick the shortest time that's enough. On an Android phone, choose the person before the blue key.
  - title: Stop when you no longer need it
    kind: do
    away: true
    text: Open the same place where you started and press the person. At the bottom, press the stop key (1). Someone in the list you didn't expect? Press them and stop that too.
    image:
      src: media/shared/basics/loc-stop.svg
      alt: A person's page on a phone. 1, at the bottom, the stop key, outlined.
    warning: Show your location only to people you trust. A stranger asks where you are? Say no.
---
The person sees your location only for as long as you allow.
