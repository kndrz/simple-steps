---
# A first-steps lesson: put an appointment in the phone's calendar. Not learner text.
# Facts checked 2026-12-25:
# - Android (Google Calendar, https://support.google.com/calendar/answer/72143?co=GENIE.Platform%3DAndroid):
#   "In the bottom right, tap Create", then Event; add a title, date and time; "In the top right, tap Save".
#   Notifications: https://support.google.com/calendar/answer/37242 (it names no default time, so the lesson doesn't).
#   An iPhone event has no alert unless one is chosen, so the alert is in step 5's text. Samsung also has its own Calendar app with
#   a similar route, so a tip names it.
# - iPhone (iPhone User Guide, "Create and edit events in Calendar on iPhone",
#   https://support.apple.com/guide/iphone/iph3d110f84/ios): the Calendar app, the Add button, a title, start and
#   end, Done; Alert for a reminder.
# - The practice is safe: a real or test appointment, which can be deleted.
# Translating: take the words from the same help pages in your language (?hl=<code> for Google,
# support.apple.com/<lang>-<country>/ for Apple).
# All pictures are wordless drawings shared by every language (media/shared/calendar/*.svg).
id: 62-calendar
status: published
order: 113
group: device
reviewed: 2026-12-25
translatedFrom: {lang: lt, source: "09b3f200b15d", practice: "c3237b186a24"}
title: Put an appointment in your phone's calendar
summary: A doctor's appointment, or a tradesperson coming round? Put it in the calendar, and the phone reminds you in good time.
minutes: 4
recipe: how-to
level: everyday
teaches: [calendar-event]
skills: {calendar-event: Put an appointment in the phone's calendar}
platforms: [android, iphone]
short:
  - The phone's calendar reminds you of appointments, so you don't have to keep them in your head.
  - On Android, in Google Calendar press **Create**, then **Event**. Type a title, the day and the time, then press **Save**.
  - On an iPhone, in the **Calendar** app press the plus sign. Type a title, set the time and an alert, then press the tick.
  - The phone reminds you before the appointment. You can change when.
steps:
  - title: Why bother
    kind: read
    text: The doctor on Tuesday at 10, a plumber on Thursday afternoon. Put it in your phone's calendar, and the phone reminds you in good time. Try it with a real appointment or a test one.
    image:
      src: media/shared/calendar/calendar-idea.svg
      alt: 'A calendar page with one day marked. Beside it, a bell.'
  - title: Create an event
    kind: do
    only: [android]
    away: true
    text: Open the Google Calendar app. At the bottom right, press **Create**, the plus sign (1). Then press **Event** (2).
    image:
      src: media/shared/calendar/calendar-open-android.svg
      alt: 'A phone with a month calendar; beside it, the bottom right corner enlarged. 1: the button with a plus sign is ringed. The same corner with the menu open. 2: the line with a calendar sign is ringed.'
      marked: [Create, Event]
    tip: On a Samsung phone you can also use its own Calendar app. Its plus sign is at the bottom right too.
  - title: Type it in and save
    kind: do
    only: [android]
    away: true
    text: Type what it is, for example “Doctor” (1). Set the day and the time (2). At the top right, press **Save** (3).
    image:
      src: media/shared/calendar/calendar-save-android.svg
      alt: 'A phone with the event form; beside it, its top part enlarged. 1: the title field is ringed. 2: the day and time lines are ringed. 3: the blue button in the top right is ringed.'
      marked: [Save]
    tip: You set when it reminds you in the line with the bell. Press it and choose, for example, 1 hour before. Saved a test appointment? Open it and delete it.
  - title: Create an event
    kind: do
    only: [iphone]
    away: true
    text: Open the Calendar app. Press the plus sign (1). It's in the top right or at the bottom of the screen. Type what it is, for example “Doctor” (2).
    image:
      src: media/shared/calendar/calendar-open-iphone.svg
      alt: 'An iPhone with the day calendar; beside it, the top right corner enlarged. 1: the red plus sign is ringed. An arrow leads to the new event form. 2: the title field is ringed.'
      marked: [plus sign]
  - title: Set the time and save
    kind: do
    only: [iphone]
    away: true
    text: Press the start and end lines and set the day and the time (1). Press **Alert** and choose when to be reminded, for example 1 hour before (2). At the top right, press the tick (3).
    image:
      src: media/shared/calendar/calendar-save-iphone.svg
      alt: 'An iPhone with the event form; beside it, its top part enlarged. 1: the day and time lines are ringed. 2: the line with a bell is ringed. 3: the blue tick in the top right is ringed.'
      marked: [Alert, tick]
    tip: You see the word “Done” or “Add” instead of a tick? Press it. Saved a test appointment? Open it and delete it.
---
Appointment cancelled? Open it in the calendar and delete it. Got a text with the appointment time? Often you can press the date in the message, and the phone offers to add it to the calendar.
