---
# Device lesson: send someone a phone number from your contacts. Not learner text.
# Why: "send me the plumber's number" comes up daily; reading digits out loud invites mistakes, and a shared
# contact saves straight into the other phone. Lesson 42 (save a number with a name) is next door.
# Facts (read 2026-12-26):
# - iPhone (Apple, "Add and use contact information", https://support.apple.com/guide/iphone/iph3e0ca2db/ios):
#   open the contact › Share Contact, choose which fields to share, Done, then a way to send (Messages and others).
# - Android (Google Contacts): the contact › three dots › Share (Contacts help https://support.google.com/contacts/answer/17214226;
#   https://androidauthority.com/how-to-share-google-contacts-3307349).
# - Samsung (https://www.samsung.com/us/support/answer/ANS00080368): the contact › Share (at the bottom) ›
#   vCard file (VCF) or Text › Done. Text opens on an old phone too.
# - Courtesy: pass on someone else's number only after asking them; the card can carry an address and a birthday,
#   so only the number goes.
# Translating: take the words in your language from the same help pages (?hl=<code> for Google,
# support.apple.com/<lang>-<country>/ for Apple, Samsung's site for your country).
# All pictures are wordless drawings shared by every language (media/shared/contacts/share-*.svg).
id: 193-share-contact
status: published
order: 446
group: talk
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "72b45047de50", practice: "ad35f14015d4"}
unverified: "Share Contact (iPhone) and Share contact (Google Contacts) come from help pages, not a real screen; nobody has seen Samsung's Share and Text in this language"
title: Send a number from your contacts
summary: Someone needs the electrician's or the doctor's number? Send it as a contact, with no reading out digits and no mistakes.
minutes: 3
recipe: how-to
level: everyday
teaches: [share-contact]
uses: [save-contact]
skills: {share-contact: Send a phone number from your contacts}
platforms: [android, iphone]
short:
  - Send the number as a contact. The other person saves it with one press, with no mistakes.
  - On Android, open the person in your contacts, press the three dots, then **Share contact**.
  - On an iPhone, open the person, press **Share Contact**, leave only the number ticked, then **Done**.
  - Pick the app and who gets it. Pass on someone's number only after asking them.
steps:
  - title: Why bother
    kind: read
    text: Reading out digits is where mistakes happen. Send the number as a contact, and the other person saves it with one press. A private number? Ask its owner first.
    example:
      got:
        from: Your brother
        text: Send me that plumber's number, **we've got a leak**.
  - title: Open the contact
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: |
      Open the list of contacts in the Contacts or Phone app. Press the person whose number you're sending (1), then the three dots at the top right (2).

      On a Samsung there are no three dots; Share is at the bottom of the screen.
    image:
      src: media/shared/contacts/share-open-android.svg
      alt: 'Two Android phones. 1: in the contacts list, the first line is ringed. 2: at the top right of the open contact, the three dots are ringed.'
      marked: [three dots]
    tip: Can't find the person? Type the name in the search at the top.
  - title: Send it
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: |
      Press **Share contact** (1). Choose how to send it, messages for example (2), then who gets it, and send.

      On a Samsung: choose “Text”, not the file. Even an old phone opens it. Tick the number and press Done.
    image:
      src: media/shared/contacts/share-send-android.svg
      alt: 'Two Android phones. 1: in the menu, the second line is ringed. 2: in the panel that slid up from the bottom, the green messages sign is ringed.'
      marked: [Share contact]
    tip: Can't see the app you want? Swipe the row of apps to the left.
  - title: Open the contact
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: In the **Phone** app, open your list of contacts. Press the person whose number you're sending (1). Scroll down and press the blue **Share Contact** (2).
    image:
      src: media/shared/contacts/share-open-iphone.svg
      alt: 'Two iPhones. 1: in the contacts list, the top line is ringed. 2: near the bottom of the open page, the middle blue line is ringed.'
      marked: [Share Contact]
      unmarked: {Phone: earlier}
    tip: Can't see the list of contacts? At the bottom of the **Phone** app, press the sign of a person.
  - title: Leave only the number and send
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Leave only the phone number ticked (1); they don't need the address or birthday. Press **Done** (2), then **Messages** (3), choose who gets it, and send.
    image:
      src: media/shared/contacts/share-send-iphone.svg
      alt: 'Two iPhones. 1: only the first line is ticked. 2: the blue button at the top right is ringed. 3: in the panel that slid up from the bottom, the green messages sign is ringed.'
      marked: [Done, Messages]
    tip: No choice of fields? If the phone went straight to the apps, you'll send the whole card; that works too.
---
The other person presses the contact you sent and [saves it](lesson:42-save-contact). Pass on someone's number only after asking them: not everyone wants calls from strangers.
