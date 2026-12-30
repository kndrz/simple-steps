---
# Life lesson: share a Google Calendar so the whole family sees the same events. Not learner text.
# Translated from the Lithuanian lesson. Why: doctor's appointments, school events and birthdays often live in one
# person's head; a shared calendar shows them on everyone's phone, and nobody needs reminding by message.
# Facts (read 2026-12-27): Google Calendar help (37082, computer): on the left "My calendars", next to the calendar
# "More", "Settings and sharing", on the left "Shared with", "Add people and groups", the email address, the
# permission ("See all event details", "Make changes to events" and others), "Send". The person gets an email and
# clicks the link in it; no email: look in spam. Sharing works only on a computer (not in the phone app).
# Next door: 62 (an appointment in the phone's calendar), 314 (a shared document; the pull request with 311 to 315).
# Pictures: wordless drawings (media/shared/sharedcal/): the calendar with the list on the left; the open menu; the
# settings; the sharing window.
id: 323-shared-calendar
status: published
order: 592
group: life
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "01670cbd6528", practice: "52ec586e2012"}
title: 'One calendar for the whole family: share a Google Calendar'
summary: Doctor's appointments and school events live in one person's head? Share a calendar, and the whole family sees them.
minutes: 3
recipe: how-to
level: confident
teaches: [share-calendar]
uses: [email-address, calendar-event]
skills: {share-calendar: Share a calendar with your family}
platforms: [windows, mac, chromebook]
short:
  - Press **Open calendar.google.com** below.
  - On the left, point at your calendar, click the three dots, then **Settings and sharing**.
  - Click **Add people and groups**, type the email address and choose whether the person can change events.
  - Click **Send**. The person gets an email with a link.
open: {url: https://calendar.google.com/, label: calendar.google.com, name: Google}
steps:
  - title: Why a shared calendar
    kind: read
    text: A basketball match on Saturday, the dentist on Monday. Only the person who wrote it down knows, and the others find out at the last minute.
    compare:
      - text: Remind everyone by message
        why: Possible, but someone will still forget or miss it.
        good: false
      - text: Share one calendar
        why: Good. You write it once, and everyone you invited sees it.
        good: true
  - title: Open the calendar
    kind: do
    open: {url: https://calendar.google.com/, label: calendar.google.com, name: Google}
    text: Google Calendar opens. Asked to sign in? Sign in to your Google account.
    there: On the left, point at your calendar and click the three dots (1).
    image:
      src: media/shared/sharedcal/calendar.svg
      alt: 'A browser window with a week calendar. On the left, the list of calendars; 1: the three dots next to the first calendar are marked.'
  - title: Open the settings
    kind: do
    text: In the menu that opens, click **Settings and sharing** (1).
    image:
      src: media/shared/sharedcal/menu.svg
      alt: 'The same calendar with a menu open. 1: the second line of the menu is marked. Below it, colour dots.'
      marked: [Settings and sharing]
  - title: Add a person
    kind: do
    text: On the left, click **Shared with** (1), then **Add people and groups** (2).
    image:
      src: media/shared/sharedcal/settings.svg
      alt: 'The settings page. 1: a line in the list on the left is marked. 2: a key with a plus on the right is marked.'
      marked: [Shared with, Add people and groups]
  - title: Invite them
    kind: do
    text: Type the person's email address (1). In the list, choose whether they can change events (2). Click **Send** (3).
    image:
      src: media/shared/sharedcal/dialog.svg
      alt: 'The page darkened, with a window over it. 1: the box with the address is marked. 2: a list with an arrow is marked. 3: the blue key at the bottom right is marked.'
      marked: [Send]
    tip: The person gets an email. The calendar appears for them when they click the link in it.
---
Once the person clicks the link, your calendar also appears in Google Calendar on their phone. Can't find the email? They should look in spam.

Everyone you invite sees all the events in that calendar. Share it only with people you want to see them. To put an appointment in your phone's calendar, see [“Put an appointment in your phone's calendar”](lesson:62-calendar).
