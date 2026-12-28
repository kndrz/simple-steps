---
# Talk lesson: save numbers with + and the country code, so they work everywhere. Not learner text.
# Translated from the Lithuanian lesson, which is about Lithuania's change of the first 8 to 0 (numbers saved with 8
# stopped working on 1 March 2025) and recommends +370. This template keeps the general part: a number saved without
# the country code may not work from abroad, and family abroad need + and their country code, above all in WhatsApp.
# Facts (read 2026-12-27): WhatsApp Help "How to add an international phone number"
# (https://whatsapp.com/faq/en/iphone/21016748): start with a plus sign, then the country code and the full number;
# "remove any leading 0s or special calling codes". The UK number 07700 900123 is from Ofcom's range for drama, as in
# lesson 260; it is the example throughout (no made-up country code, review 2026-12-28). The plus: on Android keyboards, hold 0;
# on an iPhone, the key with +*#.
# How to change the contact: as in lesson 218, with its drawings and words (media/shared/editcontact/).
# Next door: 218 (change a number), 42 (save a number), 121 (your own number), 139 (a bill abroad).
id: 345-plus-code
status: published
order: 614
group: talk
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "85b242bef020", practice: "ee5b7b642ef9"}
title: Save numbers with + and the country code, so they work everywhere
summary: A number saved without the country code may not work when you're abroad. With + and the country code, it works everywhere.
minutes: 3
recipe: how-to
level: everyday
teaches: [plus-code]
uses: [edit-contact]
skills: {plus-code: Save a number with the country code}
platforms: [android, iphone]
short:
  - In Contacts, open someone whose number doesn't start with +.
  - Press the pencil or **Edit**, then the number right after its first 0.
  - Delete only that 0 and type + and the country code in its place. For example, the UK number 07700 900123 becomes +44 7700 900123.
  - Family abroad? Their numbers need + and their country code too, without the first 0.
steps:
  - title: Why + and the code
    kind: read
    text: A number saved without the country code may not work when you're abroad. With + and the country code, it works anywhere.
    compare:
      - text: 07700 900123
        why: May not work when you call from abroad.
        good: false
      - text: +44 7700 900123
        why: Good. With the UK's code, +44, it works at home and abroad.
        good: true
  - title: Open the contact
    kind: do
    only: [android]
    away: true
    text: In the Contacts app, press the name of a person whose number doesn't start with + (1), then the pencil (2). On a Samsung, press “Edit” at the bottom.
    image:
      src: media/shared/editcontact/open-android.svg
      alt: 'Two Android phones. 1: in the contacts list, the first line is outlined. 2: on the contact that opened, the pencil at the top right is outlined.'
      marked: [pencil]
  - title: Open the contact
    kind: do
    only: [iphone]
    away: true
    text: Open the Contacts app. Press the name of a person whose number doesn't start with + (1), then **Edit** at the top right (2).
    image:
      src: media/shared/editcontact/open-iphone.svg
      alt: 'Two iPhones. 1: in the contacts list, the first line is outlined. 2: on the contact that opened, the button with a word at the top right is outlined.'
      marked: [Edit]
  - title: Type the number with + and the code
    kind: do
    only: [android]
    away: true
    text: Press the number (1) right after its first 0. Delete just that 0 with the arrow with a cross (2) and type + and the country code instead. Then press **Save** (3).
    image:
      src: media/shared/editcontact/number-android.svg
      alt: 'Two Android phones, a contact being changed. 1: the box with the number is outlined. 2: the arrow with a cross on the keyboard. 3: with the new number typed, the blue key at the top right.'
      marked: [Save, arrow with a cross]
    tip: No + on the keyboard? Hold your finger on 0.
  - title: Type the number with + and the code
    kind: do
    only: [iphone]
    away: true
    text: Press the number (1) right after its first 0. Delete just that 0 with the arrow with a cross (2) and type + and the country code instead. Then press the tick at the top right (3).
    image:
      src: media/shared/editcontact/number-iphone.svg
      alt: 'Two iPhones, a contact being changed. 1: the number is outlined. 2: the arrow with a cross on the keyboard. 3: with the new number typed, the blue tick at the top right.'
      marked: [tick, arrow with a cross]
    tip: No + on the keyboard? Press the key with +*#. See the word **Done** instead of a tick? Press it.
---
Save the numbers of family abroad the same way: +, the country code, then the number without its first 0. For example, the UK number 07700 900123 becomes +44 7700 900123. That way it works in WhatsApp too.

Someone changed their number? To save the new one, see [“Change a saved number”](lesson:218-edit-contact).
