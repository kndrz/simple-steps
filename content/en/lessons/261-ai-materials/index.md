---
# Work lesson: how much tile to buy – AI works it out, the learner checks it with a calculator. Not learner text.
# Why: doing up a bathroom, a fence or a room raises the question of how much to buy. AI turns measurements into
#   boxes or litres in seconds but can slip; a calculator catches it (lesson 159). AI stage "check" had 3 lessons.
# Facts (read 2026-12-27):
# - Tile Mountain, "How Many Tiles Do I Need?": area = length x width; add 10-15% for cuts and breakages (10% laid
#   straight, 15% diagonal or herringbone); divide by the box's coverage and always round up to a full box
#   (https://www.tilemountain.co.uk/blog/how-many-tiles-do-i-need/).
# - The example: 2.4 x 1.8 = 4.32 m2; x 1.1 = 4.752 m2; / 1.44 = 3.3, so 4 boxes.
# - Paint: the tin says how many m2 a litre covers; two coats double the area (question 3: 60 / 10 = 6 litres).
# - ChatGPT without an account, the Open key, there and prompt: as in lesson 203.
# - AI makes mistakes: "Sometimes, it might sound confident - even when it's wrong"
#   (https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth).
# - 2026-12-28, walked as a newcomer: step 4 says to open the phone's calculator; the "your own measurements" step
#   asks in sight to check the answer, and its tip says what to press. The tile page was read again that day
#   (10% laid straight, 15% diagonal or herringbone, round up to a full box).
# Step 1's answers are made up by us, not by AI; the step says so.
# Pictures: the ChatGPT drawings come from lesson 203; the calculator is new, after lesson 159's.
id: 261-ai-materials
status: published
unverified: "nobody sent this request to ChatGPT: not seen on a real screen whether AI shows every step and rounds up to 4 boxes"
translatedFrom: {lang: lt, source: "c4afa1367ce9", practice: "2870d046e985"}
order: 530
group: work
reviewed: 2026-12-27
title: How much tile to buy? Work it out with AI, then check
summary: AI turns your measurements into boxes, with extra for cuts. A calculator shows whether it got it right.
minutes: 4
recipe: how-to
level: confident
ai-stage: check
teaches: [ai-materials]
uses: [ask-ai, calculator]
skills: {ai-materials: Work out materials with AI and check the sum}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. You usually don't need an account.
  - 'Write your measurements in metres and ask: “Add 10% extra for cuts. Show every step of the sum and round the boxes up.”'
  - Check every step with a calculator.
  - Buy more boxes, not fewer. Running short means a second trip.
open: https://chatgpt.com
steps:
  - title: Which answer helps more?
    kind: read
    text: Ask AI to show how it worked it out, and you will spot a mistake yourself. Here are two answers we made up about the same floor.
    compare:
      - text: Area 4.32 m², with the extra 4.75 m². 4.75 divided by 1.44 is 3.3, so buy 4 boxes.
        why: Every step is there – a calculator checks it in a minute.
        good: true
      - text: You'll need 3 boxes.
        why: You can't see how it was worked out. And 3.3 boxes must be rounded up to 4 – three won't do.
        good: false
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Our example is a bathroom floor. ChatGPT works it out in a few seconds.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: |
      Help me work out how many tiles to buy. The bathroom floor is 2.4 m long and 1.8 m wide. One box holds 1.44 m² of tiles. Add 10% extra for cuts. Show every step of the sum and round the boxes up.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. It asks you to sign in? A free account is enough.
  - title: Try our example
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Our example is a bathroom floor. ChatGPT works it out in a few seconds.
    there: There, click the box, press Ctrl and V (on a Mac, Cmd and V), then Enter.
    prompt: |
      Help me work out how many tiles to buy. The bathroom floor is 2.4 m long and 1.8 m wide. One box holds 1.44 m² of tiles. Add 10% extra for cuts. Show every step of the sum and round the boxes up.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. It asks you to sign in? A free account is enough.
  - title: Check it with a calculator
    kind: do
    away: true
    onPhone: true
    text: 'Open your phone''s calculator and press 2.4 × 1.8 × 1.1 ÷ 1.44 = (1). Multiplying by 1.1 adds the 10% extra. It should show 3.3 (2), so you need 4 boxes. Did AI say the same?'
    image:
      src: media/shared/materials/calc.svg
      alt: 'A phone calculator. At the top, a grey line of the sum typed in. 2 – under it, the answer is ringed. 1 – at the bottom right, the equals key is ringed.'
    tip: AI gave a different number? In the same chat write “Check again – my calculator shows 3.3”, and trust the calculator.
  - title: Now your own measurements
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Measure the floor in metres. The box says how many m² it holds. Check the answer with a calculator.
    there: There, paste the request, write your measurements after it, then press the arrow.
    prompt: 'Help me work out how many tiles to buy. Add 10% extra for cuts. Show every step of the sum and round the boxes up. My measurements:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them your own text, ringed.'
    tip: 'On the calculator press: length × width × 1.1 ÷ the box''s m². Laying them diagonally or in a herringbone? Say so – you''ll need more extra, about 15%.'
  - title: Now your own measurements
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Measure the floor in metres. The box says how many m² it holds. Check the answer with a calculator.
    there: There, paste the request, write your measurements after it, then press Enter.
    prompt: 'Help me work out how many tiles to buy. Add 10% extra for cuts. Show every step of the sum and round the boxes up. My measurements:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them your own text, ringed.'
    tip: 'On the calculator press: length × width × 1.1 ÷ the box''s m². Laying them diagonally or in a herringbone? Say so – you''ll need more extra, about 15%.'
---
You can ask about paint, laminate or paving too. Say how many square metres a litre of paint or one pack covers – it's printed on the pack. AI can make mistakes, so check the numbers with a calculator, and when in doubt ask the seller too.
