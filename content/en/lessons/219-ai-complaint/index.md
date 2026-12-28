---
# Facts checked 2026-12-26 (not learner text):
# - Why this lesson: a faulty product, a late repair or a wrong bill. An angry or vague complaint gets nowhere; a short,
#   polite one with the facts and what you want gets an answer. AI drafts it from the learner's facts, the learner
#   checks every fact and sends it. Lessons 07 and 10 write a message with AI, lesson 13 says what not to tell AI: this
#   one adds what a complaint needs.
# - What a complaint holds: "State the date and place you bought the product", the account or "transaction number",
#   "Explain the problem", "Tell the business what you want, like a refund, repair, exchange"; "Be polite and
#   reasonable in your letter" (https://consumer.ftc.gov/articles/sample-customer-complaint-letter, read 2026-12-26).
#   "describe your problem and the outcome you want", "include key dates, such as when you purchased"
#   (https://www.accc.gov.au/consumers/problem-with-a-product-or-service-you-bought/contacting-a-business-to-fix-a-problem/help-writing-a-complaint-letter-to-business-tool,
#   read 2026-12-26).
# - "try to resolve the dispute with the trader directly"; "Look for the trader's customer service department details on
#   their website" (step 5 tip): the EU's Your Europe page
#   (https://europa.eu/youreurope/citizens/consumers/consumers-dispute-resolution/informal-dispute-resolution/index_en.htm,
#   read 2026-12-26). Rights, deadlines and authorities differ by country, so the lesson names none (no country: places).
# - "Output may not always be accurate"; "You must evaluate Output for accuracy" before using or sharing it (step 5:
#   check every date, amount and number): https://openai.com/policies/eu-terms-of-use/ (read 2026-12-26).
# - New conversations are used to train the models unless "Improve the model for everyone" is off, so no ID number,
#   card number or password goes into the chat (step 4, short 3, question 3):
#   https://help.openai.com/en/articles/7730893-data-controls-faq (read 2026-12-26).
# - The Do block is lesson 12's: open: chatgpt.com with name ChatGPT; its cookie window is named by the Open key
#   (meta.cookieWindows). Copy · Paste: system strings (docs/ui-labels.md). The two sheets under the answer copy it:
#   read live on chatgpt.com 2026-12-24 (lesson 07). Line 3 of steps 2 and 3 is lesson 12's.
# - No prompt of this lesson was sent to ChatGPT (builders send no forms). Step 1's answer is made up, so it stands under
#   "AI app", never under a product's name; its letter only repeats the facts. A walker asks step 2's prompt once on
#   chatgpt.com, signed out, and notes what ChatGPT adds.
# - 2026-12-28, after a walk as a newcomer: step 4's tip lets the learner practise on an old case, so step 5's tip says
#   not to send a letter written only to try; the computer's tip names the key as the page shows it, **1. Copy**.
#   The FTC page read again, its four quoted lines unchanged. The lesson still quotes no deadline and no authority.
# Pictures: lesson 12's, 10's and 07's drawings of ChatGPT in a phone's and a computer's browser
#   (public/media/shared/chatgpt/), shared by every language; no new drawing.
# Translating: the kettle, the date, the order number, the washing machine and the bill are made up; write the date as
#   your language does. Write Paste and Copy in bold as your phone and this website show them.
id: 219-ai-complaint
status: published
translatedFrom: {lang: lt, source: "750686d10c6a", practice: "97d75034b445"}
order: 489
group: life
reviewed: 2026-12-26
title: A clear complaint, with AI's help
summary: A faulty product, a late repair or a wrong bill? Give AI the facts, and it writes a short, polite complaint.
minutes: 5
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-complaint]
uses: [copy-paste, ask-ai, ai-draft, ai-limits, ai-private-data]
skills: {ai-complaint: Write a clear complaint with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below.
  - 'Write the facts and what you want: a repair, a replacement or your money back. Add: “Write a short, polite complaint.”'
  - Do not give AI your ID number, card number or passwords.
  - Under the answer, press the two sheets and paste the text into an email to the company.
  - Check every date, amount and number, and change anything that is not true. Then send it.
open: https://chatgpt.com
explain:
  diagram: compare
  left: {parts: [you, message-square], mark: cross}
  right: {parts: [you, {show: list-checks, look: amber}], mark: tick}
  alt: 'On the left, you and an empty speech bubble, with a red cross. On the right, you and a yellow list with ticks, with a green tick.'
  lines:
    - A complaint is like describing a fault to a repairer.
    - “Something is wrong”, and the repairer does not know where to start.
    - “It has not turned on since Tuesday”, and they know at once what to do.
    - AI writes the description neatly, but only you know the facts.
steps:
  - title: 'See it: from facts to a complaint'
    kind: read
    text: An angry or vague complaint often gets no answer. A short, polite one with the facts and a clear request does. You give the facts, and AI writes the letter.
    example:
      app: AI app
      turns:
        - me: 'Write a short, polite complaint to the shop. Do not make anything up. Facts: on 3 November I bought a kettle, order number 4821. After two weeks it no longer turns on. I want a new kettle or my money back.'
        - ai: |
            Hello,

            On 3 November I bought a kettle (order number 4821). After two weeks, it no longer turns on.

            Please replace it with a new one or give me my money back. I look forward to your reply.

            Kind regards,\
            [Your name]
  - title: Try the same
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT writes the complaint. Compare it with the facts: did it add anything?
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: |
      Write a short, polite complaint to the shop. Do not make anything up. Facts: on 3 November I bought a kettle, order number 4821. After two weeks it no longer turns on. I want a new kettle or my money back.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. The arrow on the right only shows up once there is text in the box.
  - title: Try the same
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT writes the complaint. Compare it with the facts: did it add anything?
    there: There, click the box, press Ctrl and V (on a Mac, Cmd and V), then press the arrow.
    prompt: |
      Write a short, polite complaint to the shop. Do not make anything up. Facts: on 3 November I bought a kettle, order number 4821. After two weeks it no longer turns on. I want a new kettle or my money back.
    image:
      src: media/shared/chatgpt/send.svg
      alt: ChatGPT in a computer's browser, chatgpt.com at the top. Pasted text in the text box; at its right end the round key with an arrow is ringed.
    tip: Nothing was pasted? First press **1. Copy** on this page. Asked to sign in? A free account will do.
  - title: Now, a complaint of yours
    kind: do
    sensitive: false
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Write only what the complaint needs. Do not write your ID number, card number or passwords.
    prompt: 'Write a short, polite complaint. Do not make anything up. What, when, what is wrong and what I want:'
    there: There, paste the text, add your facts, then press the arrow.
    image:
      src: media/shared/chatgpt/paste-devices.svg
      alt: 'ChatGPT on a phone and a computer. Phone: a finger held in the box, the first choice of the menu, paste, ringed. Computer: the pointer in the box, the keys Ctrl and V ringed.'
      marked: [Paste, Ctrl, V]
    tip: The date and the order number are on the receipt, the bill or the confirmation email. Nothing to complain about right now? Use an old case.
  - title: Check it and send it
    kind: do
    away: true
    text: Under the answer, press the two sheets and paste the text into an email to the company. Check the dates, amounts and numbers, and change what isn't true. Add your name and send it.
    image:
      src: media/shared/chatgpt/phone-copy.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: a row of small signs under the answer. The first one, two sheets, is ringed.'
    tip: The company's email address is often on the bill or on the contact page of its website. Is there a form on the website? Paste the text into it. Only practising? Don't send the letter.
---
A complaint without facts often gets no answer. From your facts, AI writes a short, polite letter in a minute.

You send the letter, not AI. So check every date, amount and number before you send it.
