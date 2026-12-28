---
# This is the general version every fork starts from: it names no shop and no country.
# Facts checked 2026-12-24 (the source language's lesson names its country's consumer authority and its page):
# - Signs of a fake online shop: no address, phone and email, only a message box; a price too low, big discounts;
#   read reviews on independent sites, not on the shop's own page or social media page (fake shops have "very
#   positive" reviews); pay on delivery where you can. Paying only by bank transfer to an unclear receiver is a sign.
# - The 14-day return right is left out: not yet read on an official page.
# - ChatGPT takes pictures on the free plan, in a phone's browser and without an account
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq); on phones step 3 is as lesson 12's step 3; on a computer the screenshot is pasted with Ctrl and V, because lesson 31's screenshot stays on the clipboard (Copy would replace it).
# - 2026-12-28, walked as a newcomer: line 3 on phones is as in lesson 12 (shorter), the search step's text fits
#   above its key. The signs of a fake shop were read again that day on the source language's official page.
# Translating: step 1's tip is the place for the body in your country that warns about fake shops (country: step 1 tip).
#   Bold words are labels on the screen: copy them from the app in your language, don't translate them
#   (docs/ui-labels.md). The short version's "bank transfer only" is the payment scammers ask for here;
#   name the one that protects buyers in your country and the one scammers ask for.
# No real shop is named as good or bad. The drawing is shared and wordless (media/shared/shop/search-reviews.svg); steps 1 and 2 use a made-up shop.example.
id: 38-check-shop
status: published
translatedFrom: {lang: lt, source: "39f9336f750c", practice: "8abca7f793ba"}
countryChecked: [step 1 tip]
order: 245
group: safe
reviewed: 2026-12-24
title: Is this online shop real?
summary: Before you buy from a new shop, check in two minutes whether you can trust it.
minutes: 5
recipe: stay-safe
level: confident
ai-stage: check
teaches: [check-shop]
uses: [web-search, screenshot, ask-ai]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Before you buy from a new shop, check it in two minutes.
  - 'Read the web address: is a letter changed? At the bottom there should be a street address, a phone number and how to return an item.'
  - Search for the shop's name with the word “reviews”. Read the reviews on other sites, not on the shop's own page.
  - Not sure? Press **Open chatgpt.com** below and show AI a screenshot of the shop.
  - A huge discount, no contacts, bank transfer only? Buy somewhere else.
open: https://chatgpt.com
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 1 tip: who in your country warns about fake online shops (the consumer authority)
steps:
  - title: See how AI checks a shop
    kind: read
    text: 'An example: AI got the text of a made-up shop''s page. This is what it answered.'
    example:
      app: ChatGPT
      got:
        from: shop.example
        text: 'Everything −80%! Contact: only a message box. Payment: bank transfer only.'
      turns:
        - me: |
            Is this shop real? “Everything −80%! Contact: only a message box. Payment: bank transfer only.”
        - ai: |
            **This looks very much like a fake shop.**

            - The prices are far lower than anywhere else.
            - No address and no phone number, only a message box.
            - You can pay only by bank transfer: that money is often gone for good.

            Before you buy, look for reviews on other sites.
    tip: Your country's consumer authority explains on its website how to spot a fake shop.
  - title: Now ask it yourself
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      AI says whether the shop looks real, and why.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: |
      Is this shop real? “Everything −80%! Contact: only a message box. Payment: bank transfer only.”
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again.
  - title: Now ask it yourself
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      AI says whether the shop looks real, and why.
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, then press the arrow.
    prompt: |
      Is this shop real? “Everything −80%! Contact: only a message box. Payment: bank transfer only.”
    image:
      src: media/shared/chatgpt/send.svg
      alt: ChatGPT in a computer's browser, chatgpt.com at the top. Pasted text in the text box; at its right end the round key with an arrow is ringed.
  - title: Now, a shop you found
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Open the shop and read its web address. Scroll to the bottom and take a screenshot.
    only: [android]
    prompt: Is this shop real? What else should I check before I pay?
    there: There, press **+** (1), **Photos** (2) and the screenshot. Paste the question, press the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: 'ChatGPT on an Android phone, chatgpt.com at the top. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the second line of the menu above it, a picture.'
      marked: [+, Photos]
    detour: {lesson: 31-take-screenshot, label: Not sure how to take a screenshot?}
    tip: A fake shop's web address often differs by one letter, so read it letter by letter. At the bottom there should be a street address, a phone number and how to return items. None of these? That is a warning sign. Still not sure? The same item is often sold in another shop too. Can you pay on delivery? Choose that.
  - title: Now, a shop you found
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Open the shop and read its web address. Scroll to the bottom and take a screenshot.
    only: [iphone]
    prompt: Is this shop real? What else should I check before I pay?
    there: There, press **+** (1), **Photo Library** (2) and the screenshot. Paste the question, press the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: 'ChatGPT on an iPhone, chatgpt.com at the bottom. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the first line of the menu above it, a picture.'
      marked: [+, Photo Library]
    detour: {lesson: 31-take-screenshot, label: Not sure how to take a screenshot?}
    tip: A fake shop's web address often differs by one letter, so read it letter by letter. At the bottom there should be a street address, a phone number and how to return items. None of these? That is a warning sign. Still not sure? The same item is often sold in another shop too. Can you pay on delivery? Choose that.
  - title: Now, a shop you found
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Open the shop and read its web address. Scroll to the bottom and take a screenshot.
    only: [windows, mac, chromebook]
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V. Type **Is this shop real?** (1), press the arrow (2).
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: 'ChatGPT in a computer''s browser, chatgpt.com at the top. In the text field: the pasted picture, the question under it (1) and, at the right end, the round send button with the arrow (2).'
    detour: {lesson: 31-take-screenshot, label: Not sure how to take a screenshot?}
    tip: A fake shop's web address often differs by one letter, so read it letter by letter. At the bottom there should be a street address, a phone number and how to return items. Still not sure? The same item is often sold in another shop too. Asked to sign in? A free account works.
  - title: Look for reviews
    kind: do
    open: https://www.google.com
    text: |
      Type the shop's name and “reviews” (1). Read what other sites say (2).
    image:
      src: media/shared/shop/search-reviews.svg
      alt: 'A search, drawn on a phone (wider on a computer), google.com at the top. 1: the search box with two words. 2: the stars of the first result.'
    tip: 'Reviews on the shop''s own page don''t count: it writes what it likes there. No reviews anywhere? That is a warning sign too.'
---
Two minutes of checking lower the risk. Where you can, pay on delivery or by card: a bank transfer is hard to get back.
