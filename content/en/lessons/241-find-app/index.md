---
# Device lesson: the app is installed but its icon is nowhere to be seen; the phone's search finds it. Not learner text.
# Why this lesson: icons go missing (another page, a folder, on an iPhone only App Library), and people think the app is
#   gone and install it again. Next door: 34 (install an app), 138 (search on a computer), 52 (a site on the Home screen).
# Facts (read 2026-12-27):
# - Pixel: some apps are on the Home screens and all of them in "All apps"; after a swipe up from the bottom, "enter the
#   name of the app you want to open" in the search bar (https://support.google.com/pixelphone/answer/2781964). Android:
#   swipe up from the bottom of the screen to the top; if you see "All apps", tap it
#   (https://support.google.com/android/answer/9079646).
# - To the Home screen: "Touch and drag the app. You'll find images of each Home screen. Slide the app to where you want
#   it." (https://support.google.com/android/answer/9450271). Samsung: on the Apps screen, hold the app until the Home
#   screen appears, or drag it to the top or bottom of the screen (https://www.samsung.com/us/support/answer/ANS10001362,
#   2026-05-04). Samsung doesn't let you drag from the search results (a community complaint), so the step uses the list.
# - iPhone: on the Home Screen, tap Search, or swipe down on the Home Screen or the Lock Screen; tap a suggested app to
#   open it (https://support.apple.com/guide/iphone/iph3c511548/ios). App Library: swipe left past all your Home Screen
#   pages; touch and hold the app until the icons start to jiggle (https://support.apple.com/guide/iphone/iph87abad19a/ios).
#   Dragging an icon from Search to the Home Screen works since iOS 15 (nerdschalk.com, 2021; tidbits.com, 2022-02-26).
# The example is the clock: every phone has one. A phone in another language gives it another name, so the tip says to
#   try the name in the phone's language (as lesson 138 does).
# Pictures: wordless drawings shared by every language (media/shared/findapp/).
id: 241-find-app
status: published
order: 510
group: device
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "1dff904c7595", practice: "4fcaada70819"}
unverified: "Nobody has tried on a real phone whether the Samsung list of apps has the search bar at the top, or whether the newest iPhone still lets you drag an icon from Search to the Home Screen"
title: Find an app by searching
summary: The app is installed, but its icon is nowhere to be seen? The phone's search finds it in seconds.
minutes: 3
recipe: how-to
level: start
teaches: [find-app]
uses: [type-text]
skills: {find-app: Find an app on the phone by searching}
platforms: [android, iphone]
short:
  - On an Android phone, go to the Home screen, swipe up and press the search bar at the top.
  - On an iPhone, press “Search” at the bottom of the Home Screen.
  - Type the app's name, or just its first few letters. Press the icon that comes up.
  - Want the app close at hand? Hold your finger on its icon and drag it to the Home screen.
steps:
  - title: Where did the app go?
    kind: read
    text: |
      The app is installed, but its icon isn't on the Home screen. Maybe it's on another page or in a folder, or maybe it was never on the Home screen at all.
    compare:
      - text: Install the app again
        why: No need. It's on the phone; only its icon is somewhere else.
        good: false
      - text: Search for it on the phone
        why: Good. Search finds the app wherever its icon is.
        good: true
  - title: Open search
    kind: do
    only: [android]
    away: true
    text: Go to the Home screen and swipe up from the bottom (1). The list of all apps opens. At the top, press the search bar (2).
    image:
      src: media/shared/findapp/find-app-android.svg
      alt: 'Two Android phones. 1: on the Home screen, an arrow from the bottom up. 2: in the list of apps, the search bar at the top is ringed.'
    tip: See “All apps”? Press it.
  - title: Open search
    kind: do
    only: [iphone]
    away: true
    text: Go to the Home Screen. At the bottom, above the row of apps, press **Search** (1). A search box and the keyboard appear.
    image:
      src: media/shared/findapp/find-app-iphone.svg
      alt: 'Two iPhones. 1: at the bottom of the Home Screen, above the row of apps, a small search button is ringed. Next to it, the search screen with a box above the keyboard.'
      marked: [Search]
    tip: No “Search” button? Swipe down on the middle of the Home Screen.
  - title: Type the name
    kind: do
    only: [android]
    away: true
    text: 'Try it with the clock: type “Clock” (1) and press the clock icon (2). When you look for another app, its first few letters are enough.'
    image:
      src: media/shared/findapp/find-app-android-type.svg
      alt: 'Two Android phones. 1: the search bar with a typed word is ringed. 2: below it, the clock icon is ringed. Next to it, the clock app is open.'
    tip: Nothing found? Try the name in the language your phone uses. Still no sign of your app? It may have been deleted; install it again from Google Play.
  - title: Type the name
    kind: do
    only: [iphone]
    away: true
    text: 'Try it with the clock: type “Clock” (1) and press the clock icon at the top (2). When you look for another app, its first few letters are enough.'
    image:
      src: media/shared/findapp/find-app-iphone-type.svg
      alt: 'Two iPhones. 1: above the keyboard, the search box with a typed word is ringed. 2: at the top of the screen, the clock icon is ringed. Next to it, the clock app is open.'
    tip: Nothing found? Try the name in the language your phone uses. Still no sign of your app? It may have been deleted; install it again from the App Store.
  - title: Drag it to the Home screen
    kind: do
    only: [android]
    away: true
    text: To find it straight away next time, open the list of apps again. Hold your finger on the app's icon (1) and drag until the Home screen appears. Put the icon in a free spot (2).
    image:
      src: media/shared/findapp/find-app-drag-android.svg
      alt: 'Two Android phones. 1: in the list of apps, the clock icon is ringed, with a finger on it and a dotted arrow from it. 2: on the Home screen, the clock icon in a free spot is ringed.'
    tip: A menu appeared? Keep your finger down and keep dragging. No Home screen yet? Drag the icon to the top or bottom edge of the screen.
  - title: Drag it to the Home Screen
    kind: do
    only: [iphone]
    away: true
    text: To find it straight away next time, find the app in Search again. Hold your finger on its icon (1) and drag; Search closes. Put the icon in a free spot on the Home Screen (2).
    image:
      src: media/shared/findapp/find-app-drag-iphone.svg
      alt: 'Two iPhones. 1: at the top of the search screen, the clock icon is ringed, with a finger on it and a dotted arrow from it. 2: on the Home Screen, the clock icon in a free spot is ringed.'
    tip: Doesn't work? Swipe left past all your Home Screen pages to open App Library. There, hold your finger on the app until it moves to the Home Screen.
---
Search can't find the app? Most likely it was deleted. [Install an app](lesson:34-install-app) shows how to install it again.

On a computer, search finds programs and files too: see [Find a file or a program by searching](lesson:138-search-computer).
