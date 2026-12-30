---
# Internet lesson: test the internet speed in Google Search and compare it with the plan. Not learner text.
# Translated from the Lithuanian lesson. Why: a video call freezes or a film stops, and people call the provider at
#   once without knowing what to say; a half-minute test gives a number and shows whether the provider or the
#   distance from the router is to blame.
# Facts (read 2026-12-28): Google Search Help "Test your internet speed"
#   (https://support.google.com/websearch/answer/6283840): search for "internet speed test", press Run Speed Test;
#   the test takes about 30 seconds and uses about 4.4 MB of data outside the US; it shows download and upload speed
#   (Mbps) and latency (ms); the IP address goes to Measurement Lab. Nobody has seen the button's or the result
#   sentence's Lithuanian words (unverified), so the steps say "the blue button" and "the sentence". The link opens a
#   search for "speed test", so nothing needs typing.
# Pictures: new wordless drawings in media/shared/speedtest/ (the card with its button; the result).
# Next door: 210 (no internet), 84 (mobile data), 37 (Wi-Fi).
id: 368-speed-test
status: published
unverified: "Nobody has seen the test's button or the sentence under the result in Lithuanian"
order: 637
group: internet
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "f961d1bbdc60", practice: "bd8509c0716c"}
title: Slow internet? Test the speed before you call the provider
summary: A video call freezes, a film stops? In half a minute you'll know the real internet speed and can compare it with your plan.
minutes: 3
recipe: how-to
level: everyday
teaches: [speed-test]
skills: {speed-test: Test the internet speed}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - In Google Search, search for “speed test”.
  - Press the blue button and wait about 30 seconds.
  - The number that matters is the download speed (Mbps). Compare it with your plan.
  - Slow only far from the router? The distance to the router is to blame, not the provider.
steps:
  - title: What's to blame?
    kind: read
    text: A video call freezes, a film keeps stopping. How do you find out whether it is the internet, the phone or the router?
    compare:
      - text: Call the provider straight away
        why: They'll ask what speed you get, and you won't know.
        good: false
      - text: Test the speed first
        why: Good. In half a minute you'll have a number to compare with your plan.
        good: true
  - title: Run the test
    kind: do
    open: {url: 'https://www.google.com/search?q=speed+test', name: Google}
    text: |
      A Google search with the speed test opens in a new tab.
    there: There, press the blue button (1) and wait about 30 seconds.
    image:
      src: media/shared/speedtest/start.svg
      alt: 'A search result card with a speedometer, enlarged. 1: under the speedometer, the blue button, outlined.'
    tip: No test? Type “speed test” in the search box and search again.
  - title: Read the result
    kind: do
    away: true
    text: The number that matters is the download speed (1), in Mbps. Under the speedometer, a sentence says what that speed is enough for (2).
    image:
      src: media/shared/speedtest/result.svg
      alt: 'The card with the result, enlarged. 1: the first big number, outlined. 2: at the bottom left, under the speedometer, a sentence, outlined.'
    tip: Slow only over Wi-Fi? Stand next to the router and test again. If the speed is good there, the distance is to blame, not the provider.
---
Slow even next to the router? Restart the router, as the lesson [“No internet at home? Find the problem”](lesson:210-internet-down) shows. Didn't help? Call the provider and tell them the speed the test showed.
