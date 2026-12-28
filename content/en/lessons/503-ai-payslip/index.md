---
# Translated from the Lithuanian lesson. AI lesson: AI explains the lines of a payslip in plain words; the name,
#   personal number and account number are not given to AI. Not learner text.
# Why: payslips are full of abbreviations and deductions; people don't know why less reaches their account than was
#   earned, or what to ask the accounts office. The names of the lines are enough for AI. Next door: 06 (a photo of a
#   letter to AI) and 255 (a summary); 255 is the model.
# Facts: the Lithuanian lesson names its own country's law and lines; this template stays neutral and names none.
# The example is made up: only the names of the lines, no sums, names or numbers.
id: 503-ai-payslip
status: published
translatedFrom: {lang: lt, source: "2095c72b5e1e", practice: "348012dc2e22"}
unverified: "nobody has sent this request to ChatGPT: how AI explains the lines has not been seen on a real screen"
order: 772
group: work
reviewed: 2026-12-28
title: A payslip you don't understand? AI explains each line
summary: A payslip full of abbreviations, and less reaches your account than you earned? Write the names of the lines to AI, and it explains them in plain words. Keep your name and numbers to yourself.
minutes: 4
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-payslip]
uses: [copy-paste, ask-ai]
skills: {ai-payslip: Understand a payslip with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. You usually don't need an account.
  - 'Write: “Explain these payslip lines in plain words.” Under it, add the names of the lines, such as income tax.'
  - Don't give AI your name, personal number or account number.
  - A sum looks wrong? Ask the accounts office at work; AI can be wrong.
open: https://chatgpt.com
steps:
  - title: 'Look: the lines of a payslip'
    kind: read
    text: We made up this chat; AI may answer differently. The names of the lines were enough; AI needed no name and no sums.
    example:
      app: An example we made up
      turns:
        - me: 'Explain these payslip lines in plain words: Gross pay, Income tax, Social insurance, Health insurance, Net pay.'
        - ai: |
            Gross pay is your whole wage before anything is taken off. Income tax goes to the state. Social insurance pays for pensions, sick pay and unemployment benefit. Health insurance pays for medical care. Net pay is what reaches your account.
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT explains the lines of our made-up payslip.
    there: There, hold your finger on the box, press **Paste**, then the arrow.
    prompt: |
      Explain these payslip lines in plain words, and why I get less than my gross pay: Gross pay, Tax-free allowance, Income tax, Social insurance, Health insurance, Net pay.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. Asked to sign in? A free account is enough.
  - title: Try our example
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT explains the lines of our made-up payslip.
    there: Click the box. Hold down Ctrl (Cmd on a Mac) and press V, then Enter.
    prompt: |
      Explain these payslip lines in plain words, and why I get less than my gross pay: Gross pay, Tax-free allowance, Income tax, Social insurance, Health insurance, Net pay.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: Nothing appeared? First click **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Check and correct
    kind: do
    only: [android, iphone]
    text: |
      Check the answer: income tax goes to the state, and social insurance pays for pensions. No tax is paid on the tax-free allowance. Unclear? Write “Explain with an example” in the box (1) and press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: Want to know more? Write “Why is the income tax different every month?”.
  - title: Check and correct
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Check the answer: income tax goes to the state, and social insurance pays for pensions. No tax is paid on the tax-free allowance. Unclear? Write “Explain with an example” in the box (1) and press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: Want to know more? Write “Why is the income tax different every month?”.
  - title: Now your own payslip
    kind: do
    sensitive: true
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Don't give AI your name, personal number or account number; the names of the lines are enough.
    there: There, paste the request, write the names of the lines under it and press the arrow.
    prompt: 'Explain these payslip lines in plain words:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them the line you wrote, ringed.'
    tip: A sum looks wrong? Ask the accounts office at work; AI can be wrong.
  - title: Now your own payslip
    kind: do
    sensitive: true
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Don't give AI your name, personal number or account number; the names of the lines are enough.
    there: There, paste the request, write the names of the lines under it and press Enter.
    prompt: 'Explain these payslip lines in plain words:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them the line you wrote, ringed.'
    tip: A sum looks wrong? Ask the accounts office at work; AI can be wrong.
---
No payslip? Ask your employer for one; it shows what you earned, what was taken off and the hours you worked.

A whole letter from an office is unclear? See the lesson [“Photo of a letter: ask AI”](lesson:06-letter-photo).
