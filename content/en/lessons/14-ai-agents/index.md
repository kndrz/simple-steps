---
# Facts checked 2026-12-14 on the makers' pages (not learner text):
# - An agent that works in your browser is part of paid plans; it asks before high-risk actions such
#   as purchases; hidden instructions on a web page ("prompt injection") are its biggest risk and the
#   risk "is not zero": https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely
# - Another maker's browsing agent is a preview for paying subscribers in one country:
#   https://blog.google/products-and-platforms/products/chrome/gemini-3-auto-browse/
# - Read again 2026-12-28 on the makers' pages:
#   Claude in Chrome is "available for all paid plans"; hidden instructions are "the biggest risk facing
#   browser-using AI tools" and "the risk is not zero"; it has a mode that approves actions by itself
#   ("Automatically approve") beside "Manually approve" (support.claude.com/en/articles/12902428).
#   Google's auto browse: paid plans, 18 or over, the US and India, English; a Stop key in the side panel,
#   "Take over task"; it asks before sending, submitting forms and on sites with money or health data, and
#   hands over for payments (support.google.com/gemini/answer/16821166).
#   Microsoft's agent in Edge is now "Browse with Copilot" (before: Copilot Actions), for one paid plan in
#   the US; Copilot Mode was retired on 2026-05-13 (a summary of Microsoft's Edge blog,
#   https://momenticmarketing.com/ai-updates/microsoft-copilot-browse-with-copilot-2026-05.md).
#   OpenAI's agent is now "ChatGPT Work": on the web and phones for paid plans, in the desktop app "on every
#   plan, including Free", with limits (https://openai.com/index/chatgpt-for-your-most-ambitious-work/, 2026-07-09,
#   updated 2026-12-14). So step 2's tip no longer says the name often has the word agent in it, nor that an
#   agent is mostly part of a paid plan: a free plan often has none or a limited one.
# - Agent products were renamed twice in 2026, so the lesson names none of them and describes buttons by
#   their shape (the square stop button), not by their words.
# - Every picture is a wordless drawing shared by all languages (public/media/shared/ai-basics/), so
#   there is nothing to capture.
# Translating: the requests in bold (steps 2 and 8) are examples of what a learner types. Translate
# them; a station, a hotel and a drill may become other everyday things.
id: 14-ai-agents
status: published
translatedFrom: {lang: lt, source: "6b7e79b29f70", practice: "3f1991142fda"}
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
  - Do not let it pay or log in for you. Read every message before it is sent.
  - You do not need an agent to start with AI. Learn a normal AI chat first.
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
    tip: Each app gives its agent a different name, and the names change often. You know it by what it does. It acts, and does not only answer. A free plan often has no agent, or a limited one, and some work in a few countries only.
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
  - title: An agent's mistakes are actions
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
    warning: Do not let an agent work on the pages of a bank or a government office.
  - title: 'Rule 1: watch it, and know where the stop button is'
    kind: read
    text: |
      Watch the agent while it works.

      The stop button is often round, with a square on it. It sits where the send button was.

      Something looks strange? Press the square. Then check what the agent has already done.
    image:
      src: media/shared/ai-basics/agent-stop.svg
      alt: An AI app where the agent works through a list of steps. An eye watches it. At the bottom right, the round button with a square is circled.
  - title: 'Rule 2: only you pay and log in'
    kind: read
    text: |
      These always stay in your hands:

      1. Type your card number and make the payment yourself.
      2. Type passwords and codes yourself.
    image:
      src: media/shared/ai-basics/agent-you-type.svg
      alt: 'Two pictures of a page that asks for a password and a bank card. Left, with a red cross: the agent''s pointer types. Right, with a green tick: a person types.'
    tip: A good agent stops at a login or payment page and lets you take over.
  - title: 'Rule 3: read before you allow'
    kind: read
    text: |
      A careful agent asks before it does something that matters, like sending a message or placing an order. For example: “Shall I send this form?”

      Read the whole question (1). Only then answer yes or no (2).

      If it offers “always” or “only this time”, choose “only this time”.
    image:
      src: media/shared/ai-basics/agent-allow.svg
      alt: 'A window with a question from the agent and two buttons, one with a cross and one with a tick. 1 marks the text of the question, 2 marks the buttons.'
  - title: Start small, or not at all
    kind: read
    text: |
      Give the agent a job where a mistake costs nothing. Ask it to look, not to buy. For example:

      **Compare the price of this drill in three shops. Do not buy anything.**

      Not sure about a job? In a normal chat, ask AI how to do it, and do the steps yourself.
    image:
      src: media/shared/ai-basics/agent-look.svg
      alt: 'Two pictures. With a green tick: a magnifying glass over a list. With a red cross: the agent''s pointer on a pay button, next to coins.'
---
An AI agent is AI that does a job for you, and does not only answer. This lesson explains what that means and gives three rules.

You do not need an agent for this lesson. There is nothing to install and nothing to pay for.
