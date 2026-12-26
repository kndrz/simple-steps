---
# Everyday lesson: finding an old photo with search (Google Photos and Photos on an iPhone). Not learner text.
# Neighbours: 114 (the same idea for email), 54 (delete a photo), 36 (backup).
# Facts (pages opened and read 2026-12-26):
# - Android (https://support.google.com/photos/answer/15235862): "At the bottom, tap Search or Ask", "Enter your search into
#   the text box"; with quotation marks it finds exact text within photos, without them "a wider range of results".
# - Backup needed (https://support.google.com/photos/answer/6306652): "Make sure backup is on. You can only search for
#   backed-up photos", "Sign in to your Google Account"; examples "dogs", "New York City"; "Search for the right dates or
#   keywords"; not found: "a different keyword", or again in 3 to 5 days.
# - Ask Photos (https://support.google.com/photos/answer/15318661): AI search, "a select number of countries and regions", only
#   after opting in; then "the Search tab is renamed to Ask"; without it classic search works. The lesson does not depend on it.
# - iPhone (https://support.apple.com/guide/iphone/iph392d77d5f/ios): the Search button "in the bottom-right corner"; date
#   (month or year), place, category (beach), text in a photo; suggestions; a button to exit search (a cross in the same page's
#   screenshot, which also shows the field above the keyboard and the blue search key). It says nothing about needing a
#   backup or iCloud. Searching with whole sentences needs Apple Intelligence.
# - Languages: neither company's page lists the languages search understands. So steps 4 (month, year, place) and 5 (scroll)
#   are the other ways in.
# - Not read: Apple's page on finding photos by date (iph0ea0234e0) answered 429 (too many requests) twice. The scrolling
#   directions have no official source; the slider on the right comes only from a search summary of Google community answers.
# - Translating: take Search and Ask from the first page in your language (?hl=xx), and use words learners would type.
# Pictures: wordless drawings shared by every language (media/shared/findphoto/): open-*, a grid of photos and the bottom bar
# enlarged with the magnifying glass ringed; type-*, the search box (1), the keyboard's search key (2), both enlarged, and the dog photos found;
# when-*, the same with other photos found; date-*, leave search (1, enlarged) and an arrow for the way to swipe (2); many, a lot of beach
# photos without marks (for a question).
id: 201-find-photo
status: published
translatedFrom: {lang: lt, source: "a9aaf8a2e3b7", practice: "14990474b150"}
unverified: "The names and places of the buttons come from Google and Apple help pages; nobody checked on a real phone how search handles words and months in each language, where the search box and the back arrow are on an Android phone, which way older photos lie, or whether there is a slider"
order: 471
group: device
reviewed: 2026-12-26
title: Find an old photo
summary: Thousands of photos on your phone, and you need just one? Find it by a word, a place or a month.
minutes: 4
recipe: how-to
level: everyday
teaches: [find-photo]
skills: {find-photo: Find an old photo on your phone}
uses: [take-photo, type-text]
platforms: [android, iphone]
short:
  - Open the Photos app and press search (the magnifying glass) at the bottom.
  - Type what the photo shows, for example “dog”.
  - Not found? Type a place, a month or a year.
  - On an Android phone, search finds only photos that have a backup.
  - Still nothing? Scroll through your photos to the time you took it.
steps:
  - title: Which word should you type?
    kind: read
    text: Search needs a clue. Which of these work?
    compare:
      - text: Dog
        why: That works. You can see it in the photo.
        good: true
      - text: Paris
        why: That works if the phone saved where you took the photo.
        good: true
      - text: That lovely photo
        why: Won't help. These words don't say what is in it, or where or when you took it.
        good: false
  - title: Open search
    kind: do
    only: [android]
    away: true
    text: Open the Google **Photos** app. At the bottom, press **Search** (1). Does it say “Ask” instead? Press that. Search finds only photos that have a backup.
    image:
      src: media/shared/findphoto/open-android.svg
      alt: 'A phone with a grid of photos. The bottom bar is shown bigger on the right. 1: the tab with a magnifying glass, outlined.'
      marked: [Search]
      unmarked: {Photos: earlier}
    tip: No backup? You can still find the photo by scrolling, as in the last step. The phone offers to turn on “Ask Photos”? You don't need it. Ordinary search works without it.
  - title: Open search
    kind: do
    only: [iphone]
    away: true
    text: Open the **Photos** app. At the bottom right, press the magnifying glass (1). On an older iPhone system it may be at the top right.
    image:
      src: media/shared/findphoto/open-iphone.svg
      alt: 'An iPhone with a grid of photos. The bottom bar is shown bigger on the right. 1: the round button with a magnifying glass, outlined.'
      marked: [magnifying glass]
      unmarked: {Photos: earlier}
    tip: No magnifying glass at the bottom? Close the photo you have open.
  - title: Type what the photo shows
    kind: do
    only: [android]
    away: true
    text: Press the search box (1) and type what the photo shows, for example “dog”. On the keyboard, press the search key (2). Not found? The next step tries another way.
    image:
      src: media/shared/findphoto/type-android.svg
      alt: 'Two phones. On the left, 1: the search box at the top, shown bigger and outlined; 2: the keyboard''s key with a magnifying glass, shown bigger and outlined. On the right, the photos of dogs it found.'
    tip: Looking for a person? Type their name. It works if you have already named them in your photos. Looking for a bill or a meter? Type a word written in the photo, such as the company's name.
  - title: Type what the photo shows
    kind: do
    only: [iphone]
    away: true
    text: In the search box (1), type what the photo shows, for example “dog”. On the keyboard, press the blue search key (2). Not found? The next step tries another way.
    image:
      src: media/shared/findphoto/type-iphone.svg
      alt: 'Two iPhone screens. On the left, 1: the search box above the keyboard, shown bigger and outlined; 2: the keyboard''s blue key, shown bigger and outlined. On the right, the photos of dogs it found.'
    tip: Looking for a person? Type their name. It works if you have already named them in your photos. Looking for a bill or a meter? Type a word written in the photo, such as the company's name.
  - title: Search by time or place
    kind: do
    only: [android]
    away: true
    text: Now replace “dog” in the search box (1) with a month, a year or a town. For example, type “July” if you took the photo then. Press the search key (2) again.
    image:
      src: media/shared/findphoto/when-android.svg
      alt: 'Two phones. On the left, 1: the search box at the top, shown bigger and outlined; 2: the keyboard''s key with a magnifying glass, shown bigger and outlined. On the right, a grid of the photos it found.'
    tip: Only just took the photo? New photos can take a few days to show up in search.
  - title: Search by time or place
    kind: do
    only: [iphone]
    away: true
    text: Now replace “dog” in the search box (1) with a month, a year or a town. For example, type “July” if you took the photo then. Press the search key (2) again.
    image:
      src: media/shared/findphoto/when-iphone.svg
      alt: 'Two iPhone screens. On the left, 1: the search box above the keyboard, shown bigger and outlined; 2: the keyboard''s blue key, shown bigger and outlined. On the right, a grid of the photos it found.'
    tip: As you type, the phone suggests places and dates. See the right one? Press it.
  - title: Not found? Scroll to that time
    kind: do
    only: [android]
    away: true
    text: Press the back arrow (1) until you see all your photos. They are in order of date. Swipe up with your finger (2) until you reach the right month.
    image:
      src: media/shared/findphoto/date-android.svg
      alt: 'Two phones. 1: the back arrow on the left of the search box, shown bigger and outlined. 2: on the grid of all photos, a yellow arrow points up.'
    tip: Taking too long? A slider may appear at the right edge as you scroll. Drag it down and the years go by faster.
  - title: Not found? Scroll to that time
    kind: do
    only: [iphone]
    away: true
    text: Press the cross to the right of the search box (1) to see all your photos again. They are in order of date. Swipe down with your finger (2) until you reach the right month.
    image:
      src: media/shared/findphoto/date-iphone.svg
      alt: 'Two iPhone screens. 1: the cross to the right of the search box, shown bigger and outlined. 2: on the grid of all photos, a yellow arrow points down.'
    tip: You see albums, not photos? At the bottom, press **Library**.
---
Found it? Press the photo, and you can send it or show it to someone. An [old email](lesson:114-search-email) is found in much the same way. Search on an Android phone needs a [backup](lesson:36-photo-backup).
