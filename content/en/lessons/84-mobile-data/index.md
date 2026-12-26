---
# Device lesson: how much mobile data is used, and how not to run past the plan by accident. Not learner text.
# Why: at the month's end the internet slows down or an extra charge appears; the phone shows what ate the data.
# Facts (2026-12-25):
# - Samsung (Android): Settings › Connections › Data usage › Mobile data usage; the gear › Set data warning / Set data
#   limit (Samsung support). Other Android phones are similar, so the step teaches a settings search.
# - An iPhone counts from the last Reset Statistics, not from the plan's month; the provider's figure is the true one.
#   Wi-Fi Assist may use mobile data on very weak Wi-Fi, hence “usually”.
# - iPhone: Settings › Cellular (Mobile Data); below, the apps and their switches, the current period, Reset
#   Statistics (https://support.apple.com/HT201299).
# A fork: take the words from your country's Samsung and Apple help pages.
# Pictures: drawings without words, shared by every language (media/shared/data/ and shared/basics/settings-search.svg):
# iPhone Settings with a green line and an antenna sign; the amount of data used with a bar and the list of apps; the
# Android gear and a warning switch turned on; the iPhone list of apps with switches, one outlined. Small parts are shown
# again, enlarged, beside the phone. No words, every text is a bar.
id: 84-mobile-data
status: published
translatedFrom: {lang: lt, source: "62de6226338b", practice: "1f001e1fd82e"}
order: 312
group: device
reviewed: 2026-12-25
unverified: "Samsung's words come from its help page; nobody checked the iPhone setting's name in your language or other Android phones' words"
title: See how much mobile data you've used
summary: Is the internet slow at the end of the month? The phone shows how much data is used and which app ate the most.
minutes: 4
recipe: how-to
level: everyday
teaches: [mobile-data]
skills: {mobile-data: See your mobile data use}
platforms: [android, iphone]
short:
  - On Android, search Settings for “Data usage”; on an iPhone, open “Cellular”.
  - At the top you see how much is used; below, which apps use the most.
  - On Android, set a warning; on an iPhone, turn off data for a hungry app.
  - At home, use Wi-Fi; it usually doesn't use your plan.
steps:
  - title: Open data usage
    kind: do
    only: [android]
    away: true
    text: Open Settings. At the top, press the magnifying glass (1), type “Data usage” and open the first line (2). On a Samsung, then press “Mobile data usage”.
    image:
      src: media/shared/basics/settings-search.svg
      alt: 'Two Android phones. 1, at the top of Settings, the search box with a magnifying glass, outlined. 2, after typing, the first line found, outlined.'
    tip: On a Samsung, Connections › Data usage › Mobile data usage. On other phones, Network & internet.
  - title: Open data usage
    kind: do
    only: [iphone]
    away: true
    text: Open Settings and press the line with a green antenna sign (1).
    image:
      src: media/shared/data/data-open-iphone.svg
      alt: 'iPhone Settings. 1, the line with a green square and an antenna sign, outlined.'
    tip: The line is called “Cellular” or “Mobile Data”. No such line on your iPad? It has no SIM card, so there is nothing to count.
  - title: See how much is used
    kind: do
    away: true
    text: At the top you see how much data is used this period (1). Below are the apps; the one that ate the most is often first (2).
    image:
      src: media/shared/data/data-usage.svg
      alt: 'A phone with data usage and, beside it, its top part enlarged. 1, at the top, a number with a bar, outlined. 2, the first app in the list, outlined.'
    tip: Your provider's app or bill shows how much data your plan has. An iPhone counts from the last time you pressed “Reset Statistics” (at the bottom of the list). Your provider's app shows the true month.
  - title: Set a warning
    kind: do
    only: [android]
    away: true
    text: Press the gear (1). No gear? Press “Data warning & limit”. Turn on the warning (2), press the line with the number and type a little less than your plan has.
    image:
      src: media/shared/data/data-warn-android.svg
      alt: 'A phone, its top corner enlarged beside it, and below that the next page, enlarged. 1, at the top right, the gear, outlined. 2, on the next page, a line with a green switch turned on, outlined.'
    warning: “Set data limit” turns mobile data off at the limit; only Wi-Fi works then.
  - title: Turn off a hungry app
    kind: do
    only: [iphone]
    away: true
    text: In the list, find the app that uses a lot and turn off the switch beside it (1). It then works only on Wi-Fi.
    image:
      src: media/shared/data/data-app-iphone.svg
      alt: 'A phone with a list of apps and, beside it, the top three lines enlarged, each with a green switch. 1, the switch on the second line, turned on, outlined.'
---
Videos and video calls use the most data. At home, use Wi-Fi.
