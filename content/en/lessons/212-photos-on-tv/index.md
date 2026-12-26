---
# Lesson: the phone's photos on the TV screen. Not learner text.
# Why: looking at family photos together on a big screen instead of passing a small phone around.
# Neighbours: lesson 118 (photos to a computer by cable) and lesson 177 (phone and car: menus that differ, a code).
# Facts (every page opened and read 2026-12-26):
# - Google Photos, Android (https://support.google.com/photos/answer/6295590): "Uses the same Wi-Fi network as your
#   Chromecast"; choose the photo, More (the sign is three dots) › "Cast", choose the device; "You can swipe between
#   photos"; to end, "Cast" › "Stop casting". For other makers' TVs it names Smart View or Screen Cast from Quick Settings,
#   and AirPlay on an iPhone. The iPhone version of the page (&co=GENIE.Platform%3DiOS): More › "Cast", to end "Disconnect".
# - What works with Google Cast (https://support.google.com/chromecast/answer/3006709): Chromecast, Google TV Streamer, "TV
#   with Google Cast"; on from the start on Android TV and Google TV, switched on in the settings of other TVs
#   (https://support.google.com/googlecast/answer/7020323).
# - Samsung (https://www.samsung.com/us/support/answer/ANS10001896/): swipe down, "Smart View", choose the TV, "Start now",
#   "If prompted, enter a PIN or allow access"; to end, the Smart View icon and "Disconnect"; "Exactly what's showing on
#   your phone will appear on the TV", hence the words about messages and codes.
# - No smart TV, or no wireless way: a casting device, or an HDMI adapter (USB-C phones; others not guaranteed); AirPlay is
#   switched on in the TV's settings (Samsung's page read in Lithuanian,
#   https://www.samsung.com/lt/support/tv-audio-video/what-is-screen-mirroring-and-how-do-i-use-it-with-my-samsung-tv/).
#   A cable from a Pixel works from Pixel 8 on (https://support.google.com/pixelphone/answer/2865484).
# - iPhone (https://support.apple.com/guide/iphone/iphd29858fd3/ios): the same Wi-Fi; Photos, the photo, the Share sign,
#   "Swipe up", the AirPlay sign, the TV or Apple TV 4K; a passcode on the TV is entered on the iPhone; to end, the sign near
#   the top of the screen and "Turn off AirPlay". Screen Mirroring is separate, in Control Center
#   (also https://support.apple.com/en-us/102661, 2026-11-12).
# - Apple's pages about HDMI adapters (105099, 108399) did not open (error 429), so the cable is described in general only.
# Pictures: wordless drawings shared by every language (media/shared/tv/cast-*.svg); the "photo" in them is a drawn dog in a
#   meadow, the TV follows no one maker. cast-wifi.svg: the same network line on the TV and the phone; cast-open-android.svg:
#   three dots, then the menu line with the cast sign; cast-open-iphone.svg: the Share sign, then the line with the AirPlay
#   sign; cast-choose.svg: a list of TVs, a code on the TV and its boxes on the phone; cast-show-android.svg,
#   cast-show-iphone.svg: the swipe and the sign at the top; cast-whole.svg (question 1): the whole phone screen with a
#   message on the TV.
# Translating: take the button names from the same pages in your language.
id: 212-photos-on-tv
status: published
translatedFrom: {lang: lt, source: "a00b708d2c80", practice: "03d751c5f7e1"}
unverified: "nobody went through the steps on a real phone and TV: the words come from Google's, Samsung's and Apple's help pages; not seen: where in the window the AirPlay line stands, what the code window looks like, and whether a TV's settings always show its name"
order: 482
group: device
reviewed: 2026-12-26
title: Show your phone's photos on the TV
summary: Look at family photos together on a big screen. The phone stays in your hand and the photos are on the TV.
minutes: 5
recipe: how-to
level: everyday
teaches: [photos-on-tv]
skills: {photos-on-tv: Show a phone's photos on the TV}
platforms: [android, iphone]
short:
  - You need a smart TV or a streaming box. The phone and the TV must be on the same Wi-Fi network.
  - On an Android phone, open a photo in Google Photos, press the three dots, then **Cast**.
  - On an iPhone, press the Share sign, then **AirPlay**.
  - Choose your own TV, not a neighbour's. If it shows a code, type the code on the phone.
  - If you show the whole phone screen, everyone also sees messages that arrive. Disconnect when you finish.
steps:
  - title: Will your TV work?
    kind: read
    text: To send photos without a cable, you need a smart TV, or a streaming box connected to the TV. Which one is yours?
    compare:
      - text: A smart TV that plays YouTube
        why: It will probably work. In its settings, look for Google Cast (Android) or AirPlay (iPhone). You know for sure when the phone finds the TV.
        good: true
      - text: An ordinary TV with a Chromecast or an Apple TV box
        why: This works. A Chromecast takes photos from Android, an Apple TV from an iPhone.
        good: true
      - text: An ordinary TV with no internet and no box
        why: It won't work without a cable. You need a box, or an HDMI adapter and a cable. Adapters don't suit every phone, so tell the shop your model.
        good: false
  - title: Join the same Wi-Fi
    kind: do
    away: true
    text: Put the phone on the same Wi-Fi as the TV. Turn on the TV and find the network's name in its settings (1). Choose it in the phone's Wi-Fi settings (2). On mobile data, the phone won't find the TV.
    image:
      src: media/shared/tv/cast-wifi.svg
      alt: "A TV and a phone. 1: in the TV's settings, the Wi-Fi line with a house sign is outlined. 2: in the phone's list of networks, the line with the same house sign is outlined."
    tip: Visiting someone? Ask them for the Wi-Fi password. Is the TV connected by cable? Join the Wi-Fi of the same home.
  - title: Open the photo
    kind: do
    only: [android]
    away: true
    text: Open a photo in Google Photos. Press the three dots (1), then **Cast** (2). The TV will show only the photo, not the whole phone screen.
    image:
      src: media/shared/tv/cast-open-android.svg
      alt: 'Two Android phones with a drawn dog in a meadow. 1: the three dots at the top right are outlined. 2: in the menu that appeared, the line with a sign of a screen and waves is outlined.'
      marked: [three dots, Cast]
    tip: Doesn't work, and both phone and TV are Samsung? Swipe down, press “Smart View”, choose the TV and press “Start now”. But then everyone sees your whole screen, even messages and codes.
  - title: Open the photo
    kind: do
    only: [iphone]
    away: true
    text: Open a photo in **Photos**. Press the Share sign (1). Swipe the window up and press **AirPlay** (2). Don't choose Screen Mirroring. With it, everyone would see your messages and codes too.
    image:
      src: media/shared/tv/cast-open-iphone.svg
      alt: 'Two iPhones with a drawn dog. 1: at the bottom left, the square with an arrow pointing up is outlined. 2: in the next window, the line with a screen and a triangle is outlined, beside an arrow up.'
      marked: [Share sign, AirPlay]
      unmarked: {Photos: earlier}
    tip: Do you have a Chromecast? Install the Google Photos app. Open a photo in it, press the three dots and “Cast”.
  - title: Choose your TV
    kind: do
    away: true
    sensitive: true
    text: In the list, press your own TV's name (1), not a neighbour's. If the TV shows a code, type it on the phone (2). If the TV asks for permission, choose “Allow” with the remote.
    image:
      src: media/shared/tv/cast-choose.svg
      alt: "1: in the phone's list of two TVs, the first one, with the number 55, is outlined. The TV shows the code 4821. 2: on the phone, the boxes for the code are outlined."
    tip: TV not in the list? Check that it is on and on the same Wi-Fi. Still not there? Look for AirPlay or Google Cast in its settings. Not sure which one is yours? Look for its name in the TV's settings.
  - title: Look, then disconnect
    kind: do
    only: [android]
    away: true
    text: Swipe the photo sideways (1), and the next one shows on the TV. Finished? Press the Cast sign (2), then **Stop casting**. If you used Smart View, press its icon and “Disconnect”.
    image:
      src: media/shared/tv/cast-show-android.svg
      alt: 'An Android phone and a TV show the same drawn dog. 1: an arrow to the left on the photo is outlined. 2: at the top right, the sign of a screen and waves is outlined.'
      marked: [Cast sign]
      unmarked: {Stop casting: later}
    tip: Nothing on the TV? Touch the photo on the phone once more.
  - title: Look, then disconnect
    kind: do
    only: [iphone]
    away: true
    text: Swipe the photo sideways (1), and the next one shows on the TV. Finished? Press the AirPlay sign at the top of the screen (2), then **Turn off AirPlay**.
    image:
      src: media/shared/tv/cast-show-iphone.svg
      alt: 'An iPhone and a TV show the same drawn dog. 1: an arrow to the left on the photo is outlined. 2: at the top right, the sign of a screen and a triangle is outlined.'
      marked: [AirPlay sign]
      unmarked: {Turn off AirPlay: later}
    tip: Do you see the whole phone screen on the TV? That is Screen Mirroring. Swipe down from the top right corner, press its sign and “Stop Mirroring”.
---
The photos stay on your phone. The TV only shows them.
