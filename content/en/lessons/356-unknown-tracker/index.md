---
# Safety lesson: the phone warns that someone else's tracker is travelling with you. Not learner text.
# Why: a small tracker can be slipped into someone's bag or car to follow them. Phones notice it and warn, but the
#   first time the warning shows, it is not clear what to do.
# Facts (read 2026-12-28):
# - Android (Google help 13658562): tap the alert to open a map; "Play sound" makes the tracker sound; "Next steps"
#   lists what to do, including how to turn the tracker off; Settings › "Safety & emergency" › "Unknown tracker
#   alerts" ("Allow alerts"; "Scan now" takes about ten seconds); the Lithuanian page adds that alerts can come if
#   you borrow an item or travel with someone who has a tracker; go to a safe public place and contact law
#   enforcement or a trusted contact; Android 6 and up.
# - iPhone (Apple Personal Safety guide "Detect unwanted trackers", 2026-12): "Tap the notification"; "Tap continue and
#   then tap Play Sound, or, if available, tap Find Nearby"; "Check your belongings, such as a jacket pocket, bag, or
#   vehicle"; "Go to Settings > Notifications > scroll down to Tracking Notifications, then turn on Allow
#   Notifications"; Bluetooth and Location Services on, airplane mode off; think about your safety before disabling
#   an item; "If you feel your safety is at risk, contact your local law enforcement."
# Pictures: wordless drawings (media/shared/tracker/).
id: 356-unknown-tracker
status: published
unverified: "the iPhone alert and its buttons not seen on a real phone; the Android screens are drawn from Google's help"
translatedFrom: {lang: lt, source: "3c1a673f54a9", practice: "45fb226d3703"}
countryChecked: [short 4, step 1 warning]
order: 625
group: safe
reviewed: 2026-12-28
title: Your phone warns about a tracker? Find it
summary: A small tracker can be slipped into a bag or a car to follow someone. Your phone notices – here's what to do.
minutes: 3
recipe: how-to
level: everyday
teaches: [unknown-tracker]
uses: [app-notifications]
skills: {unknown-tracker: Find someone else's tracker}
platforms: [android, iphone]
short:
  - Your phone warns that someone else's tracker is travelling with you? Press the warning.
  - Play a sound and check your pockets, your bag and your car.
  - Borrowed a car or a bag? The tracker may be the owner's – ask them.
  - Feel unsafe? Go where there are many people and call the police.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  short 4: 'calling the police: a country''s version adds their number'
  step 1 warning: 'calling the police: a country''s version adds their number'
steps:
  - title: What is a tracker?
    kind: read
    text: People attach this small thing to keys or a suitcase to find them. It can also be slipped into someone's bag. Your phone notices a tracker that isn't yours travelling with you, and warns you. What do you do?
    compare:
      - text: I play a sound and check my things
        why: Right. The sound helps you find the tracker if it's still nearby.
        good: true
      - text: I ignore it – maybe the phone is wrong
        why: No. The warning comes when a tracker has travelled with you for a while.
        good: false
      - text: I ask the friend whose car I borrowed
        why: Right. Maybe the tracker is theirs – then all is well.
        good: true
    warning: Feel unsafe? Go where there are many people and call the police.
  - title: Open the warning
    kind: do
    away: true
    only: [android]
    text: 'The warning looks like a notification with a tracker sign. Press it (1). A map opens: it shows where the tracker travelled with you.'
    image:
      src: media/shared/tracker/alert-android.svg
      alt: 'A phone''s lock screen with the time. 1 – the notification with a yellow round tracker sign is circled.'
  - title: Play a sound
    kind: do
    away: true
    only: [android]
    text: 'At the bottom, press **Play sound** (1) and listen – the tracker makes a sound. Once you find it, press **Next steps** (2): it shows how to turn it off.'
    image:
      src: media/shared/tracker/map-android.svg
      alt: 'A phone shows a map with a blue dotted line: the route the tracker travelled. At the bottom, two buttons are circled: 1 – one with a speaker sign, 2 – one with three dots.'
      marked: [Play sound, Next steps]
    tip: 'Afraid of the person following you? Talk to the police before you turn the tracker off: that person may notice.'
  - title: Open the warning
    kind: do
    away: true
    only: [iphone]
    text: The warning looks like a notification with a tracker sign. Press it (1) and continue.
    image:
      src: media/shared/tracker/alert-iphone.svg
      alt: 'A phone''s lock screen with the time. 1 – the notification with a yellow round tracker sign is circled.'
  - title: Play a sound
    kind: do
    away: true
    only: [iphone]
    text: Press the blue button with a speaker sign (1) and listen – the tracker makes a sound.
    image:
      src: media/shared/tracker/sound-iphone.svg
      alt: 'A phone shows a map with a blue dotted line. At the bottom, a row with a tracker sign and two buttons. 1 – the blue button with a speaker sign is circled.'
    tip: 'Your phone offers to find it nearby? Press that: an arrow on the screen leads you to the tracker. Afraid of the person following you? Talk to the police before you turn it off.'
  - title: Check your things
    kind: do
    away: none
    text: 'A tracker is small – like a big coin. Check your jacket pockets, your bag and your car. Look where you don''t look every day too: bag pockets (1), under the seats.'
    image:
      src: media/shared/tracker/found.svg
      alt: 'On the left, a shopping bag; a round tracker peeks out of its pocket, with sound waves around it. 1 – the pocket with the tracker is circled. On the right, a phone with a map.'
  - title: Check that warnings are on
    kind: do
    away: true
    only: [android]
    text: Open **Settings**, press **Safety & emergency**, then **Unknown tracker alerts**. The **Allow alerts** switch (1) should be on. Want to check now? Press **Scan now** (2).
    image:
      src: media/shared/tracker/settings-android.svg
      alt: 'A phone shows a settings page with a two-line title. 1 – a blue switch that is on is circled. 2 – a blue button below it is circled.'
      marked: [Allow alerts, Scan now]
      unmarked: {Settings: earlier, Safety & emergency: earlier, Unknown tracker alerts: earlier}
    tip: The scan takes about ten seconds. Can't find the menu? Type “tracker” in the search at the top of Settings.
  - title: Check that warnings are on
    kind: do
    away: true
    only: [iphone]
    text: Open **Settings** and press **Notifications**. Scroll down and press the **Tracking Notifications** row (1). Turn on **Allow Notifications** (2).
    image:
      src: media/shared/tracker/settings-iphone.svg
      alt: 'Two phones. The first shows notification settings with a list of apps; 1 – a separate row at the bottom is circled. On the second, 2 – a green switch at the top is circled.'
      marked: [Tracking Notifications, Allow Notifications]
      unmarked: {Settings: earlier, Notifications: earlier}
    tip: Warnings only come when Bluetooth and Location Services are on and airplane mode is off.
---
Trackers aren't dangerous in themselves – they help people find lost keys or a suitcase. The danger is when someone uses one to follow a person without them knowing. To get ready to find your own phone, see [Get ready to find a lost phone](lesson:41-find-phone).
