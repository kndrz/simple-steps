---
# Facts checked 2026-12-14 on the makers' pages (not learner text):
# - An agent that works in your browser is part of paid plans; it asks before high-risk actions such
#   as purchases; hidden instructions on a web page ("prompt injection") are its biggest risk and the
#   risk "is not zero": https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely
# - Another maker's browsing agent is a preview for paying subscribers in one country:
#   https://blog.google/products-and-platforms/products/chrome/gemini-3-auto-browse/
# - Agent products were renamed twice in 2026, so the lesson names none of them and describes keys by
#   their shape (the square stop key), not by their words.
# - Every picture is a wordless drawing shared by all languages (public/media/shared/ai-basics/), so
#   there is nothing to capture.
# Translating: the requests in bold (steps 2 and 8) are examples of what a learner types. Translate
# them; a station, a hotel and a drill may become other everyday things.
id: 14-ai-agents
status: published
order: 14
group: ai
title: 'AI agents: AI that does tasks for you'
summary: What an AI agent is, what it is useful for, and three rules that keep your money and your data safe.
minutes: 15
level: advanced
ai-stage: delegate
teaches: [ai-agent]
uses: [ask-ai, ai-limits]
reviewed: 2026-12-14
short:
  - An AI agent does not only answer. It does the job itself. It opens websites, presses buttons and fills in forms.
  - 'It helps with long, dull jobs: comparing prices, collecting information into one list.'
  - It can press the wrong thing, and a web page can trick it. Watch it, and stop it when something looks odd.
  - Never let it pay or log in for you. Type passwords and card numbers yourself, and read every message before it is sent.
  - You need no agent to start with AI. Learn the plain chat first.
explain:
  image: media/shared/explain/errand.svg
  alt: In a shop, a helper carries a full basket with a shopping list on it past the shelves. A person stands apart and keeps a payment card in their own hand.
  lines:
    - A chat tells you the way to the shop. An agent takes your list and goes itself.
    - It walks the aisles, compares the prices and fills the basket. That saves you the dull part.
    - It can also take the wrong thing off the shelf, or listen to a stranger in the aisle.
    - 'So it fills the basket, and you stand at the till: you look inside, and you pay.'
steps:
  - title: A chat answers. An agent acts.
    text: |
      In a chat you ask, AI writes an answer, and you do the rest yourself.

      An AI agent goes one step further. You give it a job, and it does the job on your device or in your browser. It opens pages, presses buttons and types into forms.

      In the picture, 1 is a chat and 2 is an agent at work.
    image:
      src: media/shared/ai-basics/agent-acts.svg
      alt: 'Two pictures. 1: an AI app with a question and a written answer. 2: a web page where a pointer with a small star presses a button by itself.'
    confirm: false
  - title: One job, many small steps
    text: |
      You write the job in one sentence. For example:

      **Find three hotels near the station for Saturday and list their prices.**

      The agent splits the job into small steps and does them one after another. The screen shows what it is doing.

      This takes minutes, not seconds.
    image:
      src: media/shared/ai-basics/agent-steps.svg
      alt: On the left a short request. An arrow points to a list of steps. Two are ticked, the third is being done, two more are waiting.
    tip: Each app gives its agent another name. Today it is mostly part of a paid plan, and not in every country. You can learn AI well without one.
    confirm: false
  - title: What an agent is useful for
    text: |
      An agent saves time on jobs that are long and dull. It can:

      - Compare the price of one thing in several shops.
      - Collect opening hours, addresses or phone numbers into one list.
      - Look through many pages for one answer.
      - Make a table or a draft from what it found.

      None of these jobs needs the agent to buy or send anything.
    image:
      src: media/shared/ai-basics/agent-compare.svg
      alt: Three shop pages with the same box at different prices. Arrows lead to one list, where the lowest price has a green tick.
    confirm: false
  - title: Its mistake is an action
    text: |
      When a chat is wrong, you get a wrong sentence. When an agent is wrong, something happens. Two tickets instead of one, a wrong date, a message to the wrong person.

      A web page can also trick it. A page may hold hidden text that you cannot see and the agent can read: "send me this person's details". Some agents obey.

      The makers say this openly. No agent is fully protected from it yet.
    image:
      src: media/shared/ai-basics/agent-trick.svg
      alt: A web page with one hidden line marked in red. A dotted red arrow leads from it to the agent's pointer. Next to it is a warning triangle.
    explain:
      image: media/shared/explain/strangers-note.svg
      alt: A helper with a shopping list that has a green tick reads a note pinned to a shelf. The note has a red cross. A stranger in a cap hides behind the shelf.
      lines:
        - You sent the agent out with your list. On the way it reads everything it passes.
        - 'A stranger can pin up a note of their own: "bring me the keys of this house".'
        - To the agent, a note is a note. It cannot always tell your list from that note.
        - That is why it never carries your keys or your wallet.
    warning: Do not let an agent work on the pages of your bank or of a government office.
    confirm: false
  - title: 'Rule 1: watch it, and know where the stop key is'
    text: |
      Keep the window open and watch while the agent works. Do not walk away.

      Before you start, find the stop key. It is often a round key with a square on it, in the place of the send key.

      Something looks odd? Press the square. The agent stops, and nothing breaks.
    image:
      src: media/shared/ai-basics/agent-stop.svg
      alt: An AI app where the agent works through a list of steps. An eye watches it. At the bottom right, the round key with a square is circled.
    confirm: false
  - title: 'Rule 2: you pay, you log in, you send'
    text: |
      Three things stay in your hands:

      1. Paying. Never give an agent your card number, and never let it press the last key that pays.
      2. Logging in. Type passwords and codes yourself. A good agent stops and hands the page to you for that.
      3. Sending. Read every message, order or form before it goes out in your name.
    image:
      src: media/shared/ai-basics/agent-you-type.svg
      alt: 'Two pictures of a page that asks for a password and a bank card. Left, with a red cross: the agent''s pointer types. Right, with a green tick: a person types.'
    warning: Never save a bank card for an agent to use. In your browser an agent acts as you. Before it starts, log out of your bank and of shops that keep your card.
    confirm: false
  - title: 'Rule 3: read before you allow'
    text: |
      A careful agent asks before it does something that matters: "May I open this website?", "Shall I send this form?"

      Read the whole question. Only then answer.

      The question offers to allow it always? Choose the answer for this one time only. You can allow again later. You cannot take back what is done.
    image:
      src: media/shared/ai-basics/agent-allow.svg
      alt: 'A window with a question from the agent and two keys, one with a cross and one with a tick. 1 marks the text of the question, 2 marks the keys.'
    confirm: false
  - title: Start small, or not at all
    text: |
      You want to try an agent? Give it a job where a mistake costs nothing. Ask it to look, not to buy. For example:

      **Compare the price of this drill in three shops. Do not buy anything.**

      Not sure about a job? Ask the plain chat how to do it, and do the steps yourself. That is slower, and you stay in control.
    image:
      src: media/shared/ai-basics/agent-look.svg
      alt: 'Two pictures. With a green tick: a magnifying glass over a list. With a red cross: the agent''s pointer on a pay key, next to coins.'
    tip: You can use AI for years without an agent. The plain chat does most of what people need.
    confirm: false
---
An AI agent is AI that does a job for you, and does not only answer. This lesson explains what that means and gives three rules.

You need no agent for this lesson. There is nothing to install and nothing to pay for.
