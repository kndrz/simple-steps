---
# Facts checked 2026-12-14 on the makers' pages (not learner text):
# - ChatGPT works before you create an account "in supported countries"; then nothing is saved:
#   https://help.openai.com/en/articles/9125172
# - Gemini: saving chats and the extra features need a Google Account; chats are kept in it until
#   you switch that off: https://support.google.com/gemini/answer/13278668
#   https://support.google.com/gemini/answer/13278892
# - Copilot can be used without signing in, with some features switched off:
#   https://www.microsoft.com/en-us/microsoft-copilot/for-individuals/termsofuse
# - Claude needs an account, and a phone number is checked when you sign up; its free plan has a
#   limit that starts again every five hours: https://support.claude.com/en/articles/8287232
#   https://support.claude.com/en/articles/8602283-about-free-claude-usage
# - Ages differ by maker and by country (step 4 tip):
#   https://support.google.com/gemini/answer/13278668 https://support.claude.com/en/articles/15171100
#   https://support.microsoft.com/en-US/microsoft-copilot/microsoft-copilot-age-limits-and-parental-controls
# - Prices are left out on purpose: they differ by country and change often.
# - Every picture is a drawing shared by all languages (public/media/shared/ai-basics/); the only words
#   in them are the four app names, the same in every language.
#   The four apps are four plain shapes, never a company's sign.
# - Step 7: its Open key goes to chatgpt.com. Its cookie window (a phone, signed out, from the EU,
#   checked 2026-12-19): "We use cookies", buttons "Reject non-essential" / "Accept all". Copilot is a
#   link to copilot.com (copilot.microsoft.com redirects there; its cookie strip says "Accept" /
#   "Reject", checked 2026-12-19, see lesson 19).
# - Seen 2026-12-20 (clarity round 3, signed out, lt-LT and en-GB, phone, iPhone and computer, from a
#   data-centre address): after Reject, copilot.com shows no text field, only the page "Sign into Copilot"
#   with a black "Download the app" key on a phone ("Sign in" on a computer); a home connection may still
#   get the chat. So step 4 says it may ask for an account first, and step 8 names that page in sight:
#   press nothing there (in quotes, not bold), keep ChatGPT. Lesson 19 step 1 names the same page.
# Translating: the first sentence of the introduction ("Nobody pays to be named ..., and this website
# earns nothing ...") must be true for your site. If it is not, remove it. The link texts
# "Start with ..." are the titles of lessons 16 to 19.
id: 15-choose-ai
status: published
translatedFrom: {lang: lt, source: "7ac56cce0da6"}
countryChecked: [step 4 tip]
order: 15
group: ai
title: Which AI to choose
summary: ChatGPT, Gemini, Claude or Copilot? A short, fair guide. Start with one, free, and change whenever you like.
minutes: 10
recipe: understand
level: confident
ai-stage: understand
teaches: [choose-ai-app]
reviewed: 2026-12-20
short:
  - For a beginner the four big AI apps do much the same. Pick one and start. You can change at any time.
  - 'You do not want to compare? [Start with ChatGPT](lesson:16-chatgpt). It is the best known, and in many countries it works without an account.'
  - You have a Google account (an Android phone, Gmail)? Choose [Gemini](lesson:17-gemini). You sign in to Windows or Outlook? Choose [Copilot](lesson:19-copilot).
  - The free version is enough. Close every offer to pay.
  - In any of them, switch off the settings that let the app learn from your chats. Never type passwords or bank details.
explain:
  image: media/shared/explain/four-counters.svg
  alt: 'A hall with four counters side by side. Behind each stands the same kind of helper, under a sign with a plain shape: a circle, a square, a triangle, a diamond. A person looks at them.'
  lines:
    - The four big AI apps are four counters in the same hall.
    - Behind each stands much the same helper, ready for your question.
    - Already a customer at one? Go there and skip a sign-up.
    - Nobody minds if you try another counter tomorrow.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 4 tip: from what age each app may be used in your country
steps:
  - title: They are more alike than different
    kind: read
    text: |
      ChatGPT, Gemini, Claude and Copilot come from different companies. For a beginner they do the same job.

      Each one has a free version, answers typed and spoken questions, and can look at a photo.

      So pick one. You can change at any time and lose only your old chats.
    image:
      src: media/shared/ai-basics/choose-alike.svg
      alt: 'Four phones side by side. Each shows the same kind of AI app; only the name at the top differs: ChatGPT, Gemini, Claude, Copilot.'
    tip: There are more AI apps than these four, and they work in the same way. Once you know one, you can use any of them.
  - title: 'The quick answer: start with ChatGPT'
    kind: read
    text: |
      You do not want to compare? Start with ChatGPT.

      It is the best known, so people around you can often help. In many countries you can also try it without an account: open the website, type a question, read the answer.

      The lesson [Start with ChatGPT](lesson:16-chatgpt) shows every step.
    image:
      src: media/shared/ai-basics/choose-one.svg
      alt: 'Four phones with AI apps side by side: ChatGPT, Gemini, Claude, Copilot. The first one, ChatGPT, is circled.'
  - title: Or choose by what you already have
    kind: read
    text: |
      1. You have a Google account (Android, Gmail): [Gemini](lesson:17-gemini).
      2. You sign in to your own Windows or Outlook: [Copilot](lesson:19-copilot).
      3. You have neither, or are not sure: [ChatGPT](lesson:16-chatgpt).

      Several fit? Any one will do.
    image:
      src: media/shared/ai-basics/choose-have.svg
      alt: 'Three cases, each with an arrow down to the name of an app. 1: a phone with an envelope, Gemini. 2: a desktop computer, Copilot. 3: a browser window, ChatGPT.'
    tip: 'With an account you already have, you do not need to sign up. Signing in to Windows or Outlook usually means a Microsoft account. A work account belongs to your employer: do not use it for private questions.'
    warning: 'Use the button in the app''s lesson: stores have fake apps.'
  - title: What each one asks of you
    kind: read
    text: |
      In each app, a free account keeps your chats.

      - ChatGPT: in many countries it answers without an account, saving nothing.
      - Gemini: it needs a Google account.
      - Copilot: it may ask for a Microsoft account first.
      - Claude: it needs an account. Signing up sends a code to your mobile phone.
    image:
      src: media/shared/ai-basics/trade-off.svg
      alt: A pair of scales. On one pan there is a green plus sign, on the other a red minus sign.
    tip: Each maker sets its own minimum age, and it can differ from country to country. The app's terms of use say the age where you live.
  - title: The free version is enough
    kind: read
    text: |
      Each app will offer a paid plan. You do not need one to learn, or for everyday questions.

      To close an offer to pay, press the small cross or words like “Not now” or “No, thanks”.
    image:
      src: media/shared/ai-basics/free-enough.svg
      alt: An AI app covered by an offer with a star and coins. The wide pay button has a red cross next to it. The small cross that closes the offer is circled.
    tip: The free version has a limit. After many questions the app asks you to wait, or its answers get simpler. Come back in a few hours, or ask in another app in the meantime.
    warning: A free version never needs your bank card. A page that asks for your card is selling something, or it is a fake.
  - title: The switches and one rule
    kind: read
    text: |
      Do two things on the first day.

      1. In the settings, turn off the switches that let the app learn from your chats and remember them. Each app's lesson shows where.
      2. Remember what never goes into a chat: passwords, codes, bank card numbers, ID numbers.
    image:
      src: media/shared/ai-basics/training-off.svg
      alt: A list of settings in an AI app. The middle one, about learning from your chats, has its switch still on, and circled.
    tip: 'Most apps also have a chat that does not stay in your list, often called temporary or incognito. The company still keeps it for a while, so here too: no passwords, no codes.'
  - title: Still not sure? Ask two of them
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Think of a real question of your own. Press **Open chatgpt.com** and ask it. ChatGPT's address is chatgpt.com (marked in the picture). A window about cookies? Press **Reject non-essential**.

      Keep the question: in the next step you ask a second app the same.
    image:
      src: media/shared/chatgpt/open.svg
      alt: A browser window. The address bar at the top shows chatgpt.com and is circled. Under it is the ChatGPT page with a text field for a question.
    tip: In many countries ChatGPT answers without an account.
  - title: Ask Copilot the same, and compare
    kind: do
    open: {url: https://copilot.com, name: Copilot}
    text: |
      Press **Open copilot.com** and ask exactly the same question. A strip about cookies? Press **Reject**.

      You see “Sign into Copilot”? Do not press “Download the app”: keep ChatGPT. Otherwise keep the app whose answer you understood at once.
    image:
      src: media/shared/ai-basics/two-answers.svg
      alt: One question at the top, with arrows to two phones. Each shows a different answer. The phone with the shorter answer is circled and ticked.
    tip: 'Copilot asks some visitors to sign in with a Microsoft account first: [the Copilot lesson](lesson:19-copilot) shows how. Any other two of the four will do too. Each has its own lesson: [ChatGPT](lesson:16-chatgpt), [Gemini](lesson:17-gemini), [Claude](lesson:18-claude). There is no best one for everybody. The best one is the one whose answers you understand.'
---
Nobody pays to be named in this lesson, and this website earns nothing from your choice.

Find your case:

- If you do not want to compare, start with [ChatGPT](lesson:16-chatgpt).
- If you have a Google account (an Android phone, Gmail), start with [Gemini](lesson:17-gemini).
- If you sign in to Windows or Outlook, start with [Copilot](lesson:19-copilot).

Each of the four has its own lesson: [ChatGPT](lesson:16-chatgpt), [Gemini](lesson:17-gemini), [Claude](lesson:18-claude), [Copilot](lesson:19-copilot). All four are free to start with.
