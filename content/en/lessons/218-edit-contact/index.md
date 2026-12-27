---
# Device lesson: a saved contact gets the new number, the name stays. Not learner text. Lesson 42 (save a number)
# is next door.
# Why: a friend, a tradesperson or a clinic changes their number; a second contact next to the old one leaves two
# people with the same name, and calls keep going to the old number.
# Facts (read 2026-12-26):
# - Android (Contacts by Google): "Open the Contacts app", "Tap the contact you want to edit", "At the top right,
#   tap Edit [pencil]", "Tap Save" (https://support.google.com/contacts/answer/7280886?co=GENIE.Platform%3DAndroid).
# - Samsung: the app is called Contacts; select the contact, tap Edit, then Save (Samsung's Lithuanian support page,
#   updated 2022-12-14). Edit and Save are at the bottom of the screen
#   (https://www.samsung.com/us/support/answer/ANS00080368). So unverified:.
# - iPhone: "Open the Contacts app", tap a contact, then Edit; when done, the Done button, which Apple's iOS 26 guide
#   shows as a sign (https://support.apple.com/guide/iphone/iph89a9c71d8/ios). Labels from applelocalization.com
#   (iOS 26.7.1, ContactsUI.framework). iOS 26 shows a tick instead of Done
#   (https://tidbits.com/2025/11/17/how-to-set-contact-avatars-and-posters-on-the-iphone/); older iPhones show the
#   word Done (tip).
# - Scam: a message from an unknown number "it's me, I have a new number", soon asking for money; check by calling
#   the number you already have
#   (https://consumerprotection.wa.gov.au/announcements/hi-mum-bye-money-the-scam-pulls-parents-heart-strings).
# - The numbers are made up (+000 600 ...), as in lesson 101; the call is made up.
# Translating: take Edit, Save and Done in your language from the same Google and Apple sources (?hl=<code>).
# All pictures are wordless drawings shared by every language (media/shared/editcontact/).
id: 218-edit-contact
status: published
order: 488
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "f2a938076c1d", practice: "7e41be53eefa"}
unverified: "Nobody has seen Samsung's Edit and Save keys or the iPhone's tick on a real phone in this language"
title: Change a saved number
summary: A friend or your plumber has a new number? Change it in the contact. The name stays, and calls go to the new number.
minutes: 3
recipe: how-to
level: everyday
teaches: [edit-contact]
uses: [save-contact, type-text]
skills: {edit-contact: Change a saved contact's number}
platforms: [android, iphone]
short:
  - Open the **Contacts** app and press the name of the person whose number changed.
  - Press the pencil or **Edit**.
  - Delete the old number and type the new one. Press **Save**, or the tick on iPhone.
  - Got a message saying “this is my new number”? Before you change anything, call the old number.
steps:
  - title: Why it helps
    kind: read
    text: The name stays, and your calls go to the new number. A “this is my new number” message that soon asks for money is a known scam. So before changing anything, call the old number or ask in person.
    example:
      call:
        - them: "Hi, it's Anna. From tomorrow I'll have a new number. Write it down: +000 600 00000."
        - me: OK, I'll change your number in my contacts.
  - title: Open the contact
    kind: do
    only: [android]
    away: true
    text: In the Contacts app, press the person's name (1), then the pencil (2). On a Samsung, press “Edit” at the bottom.
    image:
      src: media/shared/editcontact/open-android.svg
      alt: 'Two Android phones. 1: in the contacts list, the first line is outlined. 2: on the contact that opened, the pencil at the top right is outlined.'
      marked: [pencil]
    tip: Can't find the app? On the home screen, swipe up and type “Contacts”.
  - title: Open the contact
    kind: do
    only: [iphone]
    away: true
    text: Open the Contacts app. Press the name of the person whose number changed (1), then **Edit** at the top right (2).
    image:
      src: media/shared/editcontact/open-iphone.svg
      alt: 'Two iPhones. 1: in the contacts list, the first line is outlined. 2: on the contact that opened, the button with a word at the top right is outlined.'
      marked: [Edit]
    tip: Can't find the app? On the Home Screen, swipe down and type “Contacts”.
  - title: Type the new number
    kind: do
    only: [android]
    away: true
    text: 'Press the number (1), delete it with the arrow with a cross (2) and type the new one. Press **Save** (3): on a Samsung, at the bottom.'
    image:
      src: media/shared/editcontact/number-android.svg
      alt: 'Two Android phones, a contact being changed. 1: the box with the number is outlined. 2: the arrow with a cross on the keyboard. 3: with the new number typed, the blue key at the top right.'
      marked: [Save, arrow with a cross]
    tip: Before you save, compare the digits with the ones you were given. One wrong digit, and you call a stranger.
  - title: Type the new number
    kind: do
    only: [iphone]
    away: true
    text: |
      Press the phone number (1). Delete it with the arrow with a cross (2) and type the new one. Then press the tick at the top right (3).
    image:
      src: media/shared/editcontact/number-iphone.svg
      alt: 'Two iPhones, a contact being changed. 1: the number is outlined. 2: the arrow with a cross on the keyboard. 3: with the new number typed, the blue tick at the top right.'
      marked: [tick, arrow with a cross]
    tip: See the word **Done** instead of a tick? Press it. Before that, compare the digits with the ones you were given.
---
A contact with the new number shows the name when that person calls from it. The old number is gone from it.
