---
# A stay-safe lesson: an ad in which a well-known person promises profit. Not learner text.
# This is the general version every fork starts from: it names no country, no regulator and no person.
# Facts checked 2026-12-24:
# - How it works (an ad with a well-known person's photo and endorsements, often fake, "an investment chance with
#   low risk"; whoever shows interest, by a link or a form, is contacted and urged to invest more and more), and
#   that AI makes fake videos, photos and audio that copy someone's voice or face (a well-known person's, for
#   example): the factsheet of the European supervisory authorities (EBA, EIOPA, ESMA) "Online financial frauds and
#   scams in an AI world" (2025), read in the copy a national supervisor publishes:
#   https://www.lb.lt/lt/kaip-galiu-apsisaugoti . The same sheet: tell your bank at once, report it to the police;
#   beware of "recovery" scams that promise your money back for a fee (question 3 of the test).
# - A bank can sometimes still stop a payment; scammers promise the money back if you send more:
#   https://www.lb.lt/lt/pakliuvau-sukciams-ka-daryti (updated 2026-07-30).
# - Step 2's prompt asked live 2026-12-24 on chatgpt.com, signed out, in the source language (lt), at 360 x 640
#   (Chromium set up as a phone, not a real phone), word for word. ChatGPT said the ad has very many signs of a
#   scam, named all five spots (the known face and AI videos, the unreal profit, "no risk", "9 places left", "leave
#   your number") and advised not to leave a number. A cookie window came first, "We use cookies", buttons "Reject
#   non-essential" / "Accept all" (the Open key names it).
# - 2026-12-24, rewritten (See, Do, Your own, Test): 5 steps (spot, read, do with a Try it, read, read), now 3: read,
#   do, read. Steps 1 and 3 are read, not spot: a spot step needs a picture (rule kind), and a picture and an
#   example cannot share a step (rule example).
# - 2026-12-24, after the pre-merge walk: the learner describes an ad of their own to AI in their own words (the words
#   of a video ad often cannot be copied); step 2 draws pasting on a phone and on a computer side by side
#   (media/shared/chatgpt/paste-devices.svg); the supervisor's list has a sentence of its own in the tip.
# The ad, the people and the amounts are made up: no real name and no company. Fake messages and calls are lesson 4.
# Translating: the tip of step 2 is the place for your country (country: below). Name your national financial
# supervisor and link to its list of warnings; check both on its own website. The amounts are made up: add your
# currency.
id: 30-fake-ads
status: published
translatedFrom: {lang: lt, source: "85297602ef70", practice: "2252b682a975"}
countryChecked: [step 2 tip]
order: 30
group: safe
reviewed: 2026-12-24
title: 'A fake ad: a known face promises profit'
summary: In an ad, a well-known person promises profit with no risk and asks for your phone number. How to spot such an ad and what to do.
minutes: 5
recipe: stay-safe
level: everyday
teaches: [spot-fake-ad]
uses: [spot-scam]
short:
  - An ad in which a well-known person promises a big profit with no risk? That is how scammers work.
  - A video or a voice proves nothing. AI can make them.
  - 'Not sure? Press **Open chatgpt.com** below, describe the ad in your own words and ask: “Is this a scam?”'
  - Leave no number. A “consultant” calls you? End the call.
  - Already sent money? Call your bank at once.
open: https://chatgpt.com
explain:
  diagram: before-after
  before: [newspaper]
  after: [{show: file-text, look: amber}]
  alt: A grey newspaper, an arrow, and a yellow sheet.
  lines:
    - It is like a flyer in your letter box with a famous person's photo from a newspaper.
    - Anyone can cut out a photo and glue it on.
    - The person knows nothing about that flyer.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 2 tip: the national financial supervisor and its list of warnings
steps:
  - title: Look at this ad
    kind: read
    text: |
      Three signs: a known face, profit with no risk, a request for your number. The person speaks in their own voice? AI can make both the face and the voice.
    example:
      got:
        from: Ad
        text: '**A well-known TV host**: “I put in 250 and took out 4,000 a month later.” **No risk at all!** 9 places left. **Leave your number**, a consultant will call you.'
    tip: The well-known person never saw this ad. Scammers took the photo without asking.
  - title: Ask AI
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      AI explains what looks suspicious in this ad.
    there: There, paste the text into the box, then press the arrow.
    prompt: |
      I saw this ad. Is it a scam? What looks suspicious here?
      A well-known TV host: “I put in 250 and took out 4,000 a month later.” No risk at all! 9 places left. Leave your number, a consultant will call you.
    image:
      src: media/shared/chatgpt/paste-devices.svg
      alt: 'ChatGPT on a phone and a computer. Phone: a finger held in the box, the first choice of the menu, paste, ringed. Computer: the pointer in the box, the keys Ctrl and V ringed.'
      marked: [Paste, Ctrl, V]
    tip: |
      On a phone, hold your finger in the box: a small menu appears, press **Paste** there. On a computer, click the box, then Ctrl and V (on a Mac, Cmd and V).

      Seen a similar one? Describe it to AI in your own words and ask: “Is this a scam?”

      The ad leads to a website? Check whether it is on your country's financial supervisor's list of warnings about companies that offer investments without a licence.
  - title: What if you left your number
    kind: read
    text: |
      A “consultant” calls and pushes you to send money, or to install an app so they can “help”. End the call. They call again? End it again.
    example:
      call:
        - them: This is your investment consultant. 250 is enough to start, just read me your card number.
        - me: No, thank you.
    warning: 'Already sent money? Call your bank at once (the number is on your card): it can sometimes still stop the payment.'
---
Careful people are fooled this way too: the ad looks real, and the face is one you know.
