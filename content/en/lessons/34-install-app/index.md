---
# An everyday lesson: an app from the phone's own store. Not learner text.
# Facts checked 2026-12-24:
# - Android: "Open the Google Play Store … Search or browse for content. Select an item. Select Install"
#   (https://support.google.com/googleplay/answer/113409). The store's name on the phone is Play Store, and it
#   is on the phone already (https://support.google.com/googleplay/answer/190860). "Under the app's title,
#   check the star ratings and the number of downloads" and "We recommend that you get apps from Google Play"
#   (https://support.google.com/android/answer/9457058). The label of an ad: "Ads" or "Sponsored"
#   (https://support.google.com/googleplay/answer/11906913). To remove an app: Uninstall on its page
#   (https://support.google.com/googleplay/answer/13627402). All apps: swipe up on the screen
#   (https://support.google.com/android/answer/9079646).
# - The live page https://play.google.com/store/apps/details?id=org.wikipedia (signed out, 2026-12-24):
#   Wikipedia, maker Wikimedia Foundation, "50M+ Downloads", the Install button, no ads.
# - No official page names the word on the Android key that opens an installed app in every language we
#   write, so step 4 teaches the place (of two buttons, the one on the right), not the word.
# - Where the store's magnifying glass is: the help page says "At the top, search for an app or content";
#   on some phones it is at the bottom, and step 2's tip says so.
# - iPhone: the buttons at the bottom are "Today, Games, Apps, Arcade, Search"; "Tap an app's name or icon to
#   see … Ratings and reviews … Developer"; "tap Get (if the app is free) or the price"; "If required,
#   authenticate with Face ID, Touch ID, or your passcode"
#   (https://support.apple.com/guide/iphone/get-apps-iphc90580097/ios, iOS 27). The layout of an app's page (the
#   key beside the name, the row of facts whose fourth cell, the maker, runs off the screen) is drawn after the
#   picture on that page.
# - The iPhone's words are those of iOS 27.0.1 and 26.7.1 (applelocalization.com): AppStoreKit Get, Open, Ad;
#   SpringBoardHome Remove App; AppDeletionUIHost Delete App. To remove an app: hold a finger on its sign
#   (https://support.apple.com/guide/iphone/remove-or-delete-apps-iph248b543ca/ios). App Library: swipe left
#   past the pages of the Home Screen
#   (https://support.apple.com/guide/iphone/find-and-use-your-apps-in-app-library-iph87abad19a/ios).
# - The live page https://apps.apple.com/us/app/wikipedia/id324715238: Wikipedia, Wikimedia Foundation, free.
#   A small country's store shows few ratings, so the iPhone step teaches the name and the maker, not the
#   number of ratings. The App Store shows no number of downloads.
# - The example is Wikipedia: free, no ads, no account, useful in any country, made by a non-profit, and its
#   name is written the same way in both stores and in every language. Translating: keep it.
# - Nobody has tried these steps on a real phone yet: the words come from the systems' strings and the
#   makers' pages.
# The format (See, Do, Your own, Test): step 1 shows three lines of a search and which is the real one,
# steps 2 to 4 are a real install on the learner's phone, step 5 is their own app.
# The pictures are drawings shared by all languages (media/shared/apps/). They hold no words, only the names
# Wikipedia and Wikimedia Foundation (capture/picture-words.yaml). The stores' signs are drawn as plain
# signs (a triangle, a letter A), not as logos.
id: 34-install-app
status: published
translatedFrom: {lang: lt, source: "21952a1409ed", practice: "6708bee19145"}
order: 125
group: device
reviewed: 2026-12-24
title: Install an app
summary: Apps come from your phone's store. Find a useful one, check that it is the real one, install it and open it.
minutes: 5
recipe: how-to
level: everyday
teaches: [install-app]
platforms: [android, iphone]
short:
  - Open the app store of your phone. On an Android phone it is Play Store, on an iPhone App Store.
  - Press the magnifying glass and type the name of the app.
  - Check the name and the maker. The first line is often an ad.
  - Press **Install**, on an iPhone **Get**. Wait, then open the app.
  - Get apps from the store, not from a link in a message. A caller tells you to install one? Hang up.
explain:
  diagram: flow
  parts: [store, {show: package, look: amber}, smartphone]
  alt: 'From left to right: a shop, a yellow box and a phone.'
  lines:
    - The app store is like a shopping centre, only on your phone.
    - You find the shelf, take what you need and carry it home, to your phone.
    - Installing a free app costs nothing. But some then offer a paid subscription.
    - No longer need it? Throw it out. You can take it again later.
steps:
  - title: Which one is real?
    kind: read
    text: You will look for Wikipedia, a free encyclopedia. The store will show several lines. You tell the real app by its name and its maker.
    compare:
      - text: '**Ad** · a word game'
        why: An ad often comes first, though you did not look for it. On an Android phone its label is **Sponsored**, on an iPhone **Ad**.
        good: false
      - text: “Wikipidia” · made by an unknown company
        why: One letter of the name is different, and the maker is not the right one.
        good: false
      - text: “Wikipedia” · made by Wikimedia Foundation
        why: The name is exact and the maker is the real one. Install this one.
        good: true
  - title: Open the store and search
    kind: do
    only: [android]
    away: true
    text: |
      Open **Play Store** (1), the coloured triangle. Press the magnifying glass (2) and type **Wikipedia**. A list appears under the box. Press that name in it.
    image:
      src: media/shared/apps/store-android.svg
      alt: 'Two Android phones. 1, on the home screen the icon of the store, a triangle, is ringed. 2, at the top of the opened store the search box with a magnifying glass is ringed.'
      marked: [Play Store, magnifying glass]
      unmarked: {Wikipedia: later}
    tip: Cannot find the icon? Swipe up on the home screen and all your apps open. The magnifying glass is sometimes at the bottom of the screen. Does the store ask you to sign in? It needs a Google account.
  - title: Open the store and search
    kind: do
    only: [iphone]
    away: true
    text: |
      Open **App Store** (1), the blue icon with a white letter A. At the bottom right, press the magnifying glass (2) and type **Wikipedia**. A list appears. Press that name in it.
    image:
      src: media/shared/apps/store-iphone.svg
      alt: 'Two iPhones. 1, on the home screen the icon of the store, a letter A, is ringed. 2, at the bottom right of the opened store the round button with a magnifying glass is ringed.'
      marked: [App Store, magnifying glass]
      unmarked: {Wikipedia: later}
    tip: Cannot find the icon? Swipe left on the home screen to its last page. All your apps are there. Does the store ask you to sign in? It needs an Apple Account.
  - title: Check it and install it
    kind: do
    only: [android]
    away: true
    text: Press the name “Wikipedia”. On its page, under the name, the maker must be Wikimedia Foundation (1). If it is, press **Install** (2).
    image:
      src: media/shared/apps/page-android.svg
      alt: 'The page of an app in the store on an Android phone. Enlarged on the right: 1, under the name Wikipedia the maker, Wikimedia Foundation, is ringed. 2, the wide dark button is ringed.'
      marked: [Install]
    tip: Wikipedia's page shows millions of downloads. Do you see a price in place of **Install**? The app costs money. Wikipedia is free and has no ads.
  - title: Check it and install it
    kind: do
    only: [iphone]
    away: true
    text: In the list, press the name “Wikipedia”, not the ad above it. In the row with the stars, find the maker (1). If it is Wikimedia Foundation, press **Get** (2).
    image:
      src: media/shared/apps/page-iphone.svg
      alt: 'The page of an app in the store on an iPhone. Enlarged on the right: 1, at the end of the starred row, a person sign and the maker''s name, cut off, ringed. 2, the dark button by the name, ringed.'
      marked: [Get]
    tip: Is the maker's name cut off? Swipe the row with the stars to the left. Do you see a price in place of **Get**? The app costs money. Wikipedia is free and has no ads.
  - title: Open the app
    kind: do
    only: [android]
    away: true
    text: Wait until the app is installed. Two buttons appear in place of one. Press the one on the right, not “Uninstall”, and the app opens.
    image:
      src: media/shared/apps/open-android.svg
      alt: 'The same page once the app is installed. Enlarged on the right: two buttons in place of one, and the one on the right, dark, is ringed.'
    tip: Later you find the app among the others. Swipe up on the home screen. No longer need it? Open its page in the store and press **Uninstall**.
  - title: Open the app
    kind: do
    sensitive: true
    only: [iphone]
    away: true
    text: |
      The phone asks you to confirm, with your face, your finger or your passcode. Do what the screen shows. When the app is installed, **Open** appears in place of “Get”. Press it.
    image:
      src: media/shared/apps/open-iphone.svg
      alt: 'The same page once the app is installed. Enlarged on the right: by the name Wikipedia the dark button that opens the app is ringed.'
      marked: [Open]
    tip: Later you find the app on your home screen. No longer need it? Hold your finger on its icon, press **Remove App**, then **Delete App**.
  - title: Now the app you need
    kind: do
    away: true
    text: Search for an app you need, for example your bank's. Skip the ad (1), open the line with the exact name (2), check the maker and install.
    image:
      src: media/shared/apps/results.svg
      alt: 'Search results in the store on a phone. Enlarged on the right: 1, a dark ad label in the first line. 2, the second line is ringed.'
    tip: The maker must be the company or the office whose app you are looking for, your bank for example. The app offers “3 days free” and asks you to confirm? Later it takes the money by itself. Close that window with the cross.
    warning: 'A caller tells you to install an app? Hang up: that is how scammers take over a phone.'
---
You install an app for your bank, the weather or bus tickets in exactly the same way.
