---
# Lesson: with AI, the learner prepares for a doctor's visit: a short note and three questions. Not learner text.
# Why: a visit is short, and nerves make people forget what they wanted to ask. Lesson 32 teaches booking the visit.
# Sources (opened and read 2026-12-26):
# - What to write down: the NHS page "What to ask your doctor": "Write down your 2 or 3 most important questions", "List or
#   bring all your medicines and pills – including vitamins and supplements", "Write down details of your symptoms, including
#   when they started and what makes them better or worse"; among the questions, "Is there anything I can do to help myself?"
#   (https://www.nhs.uk/nhs-services/gps/what-to-ask-your-doctor/, reviewed 2023-01-12).
# - Start with the most important question; time is limited: a university hospital's leaflet for patients, in Lithuanian (see
#   the Lithuanian lesson's comment).
# - AI suits this but does not diagnose: OpenAI on Health in ChatGPT: "prepare questions for an appointment", "is not intended
#   for diagnosis or treatment", "For urgent symptoms or emergencies, seek immediate professional help"
#   (https://help.openai.com/en/articles/20001036-health-in-chatgpt). That feature is offered in the U.S. only; the lesson
#   neither uses nor names it.
# - AI makes mistakes: "Output may not always be accurate"; it is no substitute for professional advice
#   (https://openai.com/policies/eu-terms-of-use/).
# - Medicines: "do not stop taking any prescribed medicine without first talking to your doctor"
#   (https://www.nhs.uk/tests-and-treatments/herbal-medicines-and-complementary-therapies/, reviewed 2026-05-01).
# - Privacy: "Please don't share any sensitive information in your conversations"; chats may be reviewed and used to train
#   models (https://help.openai.com/en/articles/6783457-what-is-chatgpt). So the learner's notes have no name, ID number, birth
#   date or address, and may describe health in general words.
# - No account: "ChatGPT can be used without an account in supported countries, including in Europe and the UK"; some users
#   may be asked to sign in (https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# The person with the sore knee and the answer in step 1 are made up by us, not an AI answer; the step says so. Nobody asked
#   ChatGPT. Change the notes, and change steps 1, 2 and 3 together.
# Pictures: wordless drawings shared by every language, media/shared/chatgpt/: doctor-answer-*.svg (the note and three
#   questions), doctor-own-*.svg (the request in grey, the learner's own lines ringed), doctor-paper-*.svg (three questions
#   on paper). Step 2's drawings are lesson 5's.
# Translating: name your country's emergency number in the places listed under country:.
id: 223-doctor-questions-ai
status: published
unverified: "nobody sent these requests to ChatGPT: not seen on a real screen: whether AI writes the note and three questions, uses only the notes, guesses no illness and gives no advice about medicines"
translatedFrom: {lang: lt, source: "eb98b4ca04c7", practice: "130ed3967245"}
order: 492
group: talk
reviewed: 2026-12-26
title: Prepare for a doctor's visit with AI
summary: From a few of your notes, AI writes a short note for the doctor and three questions. At the visit, you won't forget what you wanted to ask.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-doctor-questions]
uses: [copy-paste, ask-ai]
skills: {ai-doctor-questions: Prepare for a doctor's visit with AI}
platforms: [android, iphone, windows, mac, chromebook]
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  short 5: the emergency number
  step 6 warning: the emergency number
  step 7 warning: the emergency number
countryChecked: [short 5, step 6 warning, step 7 warning]
short:
  - 'Press **Open chatgpt.com** below. You usually don''t need an account.'
  - 'Write: “From my notes, write a short note for the doctor and the 3 most important questions. Do not guess the illness.”'
  - 'After it, write what bothers you, since when, and what medicines you take. Leave out your name, ID number, birth date and address.'
  - 'Copy the three questions onto paper. Never stop or change a medicine because of AI: that is for the doctor.'
  - 'Suddenly unwell, or in severe pain? Don''t write to AI. Call the emergency number now.'
open: https://chatgpt.com
steps:
  - title: 'See it: notes become questions'
    kind: read
    text: 'We made up this example, and AI may answer differently. A few plain notes become a note for the doctor and three questions.'
    example:
      app: An example we made up
      turns:
        - me: |
            My right knee hurts on the stairs, for three weeks now. Rest helps. I take a blood pressure medicine every morning. This summer I will travel and walk a lot.
        - ai: |
            **Note for the doctor**

            My right knee has hurt on the stairs for three weeks. Rest helps. I take a blood pressure medicine every morning.

            **Questions**

            - Why might my knee hurt?
            - What can I do to help myself?
            - Will I be able to walk a lot this summer?
  - title: 'Try it with our example'
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      The notes are from a made-up person. ChatGPT turns them into a note and questions.
    there: 'There, hold your finger on the box, press **Paste**, then press the arrow.'
    prompt: |
      Help me prepare for a doctor's visit. From my notes, write a short, clear note for the doctor and the 3 most important questions. Use only my notes. Do not guess the illness or give advice about medicines.
      My notes: “My right knee hurts on the stairs, for three weeks now. Rest helps. I take a blood pressure medicine every morning. This summer I will travel and walk a lot.”
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: 'No menu? Press the box once, then hold your finger on it again. It asks you to sign in? A free account is enough.'
  - title: 'Try it with our example'
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      The notes are from a made-up person. ChatGPT turns them into a note and questions.
    there: 'There, click the box, press Ctrl and V (on a Mac, Cmd and V), then Enter.'
    prompt: |
      Help me prepare for a doctor's visit. From my notes, write a short, clear note for the doctor and the 3 most important questions. Use only my notes. Do not guess the illness or give advice about medicines.
      My notes: “My right knee hurts on the stairs, for three weeks now. Rest helps. I take a blood pressure medicine every morning. This summer I will travel and walk a lot.”
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: 'Nothing appeared? First press **1. Copy**, then click the box again and paste. It asks you to sign in? A free account is enough.'
  - title: 'Compare it with the notes'
    kind: do
    only: [android, iphone]
    text: |
      The note (1) should still have the right knee, three weeks and the morning medicine. Three questions follow (2).

      AI can be wrong. A doctor decides on illness and medicines. Never stop or change a medicine because of AI.
    image:
      src: media/shared/chatgpt/doctor-answer-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The answer is enlarged on the right. 1 is the note, ringed. 2 is the three lines with question marks under it, ringed.'
    tip: 'Something in the note that was not in the notes? In the same chat, write “Use only my notes”. Too long? Write “Shorter”.'
  - title: 'Compare it with the notes'
    kind: do
    only: [windows, mac, chromebook]
    text: |
      The note (1) should still have the right knee, three weeks and the morning medicine. Three questions follow (2).

      AI can be wrong. A doctor decides on illness and medicines. Never stop or change a medicine because of AI.
    image:
      src: media/shared/chatgpt/doctor-answer-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. 1 is the note, ringed. 2 is the three lines with question marks under it, ringed.'
    tip: 'Something in the note that was not in the notes? In the same chat, write “Use only my notes”. Too long? Write “Shorter”.'
  - title: 'Now, your own notes'
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Don't give ChatGPT your name, ID number, birth date or address. Describe your health in general.
    there: 'There, paste the request, write your notes after it, then press the arrow.'
    prompt: |
      Help me prepare for a doctor's visit. From my notes, write a short, clear note for the doctor and the 3 most important questions. Use only my notes. Do not guess the illness or give advice about medicines.
      My notes (what bothers me, since when, what medicines I take):
    image:
      src: media/shared/chatgpt/doctor-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them the three lines you wrote, ringed.'
    warning: 'Suddenly unwell, or in severe pain? Don''t write to AI. Call the emergency number now.'
    tip: 'For example: “I have slept badly for two weeks, I take no medicines.” No visit planned? Skip this step.'
  - title: 'Now, your own notes'
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Don't give ChatGPT your name, ID number, birth date or address. Describe your health in general.
    there: 'There, paste the request, write your notes after it, then press Enter.'
    prompt: |
      Help me prepare for a doctor's visit. From my notes, write a short, clear note for the doctor and the 3 most important questions. Use only my notes. Do not guess the illness or give advice about medicines.
      My notes (what bothers me, since when, what medicines I take):
    image:
      src: media/shared/chatgpt/doctor-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them the three lines you wrote, ringed.'
    warning: 'Suddenly unwell, or in severe pain? Don''t write to AI. Call the emergency number now.'
    tip: 'For example: “I have slept badly for two weeks, I take no medicines.” No visit planned? Skip this step.'
  - title: 'Write down three questions'
    kind: do
    only: [android, iphone]
    text: |
      On paper or in your phone's notes, write up to three questions that matter most to you. You can add your own.

      Add the note, and correct anything that is wrong. At the visit, start with the most important question.
    image:
      src: media/shared/chatgpt/doctor-paper-phone.svg
      alt: 'On the left, the ChatGPT answer on a phone, chatgpt.com at the top. On the right, a sheet of paper and a pen. Three numbered questions on the paper are ringed.'
    tip: 'Copy the names of medicines from their boxes, not from AI''s answer. Add vitamins and supplements too: the doctor needs to know about them.'
  - title: 'Write down three questions'
    kind: do
    only: [windows, mac, chromebook]
    text: |
      On paper or in your phone's notes, write up to three questions that matter most to you. You can add your own.

      Add the note, and correct anything that is wrong. At the visit, start with the most important question.
    image:
      src: media/shared/chatgpt/doctor-paper-computer.svg
      alt: 'The ChatGPT page on a computer, chatgpt.com in the address bar. In front, a sheet of paper and a pen. Three numbered questions on the paper are ringed.'
    tip: 'Copy the names of medicines from their boxes, not from AI''s answer. Add vitamins and supplements too: the doctor needs to know about them.'
---
The note and three questions are written down. At the visit, you don't have to keep it all in your head. AI helps you prepare, and the doctor answers.

No appointment yet? [The lesson about booking a doctor](lesson:32-book-doctor) shows how to find one online.
