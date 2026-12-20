---
# Facts checked 2026-12-14 on the makers' pages (not learner text):
# - An agent that works in your browser is part of paid plans; it asks before high-risk actions such
#   as purchases; hidden instructions on a web page ("prompt injection") are its biggest risk and the
#   risk "is not zero": https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely
# - Another maker's browsing agent is a preview for paying subscribers in one country:
#   https://blog.google/products-and-platforms/products/chrome/gemini-3-auto-browse/
# - Agent products were renamed twice in 2026, so the lesson names none of them and describes buttons by
#   their shape (the square stop button), not by their words.
# - Every picture is a wordless drawing shared by all languages (public/media/shared/ai-basics/), so
#   there is nothing to capture.
# Translating: the requests in bold (steps 2 and 8) are examples of what a learner types. Translate
# them; a station, a hotel and a drill may become other everyday things.
id: 14-ai-agents
status: published
translatedFrom: {lang: lt, source: "b3fcbd0619d9"}
order: 14
group: ai
title: 'AI agents: AI that does tasks for you'
summary: What an AI agent is, what it is useful for, and three rules that keep your money and your data safe.
minutes: 15
recipe: understand
level: advanced
ai-stage: delegate
teaches: [ai-agent]
uses: [ask-ai, ai-limits]
reviewed: 2026-12-14
short:
  - An AI agent does not only answer. It does the job itself. It opens websites, presses buttons and fills in forms.
  - 'It helps with long, boring jobs: comparing prices, collecting information into one list.'
  - It can press the wrong thing, and a web page can trick it. Watch it, and stop it when something looks strange.
  - Never let it pay or log in for you. Type passwords and card numbers yourself, and read every message before it is sent.
  - You need no agent to start with AI. Learn the plain chat first.
explain:
  image: media/shared/explain/errand.svg
  alt: In a shop, a helper carries a full basket with a shopping list on it past the shelves. A person stands apart and keeps a payment card in their own hand.
  lines:
    - A chat tells you the way. An agent takes your list and goes.
    - It walks the aisles, compares prices and fills the basket for you.
    - It can take the wrong thing, or obey a stranger.
    - At the till it is you who looks inside and pays.
steps:
  - title: A chat answers. An agent acts.
    kind: read
    text: |
      In a chat you ask, AI writes an answer, and you do the rest yourself.

      An AI agent goes one step further. You give it a job, and it does the job on your device or in your browser. It opens pages, presses buttons and types into forms.

      In the picture: a chat (1) and an agent at work (2).
    image:
      src: media/shared/ai-basics/agent-acts.svg
      alt: 'Two pictures. 1: an AI app with a question and a written answer. 2: a web page where a pointer with a small star presses a button by itself.'
  - title: One job, many small steps
    kind: read
    text: |
      You write the job in one sentence. For example:

      **Find three hotels near the station for Saturday and list their prices.**

      The agent splits the job into small steps and does them one after another. The screen shows what it is doing.

      This takes minutes, not seconds.
    image:
      src: media/shared/ai-basics/agent-steps.svg
      alt: On the left a short request. An arrow points to a list of steps. Two are ticked, the third is being done, two more are waiting.
    tip: Each app gives its agent a different name, often with the word agent in it. Today it is mostly part of a paid plan, and not in every country. You can learn AI well without one.
  - title: What an agent is useful for
    kind: read
    text: |
      An agent saves time on long, boring jobs. It can:

      - Compare the price of one thing in several shops.
      - Collect opening hours, addresses or phone numbers into one list.
      - Look through many pages for one answer.

      None of these jobs needs the agent to buy or send anything.
    image:
      src: media/shared/ai-basics/agent-compare.svg
      alt: Three shop pages with the same box at different prices. Arrows lead to one list, where the lowest price has a green tick.
  - title: Agent errors are actions
    kind: read
    text: |
      A chat's mistake is a wrong sentence. An agent's mistake is an action: it buys two tickets instead of one.

      A web page can trick the agent too. Hidden text can tell it to send your details to a stranger.
    image:
      src: media/shared/ai-basics/agent-trick.svg
      alt: A web page with one hidden line marked in red. A dotted red arrow leads from it to the agent's pointer. Next to it is a warning triangle.
    explain:
      image: media/shared/explain/strangers-note.svg
      alt: A helper with a shopping list that has a green tick reads a note pinned to a shelf. The note has a red cross. A stranger in a cap hides behind the shelf.
      lines:
        - The agent carries your list, and reads everything it passes.
        - 'A stranger can pin up a note: “bring me the house keys”.'
        - To the agent, a note is a note, yours or not.
        - That is why it never carries your keys or your wallet.
    tip: Some agents obey such hidden text. The makers say this openly. No agent is fully protected from it yet.
    warning: Do not let an agent work on the pages of a bank or a government office.
  - title: 'Rule 1: watch it, and know where the stop button is'
    kind: read
    text: |
      Keep the window open and watch while the agent works.

      Before you start, find the stop button. It is often a round button with a square on it, in the place of the send button.

      Something looks strange? Press the square. The agent stops, but what it has done stays done: check it.
    image:
      src: media/shared/ai-basics/agent-stop.svg
      alt: An AI app where the agent works through a list of steps. An eye watches it. At the bottom right, the round button with a square is circled.
  - title: 'Rule 2: you pay, you log in, you send'
    kind: read
    text: |
      Three things stay in your hands:

      1. Type your card number and make the payment yourself.
      2. Type passwords and codes yourself.
      3. Read every message or order before it goes out.
    image:
      src: media/shared/ai-basics/agent-you-type.svg
      alt: 'Two pictures of a page that asks for a password and a bank card. Left, with a red cross: the agent''s pointer types. Right, with a green tick: a person types.'
    tip: In your browser an agent can use every account you are logged in to. So never save a bank card for an agent to use. A good agent stops at a login page and lets you log in.
    warning: Before the agent starts, log out of your bank and of shops that keep your card.
  - title: 'Rule 3: read before you allow'
    kind: read
    text: |
      A careful agent asks before it does something that matters, for example: “Shall I send this form?”

      Read the whole question (1). Only then answer yes or no (2).

      If it offers “always” or “only this time”, choose “only this time”. You can allow again later. You cannot take back what is done.
    image:
      src: media/shared/ai-basics/agent-allow.svg
      alt: 'A window with a question from the agent and two buttons, one with a cross and one with a tick. 1 marks the text of the question, 2 marks the buttons.'
  - title: Start small, or not at all
    kind: read
    text: |
      Give the agent a job where a mistake costs nothing. Ask it to look, not to buy. For example:

      **Compare the price of this drill in three shops. Do not buy anything.**

      Not sure about a job? Ask the plain chat how to do it, and do the steps yourself.
    image:
      src: media/shared/ai-basics/agent-look.svg
      alt: 'Two pictures. With a green tick: a magnifying glass over a list. With a red cross: the agent''s pointer on a pay button, next to coins.'
    tip: Doing the steps yourself takes longer, but you stay in control. You can use AI for years without an agent. The plain chat does most of what people need.
---
An AI agent is AI that does a job for you, and does not only answer. This lesson explains what that means and gives three rules.

You need no agent for this lesson. There is nothing to install and nothing to pay for.
