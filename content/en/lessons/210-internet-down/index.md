---
# Lesson: the internet stopped working at home; find where the problem is. Not learner text.
# Why: people call for help at once, though one comparison and a router restart are often enough.
# Sources (pages opened and read 2026-12-26):
# - Where the problem is (Microsoft, "Fix Wi-Fi connection issues in Windows",
#   https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows):
#   connected but still in trouble, "the problem might be with a specific app or website"; another device connects, "the source
#   of the problem is likely due to your device". Apple (https://support.apple.com/en-us/111786): "If you can't get online using
#   your other devices, there might be a service outage. Contact your ISP."
# - Why mobile data goes off for the comparison: "Connectivity Assist uses cellular data to improve your connection when Wi-Fi
#   is slow or unusable" (https://support.apple.com/en-us/127686); a Pixel's "Auto-switch to mobile network" when "There's no
#   internet connection over Wi-Fi" (https://support.google.com/pixelphone/answer/6183600).
# - Wi-Fi on, airplane mode off: the same Microsoft, Apple and Pixel pages; the Pixel page also says to restart the phone.
#   Mac: "Restart your Mac" (https://support.apple.com/en-us/101588).
# - Where the buttons are: Android, swipe down from the top, twice for all of them, dimmed means off
#   (https://support.google.com/android/answer/9083864); Samsung, "from the top right corner"
#   (https://www.samsung.com/us/support/answer/ANS10002524/); iPhone, down from the top right, iPhone SE up from the bottom
#   (Control Center, https://support.apple.com/lt-lt/guide/iphone/iph59095ec58/ios, read in Lithuanian); Windows, the network,
#   volume or battery icon on the taskbar, then Airplane mode ("Essential Network Settings and Tasks in Windows",
#   support.microsoft.com); Mac, the Wi-Fi icon in the menu bar, "Turn Wi-Fi on or off"
#   (https://support.apple.com/guide/mac-help/mchlfad426fa/mac); Chromebook, the time at the bottom right
#   (https://support.google.com/chromebook/answer/1047420, read in Lithuanian).
# - Cables and lights: "Check that all cords and cables are secure at both ends. Wait a few minutes, until the lights on the
#   modem and router are working right" (the Pixel page).
# - The restart: Microsoft, "Wait at least 30 seconds or so", the modem first, then the router, "Wait a few minutes", everyone
#   on the Wi-Fi is "temporarily disconnected", "Some modems have a backup battery". Google Play help says 30 seconds
#   (https://support.google.com/googleplay/answer/2651367), and so does TP-Link: "unplugging it for 30 seconds and
#   plugging it back in. Your settings stay intact" (page below); other Google pages say 15 seconds (Pixel) and 2-3 minutes (Nest,
#   https://support.google.com/googlehome/answer/6246479). The lesson takes "at least 30 seconds".
# - The reset hole: "All current settings will be deleted … internet settings, the SSID and the password"
#   (https://www.asus.com/support/faq/1000925/); "a small, recessed button on the back or bottom", "erasing your WiFi password,
#   network name" (tp-link.com/ph/blog/1886, "How to Factory Reset a TP-Link Router").
# - The provider: "there could be a service outage, or they could need to reset your connection" (the Pixel page).
# This website does not work offline, so the lesson does not promise it: read it beforehand, print it (the site can do that)
#   or open it over mobile data.
# "Router (the internet box)" as in lessons 37 and 140; it stands for a modem or a fibre box too. The call in step 5 is made up.
# Pictures: wordless drawings shared by every language, media/shared/internet/: compare-*.svg (another website, another device),
#   device-*.svg (where airplane mode and Wi-Fi are on each device, drawn as the learner would find them: airplane mode on,
#   Wi-Fi off), router-check.svg (lights, socket, cable), router-restart.svg (plug out, 30 seconds, plug in).
id: 210-internet-down
status: published
unverified: "nobody walked the steps on a real device; the ways come from Google, Samsung, Microsoft and Apple help pages. Not seen: exactly where the airplane and Wi-Fi buttons sit in the panel; every maker's router has its own lights and cables"
translatedFrom: {lang: lt, source: "ce3a0351ce01", practice: "b2509c4bae32"}
order: 480
group: device
reviewed: 2026-12-26
title: No internet at home? Find the problem
summary: One comparison shows whether it's a website, your device or the internet in your whole home. Then restarting the router may be enough.
minutes: 5
recipe: how-to
level: everyday
teaches: [internet-down]
uses: [connect-wifi]
skills: {internet-down: Find out why the internet at home doesn't work}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - This lesson won't open without internet, so read it beforehand. When you need it, a phone can open it over mobile data.
  - Try another website, then another device. That shows you where the problem is.
  - Only one device has trouble? Check that its Wi-Fi is on and airplane mode is off.
  - Nothing works anywhere? Unplug the router, wait at least 30 seconds, plug it in and wait a few minutes.
  - Still nothing? Call your internet provider. Don't press the “Reset” button on the router.
steps:
  - title: Compare
    kind: do
    only: [android, iphone]
    away: true
    text: First turn off mobile data on the phone. Open another website (1). If it works, probably only the first one has trouble, so wait. If not, try another device on the same Wi-Fi (2). Then turn mobile data on again.
    image:
      src: media/shared/internet/compare-phone.svg
      alt: 'A phone and a computer screen. 1: the address bar in the phone''s browser is ringed; under it a warning sign, the website didn''t open. 2: the computer screen is ringed; the website opened there.'
    tip: Why turn off mobile data? When the internet at home stops, a phone may switch to mobile data by itself, and everything seems to work.
  - title: Compare
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Open another website (1). If it works, probably only the first one has trouble, so wait. If not, try another device on the same Wi-Fi (2). If that is a phone, turn off its mobile data for this test, then on again.
    image:
      src: media/shared/internet/compare-computer.svg
      alt: 'A computer screen and a phone. 1: the address bar in the computer''s browser is ringed; under it a warning sign, the website didn''t open. 2: the phone is ringed; the website opened there.'
    tip: Why turn off mobile data? When the internet at home stops, a phone may switch to mobile data by itself, and everything seems to work.
  - title: Only the phone has trouble
    kind: do
    only: [android]
    away: true
    text: Swipe down from the top right corner, twice if needed. If the airplane button (1) is bright, press it. If “Wi-Fi” or “Internet” (2) is dim, press it and turn it on. No help? Restart the phone.
    image:
      src: media/shared/internet/device-android.svg
      alt: 'A phone with an arrow down from the top right corner, and the panel of buttons enlarged. 1: the airplane button, on, is ringed. 2: the Wi-Fi button, off, is ringed.'
    tip: A list of networks opened? Choose your home network. The lesson “Phone stuck? Restart it” shows how to restart.
  - title: Only the phone has trouble
    kind: do
    only: [iphone]
    away: true
    text: Swipe down from the top right corner (with a Home button, swipe up from the bottom). If the airplane button (1) is bright, press it. If Wi-Fi (2) is dim, press it too. No help? Restart the phone.
    image:
      src: media/shared/internet/device-iphone.svg
      alt: 'An iPhone with an arrow down from the top right corner, and four round buttons enlarged. 1: the airplane button, on, is ringed. 2: the Wi-Fi button, off, is ringed.'
    tip: In Settings, the name of your home network should stand next to Wi-Fi. The lesson “Phone stuck? Restart it” shows how to restart.
  - title: Only the computer has trouble
    kind: do
    only: [windows]
    away: true
    text: At the bottom right, click the network, sound or battery sign (1). If the airplane button (2) is bright, click it to end airplane mode. If Wi-Fi (3) is dim, click it too. No help? Restart the computer.
    image:
      src: media/shared/internet/device-windows.svg
      alt: 'A Windows screen. 1: the network, sound and battery signs at the right of the taskbar are ringed. In the panel above them, 2: the airplane button, on, is ringed; 3: the Wi-Fi button, off, is ringed.'
    tip: Is the computer connected with a cable? Check that the cable sits firmly in the computer and in the router.
  - title: Only the computer has trouble
    kind: do
    only: [mac]
    away: true
    text: At the top right of the screen, click the Wi-Fi sign (1). If the switch (2) is off, click it to turn it on. Your home network should be marked in the list. No help? Restart the computer.
    image:
      src: media/shared/internet/device-mac.svg
      alt: 'A Mac screen. 1: the dim Wi-Fi sign in the bar at the top is ringed. 2: in the window that opened under it, a switch that is off is ringed.'
    tip: No Wi-Fi sign? Next to the time, click the Control Center sign, two switches one above the other.
  - title: Only the computer has trouble
    kind: do
    only: [chromebook]
    away: true
    text: At the bottom right, click the time (1). If the Wi-Fi button (2) is dim, click it and turn Wi-Fi on. Then choose your home network. No help? Restart the computer.
    image:
      src: media/shared/internet/device-chromebook.svg
      alt: 'A Chromebook screen. 1: the time at the bottom right is ringed. 2: in the panel that opened above it, the Wi-Fi button, off, is ringed.'
    tip: The lesson about restarting a computer shows how to do it.
  - title: Nothing works anywhere at home
    kind: do
    away: none
    text: Look at the lights (1) on your router (the internet box). If they're dark, check that the power cable sits firmly in the socket (2) and in the router. Then push in the other cables too (3).
    image:
      src: media/shared/internet/router-check.svg
      alt: 'A router with two antennas. 1: its three lights are ringed. 2: a wall socket with the plug in it is ringed. 3: the plug of the internet cable at the router''s side is ringed.'
    tip: Still no lights? Test the socket with a lamp or something else that needs power.
  - title: Restart the router
    kind: do
    away: none
    text: Unplug the router (1). After at least 30 seconds, plug it in (2) and wait a few minutes. If you have two boxes, unplug both, and start with the one the provider's cable goes into.
    image:
      src: media/shared/internet/router-restart.svg
      alt: 'On the left, a router with no lights; 1: its plug, out of the socket, is ringed. In the middle, a timer with the number 30. On the right, the lights are on; 2: the socket with the plug in is ringed.'
    warning: Don't press “Reset”; it erases the settings.
    tip: Plug in the second box when the first one's lights stop blinking. Unplugged, but the lights are still on? The box may have a battery. Ask your provider.
  - title: Still nothing? Call
    kind: read
    text: Call your internet provider; there may be a fault. Say that nothing works on any device, which lights are on, and that you have restarted the router. Here is a call we made up.
    example:
      call:
        - me: Hello. The internet at home hasn't worked since this morning, on the phone or the computer.
        - them: Have you tried restarting the router?
        - me: Yes, it was unplugged for half a minute. Two lights are green, one is blinking red.
        - them: Thank you, I'll check your line.
    tip: Look for the provider's number on a bill or in your contract. Take a photo of it now, while the internet works. The provider's website may show faults too. Open it on mobile data.
---
When the internet stops, this website won't open either. So read the steps now, or print them. When you need the lesson, open it on a phone: turn off Wi-Fi and turn on mobile data.
