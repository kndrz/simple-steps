---
# Lesson: turn off YouTube's autoplay on a phone and on a computer. Not learner text.
# Translated from the Lithuanian lesson. Why: when a video ends, YouTube starts the next one by itself. The phone
#   keeps playing when you've stopped watching: it uses mobile data and the battery, and a child watches one video
#   after another. Next door: 325 (restricted mode), 188 (a video step by step), 136 (subtitles).
# Facts (YouTube Help "Autoplay videos", https://support.google.com/youtube/answer/6327615, read 2026-12-28): on a
#   phone, the autoplay switch is at the top of the player; on a computer, at the bottom of the player; settings can
#   differ between devices (on in the app, off on a computer); when autoplay is on, **Cancel** at the end of a video
#   stops the next one; it starts off for users aged 13 to 17. The help describes the app's settings route in a
#   confusing way (through the search sign), so the lesson teaches the switch in the player.
# How the switch looks (on: a play sign on the right; off: two bars on the left) nobody has seen on a real screen:
#   unverified.
# Pictures: wordless drawings (media/shared/autoplay/); the search is lesson 188's (howtovideo/search.svg), with its alt.
id: 414-youtube-autoplay
status: published
unverified: "Nobody has seen the switch on a real screen: its place comes from YouTube Help, its look is drawn from the description"
order: 683
group: life
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "64a1b69b46bd", practice: "ba0dc13cde90"}
title: YouTube starts the next video by itself? Turn autoplay off
summary: When a video ends, YouTube starts another, then one more. One switch stops it.
minutes: 2
recipe: how-to
level: everyday
teaches: [autoplay-off]
uses: [howto-video]
skills: {autoplay-off: Turn off autoplay for videos}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - On a phone, press the video once, then the switch at its top. It moves to the left.
  - On a computer, the switch is at the bottom right of the video.
  - With it off, a video that ends stops, and the next one doesn't start.
  - The phone and the computer each have their own switch; turn it off on both.
steps:
  - title: Why turn it off?
    kind: read
    text: You were watching a recipe, and the phone is already playing its third video. What do you do?
    compare:
      - text: I leave it; something interesting may come up
        why: Videos keep playing one after another, even when you're not watching. Data and battery get used up.
        good: false
      - text: I turn autoplay off
        why: Good. The video ends and stops.
        good: true
  - title: Open a video
    kind: do
    open: {url: https://www.youtube.com, name: YouTube}
    text: Open YouTube and any video.
    there: There, find a video (1) and open it (2).
    image:
      src: media/shared/howtovideo/search.svg
      alt: 'YouTube on a phone and in a browser (youtube.com). 1: on the phone the magnifying glass at the top is circled, on the computer the search box. 2: the first video is circled on both.'
    tip: On a phone, the video opened in the YouTube app? That's fine; the switch is in the same place there.
  - title: Turn the switch off
    kind: do
    only: [android, iphone]
    text: Press the video once, then the switch at its top (1). It moves to the left.
    image:
      src: media/shared/autoplay/phone.svg
      alt: 'A phone with a YouTube video. 1: the switch at the top of the video is circled. Enlarged on the right: the switch with a play sign, an arrow, the same switch on the left with two bars.'
    tip: Can't see the switch? The keys disappear after a few seconds; press the video once again.
  - title: Turn the switch off
    kind: do
    only: [windows, mac, chromebook]
    text: Move the mouse over the video. At the bottom right, click the switch (1). It moves to the left.
    image:
      src: media/shared/autoplay/computer.svg
      alt: 'A browser with a YouTube video. 1: the switch at the bottom right of the video is circled. Enlarged below: the switch with a play sign, an arrow, the same switch on the left with two bars.'
    tip: The video is ending, and the next one is about to start? Click **Cancel**.
---
The phone and the computer each have their own switch, so turn it off on both.

The lesson [“A child watching YouTube? Turn on Restricted Mode”](lesson:325-youtube-restricted) shows how to hide videos meant for adults.
