---
# Lesson: letters to the right disappear as you type in Word; press Insert, bring the letters back with Ctrl and Z, and if
#   it keeps happening, turn overtype off in the options. Not learner text.
# Translated from the Lithuanian lesson. Why: an Insert key pressed by accident turns on overtype, and fixing a word eats
#   the rest of it. People think the computer is broken and retype the text. Next door: 104 (Ctrl and Z), 184 (Caps Lock).
# Facts (read 2026-12-28):
# - Microsoft, "Type over text in Word for Windows" (https://support.microsoft.com/en-us/office/type-over-text-in-word-for-windows-62c15c48-0936-4902-affe-4cadd71b7038,
#   updated 2026-09-25): in overtype mode, new characters replace the ones there; the Insert key switches it if "Use the
#   Insert key to control overtype mode" is on (File > Options > Advanced > Editing options).
# - Microsoft, "Text disappears as I type" (https://support.microsoft.com/word/text-disappears-as-i-type, updated
#   2026-09-25): to stop text disappearing, clear both "Use the Insert key to control overtype mode" and "Use overtype mode".
# - The Lithuanian Word words come from the same article in Lithuanian; see the Lithuanian lesson's header.
# - On laptops Insert is often marked "Ins" and is sometimes pressed with Fn (makers' keyboards differ).
# Pictures: new wordless drawings media/shared/overtype/eat.svg, insert-key.svg, options.svg (key legends as on a
#   keyboard); Ctrl and Z: lesson 104's media/shared/undo/undo-keys-windows.svg.
id: 468-word-overtype
status: published
unverified: "nobody has seen the Word Options window in Lithuanian; its words come from Microsoft's help page"
order: 737
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "87a5395829ad", practice: "dbfaab43a3ce"}
title: Letters to the right disappear as you type in Word? Press Insert
summary: Fixing a word in a Word document, new letters type over the old ones and they disappear? Overtype is on. Press the Insert key; letters go in between again, and Ctrl and Z bring back the lost ones.
minutes: 3
recipe: how-to
level: everyday
teaches: [overtype]
skills: {overtype: Turn off overtype in Word}
uses: [undo]
platforms: [windows]
short:
  - Letters to the right disappear as you type? Overtype is on in Word.
  - Press the Insert key; it's often marked Ins.
  - To bring back the lost letters, hold down Ctrl and press Z.
  - Keeps happening? Click **File** › **Options** › **Advanced** and clear both overtype ticks.
steps:
  - title: What is it?
    kind: read
    text: |
      You type a word, and the letters to the right disappear; the new ones type over them (1). That means overtype is on in Word. Usually an Insert key pressed by accident turns it on.
    image:
      src: media/shared/overtype/eat.svg
      alt: 'A line of a document. 1: after the text cursor, new blue letters, and the old letters to the right crossed out.'
  - title: What do you do?
    kind: read
    text: |
      You're fixing a word in a letter, and the letters after it disappear. What do you do?
    compare:
      - text: I retype the whole letter
        why: No. One key is enough.
        good: false
      - text: I press the Insert key
        why: Right. Letters will go in between again, not over the others.
        good: true
  - title: Press Insert
    kind: do
    away: true
    text: Press the Insert key (1). It's often at the top right, next to Delete, and may be marked Ins. Type a letter; now the letters to the right should stay.
    image:
      src: media/shared/overtype/insert-key.svg
      alt: 'The top right corner of a keyboard. 1: the Ins key next to the Del key, outlined.'
    tip: On a laptop, Insert sometimes shares a key with another sign. Then hold down Fn and press Insert.
  - title: Bring the letters back
    kind: do
    away: true
    text: Hold down Ctrl and press Z (1). The lost letters come back (2). Press it as many times as you need.
    image:
      src: media/shared/undo/undo-keys-windows.svg
      alt: 'A keyboard and a text box. 1: two keys outlined, one at the bottom left and one with the letter Z. 2: the word that came back, outlined in the box.'
  - title: Keeps happening?
    kind: do
    away: true
    text: Click **File** › **Options** and choose **Advanced** on the left. Under “Editing options”, clear **Use the Insert key to control overtype mode** (1) and **Use overtype mode** (2). Click **OK** (3).
    image:
      src: media/shared/overtype/options.svg
      alt: 'An options window with one line chosen on the left. 1 and 2: on the right, two ticked boxes one under the other, outlined. 3: a button at the bottom, outlined.'
      marked: [Use the Insert key to control overtype mode, Use overtype mode, OK]
      unmarked: {File: earlier, Options: earlier, Advanced: earlier}
    tip: With the first tick cleared, the Insert key no longer turns overtype on.
---
The lesson [“Undo a mistake on a computer”](lesson:104-undo) shows how to undo other mistakes too.

Every letter comes out in capitals? See the lesson [“Everything in capitals? Turn off Caps Lock”](lesson:184-caps-lock).
