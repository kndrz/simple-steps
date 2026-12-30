---
# Phone lesson: odd events appeared in the calendar ("Phone infected!", "You've won a prize!"). Don't press their
#   links; remove the spam calendar. Not learner text.
# Why: a scam site talks people into pressing "Allow" or "Subscribe", and the phone's calendar fills with scary
#   events with links. Neighbours: 62 (calendar), 04 (scams), 156 (permissions).
# Facts (read 2026-12-28):
# - iPhone User Guide iph3d1110d4: Calendars › the info button next to the subscribed calendar › Unsubscribe; confirm
#   with Unsubscribe, or Unsubscribe and Report Junk. Only subscribed calendars can be unsubscribed. Apple 102444
#   (iOS 26): for an event from an unknown contact, "Report Junk", then "Delete and Report Junk"; the Lithuanian
#   words weren't found, so the tip doesn't name the button.
# - Google Calendar Help 12790228: the menu at the top left, untick every calendar you didn't create; for
#   invitations, Settings › General › Adding invitations › Add invitations to my calendar › Only if the sender is known.
# Pictures: drawings with no words (media/shared/calspam/).
id: 463-calendar-spam
status: published
unverified: "the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "c4e734c45a3c", practice: "e1caf9e52e61"}
order: 732
group: safe
reviewed: 2026-12-28
title: Strange events in your calendar? Remove the scammers' calendar
summary: Events you didn't create turned up in your phone's calendar, like “Phone infected!” or “You've won a prize!”? That's scammers' spam. Don't press their links, and remove that calendar.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [calendar-spam]
uses: [spot-scam]
skills: {calendar-spam: Remove scammers' events from the phone's calendar}
platforms: [android, iphone]
short:
  - Scary events in the calendar that you didn't create? That's scammers' spam. Don't press their links.
  - The phone isn't infected. Most often, someone pressed “Allow” or “Subscribe” on some website.
  - iPhone – Calendar › **Calendars** › the info button next to the strange calendar › **Unsubscribe**.
  - Android – in Google Calendar's menu, untick the strange calendar. In Settings, allow invitations only from known senders.
steps:
  - title: What it looks like
    kind: read
    text: Events you didn't create turned up in the calendar (1). They scare or tempt you, like “Phone infected!” or “You've won a prize!”, and ask you to press a link.
    image:
      src: media/shared/calspam/seen.svg
      alt: 'Two phones with a list of calendar events. 1: on each, two red events with a warning triangle are circled.'
  - title: What do you do?
    kind: read
    text: An event says your phone has a virus, and pressing the link will clean it.
    compare:
      - text: Press the link
        why: It leads to a scam site. There they'll ask you to pay or to install an app.
        good: false
      - text: Don't press it, and remove that calendar
        why: Right. The phone isn't infected. You just need to get rid of the spam.
        good: true
  - title: Find the strange calendar
    kind: do
    away: true
    only: [iphone]
    text: Open the Calendar app. At the bottom, press **Calendars** (1). Next to the strange calendar, press the info button (2).
    image:
      src: media/shared/calspam/iphone-calendars.svg
      alt: 'Two iPhone screens. 1: on the left, at the bottom of the event list, the middle word is circled. 2: on the right, the button with the letter i next to a red calendar is circled.'
      marked: [Calendars]
  - title: Unsubscribe
    kind: do
    away: true
    only: [iphone]
    text: At the bottom, press **Unsubscribe** (1). To confirm, choose “Unsubscribe and Report Junk”. The spam events disappear.
    image:
      src: media/shared/calspam/iphone-unsubscribe.svg
      alt: "An iPhone screen with a calendar's settings. 1: red words at the bottom are circled."
      marked: [Unsubscribe]
    tip: No such words? The spam came as an invitation from a stranger. Press the event itself. At the bottom there's a button to report it as junk.
  - title: Hide the strange calendar
    kind: do
    away: true
    only: [android]
    text: Open the Google Calendar app. At the top left, press the menu sign (1). In the list of calendars, untick the calendar you didn't create (2).
    image:
      src: media/shared/calspam/android-hide.svg
      alt: 'Two phones. 1: on the left, a sign of three lines at the top is circled. 2: on the right, in the open menu, a red calendar with a tick is circled.'
  - title: Allow invitations only from people you know
    kind: do
    away: true
    only: [android]
    text: In the same menu, press “Settings”, then “General”. Under “Adding invitations”, press “Add invitations to my calendar” and choose **Only if the sender is known** (1).
    image:
      src: media/shared/calspam/android-invites.svg
      alt: 'A phone settings page with three choices. 1: the middle one is circled, and it is chosen.'
      marked: [Only if the sender is known]
    tip: The spam still turns up? Check which apps can use the calendar, and take the permission away from any you don't know.
---
To take a permission away from an app, see [the lesson about permissions](lesson:156-app-permissions). To spot other scammers' tricks, see [the lesson about scams](lesson:04-scams).
