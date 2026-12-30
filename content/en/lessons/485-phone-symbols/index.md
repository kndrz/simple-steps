---
# Translated from the Lithuanian lesson. Why: a message, an address or a time needs numbers, a question mark or @, and
#   the keyboard shows only letters. Beginners don't know the signs are one key away. Next door: 69 (own letters on a
#   phone), 127 (@ on a computer).
# Facts (read 2026-12-28):
# - Zebra's Gboard guide, "Entering Numbers, Symbols, and Special Characters"
#   (https://docs.zebra.com/us/en/mobile-computers/handheld/tc1-series/tc101-prg/c-tc101-settings/t-using-android-and-gboard-keyboards/t-entering-numbers-symbols-special-characters.html):
#   "Touch ?123 to switch to the numbers and symbols keyboard"; "Touch the =\< key ... to view additional symbols".
# - Apple, "Type with the onscreen keyboard on iPhone" (https://support.apple.com/en-cn/guide/iphone/iph3c50f96e/ios):
#   the Numbers key and the Symbols key (on the keyboard: 123 and #+=).
# - Samsung, "How do I use the keyboard on my phone?" (https://www.samsung.com/uk/support/mobile-devices/how-do-i-use-the-keyboard-on-my-phone,
#   updated 2021-09-07): the symbols keyboard, "Tap 1/2 to select more symbols", "Tap ABC to return". The page doesn't
#   name the symbols key's label (on Samsung's keyboard, usually !#1).
# Pictures: new wordless media/shared/phonekb/letters.svg, numbers.svg, more.svg (key labels as on the keyboard).
id: 485-phone-symbols
status: published
unverified: "nobody has seen the !#1 label on Samsung's symbols key; Samsung's help doesn't name it"
order: 754
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "82eabd01af44", practice: "49e0c89dfb87"}
title: Can't find numbers or signs on the phone keyboard? Press ?123
summary: The phone keyboard shows only letters? Numbers and signs hide behind one key at the bottom left. Press ?123; the ABC key brings the letters back.
minutes: 2
recipe: how-to
level: everyday
teaches: [phone-symbols]
skills: {phone-symbols: Type a number or a sign on a phone}
uses: [type-text]
platforms: [android, iphone]
short:
  - Numbers and signs hide behind the key at the bottom left, **?123**.
  - On an iPhone it says “123”, on a Samsung “!#1”.
  - Need more signs? Press the key on the left, above ABC.
  - Press the ABC key to get the letters back.
steps:
  - title: Where are the numbers?
    kind: read
    text: |
      The keyboard shows only letters (1). Numbers, the question mark, @ and other signs hide behind one key at the bottom left (2).
    image:
      src: media/shared/phonekb/letters.svg
      alt: 'A phone with the keyboard open. 1: the three rows of letters, outlined. 2: the ?123 key at the bottom left, outlined.'
  - title: What do you do?
    kind: read
    text: |
      You're writing a message and want to type the time 18:30. What do you do?
    compare:
      - text: I write it in words, eighteen thirty
        why: It works, but it's slow. The numbers are one key away.
        good: false
      - text: I press ?123 and pick the numbers
        why: Right. The colon is there too.
        good: true
  - title: Press ?123
    kind: do
    away: none
    field: Type here
    text: Press the box below; the keyboard appears. Press **?123** (1) and type 18:30 (2).
    image:
      src: media/shared/phonekb/numbers.svg
      alt: 'Two phones with an arrow between them. On the left, 1: the ?123 key on the letter keyboard, outlined. On the right, 2: the top row of numbers on the number keyboard, outlined.'
      marked: ['?123']
    tip: On an iPhone this key says “123”, on a Samsung “!#1”.
  - title: More signs, then letters again
    kind: do
    away: none
    field: Type here
    text: Can't see a sign, such as %? Press the key above ABC (1). Press **ABC** (2) to get the letters back.
    image:
      src: media/shared/phonekb/more.svg
      alt: 'The number keyboard up close. 1: the key on the left above ABC, outlined. 2: the ABC key at the bottom left, outlined.'
      marked: [ABC]
---
Writing your language's own letters? See the lesson [“Type your language's own letters on a phone”](lesson:69-own-letters).

Typing on a computer? See the lesson [“Type @ on a computer”](lesson:127-type-at-sign).
