---
# Computer lesson: connect a laptop to Wi-Fi. Not learner text.
# Why: lesson 37 is phones only; a new laptop, a hotel or a library needs the same. Lesson 140 (find the password) is
# the neighbour.
# Sources (read 2026-12-26): Windows 11, the network sign in the taskbar, the arrow "Manage Wi-Fi connections", the
# network, Connect, the password, Next (Microsoft "Connect to a Wi-Fi network in Windows"); Chromebook, the time at the
# bottom right, the network, the password, Connect (Google 1047420); Mac, the Wi-Fi menu in the menu bar, the network,
# the password, Join (Apple mchlp1180). Nobody saw the screens, so unverified. Drawings without words
# (media/shared/laptop-wifi/).
id: 142-laptop-wifi
status: published
order: 382
group: device
reviewed: 2026-12-26
unverified: "The words come from Microsoft's, Google's and Apple's help; nobody saw the screens"
translatedFrom: {lang: lt, source: "3ae2ebef3b6d", practice: "344f7b05504f"}
title: Connect your computer to Wi-Fi
summary: A new computer, a hotel or a library? The Wi-Fi sign is by the clock; the password is on the sticker or with your host.
minutes: 3
recipe: how-to
level: everyday
teaches: [connect-wifi-computer]
skills: {connect-wifi-computer: Connect a computer to Wi-Fi}
platforms: [windows, mac, chromebook]
short:
  - Click the Wi-Fi sign by the clock (Chromebook, the time itself; Mac, at the top right).
  - In the list, click your network.
  - Type the password and click “Connect” (Windows, “Next”; Mac, “Join”).
  - Arcs by the clock? You're connected. Next time the computer connects by itself.
steps:
  - title: Find the network and the password
    kind: read
    text: |
      At home, look on the router's sticker. The name (1) is often marked “SSID” or “WLAN”, the password (2) “Password” or “Key”. In a hotel, ask the staff. No internet on the computer yet? Read this lesson on your phone.
    image:
      src: media/shared/wifi/router-label.svg
      alt: 'A router with two antennas, its sticker enlarged. 1: the line with a Wi-Fi sign, the network name. 2: the line with a key sign, the password.'
    tip: The sticker's password doesn't work? Lesson 140 shows how to find it on a phone that's already connected.
  - title: Open the list of networks
    kind: do
    only: [windows]
    away: true
    text: At the bottom right, click the network sign (1); before you connect, it's a globe. By Wi-Fi, click the arrow (2), then your network (3) and **Connect** (4).
    image:
      src: media/shared/laptop-wifi/wifi-windows.svg
      alt: 'A screen. 1: the signs by the clock. 2: the arrow on the blue Wi-Fi tile. 3: the first network line. 4: the blue button under it.'
      marked: [Connect]
    tip: The arrow is called “Manage Wi-Fi connections”. The Wi-Fi tile is grey? Click it first to turn Wi-Fi on.
  - title: Open the list of networks
    kind: do
    only: [mac]
    away: true
    text: At the top right, click the Wi-Fi sign (1), then your network (2).
    image:
      src: media/shared/laptop-wifi/wifi-mac.svg
      alt: 'A screen. 1: in the top bar, on the right, the Wi-Fi sign is outlined. 2: in the list that opens, the first network line is outlined.'
    tip: Don't see your network? At the bottom of the list, click **Other Networks**.
  - title: Open the list of networks
    kind: do
    only: [chromebook]
    away: true
    text: At the bottom right, click the time (1). Click the arrow on the Wi-Fi tile (2), then your network (3).
    image:
      src: media/shared/laptop-wifi/wifi-chromebook.svg
      alt: 'A screen. 1: at the bottom right, the time is outlined. 2: in the window that opens, the arrow on the blue Wi-Fi tile is outlined. 3: in the list, the first network line is outlined.'
    tip: The Wi-Fi tile is grey? Click it first to turn Wi-Fi on.
  - title: Type the password
    kind: do
    away: true
    sensitive: true
    text: Type the password (1) exactly as on the sticker; Windows calls it the network security key. Click the blue button (2). Wi-Fi arcs appear by the clock; you're connected.
    image:
      src: media/shared/laptop-wifi/wifi-password-computer.svg
      alt: 'A screen. In a window, 1: the password box with dots is outlined. 2: at the bottom, the blue button is outlined. The box may also sit inside the list of networks.'
    tip: On Windows the button is “Next”, on a Chromebook “Connect”, on a Mac “Join”. Capital and small letters differ. In a hotel, a page may open asking you to accept its rules.
---
On public Wi-Fi, in a café or a station, avoid signing in to your bank. Do it at home or on mobile data.
