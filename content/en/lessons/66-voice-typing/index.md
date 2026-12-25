---
# First-steps lesson: typing by voice with the phone's keyboard. Not learner text.
# This is the general version every fork starts from: it names no country.
# Facts checked 2026-12-25:
# - Android (Gboard): "Open any app that you can type with, like Gmail or Keep. Tap an area where you can enter
#   text. At the top of your keyboard, tap Microphone. When you see 'Speak now,' say what you want written."
#   "Talk-to-text doesn't work with all languages." (https://support.google.com/gboard/answer/2781851). On a Samsung
#   keyboard the microphone may sit in the toolbar or under another key (tip).
# - iPhone: "Tap in a text field to place the insertion point. Then tap the Dictate button on the onscreen
#   keyboard … then speak." To stop: "Tap the Dictate button." To turn it on: Settings › General › Keyboard ›
#   Enable Dictation (https://support.apple.com/guide/iphone/dictate-text-iph2c0651d2/ios). Dictation covers about
#   60 languages, not all (https://www.apple.com/ios/feature-availability/#dictation, read 2026-12-25).
# Translating: the iPhone step says in sight whether the iPhone's own dictation knows your language. Check Apple's
# list above. If it does not (Lithuanian, for one), say so first and send the learner to an AI app's microphone
# (lesson 16) and to copy the text into the message, as the Lithuanian lesson does; if it does, keep this text. Do the same for the short version's line 3.
# All pictures are wordless drawings shared by every language (media/shared/voicetype/*.svg, basics/note-fix.svg).
id: 66-voice-typing
status: published
unverified: where the microphone sits comes from Google's, Samsung's and Apple's help pages, not from a real screen; whether Samsung's own voice input knows your language is unchecked
order: 34
group: device
reviewed: 2026-12-25
translatedFrom: {lang: lt, source: "f345708f6112", practice: "6f9d6299c8f6"}
title: Type by speaking
summary: 'Small letters, a long message? Press the microphone on the keyboard and say it: the phone writes it down.'
minutes: 3
recipe: how-to
level: start
teaches: [voice-typing]
skills: {voice-typing: Type by speaking on a phone}
platforms: [android, iphone]
short:
  - Press the field you type in, so the keyboard shows.
  - On Android, press the microphone at the top of the keyboard and speak. The words appear in the field.
  - On iPhone, press the microphone under the keyboard. It does not know every language; if not yours, speak to ChatGPT and copy the text into your message.
  - Before you send, read it and fix a wrong word.
steps:
  - title: When it helps
    kind: read
    text: A long message is easier to say than to type. The phone listens and writes for you. Speak calmly and clearly, as you would to a person on the phone.
    example:
      call:
        - them: These letters are so small, my fingers keep missing.
        - me: Press the microphone on the keyboard and say it. The phone writes it down.
  - title: Speak to the keyboard
    kind: do
    only: [android]
    away: true
    text: |
      Open your messages and press the field. At the top of the keyboard, press the microphone (1) and say: “I’ll be home at seven.” The words appear in the field (2).
    image:
      src: media/shared/voicetype/voice-android.svg
      alt: 'A phone with a message field and the keyboard. Beside it, the top strip of the keyboard enlarged: 1 marks the microphone on the right. Below, the field; 2 marks the words that appeared in it.'
      marked: [microphone, field]
    tip: When you finish, press the microphone again. No microphone? On a Samsung keyboard it may be in the toolbar or under the comma key; hold that key. The first time, allow the use of the microphone. Words come out in the wrong language? In the keyboard settings, under voice input, choose Google voice typing.
  - title: Speak to the keyboard
    kind: do
    only: [iphone]
    away: true
    text: |
      Press the field, then the microphone at the bottom right, under the keyboard (1), and speak. The words appear in the field (2).

      The iPhone doesn’t know every language. Not yours? Speak to ChatGPT, then copy the text into your message.
    image:
      src: media/shared/voicetype/voice-iphone.svg
      alt: 'A phone with a message field and the keyboard. Beside it, the strip under the keyboard enlarged: 1 marks the microphone on the right. Below, the field; 2 marks the words that appeared in it.'
      marked: [microphone, field]
    tip: 'No microphone? Open **Settings** › **General** › **Keyboard** and turn on **Enable Dictation**. A round Home button? The microphone is next to the space bar. When you finish speaking, press the microphone again. How to speak to ChatGPT and copy: the lessons “A ChatGPT account and a question by voice” and “Copy and paste”.'
  - title: Check before you send
    kind: do
    away: true
    text: |
      Read what the phone wrote. Fix a wrong word: press right after it (1) and delete it with the arrow with a cross (2). Then type it again and send.
    image:
      src: media/shared/basics/note-fix.svg
      alt: 'A note and the keyboard on a phone. 1: the blinking line right after an underlined word. 2: the arrow with a cross is circled.'
    tip: The phone often gets names wrong. Type those by hand.
---
You can type by voice anywhere a keyboard shows: in messages, emails, a search box.
