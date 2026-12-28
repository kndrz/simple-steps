---
# Lesson: the learner talks with AI in a foreign language, first in writing, then by voice. Not learner text.
# Why: before a trip or a new job many people are shy of speaking. AI waits and explains a mistake. In lesson 79 the phone
#   translates for a person; here the person speaks.
# Sources (the maker's pages, opened and read 2026-12-26):
# - Practising a language: ChatGPT's voice page names "practice languages" among its uses, with the example "Help me practice
#   ordering an iced latte in Japanese"; the voice sign is at the bottom right (https://chatgpt.com/features/voice/).
# - One question at a time: a lecturer's request in OpenAI's education newsletter: "Be my conversation partner on the topic
#   of internships. Ask one question at a time ..." (https://edunewsletter.openai.com/p/transforming-language-learning-with).
#   The request in this lesson is ours.
# - No account: "ChatGPT can be used without an account in supported countries, including in Europe and the UK"; some users
#   may be asked to sign in (https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# - Voice is free within a limit: Free has "Limited access to Live 1.2 Quip. Limits may change."; in a browser, "Select Start
#   Voice in the message box", "If prompted, allow your browser to access your microphone"
#   (https://help.openai.com/en/articles/8400625-voice-mode-faq). The page doesn't say whether voice needs an account. Signed
#   out, the key was seen on the page at a phone's width on 2026-12-24 (see lesson 16), but not pressed.
#   Checked again 2026-12-28: the free plan has "Limited voice chats" (https://chatgpt.com/pricing/); the voice sign:
#   "tap the voice icon in the bottom right" (https://chatgpt.com/features/voice/); voice runs inside the same chat, on
#   phones and in a browser: "tapping or clicking on the 'waveform' icon next to ChatGPT's text field"
#   (https://www.engadget.com/ai/now-you-can-use-chatgpt-voice-without-leaving-your-chat-195000538.html, 2025-11-25).
#   No page we opened says whether voice works signed out: the lesson keeps "you may need a free account".
# - AI makes mistakes: "Sometimes, it might sound confident—even when it's wrong"
#   (https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth); its answers are no sole source and no
#   substitute for a professional (https://openai.com/policies/eu-terms-of-use/).
# - No real details: "Please don't share any sensitive information in your conversations"
#   (https://help.openai.com/en/articles/6783457-what-is-chatgpt).
# The chat in step 1 is made up by us, not an AI answer; the step and the chat's heading say so. Nobody asked ChatGPT.
# Pictures: wordless drawings shared by every language, media/shared/chatgpt/: lang-reply-*.svg (a chat in short lines, a
#   reply in the box), lang-own-*.svg (the request in grey, the learner's own line under it ringed), lang-voice-*.svg (an
#   empty box, the sign with waves ringed). Step 2's drawings are lesson 5's.
# Translating: choose the foreign language people in your country need most for trips or work (this template has Spanish,
#   the Lithuanian lesson English) and change it everywhere: title, summary, short version, step 1's chat, both requests,
#   step 3's example, the tips and practice.yaml. Don't translate step 1's chat: write one with a mistake your learners
#   really make, explained in your language. Have someone who knows the foreign language read its sentences.
id: 213-ai-language
status: published
unverified: "nobody sent these requests to ChatGPT: not seen on a real screen: whether AI keeps to one sentence and explains mistakes in English. Voice was not tried: whether it works without an account, whether it carries on the written chat, and what its screen looks like"
translatedFrom: {lang: lt, source: "4e196aa4273b", practice: "da3f5c29d12d"}
order: 483
group: talk
reviewed: 2026-12-26
title: Practise speaking Spanish with AI
summary: AI plays the waiter and you order a coffee in Spanish. Made a mistake? AI waits and explains it in English.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-language]
uses: [copy-paste, ask-ai]
skills: {ai-language: Practise a foreign language with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. You usually don't need an account.
  - 'Write: “You are a waiter, I am a customer. Write one short sentence at a time in Spanish and wait for my answer. Explain my mistakes in English.”'
  - Give a short answer. Don't know a word? Write it in English.
  - Don't give your real name or other details. Make them up.
  - AI can be wrong. Check words about medicines and contracts in a dictionary, or ask a person.
open: https://chatgpt.com
steps:
  - title: 'See it: a coffee in Spanish'
    kind: read
    text: We made up this chat, and AI may answer differently. AI plays the waiter, the person is the customer. The mistake is explained in English, and the chat goes on.
    example:
      app: An example we made up
      turns:
        - me: Be a waiter and talk to me in Spanish. Explain my mistakes in English.
        - ai: ¡Hola! ¿Qué quiere tomar?
        - me: Un café con la leche, por favor.
        - ai: |
            “With milk” is “con leche”, without “la”.

            Muy bien. ¿Algo más?
  - title: Start a chat in a café
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT is the waiter and you are the customer. It will greet you in Spanish.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: Help me practise Spanish. I am a beginner. You are a waiter in a café and I am a customer. Write one short, easy sentence at a time in Spanish and wait for my answer. If I make a mistake, explain it briefly in English and go on with the chat. Start now.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. It asks you to sign in? A free account is enough.
  - title: Start a chat in a café
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT is the waiter and you are the customer. It will greet you in Spanish.
    there: There, click the box, press Ctrl and V (on a Mac, Cmd and V), then Enter.
    prompt: Help me practise Spanish. I am a beginner. You are a waiter in a café and I am a customer. Write one short, easy sentence at a time in Spanish and wait for my answer. If I make a mistake, explain it briefly in English and go on with the chat. Start now.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. It asks you to sign in? A free account is enough.
  - title: Answer in Spanish
    kind: do
    only: [android, iphone]
    text: |
      In the box, write a short answer (1), for example “Un café, por favor”. Press the arrow (2).

      Don't know a word? Write it in English. AI can be wrong: check words about medicines and contracts in a dictionary.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: No accents on your keyboard? Write without them. Too hard? Write “Easier”. AI writes a lot at once? Write “Only one sentence at a time”.
  - title: Answer in Spanish
    kind: do
    only: [windows, mac, chromebook]
    text: |
      In the box, write a short answer (1), for example “Un café, por favor”. Press the arrow (2).

      Don't know a word? Write it in English. AI can be wrong: check words about medicines and contracts in a dictionary.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: No accents on your keyboard? Write without them. Too hard? Write “Easier”. AI writes a lot at once? Write “Only one sentence at a time”.
  - title: Now, your own scene
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      A hotel, work or a station? Don't give ChatGPT real names or numbers, make them up.
    there: There, paste the request, write your scene after it, then press the arrow.
    prompt: 'Help me practise Spanish. I am a beginner. Let us act out a scene. Write one short, easy sentence at a time in Spanish and wait for my answer. If I make a mistake, explain it briefly in English and go on with the chat. My scene:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them the line you wrote, ringed.'
    tip: 'For example: “I ask for another room at a hotel, you are the receptionist.” Learning another language? Change the word “Spanish” in the request.'
  - title: Now, your own scene
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      A hotel, work or a station? Don't give ChatGPT real names or numbers, make them up.
    there: There, paste the request, write your scene after it, then press Enter.
    prompt: 'Help me practise Spanish. I am a beginner. Let us act out a scene. Write one short, easy sentence at a time in Spanish and wait for my answer. If I make a mistake, explain it briefly in English and go on with the chat. My scene:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them the line you wrote, ringed.'
    tip: 'For example: “I ask for another room at a hotel, you are the receptionist.” Learning another language? Change the word “Spanish” in the request.'
  - title: Try it by voice
    kind: do
    only: [android, iphone]
    text: |
      In the same chat, press the sound waves at the right of the box. Allow the microphone, then speak Spanish.

      Free voice chats are limited, and you may need a free account. When you finish, close ChatGPT.
    image:
      src: media/shared/chatgpt/lang-voice-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: the text box is empty, and at its right the round button with sound waves is ringed. The microphone next to it is not.'
    tip: No sound waves? Delete everything in the box. Voice doesn't work, or you don't want to sign in? Go on writing, and read AI's sentences aloud.
  - title: Try it by voice
    kind: do
    only: [windows, mac, chromebook]
    text: |
      In the same chat, press the sound waves at the right of the box. Allow the microphone, then speak Spanish.

      Free voice chats are limited, and you may need a free account. When you finish, close ChatGPT.
    image:
      src: media/shared/chatgpt/lang-voice-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box is empty, and at its right the round button with sound waves is ringed. The microphone next to it is not.'
    tip: No sound waves? Delete everything in the box. No microphone on the computer, or you don't want to sign in? Go on writing, and read AI's sentences aloud.
---
Speaking is easier when you have already tried the conversation. With AI you can make mistakes and start again.

AI sometimes corrects or explains something wrongly. For everyday talk it is good enough. Check important words in a dictionary, or ask a person.
