---
# Browser lesson: find a word on a long page (find in page). Not learner text.
# Why: a timetable, a recipe or a shop's terms are long, and you need one word. People scroll and read it all,
# though the browser finds the word itself.
# Facts (2026-12-26):
# - Android (Chrome): More (three dots) › Find in page, type the word; matches are highlighted
#   (https://support.google.com/chrome/answer/95440, Android tab). With the address bar moved to the bottom, the
#   three dots move with it (9to5google.com, 2025-06-24): that is step 2's tip.
# - Computer (Chrome): More › Find and edit › Find..., or Ctrl and F (Windows, Linux, ChromeOS), Cmd and F (Mac);
#   matches are highlighted in yellow (same page). Keys are written as docs/TRANSLATING.md asks: press Ctrl and
#   F.
# - Mac (Safari): Back / Forward arrows (left, right) and "Done", no down arrow or cross
#   (https://support.apple.com/en-hk/guide/safari/find-text-on-a-web-page-in-safari-on-mac-ibrw289c9d99/mac): step 3's tip.
# - iPhone (Safari): "Tap [the Page Menu button], then tap [the Search Document button]. Enter the word or phrase
#   in the search field. Tap [the Next Result button]" (https://support.apple.com/guide/iphone/iph6297b394b/ios).
#   Both buttons are icons, so the step names them by look and place: Apple's picture caption reads "Back button,
#   Page menu button, search field, Reload button, and More button" (iph1fbef4daa), and Search Document is a page
#   with a magnifying glass (Apple Community, iOS 26). The older way is in the tip: three dots › Share › Find on
#   Page (applelocalization.com, iOS 26.7.1, SafariServices). iOS 27 moved Share into the Page Menu ("Tap [the Page
#   Menu button], then tap Share", https://support.apple.com/guide/iphone/iph42ab2f3a7/27/ios/27, read 2026-12-26):
#   the tip offers the Share button first (tabs at the bottom or top), and the three dots for an older iPhone.
# - Each step is a page of its own, and the find bar closes when the page changes. So step 2 opens the search
#   and finds on that same page (Ana's message), and step 3 is the learner's own page in another tab. The tips
#   leave the word out: Chrome would open the "Stuck?" part to show it.
# Translating: the word to type in step 2 must appear at least twice in Ana's message. In a language with word
# endings, type only the start of the word, so every form is found, and say so in the step.
# Ana's message is two lines, shorter than the source's: with a longer one, a 412 x 915 phone showed the picture's
# zoom key cut in two by Back / Next (tests/e2e/fold.spec.ts; the player protects that key only for a picture
# without an example). Check that walk after a change here.
# Pictures: drawings without words, shared by every language (media/shared/findpage/).
id: 92-find-in-page
status: published
translatedFrom: {lang: lt, source: "22c586a02f89", practice: "057395fe2481"}
order: 324
group: internet
reviewed: 2026-12-26
unverified: the Chrome words come from Google's help and the iPhone buttons from Apple's guide; nobody has read them off a real screen
title: Find a word on a long page
summary: Looking for one word on a long page, like a stop, a price or a date? Your browser finds it for you and takes you straight there.
minutes: 3
recipe: how-to
level: everyday
teaches: [find-in-page]
uses: [type-text]
skills: {find-in-page: Find a word on a page}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - On an Android phone, in Chrome, press the three dots at the top, then **Find in page**.
  - On an iPhone, find the small sign at the left of the address bar. Press it, then the page with a magnifying glass.
  - On a computer, press Ctrl and F (on a Mac, Cmd and F).
  - Type the word, or just its start, to find every form. The down arrow takes you to the next match.
steps:
  - title: How do you find what you need fast?
    kind: read
    text: |
      The page is long, and you need one word: a stop, a price or a date.
    compare:
      - text: Read it all from the top
        why: Slow, and the word is easy to miss.
        good: false
      - text: Scroll and look around
        why: Tiring, and the word could be anywhere.
        good: false
      - text: Search the page for the word
        why: Right. The browser takes you straight to it and highlights it.
        good: true
  - title: Find a word on this page
    kind: do
    only: [android]
    away: none
    text: At the top right, press the three dots (1), then **Find in page** (2). Type “sugar”, and the browser highlights every place it appears.
    example:
      got:
        from: Ana
        text: Add a cup of sugar to the eggs and beat them until the sugar melts.
    image:
      src: media/shared/findpage/find-open-android.svg
      alt: 'An Android phone with a website. 1: the three dots at the top right, outlined. 2: in the menu that opens, the line with a page and a magnifying glass, outlined.'
      marked: [Find in page]
    tip: No three dots at the top? Scroll the page up a little and the bar comes back. Address bar at the bottom? Then the three dots are there too.
  - title: Find a word on this page
    kind: do
    only: [iphone]
    away: none
    text: Find the small sign at the left of the address bar (1). Press it, then the page with a magnifying glass (2). Type “sugar”, and the browser highlights every place it appears.
    example:
      got:
        from: Ana
        text: Add a cup of sugar to the eggs and beat them until the sugar melts.
    image:
      src: media/shared/findpage/find-open-iphone.svg
      alt: 'An iPhone with a website. 1: at the bottom, at the left of the address bar, a small sign, outlined. 2: at the bottom left of the menu that opens, a page with a magnifying glass, outlined.'
    tip: No such sign? Press the square with an arrow up, and in the list “Find on Page”. On an older iPhone, first the three dots on the right, then “Share”.
  - title: Find a word on this page
    kind: do
    only: [windows, chromebook]
    away: none
    text: Press Ctrl and F (1). A search box opens (2). Type “sugar”, and the browser highlights every place it appears.
    example:
      got:
        from: Ana
        text: Add a cup of sugar to the eggs and beat them until the sugar melts.
    image:
      src: media/shared/findpage/find-keys-windows.svg
      alt: 'A keyboard and a browser window. 1: two keys outlined, one at the bottom left and F. 2: at the top right of the window, the search box, outlined.'
    tip: No box? Press the three dots at the top right of the browser, then “Find and edit” and “Find…”.
  - title: Find a word on this page
    kind: do
    only: [mac]
    away: none
    text: Press Cmd and F (1). A search box opens (2). Type “sugar”, and the browser highlights every place it appears.
    example:
      got:
        from: Ana
        text: Add a cup of sugar to the eggs and beat them until the sugar melts.
    image:
      src: media/shared/findpage/find-keys-mac.svg
      alt: 'A keyboard and a browser window. 1: two keys outlined, one at the bottom with a four-loop sign and F. 2: at the top right of the window, the search box, outlined.'
    tip: No box? Click anywhere on the page and press the keys again.
  - title: Now your own page
    kind: do
    only: [android]
    away: true
    text: Open a long page you need, like a recipe, a timetable or some rules. Open the search and type a word (1). The down arrow (2) takes you to the next match.
    image:
      src: media/shared/findpage/find-type-android.svg
      alt: 'An Android phone with a page, the search bar at the top and two words in the text highlighted. 1: the search box, outlined. 2: the down arrow, outlined.'
    tip: It says 0/0? That word isn't on the page. Check the spelling, or type just the start of the word.
  - title: Now your own page
    kind: do
    only: [iphone]
    away: true
    text: Open a long page you need, like a recipe, a timetable or some rules. Open the search and type a word (1). The down arrow (2) takes you to the next match.
    image:
      src: media/shared/findpage/find-type-iphone.svg
      alt: 'An iPhone with a page, the search bar above the keyboard and two words in the text highlighted. 1: the search box, outlined. 2: the down arrow, outlined.'
    tip: Nothing highlighted? That word isn't on the page. Check the spelling, or type just the start of the word.
  - title: Now your own page
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: In a new tab, open a long page you need, like a recipe, a timetable or some rules. Open the search and type a word. The down arrow (1) goes to the next match; the cross (2) closes the search.
    image:
      src: media/shared/findpage/find-next-computer.svg
      alt: 'A browser window with a page, three words in the text highlighted and the search box with 1/3 at the top right. 1: the down arrow, outlined. 2: the cross, outlined.'
    tip: It says 0/0? That word isn't on the page. Check the spelling, or type just the start of the word. Enter also takes you to the next match. In Safari on a Mac, the arrows point left and right, and “Done” closes the search.
---
Looking for a few words? Type the rarest one: the stop's name, say, not “bus”.
