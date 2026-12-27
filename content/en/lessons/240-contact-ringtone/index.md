---
# Device lesson: give one person their own ringtone, so you know who is calling without looking. Not learner text.
# Why this lesson: at work, driving or in another room you want to know at once whether it's family. Built into the
#   phone, no account. Next door: 154 (ringer volume), 171 (favourites with a star).
# Facts (read 2026-12-27):
# - Google Contacts: open the contact › three dots › "Set ringtone" (9to5google, 2024-03-20,
#   https://9to5google.com/2024/03/20/google-contacts-custom-ringtones-android/). The text describes the menu line
#   instead of naming it in bold. Opening a contact and the three dots: as in lesson 193.
# - Samsung: open Contacts and choose the contact, tap Edit, tap View more, find and choose Ringtone, pick a sound, tap
#   Back (the < at the top), tap Save (Samsung support, 2022-12-14).
# - iPhone: open Contacts, tap the person's name, tap Edit, then choose a ringtone and text tone
#   (https://support.apple.com/guide/iphone/iph07c867f28/ios); the line is "Ringtone"; "Done" as in lesson 193. The
#   contacts list in the Phone app: as in lesson 193.
# Pictures: wordless drawings shared by every language (media/shared/contacts/): share-open-android.svg (from lesson 193),
#   ringtone-android.svg, ringtone-open-iphone.svg, ringtone-pick-iphone.svg, ringtone-call.svg (new).
id: 240-contact-ringtone
status: published
order: 509
group: talk
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "bb8b810bba9f", practice: "42dba5089f0a"}
unverified: "The words come from the makers' help pages and the system's own strings; nobody has seen them on a real phone"
title: Know who's calling without looking
summary: At work or driving, you want to know at once whether it's family calling? Give them their own ringtone.
minutes: 3
recipe: how-to
level: everyday
teaches: [contact-ringtone]
uses: [save-contact]
skills: {contact-ringtone: Give one person their own ringtone}
platforms: [android, iphone]
short:
  - In your contacts, open the person you want to recognise by the ringtone.
  - On Android, press the three dots at the top right and choose the ringtone. On a Samsung phone, press **Edit**, **View more**, then **Ringtone**.
  - On an iPhone, press **Edit**, then **Ringtone**.
  - Choose a ringtone and save. When that person calls, you'll recognise it at once.
steps:
  - title: Open the contact
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: |
      Open the list of contacts in the Contacts or Phone app. Press the person's name (1), then the three dots at the top right (2).

      On a Samsung phone, skip the three dots: press “Edit”, then “View more”.
    image:
      src: media/shared/contacts/share-open-android.svg
      alt: 'Two Android phones. 1: in the contacts list, the first line is ringed. 2: at the top right of the open contact, the three dots are ringed.'
      marked: [three dots]
    tip: Can't find the person? Type the name in the search at the top.
  - title: Choose a ringtone
    kind: do
    only: [android]
    away: true
    text: |
      In the menu that opens, press the ringtone line (1). Press a ringtone you like (2); it plays for a moment. Then go back.

      On a Samsung phone, press “Ringtone”, choose a sound, go back and press “Save”.
    image:
      src: media/shared/contacts/ringtone-android.svg
      alt: 'Two Android phones. 1: in the menu that opened on the contact, the third line is ringed. 2: in the list of ringtones, the line with a filled circle is ringed.'
    tip: No such line in the menu? Press the pencil and look for the ringtone among the contact's fields.
  - title: Open the contact
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: In the **Phone** app, open the list of contacts. Press the person's name (1), then **Edit** at the top right (2).
    image:
      src: media/shared/contacts/ringtone-open-iphone.svg
      alt: 'Two iPhones. 1: in the contacts list, the first line is ringed. 2: at the top right of the open contact card, the blue word is ringed.'
      marked: [Edit]
      unmarked: {Phone: earlier}
    tip: Can't see the list of contacts? At the bottom of the **Phone** app, press the sign of a person.
  - title: Choose a ringtone
    kind: do
    only: [iphone]
    away: true
    text: Scroll down and press **Ringtone** (1). Press a ringtone you like (2); it plays. At the top right, press **Done** (3), then **Done** again.
    image:
      src: media/shared/contacts/ringtone-pick-iphone.svg
      alt: 'Two iPhones. 1: in the screen for editing the contact, a line with an arrow is ringed. 2: in the list of ringtones, the line with a tick is ringed. 3: at the top right, the blue word is ringed.'
      marked: [Ringtone, Done]
    tip: Scroll down the list for more ringtones.
  - title: Hear it
    kind: do
    away: true
    text: Ask that person to call you. You'll hear the new ringtone and know who is calling without taking out the phone. Then answer (1).
    image:
      src: media/shared/contacts/ringtone-call.svg
      alt: 'A phone with an incoming call, with musical notes around it. 1: the green button at the bottom is ringed.'
    tip: The old ringtone plays? Maybe the person is saved twice; change the other entry too. The phone is on silent? Then no ringtone plays.
---
You call this person often? Mark them with a star: [Call the people closest to you with one press](lesson:171-favourites) shows how.

You don't hear calls at all? See [Missing calls? Turn up the ringer](lesson:154-ringer-volume).
