---
# Safety lesson: a missed call from an unknown foreign number that rang once; don't call back, block it.
#   Not learner text.
# Translated from the Lithuanian lesson. Why: scammers call from foreign numbers for a moment and wait for you to
#   call back; the call goes to an expensive paid line, and the bill arrives at the end of the month ("Wangiri").
# Facts (read 2026-12-28): paninfo.lt, 2020-05-15, the head of IT and cyber security of a Lithuanian mobile operator:
#   the calls last a few seconds so you can't answer; a call back is routed to a paid service abroad; suspicious
#   numbers don't start with the home country code; most calls then came from Algeria, Tunisia and Jamaica; the
#   advice is not to answer or call back, to look at the country code and to block the number.
#   The home country code and the examples are country facts (country: step 1 tip).
# Pictures: a new drawing, media/shared/onering/missed.svg (the list of calls and the top row enlarged, with +216);
#   the blocking steps and pictures come from lesson 43 with the same alt texts.
# Next door: 43 (block a number), 82 (calls), 272 (a message "by mistake").
id: 369-one-ring-call
status: published
countryChecked: [short 3, step 1 tip]
order: 638
group: safe
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "b88b242ac286", practice: "0c5a9cc320c5"}
title: A missed call from a strange foreign number? Don't call back
summary: The phone rang once, and the number is from abroad? It's a common scammers' trick. Calling back can bring a big bill, so just block the number.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [one-ring-call]
skills: {one-ring-call: Recognise a scam call from a foreign number}
uses: [block-number]
platforms: [android, iphone]
short:
  - It rang once and stopped, and the number starts with another country's code? Don't call back.
  - A call back can go to an expensive paid line abroad.
  - Numbers from your own country start with its country code. Another code means abroad.
  - Block the number. Anyone who really needs you will call again or write.
country:
  short 3: 'the country code of the country''s own phone numbers'
  step 1 tip: 'the country code of the country''s own numbers, and two foreign codes that one-ring scams often use'
steps:
  - title: One ring from abroad
    kind: spot
    text: 'The phone rang once and stopped. Two signs: the number starts with a code that isn''t your country''s (1), and the call was missed (2).'
    image:
      src: media/shared/onering/missed.svg
      alt: 'A list of calls on a phone; the top row is pink. On the right, it is enlarged: 1: the red start of the number, “+216”, outlined. 2: under it, a red handset with an arrow, outlined.'
    tip: Numbers from your own country start with its country code. Another code, such as +216 or +213, means abroad.
  - title: What do you do?
    kind: read
    text: A call back can go to an expensive paid line abroad. The scammers try to keep you on the line as long as they can. The bill comes at the end of the month.
    compare:
      - text: Call back; maybe it's something important
        why: That's what the scammers want. Every minute of the call can cost a lot.
        good: false
      - text: Don't call back, and block the number
        why: Good. Anyone who really needs you will call again or write.
        good: true
  - title: Block the number
    kind: do
    only: [android]
    away: true
    text: |
      Open the **Phone** app and the list of calls. Press that number's call (1), then **Block / report spam** (2), and confirm.
    image:
      src: media/shared/basics/block-find-android.svg
      alt: 'Two Android phones. 1: in the calls list, the top call is outlined. 2: in the menu that opened under it, the line with a crossed-out circle is outlined.'
      marked: [Block / report spam]
      unmarked: {Phone: earlier}
    tip: On a Samsung phone, press the call, then ⓘ (“Details”), and at the bottom, “Block”.
  - title: Block the number
    kind: do
    only: [iphone]
    away: true
    text: |
      Open the **Phone** app and the list of calls. Press ⓘ next to that number (1). Scroll down and press the red **Block Caller** (2), then confirm.
    image:
      src: media/shared/basics/block-find-iphone.svg
      alt: 'Two iPhones. 1: in the calls list, the letter i in a circle next to the top number is outlined. 2: at the bottom of the page that opened, a red line is outlined.'
      marked: [Block Caller]
      unmarked: {Phone: earlier}
---
Expecting a call from family or an employer abroad? Save their number, and you'll see a name instead of a number. More about blocking: the lesson [“Block an unwanted number”](lesson:43-block-number).
