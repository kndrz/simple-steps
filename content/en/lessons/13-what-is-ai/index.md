---
# Facts checked (not learner text):
# - AI "can produce incorrect or misleading outputs", often called a hallucination:
#   https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth
# - What you write goes to the company; on personal plans chats are used to improve the AI by default, and
#   "Human reviewers ... review some of the data" (step 3's line on passwords, PINs and ID numbers):
#   https://help.openai.com/en/articles/7730893-data-controls-faq, https://support.google.com/gemini/answer/13594961
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, "We use cookies", buttons "Reject non-essential" / "Accept all" (the Open key names it).
# - Step 1 in the source language (lt) asks about cepelinai, its national dish; this template asks about potatoes,
#   which people cook everywhere. The right time: "Cubed starchy potatoes take around 20 to 25 minutes to cook,
#   including the time they take to come to a boil" (Food Network, How to Boil Potatoes, read 2026-12-24:
#   https://www.foodnetwork.com/recipes/packages/comfort-foods/easy-comfort-food-recipes/how-to-boil-potatoes).
#   The wrong answer is made up and stands under "AI app", never under a product's name (builder rule 6).
# - The lt step 1: "How long do you boil cepelinai?" asked live 2026-12-24 on chatgpt.com, signed out, in the source
#   language (lt), at 360 x 640 (Chromium set up as a phone, not a real phone). ChatGPT answered right: about 25-35
#   minutes from when the water boils again and the cepelinai float up. So the wrong answer of step 1 is made up and
#   stands under "AI app", never under a product's name (builder rule 6).
# - The right time, read 2026-12-24 in two recipes (not a search summary): LRT's recipe for World Cepelinai Day,
#   "boil … for 30–40 minutes" (https://www.lrt.lt/en/news-in-english/19/1337712/world-cepelinai-day-how-make-the-potato-royalty-dish-at-home),
#   and a food expert's tips on alkas.lt, "about half an hour", longer for big ones
#   (https://alkas.lt/2021/11/02/keletas-gudrybiu-gaminant-cepelinus). Hence "about half an hour" in step 1.
# - Step 2: its prompt asked live the same day in the source language, with the town Dusetos. ChatGPT searched the
#   web and listed five things with links: nothing plainly wrong. So step 2 asks the learner to check, it does not
#   promise a mistake; its tip names a topic the learner knows even better.
# - 2026-12-24, rewritten (See, Do, Your own, Test): 9 steps, now 3: read, do, read. The theory ("it picks the next
#   word") is gone; what AI is good and bad at is step 3's two cards; the privacy steps are one line in step 3.
# Pictures: step 2 is lesson 12's paste Do block, a drawing of ChatGPT in a phone's browser (public/media/shared/chatgpt/).
# Translating: potatoes are cooked everywhere, so every learner can judge the answer (the lt lesson uses its national
#   dish, cepelinai). Or use a
#   dish everyone in your country cooks, with its real cooking time from a recipe, and a wrong time that sounds sure.
id: 13-what-is-ai
status: published
translatedFrom: {lang: lt, source: "7d1aec12c376", practice: "28a6e7848ea9"}
order: 13
group: ai
title: How far you can trust AI
summary: AI sounds sure even when it is wrong. When you can trust it, and what to check.
minutes: 5
recipe: understand
level: confident
ai-stage: understand
teaches: [ai-limits, ai-private-data]
uses: [ask-ai]
reviewed: 2026-12-24
short:
  - AI sounds sure, even when it is wrong.
  - 'A greeting, an idea for dinner or a letter explained: a mistake costs nothing.'
  - 'Medicines, money, dates, phone numbers: check them somewhere else.'
  - Do not type passwords, PINs or your ID number into AI.
explain:
  image: media/shared/explain/well-read-stranger.svg
  alt: A person and a helper at a table. Beside the helper, a pile of books. Of its three lines, two have a green tick, one a red cross. At the next table, someone takes notes.
  lines:
    - AI is a stranger at your table who has read almost everything.
    - 'Good company for words: explaining, writing, translating, ideas.'
    - It rarely says “I do not know”. Wrong answers sound just as sure.
    - Someone at the next table writes down what you say.
steps:
  - title: AI sounds sure, even when it is wrong
    kind: read
    text: It sounds sure, but it is not true. Potatoes in pieces need about 20 minutes.
    example:
      app: AI app
      turns:
        - me: How long do you boil potatoes cut in pieces?
        - ai: Boil them for about 5 minutes. When the water boils, they are ready.
  - title: Catch AI making a mistake
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      You know your town better than AI does. Are all five things right?
    prompt: 'What is my town known for? Name five things. My town:'
    there: There, paste the text, add your town, then press the arrow.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: 'Paste on a phone: hold your finger on the box and press **Paste**. On a computer: click the box, then Ctrl and V (on a Mac, Cmd and V). All of it right? Ask about something you know even better: your work or a hobby.'
  - title: When to trust it, when to check
    kind: read
    text: Do not type passwords, PINs or your ID number into AI.
    compare:
      - text: A greeting, an idea for dinner, a letter explained
        why: A mistake costs nothing.
        good: true
      - text: Medicines, money, dates, phone numbers
        why: 'A mistake costs you. Check somewhere else: at the pharmacy, with the bank, on the official website.'
        good: false
---
AI answers almost any question in a few seconds. Mostly right, but not always.

A wrong answer sounds just as sure as a right one. So check the things that matter.
