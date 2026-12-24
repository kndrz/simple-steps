---
# This is the general version every fork starts from: it names no shop and no country.
# Facts checked 2026-12-24 (the source language's lesson names its country's consumer authority and its page):
# - Signs of a fake online shop: no address, phone and email, only a message box; a price too low, big discounts;
#   read reviews on independent sites, not on the shop's own page or social media page (fake shops have "very
#   positive" reviews); pay on delivery where you can. Paying only by bank transfer to an unclear receiver is a sign.
# - The 14-day return right is left out: not yet read on an official page.
# - ChatGPT takes pictures on the free plan, in a phone's browser and without an account
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq); step 4's Do block is lesson 12's step 3.
# Translating: step 1's tip is the place for the body in your country that warns about fake shops (country: step 1 tip).
# No real shop is named as good or bad. The drawings are shared and wordless (media/shared/shop/): a made-up shop.example.
id: 38-check-shop
status: published
translatedFrom: {lang: lt, source: "fd0f59bb2b87", practice: "ea50bff7a781"}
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
  - At the bottom of the page there should be an address, a phone number and how to return an item.
  - Search for the shop's name with the word “reviews”. Read other sites, not the shop's own.
  - Not sure? Press **Open chatgpt.com** below and show AI a screenshot of the shop.
  - A huge discount, no contacts, bank transfer only? Buy somewhere else.
open: https://chatgpt.com
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 1 tip: who in your country warns about fake online shops (the consumer authority)
steps:
  - title: Three signs of a fake shop
    kind: spot
    text: |
      Most shops are real. A fake one gives itself away with three things:

      1. A huge discount, too good to be true.
      2. No address and no phone number, only a box for a message.
      3. You can pay only by bank transfer.
    image:
      src: media/shared/shop/fake-shop.svg
      alt: 'A made-up shop, shop.example, on a phone, its lower part enlarged. 1: a red discount, -80%, by the price. 2: only a box for a message, no address or phone. 3: one way to pay: the bank.'
    tip: Your country's consumer authority explains on its website how to spot a fake shop.
  - title: Find the contacts
    kind: do
    away: true
    text: |
      Open the shop you want to check and scroll to the bottom. Is there an address, a phone number (1) and how to return items (2)?
    image:
      src: media/shared/shop/contacts.svg
      alt: 'The bottom of a shop page on a phone, enlarged. 1: an address with a pin, a phone number and an email. 2: a line with a return arrow.'
    tip: Nothing at the bottom? Look in the menu ☰ or on the page about the shop.
  - title: Look for reviews
    kind: do
    open: https://www.google.com
    text: |
      Search for the shop's name and the word “reviews” (1). Read other sites (2).
    image:
      src: media/shared/shop/search-reviews.svg
      alt: 'A search on a phone, google.com at the top. 1: the search box with two words. 2: the stars of the first result.'
    tip: 'Reviews on the shop''s own page don''t count: it writes what it likes there. No reviews anywhere? That is a sign too.'
  - title: Ask AI
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Take a screenshot of the shop's page.
    only: [android, iphone]
    prompt: I want to buy from this online shop. The picture shows its page. Does it look trustworthy? What else should I check before I pay?
    there: There, press **+** (1), **Photos** (2) or **Photo Library** (3), then paste the question.
    image:
      src: media/shared/chatgpt/phone-plus.svg
      alt: 'Two phones with ChatGPT. Left, Android: 1, the plus; 2, the second menu line, with a picture. Right, iPhone: 1, its plus; 3, its first menu line, with a picture.'
      marked: [+, Photos, Photo Library]
    detour: {lesson: 31-take-screenshot, label: Not sure how to take a screenshot?}
    tip: Still not sure? The same item is often sold in another shop too. Can you pay on delivery? Choose that.
  - title: Ask AI
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Take a screenshot of the shop's page.
    only: [windows, mac, chromebook]
    prompt: I want to buy from this online shop. The picture shows its page. Does it look trustworthy? What else should I check before I pay?
    there: There, click **+** (1), **Add photos** (2), choose the screenshot, then paste the question.
    image:
      src: media/shared/chatgpt/plus.svg
      alt: 'ChatGPT in a computer browser, chatgpt.com at the top. 1: the plus by the text box. 2: the first menu line, with a paper clip.'
      marked: [+, Add photos]
    detour: {lesson: 31-take-screenshot, label: Not sure how to take a screenshot?}
    tip: You find the screenshot in your pictures folder or on the desktop. Still not sure? The same item is often sold in another shop too.
---
Two minutes of checking, and you buy with peace of mind.
