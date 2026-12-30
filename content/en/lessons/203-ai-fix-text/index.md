---
# Lesson: AI fixes the mistakes in your text and the words stay yours. Not learner text.
# Why: many people never write the official email or the advert because they fear mistakes. In lessons 7 and 10 AI writes
#   the text; here the learner writes and AI only corrects.
# Sources (the maker's pages, opened and read 2026-12-26):
# - No account: "ChatGPT can be used without an account in supported countries, including in Europe and the UK"; "some users
#   may be asked to log in or sign up before sending a message" (https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# - Why "only the mistakes": asked to improve a text, ChatGPT works on its style too: "Revise: Improve clarity, flow, tone,
#   and length"; on numbers: "Verify facts if the content references specific numbers"; the result is "a draft you'll
#   review" (https://openai.com/academy/writing/). No OpenAI page with our request word for word was found: it is ours.
# - AI makes mistakes: "Output may not always be accurate", "You must evaluate Output for accuracy" before using or sharing
#   it (https://openai.com/policies/eu-terms-of-use/); "it might sound confident—even when it's wrong"
#   (https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth).
# - No names or numbers: "Please don't share any sensitive information in your conversations"
#   (https://help.openai.com/en/articles/6783457-what-is-chatgpt).
# - The two sheets under an answer: read off the real page 2026-12-24, see lesson 7. Pasting: as in lesson 5.
# The advert for chairs and the bike in step 1 are made up by us, not AI answers; step 1 says so. Nobody asked ChatGPT, so
#   the lesson shows no answer of its.
# Pictures: wordless drawings shared by every language, media/shared/chatgpt/: fix-check-*.svg (an answer: the text and the
#   list of changes), fix-own-*.svg (the request in grey, the learner's text ringed), fix-send-*.svg (the two sheets, then
#   an email with the list to delete). Step 2's drawings are lesson 5's.
# Translating: don't translate the advert. Write a short one with 5 mistakes people really make in your language, and list
#   the same 5 in step 3. The same goes for the bike in step 1: one small mistake, then a version that loses a fact.
id: 203-ai-fix-text
status: published
unverified: "nobody sent this request to ChatGPT: not seen on a real screen: whether AI finds all 5 mistakes, whether the text comes first and the list of changes under it, and whether the two sheets copy both"
translatedFrom: {lang: lt, source: "e2422f043caa", practice: "2f514f5cfa3e"}
order: 473
group: talk
reviewed: 2026-12-26
title: Let AI fix the mistakes in your text
summary: You write the email or advert yourself. AI fixes the mistakes and shows what it changed, and the words stay yours.
minutes: 5
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-fix-text]
uses: [copy-paste, ask-ai]
skills: {ai-fix-text: Fix the mistakes in your text with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. You usually don't need an account.
  - 'Write: “Fix only the mistakes. Don''t change the meaning or the style. List what you changed.”'
  - Add your text after the request, without names, addresses, ID numbers or account numbers.
  - Compare it with your own text. Don't like a change? Keep your word.
  - AI can miss a mistake or change a number. Check names, dates and amounts yourself.
open: https://chatgpt.com
steps:
  - title: 'See it: corrected or rewritten'
    kind: read
    text: 'Ask AI to fix only the mistakes, or it may rewrite everything its own way. Here is an example we made up. Someone wrote: “The bike is good but it need new tyres.”'
    compare:
      - text: The bike is good, but it needs new tyres.
        why: Only a comma and one letter were added. The words and the meaning are still that person's.
        good: true
      - text: A superb bike that you will love!
        why: No mistakes, but the tyres are gone. The buyer won't know about them.
        good: false
  - title: Try it with our advert
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      We left 5 mistakes in this advert on purpose. ChatGPT corrects it in a few seconds.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: |
      Fix only the mistakes. Don't change the meaning or the style. First write the corrected text, then list what you changed under it.
      My text: “I am selling four chairs that we dont use. Their strong, but one have a small scratch. You can collect them on saturday from 10. If your interested, write to me.”
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. It asks you to sign in? A free account is enough.
  - title: Try it with our advert
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      We left 5 mistakes in this advert on purpose. ChatGPT corrects it in a few seconds.
    there: There, click the box, press Ctrl and V (on a Mac, Cmd and V), then Enter.
    prompt: |
      Fix only the mistakes. Don't change the meaning or the style. First write the corrected text, then list what you changed under it.
      My text: “I am selling four chairs that we dont use. Their strong, but one have a small scratch. You can collect them on saturday from 10. If your interested, write to me.”
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. It asks you to sign in? A free account is enough.
  - title: Compare what changed
    kind: do
    only: [android, iphone]
    text: 'Does the text (1) still say four chairs, Saturday and 10? In the list (2), look for our mistakes. It should now say: “don''t”, “They''re”, “has”, “Saturday”, “you''re”.'
    image:
      src: media/shared/chatgpt/fix-check-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The answer is enlarged on the right. 1: the corrected text, ringed. 2: the list of changes under it, ringed: an old word, an arrow, a new word.'
    tip: It missed one? In the same chat, write which. It changed more? Write “Keep my words, fix only the mistakes”.
  - title: Compare what changed
    kind: do
    only: [windows, mac, chromebook]
    text: 'Does the text (1) still say four chairs, Saturday and 10? In the list (2), look for our mistakes. It should now say: “don''t”, “They''re”, “has”, “Saturday”, “you''re”.'
    image:
      src: media/shared/chatgpt/fix-check-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. 1: the corrected text, ringed. 2: the list of changes under it, ringed: an old word, an arrow, a new word.'
    tip: It missed one? In the same chat, write which. It changed more? Write “Keep my words, fix only the mistakes”.
  - title: Now, your own text
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Leave out names, addresses, ID numbers and account numbers.
    there: There, paste the request, write your text after it, then press the arrow.
    prompt: "Fix only the mistakes. Don't change the meaning or the style. First write the corrected text, then list what you changed under it. My text:"
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them your own text, ringed.'
    tip: Already written it somewhere else? Paste the request first. Then copy your text, paste it after the request and delete the names and numbers. No text? Write two sentences about something you could sell.
  - title: Now, your own text
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Leave out names, addresses, ID numbers and account numbers.
    there: There, paste the request, write your text after it, then press Enter.
    prompt: "Fix only the mistakes. Don't change the meaning or the style. First write the corrected text, then list what you changed under it. My text:"
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them your own text, ringed.'
    tip: Already written it somewhere else? Paste the request first. Then copy your text, paste it after the request and delete the names and numbers. No text? Write two sentences about something you could sell.
  - title: Check it and use it
    kind: do
    only: [android, iphone]
    away: true
    text: Under the answer, press the two sheets (1) and paste into your email or advert. Delete the list of changes (2) and add the names. Check dates, amounts and that the meaning is still yours.
    image:
      src: media/shared/chatgpt/fix-send-phone.svg
      alt: 'Two phones. On the first, a ChatGPT answer; 1: the two sheets under it, enlarged and ringed. On the second, an email with the pasted text; 2: the list of changes to delete, ringed.'
    tip: "Don't like a changed word? Put yours back. To paste: hold your finger on the box you write in and press **Paste**."
  - title: Check it and use it
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Under the answer, press the two sheets (1) and paste into your email or advert. Delete the list of changes (2) and add the names. Check dates, amounts and that the meaning is still yours.
    image:
      src: media/shared/chatgpt/fix-send-computer.svg
      alt: 'Two windows on a computer. In the first, a ChatGPT answer; 1: the two sheets under it, enlarged and ringed. In the second, an email with the pasted text; 2: the list of changes to delete, ringed.'
    tip: "Don't like a changed word? Put yours back. To paste: click the box you write in, then press Ctrl and V (on a Mac, Cmd and V)."
---
An email to an office, an advert or a note to a teacher. You write it in your own words, and AI fixes only the mistakes.

AI can miss a mistake or change something you didn't ask for. So you are the last to read the text.
