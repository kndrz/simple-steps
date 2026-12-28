---
id: 145-cv-with-ai
status: published
translatedFrom: {lang: lt, source: "8fd5c3f459fd", practice: "3b7f81f868ee"}
order: 385
group: work
reviewed: 2026-12-26
title: Your CV, with AI's help
summary: Looking for work? Write down in your own words what you did and what you can do, and AI turns it into a clear CV.
minutes: 5
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-cv]
skills: {ai-cv: Write a CV with AI}
uses: [copy-paste, ask-ai, ai-draft]
platforms: [android, iphone, windows, mac, chromebook]
# Facts checked (not learner text), read 2026-12-26:
# - Why this lesson: changing jobs at any age means a first CV in years, and a list of jobs in plain words is enough
#   for AI to lay it out. The model is lesson 09 (a price quote from notes): See, Do in a new chat, Your own in the
#   same chat; then lesson 07's last step, copy it out and finish it there (walk round 24: "delete it" said where, and
#   the copy step is an action, so it is a step's text, not a tip).
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/ (as lessons 09 and 10).
# - Chats may be used to improve the model unless the setting is switched off, so the name, phone, address, date of
#   birth and ID number stay out of the chat: old CVs and many CV forms carry them (short 3, step 3 and its title, check question 2): https://help.openai.com/en/articles/7730893-data-controls-faq
# - The EU's youth portal, here in Lithuanian (https://youth.europa.eu/sites/default/files/making_your_cv_standout_lt_2.pdf):
#   a CV fits on "no more than two pages"; "make a separate CV for each job you apply for" (step 4's tip, question 3).
# - chatgpt.com, signed out, from the EU (lessons 09 and 10, read live 2026-12-19): a cookie window first; no account
#   needed.
# - Step 1's answer is made up to show an added line, so it stands under "AI app", never under a product's name
#   (builder rule 6). Step 2's prompt has not been asked live yet: a walker asks it once on chatgpt.com and notes
#   what ChatGPT adds.
# - 2026-12-28, after a walk as a newcomer: the last step sends the text "into a document or an email", and no step
#   makes a document, so its tip names the way that needs none: an email to yourself. Step 2's prompt is still not
#   asked live.
# Pictures: lesson 09's drawings (public/media/shared/explain/clean-copy.svg, public/media/shared/chatgpt/) and lesson 07's
#   copy drawing (chatgpt/phone-copy.svg), shared by every language.
# Translating: the notes name a driving licence "for cars and lorries"; use your country's words or categories.
short:
  - Press **Open chatgpt.com** below. No account needed.
  - 'In your own words, write where and when you worked, what you did and what you can do. Add: “Write a short CV. Add nothing.”'
  - Leave out your name, phone, address, date of birth and ID number.
  - Under the answer, press the two sheets and paste the text into a document or an email.
  - There, read every line and delete anything you did not do. Then add your name and phone number.
open: https://chatgpt.com
explain:
  image: media/shared/explain/clean-copy.svg
  alt: In a workshop, a person has put a scrap of paper with scribbled notes on the bench. A helper hands back a clean page. Three of its lines have a green tick, one has a red cross.
  lines:
    - 'You bring a scrap of paper with your jobs: where, how many years, what you can do.'
    - AI is the friend who turns it into a clean page for an employer.
    - It does not know your work. A made-up line looks just as clear as a true one.
    - So you check every line yourself before you send it.
steps:
  - title: 'See it: from notes to a CV'
    kind: read
    text: 'The line in bold was not in the notes: AI added it, although you asked for nothing extra. Anything like that has to go.'
    example:
      app: AI app
      turns:
        - me: 2016–2025 car garage, mechanic (brakes, oil, finding faults with a computer). 2010–2016 warehouse, loader. Forklift licence, driving licence for cars and lorries. Write a short CV. Add nothing.
        - ai: |
            CV

            Work experience
            - 2016–2025: car mechanic, garage. Brake and oil changes, finding faults with computer diagnostics.
            - **Led a team of four mechanics.**
            - 2010–2016: warehouse worker, loader.

            Licences
            - Driving licence: cars and lorries.
            - Forklift licence.
  - title: Try the same
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Compare ChatGPT's CV with the notes: did it add anything?
    prompt: |
      2016–2025 car garage, mechanic (brakes, oil, finding faults with a computer). 2010–2016 warehouse, loader. Forklift licence, driving licence for cars and lorries.
      Write a short CV. Add nothing.
    there: There, paste the text into the box, then press the arrow.
    image:
      src: media/shared/chatgpt/paste-devices.svg
      alt: 'ChatGPT on a phone and a computer. Phone: a finger held in the box, the first choice of the menu, paste, ringed. Computer: the pointer in the box, the keys Ctrl and V ringed.'
      marked: [Paste, Ctrl, V]
    tip: 'On a phone, hold your finger on the box: a small menu appears, press **Paste** there. On a computer, click the box, then hold Ctrl (on a Mac, Cmd) and press V.'
  - title: Your CV, without your ID number or address
    kind: do
    only: [android, iphone]
    text: |
      In the same chat, in the box (1), write your jobs, years and skills. Leave out your name, phone, address, date of birth and ID number. Add: “Write a short CV. Add nothing.” Press the arrow (2).
    image:
      src: media/shared/chatgpt/phone-shorter.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: under the first answer, 1 marks a request typed in the box and not sent yet, 2 the round button with the arrow.'
      marked: [arrow]
    tip: A few lines are enough, as in the example – the years, the place and what you did.
  - title: Your CV, without your ID number or address
    kind: do
    only: [windows, mac, chromebook]
    text: |
      In the same chat, in the box (1), write your jobs, years and skills. Leave out your name, phone, address, date of birth and ID number. Add: “Write a short CV. Add nothing.” Press the arrow (2).
    image:
      src: media/shared/chatgpt/shorter.svg
      alt: 'ChatGPT in a computer''s browser, chatgpt.com at the top. Under the first answer, 1 marks a request typed in the box and not sent yet, 2 the round button with the arrow.'
      marked: [arrow]
    tip: A few lines are enough, as in the example – the years, the place and what you did.
  - title: Copy it and finish it
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Under the answer, press the two sheets and paste the text into a document or an email. There, read every line and delete anything you did not do. Then add your name and phone number.
    image:
      src: media/shared/chatgpt/phone-copy.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: a row of small signs under the answer. The first one, two sheets, is ringed.'
    tip: No document yet? Paste the text into an email to yourself, so it isn't lost. Rather fix it in the chat? Tell AI what to delete, for example “Delete the line about the team”. Then copy the new answer. Applying for another job? Paste the job ad and ask AI to fit the CV to it, adding nothing.
  - title: Copy it and finish it
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: |
      Under the answer, press the two sheets and paste the text into a document or an email. There, read every line and delete anything you did not do. Then add your name and phone number.
    image:
      src: media/shared/chatgpt/copy.svg
      alt: 'ChatGPT in a computer''s browser, chatgpt.com at the top. A row of small signs under the answer. The first one, two sheets, is ringed.'
    tip: No document yet? Paste the text into an email to yourself, so it isn't lost. Rather fix it in the chat? Tell AI what to delete, for example “Delete the line about the team”. Then copy the new answer. Applying for another job? Paste the job ad and ask AI to fit the CV to it, adding nothing.
---
You know what work you did. AI turns your notes into a clear text.

Read every line: AI can add jobs or skills you do not have, and an employer will ask about them.
