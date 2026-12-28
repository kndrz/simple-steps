---
# Life lesson: measure a straight-line distance in Google Maps (a walk, a fence, a pipe). Not learner text.
# Translated from the Lithuanian lesson. Why: how many kilometres round the lake, how many metres of fence or cable;
#   people guess by eye or pace it out, and the map shows the distance in a minute.
# Facts (read 2026-12-28): Google Maps Help "Measure distance between points"
#   (https://support.google.com/maps/answer/1628031). Android: touch and hold anywhere on the map that isn't a place's
#   name or icon, and a red pin appears; Measure distance; move the map so the black circle is on the next point;
#   at the bottom right, Add point; the total distance at the bottom (km); Undo removes the last point; when done,
#   the back arrow at the top left. The Lithuanian page's iPhone tab shows English words, so the iPhone app's
#   Lithuanian words are a guess (unverified). Computer: right-click the starting point, Measure distance, click
#   more points, the distance at the bottom, a click on a point removes it, Close in the card at the bottom.
# Pictures: new wordless drawings in media/shared/measure/ (on a phone, the pin and the card; the black circle and
#   the key; on a computer, the menu; the line and the distance).
# Next door: 39 (find the way), 294 (several stops), 163 (a map without internet).
id: 367-measure-distance
status: published
unverified: "Nobody has seen the iPhone app's keys (Measure distance, Add point, Undo) in Lithuanian"
order: 636
group: life
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "07a5944f0e07", practice: "7b0a92a6fad9"}
title: How far is it? Measure the distance on the map
summary: How many kilometres round the lake, how many metres of fence? Google Maps measures the distance between several points; no tape measure and no guessing.
minutes: 3
recipe: how-to
level: everyday
teaches: [measure-distance]
skills: {measure-distance: Measure a distance in Google Maps}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - On a phone, hold your finger on an empty spot on the map and press **Measure distance**.
  - Move the map to the next point and press **Add point**.
  - On a computer, right-click the start, choose **Measure distance** and click the other points.
  - The whole distance is shown at the bottom.
steps:
  - title: Guess or measure?
    kind: read
    text: You want to know how many kilometres it is round the lake, or how many metres of fence you need. How do you find out?
    compare:
      - text: Guess by eye
        why: It's easy to get wrong, and you'll buy too little fence.
        good: false
      - text: Measure it on the map
        why: Good. The map shows the distance in kilometres or metres.
        good: true
  - title: Mark the start
    kind: do
    only: [android, iphone]
    away: true
    text: Open Google Maps. Hold your finger on an empty spot (1) until a red pin appears. In the card at the bottom, press **Measure distance** (2).
    image:
      src: media/shared/measure/phone-start.svg
      alt: 'Two phones with a map. 1: the red pin, outlined. 2: in the card that appears at the bottom, the line with a ruler, outlined.'
      marked: [Measure distance]
    tip: No app? On an iPhone, install Google Maps from the App Store.
  - title: Add the next point
    kind: do
    only: [android, iphone]
    away: true
    text: Move the map so the black circle (1) sits on the next point. Press **Add point** (2). The whole distance is shown at the bottom (3).
    image:
      src: media/shared/measure/phone-add.svg
      alt: 'A phone with a map. 1: at the end of the line, the black circle, outlined. 2: at the bottom right, the blue key, outlined. 3: at the bottom left, the distance, outlined.'
      marked: [Add point]
    tip: A point in the wrong place? Press **Undo**, and the last point disappears.
  - title: Mark the start
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://www.google.com/maps, name: Google Maps}
    text: |
      Google Maps opens in a new tab.
    there: There, right-click the start (1), then **Measure distance** (2).
    image:
      src: media/shared/measure/computer-start.svg
      alt: 'A browser window with a map. 1: a point on the map, outlined. 2: in the menu that opens next to it, the bottom line, outlined.'
      marked: [Measure distance]
  - title: Add the next point
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Click the next point (1), and a line appears. Add several this way. The whole distance is shown at the bottom (2).
    image:
      src: media/shared/measure/computer-line.svg
      alt: 'A browser window with a map. A line joins three points; 1: the last one, outlined. 2: in the card at the bottom, the distance, outlined.'
    tip: A point in the wrong place? Click it, and it disappears. When you're done, click **Close** in the card at the bottom.
---
It measures in straight lines. How long the way by road or path takes: the lesson [“Find your way with your phone”](lesson:39-find-way).
