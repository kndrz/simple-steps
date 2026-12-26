---
# A stay-safe lesson: a "relative" calls with a copied voice and asks for money. Not learner text.
# From PR #12 (lesson 23 there, 2026-12-19), rewritten 2026-12-25 in "See, Do, Your own, Test": 7 steps (read,
# spot ×3, do, do, read) became 3. A call (call:) stands in for the drawings of the signs, the step about having
# paid became step 1's warning, and one drawing is left (media/shared/safety/call-relative.svg, now numbered 1 and 2).
# Facts checked 2026-12-25:
# - A short audio or video clip posted online can be enough to copy a voice; a family secret word or question that
#   only close family can answer, not a child's or a pet's name, not a birth date, nothing findable on social
#   media; in doubt, end the call and call the relative yourself on a number you already have: LRT, 2026-07-30,
#   https://www.lrt.lt/en/news-in-english/19/3005258/ai-powered-scams-appear-in-lithuania-how-not-to-fall-victim
# - Paid a scammer: stop all contact and call your bank at once, it can sometimes still stop the payment; report it
#   to the police: Bank of Lithuania, https://www.lb.lt/lt/pakliuvau-sukciams-ka-daryti (updated 2026-07-30).
# The call, the people and the amount are made up. Fake messages and calls "from the bank": lesson 4; AI videos in
# ads: lesson 30.
id: 75-voice-clone-call
translatedFrom: {lang: lt, source: "21aaa129cf4d", practice: "996aa55ddf28"}
countryChecked: [step 1 warning, step 1 tip]
status: published
order: 117
group: safe
reviewed: 2026-12-25
title: A “relative” calls and asks for money
summary: Scammers can copy a family member's voice. How to recognise such a call and what to agree on with your family in advance.
minutes: 5
recipe: stay-safe
level: everyday
teaches: [family-code-word]
skills: {family-code-word: Agree on a secret word with your family}
uses: [spot-scam, copy-paste]
platforms: [android, iphone]
short:
  - A voice can be copied from a short clip online. A familiar voice does not prove that your family is calling.
  - A call asks for money in a hurry? Hang up and call your family member yourself, on the number in your contacts.
  - Agree on a secret word with your family. Whoever does not know it is not your family.
  - Already paid? Call your bank right away, then the police.
explain:
  diagram: compare
  left: {parts: [stranger, door-closed], mark: cross}
  right: {parts: [someone, {show: key-round, look: amber}, door-open], mark: tick}
  alt: 'Left: a stranger at a closed door, with a red cross. Right: a person close to you with a yellow key at an open door, with a green tick.'
  lines:
    - A voice on the phone is like a familiar knock at the door.
    - A stranger can learn that knock too.
    - A family secret word is a key only your family has.
    - No key? Not family, however familiar the knock.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 1 warning: the police
  step 1 tip: where to report a scam that cost money
steps:
  - title: Your “son” calls
    kind: read
    text: |
      The voice is just like your son's, but a voice can be copied from a short clip online. Hurry, secrecy, a stranger coming for the money? Hang up.
    example:
      call:
        - them: Mum, it's me! I had an accident, I need 3,000 today or they will arrest me.
        - me: Wait, I will call you back.
        - them: No, don't call, my phone is about to die! My friend will come for the money. Just don't tell anyone.
    warning: Already paid? Call your bank right away, then the police.
    tip: The bank can sometimes still stop a payment, so call at once. Do not delete the calls and messages. You can also report it on the police website.
  - title: Check your family's numbers
    kind: do
    away: true
    sensitive: true
    text: |
      Open your phone's contacts. Check that every close family member's number is there (1). If someone ever asks for money in their voice, hang up and call from here, with the handset button (2).
    image:
      src: media/shared/safety/call-relative.svg
      alt: 'Two phones. 1: in the list of contacts, the name of someone close with a heart is ringed. An arrow leads to their page, where the call button with a handset is ringed: 2.'
    tip: Number missing? Save it now, while nothing has happened. No answer? Call another family member.
  - title: Agree on a family word
    kind: do
    away: true
    sensitive: true
    text: |
      Open your family chat in the app you already use (Messenger, WhatsApp or another). Paste this message and send it.
    prompt: |
      Let's agree on a family secret word. If someone calls with my voice and asks for money, ask them for it. Not a name or a birth date: scammers find those online. Let's choose the word when we meet.
    image:
      src: media/shared/phone/paste.svg
      alt: 'On a phone a finger is held in an empty text box. Enlarged on the right: in the small dark menu above the finger the first choice is ringed, paste.'
      marked: [Paste]
    tip: Reading on a computer? Open this lesson on your phone, or write the message in your own words. On the phone, copy the message, hold your finger on the box and press **Paste**. The “relative” who calls does not know the word, or dodges the question? Hang up.
---
A familiar voice is no proof. A secret word and a call back are.
