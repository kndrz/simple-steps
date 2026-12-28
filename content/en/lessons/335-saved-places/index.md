---
# Life lesson: save a place in Google Maps to the Want to go list. Not learner text.
# Translated from the Lithuanian lesson. Why: a friend mentions a café, a doctor's office moves, a shop for "some day";
# a week later the name is gone; a saved place stays in a list and on the map.
# Facts (read 2026-12-27): Google Maps help (7280933; Android and iPhone): find the place, tap its name or address at
# the bottom, "Save", choose a list or "New list"; on Android also "Done"; saved places are in the "You" tab, under
# "Your lists". Lists: "Favourites", "Want to go", "Travel plans" and others.
# Next door: 39 (find the way), 312 (home address; the pull request with 311 to 315).
# Pictures: wordless drawings (media/shared/savedplaces/), with map parts from lesson 281's drawings.
id: 335-saved-places
status: published
order: 604
group: life
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "81a8a912d49f", practice: "7882f9e9c92e"}
title: A place you want to visit? Save it in the map
summary: A friend mentioned a café, and a week later the name is gone? Save the place in Google Maps, and it stays in a list.
minutes: 3
recipe: how-to
level: everyday
teaches: [save-place]
uses: [find-way]
skills: {save-place: Save a place in the map}
platforms: [android, iphone]
short:
  - In Google Maps, find the place and press its name at the bottom.
  - Press **Save** and choose the **Want to go** list.
  - On an Android phone, also press **Done**.
  - Saved places are at the bottom, under **You**.
steps:
  - title: So you don't forget
    kind: read
    text: A friend told you about a good café across town. A week later you remember neither the name nor the street.
    compare:
      - text: Write the name on a note
        why: Possible, but the note gets lost, and you'll still have to look for the way.
        good: false
      - text: Save the place in the map
        why: Good. The place stays in a list, and the way is one press away.
        good: true
  - title: Find the place
    kind: do
    away: true
    text: Open Google Maps. Type the place's name in the search box (1). At the bottom, press its name (2).
    image:
      src: media/shared/savedplaces/find.svg
      alt: 'Two phones. On the left, a map; 1: the search box at the top is marked. On the right, a place card at the bottom; 2: its name is marked.'
  - title: Save it
    kind: do
    only: [android]
    away: true
    text: Press **Save** (1), choose **Want to go** (2), then **Done** (3).
    image:
      src: media/shared/savedplaces/save-android.svg
      alt: 'Two phones. On the left, a place card; 1: a key with a bookmark sign is marked. On the right, the lists; 2: the second line is marked; 3: a key at the top right is marked.'
      marked: [Save, Want to go, Done]
  - title: Save it
    kind: do
    only: [iphone]
    away: true
    text: Press **Save** (1) and choose **Want to go** (2).
    image:
      src: media/shared/savedplaces/save-iphone.svg
      alt: 'Two phones. On the left, a place card; 1: a key with a bookmark sign is marked. On the right, the lists; 2: the second line is marked.'
      marked: [Save, Want to go]
  - title: Find your saved places
    kind: do
    away: true
    text: At the bottom, press **You** (1). Under “Your lists”, open the list (2).
    image:
      src: media/shared/savedplaces/lists.svg
      alt: 'A phone with the map app. 1: a tab with a bookmark sign at the bottom is marked. 2: the second line of the lists is marked.'
      marked: [You]
---
Saved places also show on the map, as small signs. Press a place in the list, and you can find the way straight away.

To walk or drive to a saved place, see [“Find your way with your phone”](lesson:39-find-way).
