---
# Device lesson: the same person is saved twice in the contacts; the phone finds such pairs and merges them into
# one contact with every number. Not learner text. Next door: lessons 42 (save a number), 218 (change a number),
# 209 (contacts in your account), 63 (a new phone).
# Why: after a new phone, a SIM import or a second saved number, the same name shows two or three times in the
# list, and calls go to the old number. Deleting by hand, it is easy to delete the wrong one.
# Facts (read 2026-12-27):
# - Android (Contacts by Google): "At the top right, select the Google Account that has the duplicate contacts",
#   "At the bottom, tap Fix & manage > Merge & fix", "Tap Merge duplicates. If you don't get this option, you
#   don't have any contacts that can be merged", "Merge" for one suggestion, "Merge all" at the bottom of the
#   screen for all; "You can't merge contacts that are saved in different Google Accounts"
#   (https://support.google.com/contacts/answer/7078226?hl=en&co=GENIE.Platform%3DAndroid). The Lithuanian page
#   calls the same line "Merge exact duplicates" (Sujungti tikslias kopijas), so the English app may say that too.
# - The bottom key has been called "Organize" since 2024, no longer "Fix & manage"
#   (https://9to5google.com/2024/04/22/google-contacts-organize/): "At the bottom, tap Organize > Trash"
#   (https://support.google.com/contacts/answer/7280886?hl=en&co=GENIE.Platform%3DAndroid). The merge page still
#   has the old "Fix & manage", so that name is in step 2's tip.
# - Undo on Android: "At the top right, tap your Profile picture > Contacts settings", "Under Edit contacts, tap
#   Undo changes", "Choose a time to go back to", "Confirm"; it undoes every change of the past 30 days at once,
#   and contacts added after the chosen time no longer show (the same page 7280886).
# - Samsung (its own Contacts app): the menu sign, then "Manage contacts" or "Settings", then "Merge contacts" or
#   "Merge duplicate contacts"; choose by number, email or name at the top, select, "Merge"
#   (https://www.samsung.com/us/support/answer/ANS00080368, 2026-11-13;
#   https://www.samsung.com/ru/support/mobile-devices/how-to-combine-duplicate-contacts/, 2026-05-14). The names
#   differ from one phone to another, so the line and the key are described, not named, and unverified:.
# - iPhone: contacts with the same first and last name are merged; "Below My Card, tap View Duplicates", then
#   single contacts or "Merge All" (https://support.apple.com/guide/iphone/iph2ab28320d/ios; the iOS 16 page said
#   "Duplicates Found"). Labels from applelocalization.com (iOS 26.7.1, ContactsUI.framework): MY_CARD,
#   DUPLICATES_COUNT "%ld Duplicates Found", DUPLICATES_FOUND_ACTION "View Duplicates", MERGE_ALL_DUPLICATES,
#   MERGE. Apple's guide names no undo. The place of "Merge All" (the bottom of the sheet) comes from iOS 16 to 18
#   screens; the guide does not give it.
# - The numbers are made up (+000 600 ...), as in lessons 101 and 218.
# Translating: take the words of Google's Contacts from the same help pages (?hl=<code>), Apple's from
# applelocalization.com, Samsung's from your country's Samsung help. The names in the examples (Anna, John) are
# any everyday names of your language.
# All pictures are wordless drawings shared by every language (media/shared/mergecontact/): Android's contacts
# list with three keys at the bottom and a list with its first line; a card with a sign of two lines joining and
# a list of pairs with a blue key at the bottom; an iPhone's list with a line under your own card and a sheet with
# a blue key; the merged contact with two numbers; for the question, a list with the same name twice (no marks).
id: 233-merge-contacts
status: published
order: 502
group: device
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "504a0253ad21", practice: "0a66413beccb"}
unverified: "Samsung's merge line and key are named differently from phone to phone; nobody has seen Google's Organize, Merge & fix, Merge duplicates and Merge all or the iPhone's View Duplicates and Merge All on a real phone in this language"
title: Merge contacts saved twice
summary: The same person is in your contacts two or three times? The phone finds them and merges them into one, with every number.
minutes: 3
recipe: how-to
level: everyday
teaches: [merge-contacts]
uses: [save-contact]
skills: {merge-contacts: Merge contacts saved twice}
platforms: [android, iphone]
short:
  - "After a new phone or a SIM card, the same person often shows twice in your contacts. Don't delete one, merge them: one name stays, with every number."
  - On Android, open the **Contacts** app. Press **Organize**, then **Merge & fix**, **Merge duplicates** and **Merge all**.
  - In Samsung's **Contacts** app, press the menu sign, then **Manage contacts** and the line about merging.
  - On iPhone, open the **Contacts** app. Under your own card press **View Duplicates**, then **Merge All**.
  - The phone looks for names that match. If you saved the same plumber as “Plumber” and as “John”, it may not find them.
steps:
  - title: Why it helps
    kind: read
    text: After a new phone or a SIM card, the same person often shows twice in your contacts. One has the old number, the other the new one. The phone finds such pairs and merges them into one contact.
    compare:
      - text: Delete one of the two “Anna” contacts
        why: You may delete the very one that holds the new number.
        good: false
      - text: Merge both “Anna” contacts into one
        why: One name stays, with both numbers. Nothing is lost.
        good: true
  - title: Find where to merge
    kind: do
    only: [android]
    away: true
    text: In the Contacts app, press **Organize** at the bottom (1), then **Merge & fix** (2). In Samsung's Contacts app, press the menu sign at the top, then “Manage contacts” and the line about merging.
    image:
      src: media/shared/mergecontact/open-android.svg
      alt: 'Two Android phones. 1: at the bottom of the contacts list, the third key, on the right, is outlined. 2: in the list that opened, the first line, with a small star, is outlined.'
      marked: [Organize, Merge & fix]
    tip: See “Fix & manage” instead of “Organize”? It is the same key. More than one Google Account on the phone? Press your picture at the top right and choose the one that holds your contacts.
  - title: Find where to merge
    kind: do
    only: [iphone]
    away: true
    text: Open the Contacts app. At the top of the list, under your own card, press **View Duplicates** (1).
    image:
      src: media/shared/mergecontact/open-iphone.svg
      alt: 'Two iPhones. 1: at the top of the contacts list, under your own card, the line with blue words is outlined. On the right, the list of repeated contacts that opened.'
      marked: [View Duplicates]
    tip: No such line? Then the phone found no repeated contacts. It looks only for those with the same first and last name.
  - title: Merge them
    kind: do
    only: [android]
    away: true
    text: 'Press **Merge duplicates** (1): you see pairs with the same name. Look through them and press **Merge all** at the bottom (2). On a Samsung, tick the repeated contacts and press the merge key.'
    image:
      src: media/shared/mergecontact/merge-android.svg
      alt: 'Two Android phones. 1: the first card, with a sign of two lines joining into one, is outlined. 2: at the bottom of the list of pairs, the blue key is outlined.'
      marked: [Merge duplicates, Merge all]
    tip: No “Merge duplicates” line? Then the phone found no matching contacts. Want to merge one pair only? Press “Merge” next to it.
  - title: Merge them
    kind: do
    only: [iphone]
    away: true
    text: You see the names that repeat. Look through them and press **Merge All** (1).
    image:
      src: media/shared/mergecontact/merge-iphone.svg
      alt: 'Two iPhones. 1: at the bottom of the list of repeated contacts, the blue key is outlined. On the right, the contacts list, where no name repeats.'
      marked: [Merge All]
    tip: 'Not sure about a name? Press it: you see what will be merged, and you can merge that one contact only.'
  - title: Check it
    kind: do
    away: true
    text: In the contacts list, press the name of the merged person (1). The contact should hold both numbers (2).
    image:
      src: media/shared/mergecontact/check.svg
      alt: 'Two phones. 1: in the contacts list, the second line is outlined. 2: in the contact that opened, two numbers are outlined: +000 600 11111 and +000 600 22222.'
    tip: One of the numbers no longer works? Delete it from the contact. The lesson “Change a saved number” shows how.
---
From now on the name is in the list once, and the open contact shows every number of that person.

Merged the wrong ones? On Android, in the Contacts app, press your picture at the top right, then **Contacts settings** and **Undo changes**. Choose a time before the merge, and your contacts are again as they were then. An iPhone has no such key, so there, look through the names before you merge.
