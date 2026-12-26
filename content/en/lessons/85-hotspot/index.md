---
# Device lesson: sharing the phone's internet with a laptop (hotspot). Not learner text.
# Why: at a cottage, on a trip or when the home internet is down, a computer can use the phone's internet.
# Facts (2026-12-25):
# - Samsung: Settings › Connections › Mobile Hotspot and Tethering › Mobile Hotspot, switched on; the network name and
#   password show there (Samsung support). Other Android phones are similar, so the step teaches a settings search.
# - iPhone: Settings › Personal Hotspot › Allow Others to Join; the password under Wi-Fi Password
#   (https://support.apple.com/111785).
# - The computer joins it like any Wi-Fi; the plan's data is used.
# A fork: take the words from your country's Samsung and Apple help pages.
# Pictures: drawings without words, shared by every language (media/shared/hotspot/): a search and a line with a chain
# sign (Android) or a green line with a chain sign (iPhone), then the switch, the network name and the password; a
# laptop and its corner enlarged: the Wi-Fi sign at the bottom right, the Wi-Fi key with its ›, the list of networks
# and a password box; the switch to turn off. No
# words, every text is a bar.
id: 85-hotspot
status: published
translatedFrom: {lang: lt, source: "616af379beab", practice: "87df4e0c46bd"}
order: 313
group: device
reviewed: 2026-12-25
sensitive: true
unverified: "Samsung's words come from its help page; nobody checked the iPhone setting's name in your language or other Android phones' words"
title: Share your phone's internet with a computer
summary: No Wi-Fi nearby? Your phone can share its internet with your laptop.
minutes: 4
recipe: how-to
level: confident
teaches: [hotspot]
uses: [connect-wifi]
skills: {hotspot: Share your phone's internet}
platforms: [android, iphone]
short:
  - On Android, search Settings for “hotspot”; on an iPhone, open “Personal Hotspot”.
  - Turn on the switch and note the network name and password.
  - On the computer, choose that network and type the password.
  - Turn it off when you're done; otherwise it uses your plan's data.
steps:
  - title: Turn on the hotspot
    kind: do
    only: [android]
    away: true
    text: In Settings, search for “hotspot” and open the line (1). Turn on the switch (2). Below, you see the network name and password (3).
    image:
      src: media/shared/hotspot/hotspot-on-android.svg
      alt: 'A phone, an arrow and the next page, enlarged. 1, under the search, a line with a chain sign, outlined. 2, a green switch turned on, outlined. 3, under it, the network name and the password, outlined.'
    tip: On a Samsung phone, the way is Connections › Mobile Hotspot and Tethering › Mobile Hotspot.
  - title: Turn on the hotspot
    kind: do
    only: [iphone]
    away: true
    text: In Settings, press the green line with a chain sign (1). Turn on the switch (2). Below, you see the password (3); the network's name is the phone's name.
    image:
      src: media/shared/hotspot/hotspot-on-iphone.svg
      alt: 'An iPhone, an arrow and the next page, enlarged. 1, in Settings, a green line with a chain sign, outlined. 2, on the next page, a green switch turned on, outlined. 3, under it, two lines, outlined.'
    tip: The line is called “Personal Hotspot”. Not there? Look under “Cellular” or “Mobile Data”. An iPad without a SIM card can't share internet.
  - title: Connect the computer
    kind: do
    text: On the computer, at the bottom right, press the Wi-Fi sign (1), then the › arrow beside Wi-Fi. Choose the phone's network (2), press “Connect” and type the password from the phone (3).
    image:
      src: media/shared/hotspot/hotspot-laptop.svg
      alt: 'A laptop and its screen corner, enlarged. 1, lower right, the Wi-Fi sign, outlined. An arrow from the › of the Wi-Fi key to the networks. 2, the first network, outlined. 3, the password box, outlined.'
    tip: On a Mac, the Wi-Fi sign is at the top right. On an iPhone, keep the hotspot page open until the computer connects.
  - title: Turn it off when done
    kind: do
    away: true
    text: When you're done, turn off the same switch on the phone (1).
    image:
      src: media/shared/hotspot/hotspot-off.svg
      alt: 'A phone and, beside it, its top part enlarged. 1, a green switch turned on, outlined.'
    warning: A computer can use a lot of data in an hour; videos and updates quickly use up the plan.
---
The phone becomes a small Wi-Fi network. The computer joins it just like the Wi-Fi at home.
