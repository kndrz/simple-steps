---
# Device lesson: another city's time in the Clock app (World Clock). Not learner text.
# Why: a son in Dublin, a daughter in Oslo, a colleague in Chicago: a call at the wrong hour wakes people or misses
# them. The phone's clock shows any city's time next to yours, with nothing to install and nothing to sign in to.
# Next door: lesson 45 (alarm) and lesson 95 (timer), the same app and the same words for its tabs; lesson 35 (video
# call), lesson 62 (calendar).
# Facts (read 2026-12-27):
# - Android (Clock by Google, https://support.google.com/clock/answer/2841106, the section on clocks for other
#   cities): open the Clock app, tap World Clock, tap Add at the bottom, type a city's name in the search bar, then
#   tap the city; to delete a city, swipe it left or right. On the screen Add is a key with a plus, so the text says
#   **+** (as lesson 45 does). The tab has been called "World Clock" since August 2025
#   (https://9to5google.com/2025/08/27/google-clock-material-3-expressive-redesign/); an older app calls it "Clock"
#   (AOSP DeskClock, menu_clock) and adds cities with a globe key (step 2 tip).
# - The hours between a city and you: the strings world_time_ahead, world_time_behind and world_hours_tomorrow of
#   AOSP DeskClock (read in its Lithuanian file,
#   https://android.googlesource.com/platform/packages/apps/DeskClock/+/refs/heads/main/res/values-lt/strings.xml).
#   iPhone: "the World Clock will also tell you how many hours behind or ahead that location is"
#   (https://www.imore.com/how-use-world-clock-iphone-and-ipad, 2022-03-23). The makers' help pages do not mention
#   it, so the text quotes none of its words and only says what it means (step 4); it is listed under unverified:.
# - Samsung (https://www.samsung.com/us/support/answer/ANS10002547/, 2026-04-15): "Open the Clock app, tap the World
#   clock tab, and then tap Add city (the plus sign)", "use the Search function to locate a specific city", "When you
#   find your desired city, tap Add"; "To remove a city, touch and hold it, and tap Delete".
# - iPhone (https://support.apple.com/en-gb/guide/iphone/iph1ac0b4af/ios, "See the time worldwide in Clock on
#   iPhone", iOS 27): "Tap World Clock", "Add a city: Tap [the Add button], then choose a city"; the picture's
#   description:
#   "The Add button near the upper-right corner lets you add more clocks", "World Clock, Alarm, Stopwatch, and Timers
#   buttons are along the bottom"; "Delete a city: Swipe left on the city, then tap" the Trash button.
# - The cities (Dublin, Oslo, Chicago) are only examples in the summary; no time difference is tied to them, so the
#   examples hold in any country. The times in the pictures and the test (20:00 and 18:00, 9:00 and 1:00) are made up.
# Translating: take World Clock and Add in your language from the same help pages (?hl=<code> for Google,
# support.apple.com/<code>/guide/iphone/iph1ac0b4af/ios for Apple, samsung.com/<country>/support for Samsung). Keep
# the times of the test as they are: the picture shows 9:00 and 1:00.
# All pictures are wordless drawings shared by every language (media/shared/worldclock/): Android, the bottom bar
# enlarged with the globe tab outlined, then the key with a plus at the bottom; iPhone, the bottom bar enlarged with
# the first tab outlined, then the plus at the top right; for each phone, the search box with a few letters and the
# first line of the cities found; the list of cities with one city enlarged, its time and the hours between outlined;
# for the test, a clock at 9:00 and a city where it is 1:00 (no marks). The only numbers are times and differences.
id: 234-world-clock
status: published
order: 503
group: device
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "e9c034bbacf0", practice: "10b281a288ca"}
unverified: "The words World Clock and Add come from the help pages (2026-12-27), Samsung's from its English page only; nobody has seen them, or how the hours between a city and you are shown, on a real phone in this language"
title: Add another city to your phone's clock
summary: A son in Dublin, a daughter in Oslo, a colleague in Chicago? Your phone's clock shows what time it is there, so your call wakes nobody.
minutes: 3
recipe: how-to
level: start
teaches: [world-clock]
uses: [type-text]
skills: {world-clock: See another city's time on the phone}
platforms: [android, iphone]
short:
  - Open the **Clock** app and press **World Clock**.
  - Press **+**, type the city's name and press the city in the list.
  - The city stays in the list, so you can see what time it is there whenever you like.
  - Can't find the city? Look for a bigger city nearby. The time there is the same.
steps:
  - title: Why it helps
    kind: read
    text: Do family or colleagues live in another country? Call at the wrong hour and you wake them or miss them. Your phone's clock shows the time in other cities too.
    compare:
      - text: Counting the hours in your head
        why: It is easy to be an hour or two out, and then the call wakes someone.
        good: false
      - text: A glance at the phone's clock
        why: The city's time is already there. Nothing to count.
        good: true
  - title: Open the world clock
    kind: do
    only: [android]
    away: true
    text: Open the “Clock” app. Press the **World Clock** tab (1), then **+** at the bottom (2). On a Samsung, **+** is at the top.
    image:
      src: media/shared/worldclock/open-android.svg
      alt: 'Two Android phones. 1: the bottom bar enlarged, its second tab, with a globe, outlined. 2: on the next screen, a big clock showing 20:00 and the key with a plus at the bottom, outlined.'
      marked: [World Clock, +]
    tip: Can't find the app? On the home screen, swipe up and type “Clock”. On an older phone the tab is called “Clock”, and you add a city with the globe key.
  - title: Open the world clock
    kind: do
    only: [iphone]
    away: true
    text: Open the “Clock” app. At the bottom, press **World Clock** (1), then **+** at the top right (2).
    image:
      src: media/shared/worldclock/open-iphone.svg
      alt: 'Two iPhones. 1: the bottom bar enlarged, its first tab, with a globe, outlined. 2: on the next screen, a list of cities and the plus at the top right, outlined.'
      marked: [World Clock, +]
    tip: Can't find the app? On the Home Screen, swipe down and type “Clock”.
  - title: Find the city
    kind: do
    only: [android]
    away: true
    text: Type the first few letters of the city's name (1). Press the city in the list (2). On a Samsung, then press “Add”.
    image:
      src: media/shared/worldclock/find-android.svg
      alt: 'An Android phone with its keyboard. 1: the search box at the top, with a few letters typed, outlined. 2: the first line of the cities found, outlined.'
    tip: Can't find the city? Look for a bigger city nearby. The time there is the same.
  - title: Find the city
    kind: do
    only: [iphone]
    away: true
    text: Type the first few letters of the city's name (1). Press the city in the list (2).
    image:
      src: media/shared/worldclock/find-iphone.svg
      alt: 'An iPhone with its keyboard. 1: the search box, with a few letters typed, outlined. 2: the first line of the cities found, outlined.'
    tip: Can't find the city? Look for a bigger city nearby. The time there is the same.
  - title: See what time it is there
    kind: do
    away: true
    text: The city is now in the list. The big digits show what time it is there (1). The small print says how many hours later or earlier that is than your time (2).
    image:
      src: media/shared/worldclock/read.svg
      alt: 'A phone with a list of cities, your own time, 20:00, at the top. The first city is enlarged. 1: its time, 18:00, outlined. 2: under its name, the difference, −2, outlined.'
    tip: Don't need the city any more? Swipe it to the left. If a trash can appears, press it.
---
Before you call, glance at the clock. Night there? Send a message instead: they will answer when they get up.
