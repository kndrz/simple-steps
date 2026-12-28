---
# Lesson: AI makes a plan for a one-day trip, and the learner checks it on the map. Not learner text.
# Why: AI suggests a day in a minute, but it may name a place that doesn't exist or is closed that day, and a way that is
#   too short. The map and the place's own website give the facts. Lessons 39 (directions) and 117 (hours) are next door.
# Sources (the makers' pages, opened and read 2026-12-26):
# - Trip plans are one of ChatGPT's uses: "I am doing a day trip out there from Buenos Aires"
#   (https://chatgpt.com/use-cases/travel-and-exploration/). OpenAI's trip planner page advises "Check current prices,
#   hours, and availability with providers before booking" and treats travel times and costs as estimates
#   (https://chatgpt.com/ask/travel/trip-planner/825468064863/). The request in this lesson is ours.
# - AI makes mistakes: "Sometimes, it might sound confident—even when it's wrong"
#   (https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth).
# - Web search: works signed out too, an answer may have links to its sources, but "Search results and citations can be
#   incomplete, outdated, or incorrect" (https://help.openai.com/en/articles/9237897-chatgpt-search).
# - No account: "ChatGPT can be used without an account in supported countries, including in Europe and the UK"; some users
#   may be asked to sign in (https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# - Google Maps, finding a place: on Android the search box is at the top; a place's details include "hours of operation,
#   phone number, website"; on a computer, type the name and press Enter
#   (https://support.google.com/maps/answer/3092445?hl=en, the Computer tab; the Android tab read in Lithuanian).
# - Google Maps, the way: the Directions button; on Android the start is your location and can be changed at the top; on a
#   computer you enter the start and the destination, and "Each route shows the estimated travel time on the map"
#   (https://support.google.com/maps/answer/144339?hl=en, the Computer tab; the Android tab read in Lithuanian).
#   The Computer tab was read again in Lithuanian on 2026-12-28: the Directions button, the start and the destination,
#   and "Your location" at the top to change the start.
# - iPhone, Maps: a place card has the address, phone number and website, "Scroll down in the place card"
#   (https://support.apple.com/guide/iphone/get-information-about-places-iph8c9c2528b/ios; the page doesn't mention
#   opening hours); the directions button, and travel time "may change based on predicted traffic"
#   (https://support.apple.com/guide/iphone/get-driving-directions-ipha84a94043/ios); "Tap either the start or
#   destination" to change it (https://support.apple.com/guide/iphone/iph837d13d03/ios).
# - Holiday hours can differ, and the owner sets them apart (https://support.google.com/business/answer/6303076?hl=en).
# The chat in step 1 is made up by us, not an AI answer; the step and the chat's heading say so. Nobody asked ChatGPT.
#   The lesson gives no real opening hours or ticket prices on purpose: they change.
# Pictures: wordless drawings shared by every language, media/shared/chatgpt/: trip-own-*.svg (the request in grey, the
#   learner's own line under it ringed), trip-change-*.svg (a plan with three pins, a short change in the box),
#   trip-place-*.svg (the map's search and a place card with its hours line), trip-way-*.svg (the directions button and
#   the travel time). The phones of steps 4 and 5 are enlarged, so their top or bottom runs off the picture.
# Translating: in step 1's chat and step 2's example you may name a town of your country. Directions and "Your location"
#   are the maps app's own labels: copy them from the app in your language.
id: 224-day-trip-ai
status: published
unverified: "nobody sent this request to ChatGPT: not seen on a real screen: what the plan looks like and whether AI gives exact names. The map screens follow Google's and Apple's help pages: not seen are the hours line (on a computer, its place too), where the travel time stands and the name on the map's browser tab"
translatedFrom: {lang: lt, source: "7bbb782b5f00", practice: "587011f0d30c"}
order: 493
group: talk
reviewed: 2026-12-26
title: Plan a day trip with AI
summary: AI suggests a day with three stops. On the map, you check that the places are open and how long the way takes.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [plan-trip]
uses: [copy-paste, ask-ai, opening-hours, find-way]
skills: {plan-trip: Plan a trip with AI and check the plan}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. You usually don't need an account.
  - 'Write: “Plan a one-day trip with 3 stops”. Add where from, where to, when, how you travel and who with.'
  - Plan not right? Ask for one change, for example “Less walking”.
  - AI can be wrong. On the map, check that each place exists, that it is open that day, and how long the way takes.
  - Write the plan down. Before you leave, check the opening hours once more.
open: https://chatgpt.com
steps:
  - title: 'See it: a day in a nearby town'
    kind: read
    text: 'We made up this chat. AI gives ideas. Check two things on the map: is the place open that day, and how long does the way take?'
    example:
      app: An example we made up
      turns:
        - me: 'Plan a Saturday in a town near me with 3 stops. Two of us, by car. Little walking, a small budget.'
        - ai: |
            1. A walk by the river.

            2. Lunch at a café. 5 minutes on foot from the river.

            3. The museum. It is open on Saturday.
  - title: 'Ask ChatGPT for a plan'
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: 'At the end, add where from, where to and when. A town near you is a good start.'
    there: 'There, hold your finger on the box, press **Paste**, add your line, then press the arrow.'
    prompt: 'Plan a one-day trip with 3 stops and lunch. Two of us are going by car. We want little walking and a small budget. Give the exact names of the places and how long the way takes. Keep the plan short. Where from, where to and when:'
    image:
      src: media/shared/chatgpt/trip-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them the line you wrote, ringed.'
    tip: 'Going by bus or with children? Change the words “by car” and “two of us”. The town is enough, AI doesn''t need your home address. It asks you to sign in? A free account is enough.'
  - title: 'Ask ChatGPT for a plan'
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: 'At the end, add where from, where to and when. A town near you is a good start.'
    there: 'Click the box, hold down Ctrl (on a Mac, Cmd) and press V. Add your line, press Enter.'
    prompt: 'Plan a one-day trip with 3 stops and lunch. Two of us are going by car. We want little walking and a small budget. Give the exact names of the places and how long the way takes. Keep the plan short. Where from, where to and when:'
    image:
      src: media/shared/chatgpt/trip-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them the line you wrote, ringed.'
    tip: 'Going by bus or with children? Change the words “by car” and “two of us”. The town is enough, AI doesn''t need your home address. It asks you to sign in? A free account is enough.'
  - title: 'Ask for one change'
    kind: do
    only: [android, iphone]
    text: 'In the box, write what to change (1), for example “Less walking” or “It will rain, find places indoors”. Press the arrow (2).'
    image:
      src: media/shared/chatgpt/trip-change-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. In the chat, a plan with three pins. Enlarged on the right: 1 is a short change typed in the box, 2 the round button with the arrow.'
    tip: 'Happy with the plan? Try it anyway: write “Swap the second place for another”. AI remembers the chat, so you don''t need to repeat the request.'
  - title: 'Ask for one change'
    kind: do
    only: [windows, mac, chromebook]
    text: 'In the box, write what to change (1), for example “Less walking” or “It will rain, find places indoors”. Press the arrow (2).'
    image:
      src: media/shared/chatgpt/trip-change-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the chat, a plan with three pins. 1 is a short change typed in the box, 2 the round button with the arrow.'
    tip: 'Happy with the plan? Try it anyway: write “Swap the second place for another”. AI remembers the chat, so you don''t need to repeat the request.'
  - title: 'Check every place'
    kind: do
    only: [android]
    away: true
    text: |
      Open Google Maps. At the top, type a place from the plan and the town (1). Press the opening hours line (2) and find your day.

      Not there, or closed? Ask AI for another. Check the place's website too.
    image:
      src: media/shared/chatgpt/trip-place-android.svg
      alt: 'Two enlarged Android phones. 1: at the top of the map, the search box with words typed in, ringed. 2: on the place card, the opening hours line under the name, ringed.'
    tip: 'Look for the place''s website on the same card: scroll it down. No opening hours? Call the place.'
  - title: 'Check every place'
    kind: do
    only: [iphone]
    away: true
    text: |
      Open Maps. At the bottom, type a place from the plan and the town (1). Press the opening hours line (2) and find your day.

      Not there, or closed? Ask AI for another. Check the place's website too.
    image:
      src: media/shared/chatgpt/trip-place-iphone.svg
      alt: 'Two enlarged iPhones. 1: at the bottom of the map, the search box with words typed in, ringed. 2: on the place card, the opening hours line under the name, ringed.'
    tip: 'Look for the place''s website on the same card: scroll it down. No opening hours? Call the place.'
  - title: 'Check every place'
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://www.google.com/maps, name: Google Maps}
    text: |
      Google Maps shows if the place exists. Not there, or closed that day? Ask AI for another.
    there: 'There, type the place and the town (1), press Enter, find that day''s hours (2).'
    image:
      src: media/shared/chatgpt/trip-place-computer.svg
      alt: 'A map in a browser, google.com/maps in the address bar. 1: at the top left, the search box with words typed in, ringed. 2: the opening hours line under the place''s name, ringed.'
    tip: 'Check the hours on the place''s own website too: look for it below the hours. No opening hours? Call the place.'
  - title: 'Check the way, then write it down'
    kind: do
    only: [android]
    away: true
    text: |
      On the same card, press **Directions** (1). See how long the way takes (2). Too long? Drop a place.

      Write the plan down or take a screenshot. Before you leave, check the hours again.
    image:
      src: media/shared/chatgpt/trip-way-android.svg
      alt: 'Two enlarged Android phones. 1: on the place card, the blue button with an arrow in a diamond, ringed. 2: under a map with a route, the travel time next to a clock sign, ringed.'
      marked: [Directions]
    tip: 'This is the way from where you are. From one place to the next? At the top, press “Your location” and type the first place.'
  - title: 'Check the way, then write it down'
    kind: do
    only: [iphone]
    away: true
    text: |
      On the same card, press the blue button with a car (1). See how long the way takes (2). Too long? Drop a place.

      Write the plan down or take a screenshot. Before you leave, check the hours again.
    image:
      src: media/shared/chatgpt/trip-way-iphone.svg
      alt: 'Two enlarged iPhones. 1: on the place card, the blue button with a car, ringed. 2: at the first route, the travel time next to a clock sign, ringed.'
    tip: 'This is the way from where you are. From one place to the next? Press the start of the route and type the first place.'
  - title: 'Check the way, then write it down'
    kind: do
    only: [windows, mac, chromebook]
    text: |
      By the place, press **Directions** (1) and type where you start (2). See how long the way takes (3). Too long? Drop a place.

      Write the plan on paper. Before you leave, check the hours again.
    image:
      src: media/shared/chatgpt/trip-way-computer.svg
      alt: 'Two browser windows, the address is google.com/maps. Ringed: 1, the round blue button with an arrow in a diamond; 2, the start box at the top; 3, the travel time next to a clock sign.'
      marked: [Directions]
    tip: 'This works between two places too: type the first one as the start. At the top, choose the car, the bus or walking.'
---
AI gives ideas. The map and the place's own website give facts. Opening hours can differ on holidays, so call first.

More in [Find your way with your phone](lesson:39-find-way) and [Check opening hours before you go](lesson:117-opening-hours).
