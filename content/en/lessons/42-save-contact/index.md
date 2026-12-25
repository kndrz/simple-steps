---
# First-steps lesson: a number from the calls list is saved with a name. Not learner text.
# Facts checked 2026-12-24:
# - Android (Phone app by Google): "To add a number from your call history to your contacts list, tap the call and then
#   Add to a contact or Create new contact" (https://support.google.com/phoneapp/answer/2811854). The save key is
#   "Save", as in lesson 04 (https://support.google.com/contacts/answer/1069522). Samsung's own app words were not
#   checked: the step 2 tip teaches to look for a person with a plus, and step 4 says Samsung's save key is at the
#   bottom of the screen (its place, not its word: the word was not read in a source).
# - iPhone (iOS 26): "Tap a number in the Calls list. Tap Create New Contact, then enter the contact's information"
#   (https://support.apple.com/guide/iphone/iph9b90d0aba/26/ios/26, "Add a recent caller to Contacts"); the key that
#   saves is "Done" (https://support.apple.com/guide/iphone/iph3e0ca2db/ios).
# - The step 1 example (a call) is made up.
# Translating: take the words in your language from the same help pages (?hl=<code> for Google,
# support.apple.com/<lang>-<country>/ for Apple).
# All pictures are wordless drawings shared by every language (media/shared/basics/contact-*.svg).
id: 42-save-contact
status: published
order: 110
group: device
reviewed: 2026-12-24
translatedFrom: {lang: lt, source: "86b5eadeec1b", practice: "64d2d710fd57"}
title: Save a number with a name
summary: Did the electrician or the clinic call? Save the number with a name, and next time you see who is calling.
minutes: 3
recipe: how-to
level: everyday
teaches: [save-contact]
uses: [type-text]
platforms: [android, iphone]
short:
  - Open the **Phone** app and its calls list.
  - On Android, press a call from a number with no name, then **Create new contact**.
  - On iPhone, press ⓘ next to a number with no name, then **Create New Contact**.
  - Type a name and press **Save** (iPhone **Done**).
steps:
  - title: Why it helps
    kind: read
    text: You find a saved number by its name, and when that person calls, you see their name, not digits.
    example:
      call:
        - them: Hello, this is Tom, the electrician. I'll come on Thursday. If anything changes, call me on this number.
        - me: Fine, I'll save your number.
  - title: Find the call
    kind: do
    only: [android]
    away: true
    text: |
      Open the **Phone** app and its calls list. Press a call from a number with no name (1), then **Create new contact** (2).

      No such call? Come back to this lesson when an unknown number calls.
    image:
      src: media/shared/basics/contact-new-android.svg
      alt: 'Two Android phones. 1: in the calls list, the top call is outlined. 2: in the menu that opened under it, the line with a person and a plus is outlined.'
      marked: [Create new contact]
      unmarked: {Phone: earlier}
    tip: On a Samsung phone, **Add to contacts**, then **Create new contact**. Other words? Look for a person with a plus.
  - title: Find the call
    kind: do
    only: [iphone]
    away: true
    text: |
      Open the **Phone** app and its calls list. Press ⓘ next to a number with no name (1). Then **Create New Contact** (2).

      No such call? Come back to this lesson when an unknown number calls.
    image:
      src: media/shared/basics/contact-new-iphone.svg
      alt: 'Two iPhones. 1: in the calls list, the letter i in a circle next to the top number is outlined. 2: on the page that opened, the first line is outlined.'
      marked: [Create New Contact]
      unmarked: {Phone: earlier}
  - title: Type a name
    kind: do
    only: [android]
    away: true
    text: |
      Type a name (1), for example “Electrician Tom”. Then press **Save** (2). On a Samsung phone, this key is at the bottom of the screen.
    image:
      src: media/shared/basics/contact-save-android.svg
      alt: 'Two Android phones with a new contact. 1: the first box, for the name, is outlined. 2: with the name typed, the key at the top right is outlined.'
      marked: [Save]
    tip: Write it the way you will search. Add the person's job to the name, and you find it faster.
  - title: Type a name
    kind: do
    only: [iphone]
    away: true
    text: |
      Type a name (1), for example “Electrician Tom”. Then press **Done** (2).
    image:
      src: media/shared/basics/contact-save-iphone.svg
      alt: 'Two iPhones with a new contact. 1: the first box, for the name, is outlined. 2: with the name typed, the word at the top right is outlined.'
      marked: [Done]
    tip: Write it the way you will search. Add the person's job to the name, and you find it faster.
---
Next time this person calls, you see their name. You find the number in the calls list and in your contacts.
