---
# Lesson: ask AI for links to its sources and open one to see if it really says that. Not learner text.
# Why: lesson 13 says AI can be wrong and an answer is worth checking elsewhere, but doesn't teach how. A link to the
#   source is the quickest way. Next door: 13 (how far you can trust AI), 289 (say what answer you want), 05.
# Facts (read 2026-12-27): OpenAI, "Introducing ChatGPT search" (2024-10-31): "Chats now include links to sources",
#   and a Sources button under the response opens the list of sources; updated 2025-02-05: search is available to
#   everyone in regions where ChatGPT is available (https://openai.com/index/introducing-chatgpt-search/). The button's
#   words in every language were not seen, so the lesson describes how it looks. Nobody sent this prompt to ChatGPT, so
#   the links may differ.
# Pictures: ChatGPT drawings shared with other lessons (media/shared/chatgpt/); an answer with source links and an
#   opened page (media/shared/aisources/).
# Checked again 2026-12-28, OpenAI's help page "Searching the web with ChatGPT" (article 9237897): "People who are
#   not signed in can also use web search" (so "You usually don't need an account" holds here too); "Select a
#   citation to open its source"; every source is under "View sources" in the response's menu (•••), and "If the
#   response has a Sources button, you can select it instead", so the button under the answer may be missing (the
#   tip of step 4); if AI answered without searching, "ask it to search the web in a follow-up message" (same tip).
id: 319-ai-sources
status: published
unverified: "nobody sent this prompt to ChatGPT: which links the AI gives and what the sources button says were not seen on a real screen"
translatedFrom: {lang: lt, source: "2afb74d54761", practice: "d67b815b6621"}
order: 588
group: ai
reviewed: 2026-12-27
title: Ask AI where it found that
summary: AI sometimes gets things wrong, even when it sounds sure. Ask for links to sources and open one to see if it really says that.
minutes: 4
recipe: how-to
level: confident
ai-stage: check
teaches: [ai-sources]
uses: [copy-paste, ask-ai]
skills: {ai-sources: Ask AI for sources and check one}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Below, press **Open chatgpt.com**. You usually don't need an account.
  - 'Under your question, add: “Add links to sources.”'
  - In the answer, press a small link at the end of a sentence.
  - On the page that opens, find the same sentence or number.
open: https://chatgpt.com
steps:
  - title: Why ask for sources
    kind: read
    text: AI sometimes gets things wrong or even makes them up, and still sounds sure. A link to the source lets you check for yourself.
    compare:
      - text: “How often should I change my toothbrush?”
        why: You get an answer, but you don't know where it comes from.
        good: false
      - text: “How often should I change my toothbrush? Answer briefly and add links to sources.”
        why: That works. The answer comes with links you can open.
        good: true
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ask ChatGPT how often to change your toothbrush.
    there: There, hold your finger on the box and press **Paste**. Then press the arrow.
    prompt: 'How often should I change my toothbrush? Answer briefly and add links to the sources where it says so.'
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger is held on the text box. Zoomed in on the right: in a small dark menu above the finger, the first choice, Paste, is marked.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. Asked to sign in? A free account is enough.
  - title: Try our example
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ask ChatGPT how often to change your toothbrush.
    there: Click the box. Hold down Ctrl (Cmd on a Mac), press V, then Enter.
    prompt: 'How often should I change my toothbrush? Answer briefly and add links to the sources where it says so.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of text; the box is marked.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Open a source
    kind: do
    only: [android, iphone]
    text: In the answer, at the end of a sentence, press a small link with a site's name (1). The button under the answer shows all the links (2).
    image:
      src: media/shared/aisources/links-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Small links with a coloured dot end the answer''s lines. Zoomed in on the right: 1, a link with a red dot; 2, under the answer, a button with three circles.'
    tip: 'No links? Write: “Search the web and add links to sources.” No button under the answer? The links at the ends of sentences are enough.'
  - title: Open a source
    kind: do
    only: [windows, mac, chromebook]
    text: In the answer, at the end of a sentence, click a small link with a site's name (1). The button under the answer shows all the links (2).
    image:
      src: media/shared/aisources/links-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. Small links with a coloured dot end the answer''s lines. 1 marks a link with a red dot, 2 a button with three circles under the answer.'
    tip: 'No links? Write: “Search the web and add links to sources.” No button under the answer? The links at the ends of sentences are enough.'
  - title: Find the same sentence
    kind: do
    text: On the page that opens, find the sentence or number the AI gave (1). Can't find it, or it says something else? Don't rely on that sentence, and open another link.
    image:
      src: media/shared/aisources/page.svg
      alt: 'A web page: a red sign and a title at the top, grey lines of text below. 1 marks one line, highlighted in yellow.'
    tip: A long page? Search it for a word – the lesson “Find a word on a long page” shows how.
  - title: Now your own question
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ask something where getting it right matters to you.
    there: There, paste the prompt, write your question below it and press the arrow.
    prompt: 'Answer briefly and add links to the sources where it says so. My question:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is zoomed in on the right: grey prompt lines at the top, and the text you wrote below them is marked.'
    tip: Asking for sources pays off most with health, money or official papers.
  - title: Now your own question
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ask something where getting it right matters to you.
    there: There, paste the prompt, write your question below it and press Enter.
    prompt: 'Answer briefly and add links to the sources where it says so. My question:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey prompt lines at the top, and the text you wrote below them is marked.'
    tip: Asking for sources pays off most with health, money or official papers.
---
A link alone doesn't make something true: look at whose page it is. A page from doctors, a bank or a government office is usually more reliable than a random blog. The lesson [“How far you can trust AI”](lesson:13-what-is-ai) explains why AI gets things wrong. The lesson [“Tell AI what kind of answer you want”](lesson:289-ai-answer-form) shows how to say that up front.
