---
# Facts (not learner text):
# - Since 2025-10-13 Google groups text ads under one label ("Sponsored results", with a key to hide them;
#   https://blog.google/products/ads-commerce/google-search-sponsored-results-label/), so the steps fit both: a label
#   on the result, or one above a group.
# - Search pages mark paid results with a word of their own: Google "Sponsored" (seen 2026-12-15; on 2026-12-20
#   and 2026-12-24 the review machine could not see it: Google answered with a captcha or a JavaScript page).
# - The cookie window: Google shows it to a browser not signed in to Google (in the EU): "Before you continue
#   to Google", buttons "Reject all" / "Accept all" (live google.com, hl=en, 2026-12-18, 2026-12-20). The Open
#   key names "Reject all" (locales/en.json › meta.cookieWindows).
# - An AI answer above the results (AI Overviews): Google's help page lists the countries and languages
#   (https://support.google.com/websearch/answer/14901683, read 2026-12-24), so step 3's tip has one line on it.
#   Whether it shows for "apple pie without eggs" has not been seen on a real phone.
# - The way back (step 3): on a computer ← at the top left; Safari on an iPhone ‹ at the bottom left; Chrome on
#   an Android phone has none of its own: the phone's back (swipe in from an edge, or its Back key).
# - 2026-12-24, rewritten ("See, Do, Your own, Test"): 8 -> 4 steps. No Try it (it marked the field in the
#   middle as the wrong press, while on the real google.com that is where you type), no steps to read about
#   the browser, the address bar and what to type, no Edge and Bing, no own:. The ….example addresses are
#   made up; so is the town Greenfield (step 4, practice.yaml): a fork may use a town of its own.
# Translating: use the word the search page of your language puts on an ad (steps 2 and 4, practice.yaml).
# Every picture is a drawing without words, shared by all languages (media/shared/search/): search-both.svg
# (the field in the middle and the search key: a phone and a computer, as step 2 is the same on every device), back-*.svg (each device's way back, cut from the old recipe.svg),
# results-phone.svg and results-computer.svg (the ad's label and the result below it; a phone's and a computer's).
# - 2026-12-25, walk round 20: the short version no longer has the cookie line (the Open key says it), "the
#   **Sponsored** label" (a dark label without words in the drawings), the last step once for phones, once for computers.
id: 22-find-a-recipe
translatedFrom: {lang: lt, source: "11454e579e57", practice: "16b44b4f7877"}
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
  - Press **Open google.com** below.
  - 'In the field in the middle, type what you are looking for, for example: **apple pie without eggs**. Press the search key.'
  - Results marked **Sponsored** are ads. The label sits on a result or above a group of results – then every result under it is an ad. Skip them and open a result below.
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
      - text: Apple pie without eggs, 50 minutes · recipe.example
        why: This one fits. It is just what you were looking for.
        good: true
      - text: 25 apple pies · bake.example
        why: Too broad. You would have to look long for the one without eggs.
        good: false
  - title: Find the same
    kind: do
    open: {url: https://www.google.com, name: Google}
    text: |
      Copy the words and open Google.
    prompt: apple pie without eggs
    there: There, paste (1), search (2), open a recipe without the **Sponsored** label.
    image:
      src: media/shared/search/search-both.svg
      alt: 'A phone and a computer browser. On both, 1: the field in the middle of the page, circled, with the pasted words. 2: on the phone, the key with a magnifying glass; on the computer, Enter.'
    tip: 'Paste on a phone: hold your finger in the field and press **Paste**. On a computer: click the field, Ctrl and V (on a Mac, Cmd and V), then Enter.'
  - title: Not the one? Go back and open another
    kind: do
    only: [android]
    text: |
      Swipe in from the edge of the screen, or press the phone's “Back” button. Open another recipe and compare the two.
    image:
      src: media/shared/search/back-android.svg
      alt: A recipe page on an Android phone. Circled, an arrow that swipes in from the left edge of the screen.
    tip: An AI answer may stand at the top of the results. It is handy, but it can be wrong.
  - title: Not the one? Go back and open another
    kind: do
    only: [iphone]
    text: |
      Press ‹ at the bottom left. Open another recipe and compare the two.
    image:
      src: media/shared/search/back-iphone.svg
      alt: A recipe page on an iPhone. Circled, the button ‹ at the bottom left of the screen.
    tip: An AI answer may stand at the top of the results. It is handy, but it can be wrong.
  - title: Not the one? Go back and open another
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Press ← at the top left. Open another recipe and compare the two.
    image:
      src: media/shared/search/back-computer.svg
      alt: A recipe page in a computer's browser. Circled, the arrow ← at the top left, before the address bar.
    tip: An AI answer may stand at the top of the results. It is handy, but it can be wrong.
  - title: Now, your own search
    kind: do
    only: [android, iphone]
    open: {url: https://www.google.com, name: Google}
    text: |
      Write three things: what you are looking for, where, and what you want to know. For example: “pharmacy Greenfield opening hours”.
    there: There, search with your words, skip the results with the **Sponsored** label (1) and open a result below (2).
    image:
      src: media/shared/search/results-phone.svg
      alt: 'A phone with a list of search results, and its top part enlarged beside it. 1: the dark label of the first result, with a red cross next to it. 2: the second result, circled, with a green tick.'
    tip: Spelling mistakes do not matter. The search usually understands.
  - title: Now, your own search
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://www.google.com, name: Google}
    text: |
      Write three things: what you are looking for, where, and what you want to know. For example: “pharmacy Greenfield opening hours”.
    there: There, search with your words, skip the results with the **Sponsored** label (1) and open a result below (2).
    image:
      src: media/shared/search/results-computer.svg
      alt: 'A browser on a computer with a list of search results. 1: the dark label of the first result, with a red cross next to it. 2: the second result, circled, with a green tick.'
    tip: Spelling mistakes do not matter. The search usually understands.
---
