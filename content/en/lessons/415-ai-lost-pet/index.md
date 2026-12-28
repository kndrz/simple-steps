---
# Lesson: a lost pet notice written with AI (AI creates), and fake "finders". Not learner text.
# Translated from the Lithuanian lesson. Why: when a dog or a cat goes missing, a notice is needed fast, and when
#   you're upset it's hard to write clearly. AI puts together a short notice in a minute: what, where, when, how it
#   looks, whom to call. Scammers answer such notices too: they ask for money first or for a code from a text
#   message, and never send a photo. In the example the AI adds what nobody asked for (the dog is "friendly",
#   though the owner wrote that it's afraid), so the lesson teaches deleting such lines. Next door: 399 (a puppy
#   online), 405 (notes for a neighbour, the same pattern), 311 (a code that gets an account stolen).
# Facts (read 2026-12-28):
# - BBB "Lost pet? Watch out for this scam text message" (2025-05-14,
#   https://www.bbb.org/article/scams/8612-lost-pet-watch-out-for-this-scam-text-message): after the notice, a
#   "finder" writes that they have the pet; asked for a photo or a description, they make excuses; they ask for
#   money or a gift card. Tips: leave a unique mark out of the notice and use it to check a finder, ask for a new
#   photo, don't pay strangers.
# - News 5 Cleveland on a BBB warning (2022-02-08,
#   https://www.news5cleveland.com/money/consumer/cleveland-bbb-issue-warning-of-missing-pet-scam-using-google-voice):
#   a "finder" asked to send a six-digit code "to verify that it was her dog"; that's how scammers tie someone
#   else's phone number to their own account. Refusing to meet in a public place is a scammer's sign.
# - Nobody has sent these requests to ChatGPT; the answer may differ from the example in step 1. The name is made up.
# Pictures: ChatGPT drawings shared with other lessons (media/shared/chatgpt/), with those lessons' alt texts.
id: 415-ai-lost-pet
status: published
unverified: "Nobody has sent these requests to ChatGPT: it is not seen on a real screen what notice the AI writes"
order: 684
group: life
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "929491dc8055", practice: "8597f28f3232"}
title: Your dog or cat is missing? AI writes the notice fast
summary: Tell AI where and when your pet went missing and what it looks like. It puts together a clear notice. Keep one mark to yourself; it shows you the real finder.
minutes: 3
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-lost-pet]
uses: [copy-paste, ask-ai]
skills: {ai-lost-pet: Write a lost pet notice with AI's help}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. Usually you don't need an account.
  - 'Write: “Write a short notice about a missing pet.” Add where, when and what it looks like.'
  - Leave one mark out; it shows you the real finder.
  - A “finder” asks for money first or for a code from a text message? It's a scammer.
open: https://chatgpt.com
steps:
  - title: 'See: a missing dog'
    kind: read
    text: We made up this chat; the AI may answer differently. Nobody wrote that the dog is friendly; the AI added that itself. Delete lines like that.
    example:
      app: An example we made up
      turns:
        - me: 'Write a short notice about a missing dog. His name is Rex, brown, medium-sized, with a red collar. He went missing on Saturday evening by the lake. He''s afraid of strangers, so don''t chase him. Call [phone number].'
        - ai: |
            **MISSING DOG**

            Rex went missing on Saturday evening by the lake: a brown, medium-sized dog with a red collar. **He's very friendly and loves children.**

            He's afraid of strangers, so please don't chase him. If you see him, call [phone number].
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will write a notice about the dog we made up. See what comes out.
    there: There, keep your finger on the box and press **Paste**. Then press the arrow.
    prompt: 'Write a short notice about a missing dog. His name is Rex, brown, medium-sized, with a red collar. He went missing on Saturday evening by the lake. He''s afraid of strangers, so don''t chase him. Call [phone number].'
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
      ChatGPT will write a notice about the dog we made up. See what comes out.
    there: Click the box. Hold down Ctrl (Cmd on a Mac) and press V, then Enter.
    prompt: 'Write a short notice about a missing dog. His name is Rex, brown, medium-sized, with a red collar. He went missing on Saturday evening by the lake. He''s afraid of strangers, so don''t chase him. Call [phone number].'
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Now your own notice
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Leave out one mark, such as a spot or a small scar. It shows you the real finder.
    there: There, paste the request, write who went missing and where under it, and press the arrow.
    prompt: 'Write a short notice about a missing pet. Who went missing, where and when, and what they look like:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them your own text, ringed.'
    tip: No need for your home address; a phone number is enough. Under the answer, press the two sheets and paste the notice where you'll post it.
  - title: Now your own notice
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Leave out one mark, such as a spot or a small scar. It shows you the real finder.
    there: There, paste the request, write who went missing and where under it, and press Enter.
    prompt: 'Write a short notice about a missing pet. Who went missing, where and when, and what they look like:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them your own text, ringed.'
    tip: No need for your home address; a phone number is enough. Under the answer, press the two sheets and paste the notice where you'll post it.
  - title: A “finder” got in touch?
    kind: read
    text: Ask for a new photo, and ask about the mark you left out. Which “finder” is real?
    compare:
      - text: Asks for money “for the vet”; only then will they bring the dog back
        why: A scammer's sign. Don't pay in advance.
        good: false
      - text: Asks you to read out a code from a text message “to make sure the dog is yours”
        why: That's how accounts get stolen. Never tell anyone the code.
        good: false
      - text: Sends a new photo and knows the mark you left out
        why: Looks like the real finder. Meet in a public place.
        good: true
---
Print the notice and put it up near where your pet went missing. Post the text in your area's groups on social networks too.

The lesson [“Asked to vote in a contest? It's how WhatsApp accounts get stolen”](lesson:311-vote-scam) shows how scammers take over an account with a code from a text message.
