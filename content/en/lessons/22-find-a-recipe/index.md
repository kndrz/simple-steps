---
# Facts (not learner text):
# - Search pages mark paid results with a word of their own: Google "Sponsored" (seen 2026-12-15; on 2026-12-20
#   and 2026-12-24 the review machine could not see it: Google answered with a captcha or a JavaScript page).
# - The cookie window: Google shows it to a browser not signed in to Google (in the EU): "Before you continue
#   to Google", buttons "Reject all" / "Accept all" (live google.com, hl=en, 2026-12-18, 2026-12-20). The Open
#   key names "Reject all" (locales/en.json › meta.cookieWindows).
# - An AI answer above the results (AI Overviews): Google's help page lists the countries and languages
#   (https://support.google.com/websearch/answer/14901683, read 2026-12-24), so step 3 has one line on it.
#   Whether it shows for "apple pie without eggs" has not been seen on a real phone.
# - The way back (step 3): on a computer ← at the top left; Safari on an iPhone ‹ at the bottom left; Chrome on
#   an Android phone has none of its own: the phone's back (swipe in from an edge, or its Back key).
# - 2026-12-24, rewritten ("See, Do, Your own, Test"): 8 -> 4 steps. No Try it (it marked the field in the
#   middle as the wrong press, while on the real google.com that is where you type), no steps to read about
#   the browser, the address bar and what to type, no Edge and Bing, no own:. The ….example addresses are
#   made up; so is the town Greenfield (step 4, practice.yaml): a fork may use a town of its own.
# Translating: use the word the search page of your language puts on an ad (steps 2 and 4, practice.yaml).
# Every picture is a drawing without words, shared by all languages (media/shared/search/): phone-search.svg
# (the field in the middle and the search key), back-*.svg (each device's way back, cut from the old recipe.svg),
# results-phone.svg (the ad's label and the result below it).
id: 22-find-a-recipe
translatedFrom: {lang: lt, source: "d0169e21825a", practice: "5949b9841449"}
status: published
order: 22
group: internet
reviewed: 2026-12-24
title: Find a recipe on the internet
summary: Type a few words, skip the ad and open the right recipe. Then a search of your own.
minutes: 5
recipe: how-to
level: everyday
teaches: [web-search]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open google.com** below. A window about cookies opens first? Press **Reject all**.
  - 'In the field in the middle, type what you are looking for, for example: **apple pie without eggs**. Press the search key.'
  - Results that say **Sponsored** are ads. Skip them and open a result below.
  - Not the right one? Go back and open another.
open: https://www.google.com
explain:
  image: media/shared/explain/market-stalls.svg
  alt: A person asks for soup at three market stalls. The first stall has a small flag and a red cross. The second stall is yellow and has a green tick.
  lines:
    - A search is like asking for soup at the door of a market hall.
    - Every stall that has soup lines up for you, the best ones at the front.
    - The first stall paid for its place and hangs a small flag that says so. That is an ad.
    - Walk past it. Good soup is usually at the next stall.
steps:
  - title: Which result fits?
    kind: read
    text: We searched for “apple pie without eggs”. Here are three results.
    compare:
      - text: '**Sponsored** · Baking tins from 4.99 · shop.example'
        why: An ad, not a recipe.
        good: false
      - text: Apple pie without eggs, 50 minutes · recipes.example
        why: This one fits. It is just what you were looking for.
        good: true
      - text: 25 apple pies · baking.example
        why: Too broad. You would have to look long for the one without eggs.
        good: false
  - title: Find the same
    kind: do
    open: {url: https://www.google.com, name: Google}
    text: |
      Copy the search words and open Google.
    prompt: apple pie without eggs
    there: There, paste into the field in the middle (1), press the search key on the keyboard (2) and open a recipe without the label **Sponsored**.
    image:
      src: media/shared/search/phone-search.svg
      alt: 'A search page on a phone. 1: the long field in the middle of the page, circled, with the pasted words in it. 2: the key with a magnifying glass at the bottom right of the keyboard, circled.'
    tip: 'Paste on a phone: hold your finger in the field and press **Paste**. On a computer: click the field, Ctrl and V (on a Mac, Cmd and V), then Enter.'
  - title: Not the one? Go back and open another
    kind: do
    only: [android]
    text: |
      Swipe in from the edge of the screen, or press the phone's “Back” button. Open another recipe and compare the two.

      An AI answer may stand at the top. It is handy, but it can be wrong.
    image:
      src: media/shared/search/back-android.svg
      alt: A recipe page on an Android phone. Circled, an arrow that swipes in from the left edge of the screen.
    tip: The list of results stays, so you can open a third one too.
  - title: Not the one? Go back and open another
    kind: do
    only: [iphone]
    text: |
      Press ‹ at the bottom left. Open another recipe and compare the two.

      An AI answer may stand at the top. It is handy, but it can be wrong.
    image:
      src: media/shared/search/back-iphone.svg
      alt: A recipe page on an iPhone. Circled, the button ‹ at the bottom left of the screen.
    tip: The list of results stays, so you can open a third one too.
  - title: Not the one? Go back and open another
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Press ← at the top left. Open another recipe and compare the two.

      An AI answer may stand at the top. It is handy, but it can be wrong.
    image:
      src: media/shared/search/back-computer.svg
      alt: A recipe page in a computer's browser. Circled, the arrow ← at the top left, before the address bar.
    tip: The list of results stays, so you can open a third one too.
  - title: Now, your own search
    kind: do
    open: {url: https://www.google.com, name: Google}
    text: |
      Write three things: what you are looking for, where, and what you want to know. For example: “pharmacy Greenfield opening hours”.
    there: There, type the words in the field, press the search key, skip **Sponsored** (1) and open a result below (2).
    image:
      src: media/shared/search/results-phone.svg
      alt: 'A phone with a list of search results, and its top part enlarged beside it. 1: the dark label of the first result, with a red cross next to it. 2: the second result, circled, with a green tick.'
    tip: Spelling mistakes do not matter. The search usually understands.
---
