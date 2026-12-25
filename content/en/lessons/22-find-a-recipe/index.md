---
# Facts checked 2026-12-15 (not learner text): the address bar of Chrome, Safari, Edge and Firefox
# searches with the browser's search engine when what you type is not a web address. Search pages
# mark paid results with a word of their own: "Sponsored" (Google) or "Ad" (Bing, DuckDuckGo).
# Translating: use the words the search pages of your language put on an ad (short version line 3,
# steps 5 and 7, practice.yaml). Every picture is a drawing shared by all languages (media/shared/search/).
# The cookie window (short version, step 7): Google shows it to a browser not signed in to Google (in the
# EU): "Before you continue to Google", buttons "Reject all" / "Accept all" (live google.com, hl=en, 2026-12-18;
# checked again 2026-12-19: that is the heading on screen; the dialog's screen-reader name is "Before you continue to Google Search").
# Reviewed 2026-12-20: "Before you continue to Google", "Reject all", "Accept all" on live google.com (hl=en);
# the ad words could not be seen from the review machine (Google answered with a captcha, Bing and
# DuckDuckGo showed no ads): "Sponsored" and "Ad" stand as seen on 2026-12-15.
# Edge's address bar searches with Bing (it marks ads in its own way), so step 7 keeps both words.
# Translating: use the words Google shows in your language, or drop the line where no such window shows.
# The back button (step 6): on a computer ← at the top left; Safari on an iPhone ‹ at the bottom left;
# Chrome on an Android phone has none of its own: the phone's back (swipe in from an edge, or its Back key).
id: 22-find-a-recipe
status: published
translatedFrom: {lang: lt, source: "b1d733a9f88a", practice: "96f89766c73b"}
order: 22
group: internet
reviewed: 2026-12-20
title: Find a recipe on the internet
summary: Search from the address bar, skip the ads, open a result. Practise first on a copy of a search page.
minutes: 10
recipe: how-to
practiceFirst: true
level: everyday
teaches: [web-search]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open google.com** below. A window about cookies opens first? Press **Reject all**.
  - Press the address bar of the new tab. Type what you want, for example **soup recipe**, and press Enter.
  - Results marked **Sponsored** or **Ad**, on the result or above a group, are ads. Someone paid to put them first. Skip them.
  - 'Press the title of a result to open it. Back to the list: in the browser, press ← or ‹. On an Android phone, swipe in from the left or right edge of the screen.'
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
  - title: Practise on a copy of a search page
    kind: do
    text: |
      Try it right away, on a copy of a search page.

      The next steps explain each part.
  - title: The browser
    kind: read
    text: |
      The browser is the app you open websites with. On a phone it may be Chrome, Safari or Samsung Internet. On a computer, Chrome, Edge or Safari.

      You are reading this lesson in one now. You open it by pressing its icon once. On a computer the icon is often on the bar at the bottom.
    image:
      src: media/shared/search/open-browser.svg
      alt: A phone's home screen with rows of app icons. The icon of the browser, a globe, is circled.
    tip: On a computer's desktop (not on the bar), press the icon twice quickly.
  - title: The address bar
    kind: read
    text: |
      The long field with the website's address is the address bar. On a phone it is at the top or at the bottom of the screen.

      When you press it once, the address turns blue or a blinking line appears. Then the words you type replace the address. You try it in step 7, in a new tab.
    image:
      src: media/shared/search/address-bar.svg
      alt: A browser window with an empty page. The long field at the top, the address bar, is circled.
  - title: What to type
    kind: read
    text: |
      What you look for goes in the address bar, in plain words. For example: **soup recipe** (1).

      Then you press the Enter key (2). On a phone it is the key at the bottom right: with an arrow, a magnifying glass or a word.
    image:
      src: media/shared/search/type.svg
      alt: 'A browser window and a keyboard under it. Number 1: words typed in the address bar. Number 2: the Enter key with its bent arrow.'
    tip: Spelling mistakes are fine. The search usually understands.
  - title: Skip the ads
    kind: spot
    only: [windows, mac, chromebook]
    text: |
      A list of results appears. Each one has a title and the address of its website.

      The first results may say **Sponsored** or **Ad** (1). Sometimes one label sits above several results, such as “Sponsored results”. Someone paid to be there. Skip them and look below (2).
    image:
      src: media/shared/search/results.svg
      alt: A list of search results. 1 is the dark label of the first result, which has a red cross. 2 is the second result, circled, with a green tick.
  - title: Skip the ads
    kind: spot
    only: [android, iphone]
    text: |
      A list of results appears. Each one has a title and the address of its website.

      The first results may say **Sponsored** or **Ad** (1). Sometimes one label sits above several results, such as “Sponsored results”. Someone paid to be there. Skip them and look below (2).
    image:
      src: media/shared/search/results-phone.svg
      alt: A phone with a list of search results, its top part enlarged beside it. 1 is the dark label of the first result, which has a red cross. 2 is the second result, circled, with a green tick.
  - title: A result, and the way back
    kind: read
    text: |
      When you press the title of a result, its page opens.

      Not the one? Go back to the list. On an Android phone, swipe in from the left or right edge, or press the phone's Back button. On an iPhone, press ‹ at the bottom left. On a computer, press ← at the top left.
    image:
      src: media/shared/search/recipe.svg
      alt: 'A recipe page on a computer, an Android phone and an iPhone. Circled: the Back arrow at the computer''s top left, a swipe in from the Android phone''s left edge, ‹ at the iPhone''s bottom left.'
    tip: The list of results is still there, so you can try the next one.
  - title: Do it for real
    kind: do
    open: https://www.google.com
    text: |
      Press **Open google.com**. A window “Before you continue to Google”? Press **Reject all**.

      - Press the address bar (1).
      - Type what you would like to cook, and press Enter. Edge may use Bing: that is fine.
      - Skip the results marked **Sponsored** or **Ad** (2).
      - Compare two recipes.
    image:
      src: media/shared/search/for-real.svg
      alt: 'Search results on a computer, an Android phone and an iPhone. 1 is the address bar: at the top, on the iPhone at the bottom. 2 is the dark label of the first result, which has a red cross.'
      marked: [Sponsored, Ad]
    tip: After **Reject all**, the search works the same.
---
