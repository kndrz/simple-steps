---
# Safety lesson: an iPhone app asks whether it may track your activity across other apps and websites: ask it not to
#   track, and switch off such questions in Settings. Not learner text.
# Why: nearly every new app asks the same thing, and people press any button to make the question go away.
#   Neighbours: 324 (personalised ads), 156 (app permissions), 88 (site notifications).
# Facts (read 2026-12-28):
# - Apple's iPhone guide, Lithuanian ("Control app tracking permissions on iPhone", iph4f4cbd242): every app must ask
#   your permission before tracking you; Settings > Privacy & Security > Tracking; to stop any app from asking, turn
#   off "Allow Apps to Request to Track" at the top of the screen; in the list you can turn each app's permission
#   on or off.
# - The guide doesn't give the Lithuanian names of the question's buttons; in English they are "Ask App Not to
#   Track" (on top) and "Allow". The Lithuanian lesson describes the button instead of quoting it.
# - App Store Review Guidelines 3.2.2: an app may not require you to enable tracking to use it.
# Pictures: wordless drawings (media/shared/apptrack/).
id: 488-app-tracking
status: published
unverified: "the question is drawn from Apple's descriptions, not from a screenshot"
translatedFrom: {lang: lt, source: "5c3da860490a", practice: "88d48aeb88c7"}
order: 757
group: safe
reviewed: 2026-12-28
title: An app asks to track your activity? Say no
summary: A new app wants to track what you do in other apps and on websites, for ads. Ask it not to track you; in Settings you can switch off the questions themselves.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [app-tracking]
skills: {app-tracking: Stop apps tracking what you do elsewhere}
platforms: [iphone]
short:
  - An app asks whether it may track your activity across other apps and websites? It's for ads.
  - Choose the top button, **Ask App Not to Track**. The app works just the same.
  - To stop the questions, open Settings, Privacy & Security, Tracking, and switch off the top switch.
steps:
  - title: What the question means
    kind: read
    text: The app asks whether it may track what you do in other apps and on websites. That helps it show you ads aimed at you. With the top button (1) you ask it not to track you.
    image:
      src: media/shared/apptrack/ask.svg
      alt: 'A phone with a question over an app: a bold heading, three lines, two buttons one under the other. 1: the top button is ringed.'
  - title: Allow it or not
    kind: read
    text: The app works just the same, whichever you choose. Which do you choose?
    compare:
      - text: Allow tracking
        why: The app and its partners see what you do elsewhere and show you ads to match.
        good: false
      - text: Ask it not to track
        why: That works. The app works as before.
        good: true
  - title: Find the tracking settings
    kind: do
    away: true
    text: Open Settings and press **Privacy & Security** (1). Then press **Tracking** (2).
    image:
      src: media/shared/apptrack/settings.svg
      alt: 'Two phones. 1: in the settings list, the row with a blue hand sign is ringed. 2: in the next list, the second row with an orange sign is ringed.'
      marked: [Privacy & Security, Tracking]
    tip: Can't find it? Search Settings for “Tracking”.
  - title: Switch off the questions
    kind: do
    away: true
    text: Switch off **Allow Apps to Request to Track** (1). From now on, apps can't ask whether they may track you.
    image:
      src: media/shared/apptrack/switch.svg
      alt: 'A phone with the tracking settings. 1: at the top, the row with a switch that is on is ringed. Below, a list of apps with switches.'
      marked: [Allow Apps to Request to Track]
    tip: Already allowed an app? Switch it off in the list below.
---
Ads still follow you around? [Turn off personalised ads](lesson:324-ad-settings). Which apps see your location, microphone or camera: [the app permissions lesson](lesson:156-app-permissions).
