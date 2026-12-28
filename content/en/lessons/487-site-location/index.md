---
# Safety lesson: a site in Chrome asks "… wants to: Know your location": choose whether to allow it, and how to
#   change the answer later. Not learner text.
# Why: shop, map and parcel-locker sites ask where you are; people either press the first button or fear every
#   question. Neighbours: 88 (site notifications), 156 (app permissions on the phone), 39 (maps on the phone).
# Facts (read 2026-12-28):
# - Chromium's strings (components/components_strings.grd and chrome/app/generated_resources.grd, main branch; the
#   Lithuanian words found by the message ids): "… wants to", "Know your location", the keys "Allow while visiting
#   the site", "Allow this time", "Never allow"; the "View site information" panel with its "Location" row;
#   "Settings", "Privacy and security", "Site settings".
# - Google Maps on a computer: the location key (a target) at the bottom right, above the zoom keys.
# Pictures: wordless drawings (media/shared/sitelocation/).
id: 487-site-location
status: published
unverified: "the question and the site panel are drawn from Chromium's strings, not from a screenshot"
translatedFrom: {lang: lt, source: "acf061698c70", practice: "798c44249cb9"}
order: 756
group: safe
reviewed: 2026-12-28
title: A site wants to “know your location”? Choose whether to allow it
summary: Chrome asks whether a site may know where you are. A map needs it; a news site doesn't. You can always change the answer.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [site-location]
skills: {site-location: Decide whether a site may know where you are}
platforms: [windows, mac, chromebook]
short:
  - A site asks whether it may know where you are? Three buttons show under the address bar.
  - For a map or a search for the nearest parcel locker, “Allow this time” is right.
  - For a site that has no need, choose “Never allow”.
  - Changed your mind? Click the sign at the left of the address bar and switch off “Location”.
steps:
  - title: What the question looks like
    kind: read
    text: A box appears under the address bar. It shows the site's address, the words “wants to” and “Know your location” (1). Below are three buttons (2).
    image:
      src: media/shared/sitelocation/ask.svg
      alt: 'A computer with a shop page and a box under the address bar. 1: the line with a place sign is ringed. 2: three buttons, one under another, are ringed.'
  - title: Which button to choose
    kind: read
    text: A news site wants to know where you are. Which button do you click?
    compare:
      - text: Allow while visiting the site
        why: It will see where you are every time you visit. News doesn't need that.
        good: false
      - text: Never allow
        why: That works. You'll read the news just the same.
        good: true
    tip: For a map or a search for the nearest parcel locker, “Allow this time” is right. Next time the site asks again.
  - title: Try it on a map
    kind: do
    text: Ask the map to show where you are.
    open: {url: https://www.google.com/maps, name: Google Maps}
    there: Click the target sign at the bottom right (1), then **Allow this time** (2).
    image:
      src: media/shared/sitelocation/maps.svg
      alt: 'A map on a computer and a box with three buttons. 1: the target sign at the bottom right is ringed. 2: the middle button is ringed.'
      marked: [Allow this time]
    tip: No box? You've already answered this site before. The next step shows how to change that.
  - title: Changed your mind?
    kind: do
    away: browser
    text: Click the sign at the left of the address bar (1). In the panel that opens, switch off **Location** (2).
    image:
      src: media/shared/sitelocation/change.svg
      alt: 'A map on a computer and a panel under the address bar. 1: the sign at the left of the address bar is ringed. 2: the switch in the row with a place sign is ringed.'
      marked: [Location]
    tip: Which sites have you already allowed? In the menu with three dots, choose **Settings**, then **Privacy and security**, **Site settings** and **Location**.
---
Sites also ask whether they may send you notifications: [how to stop them](lesson:88-site-notifications). On the phone, the same thing is done with [app permissions](lesson:156-app-permissions).
