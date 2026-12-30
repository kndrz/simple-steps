---
id: 10-client-reply
status: published
order: 10
group: work
reviewed: 2026-12-24
title: Mandagus ir greitas atsakymas klientui
summary: Pikta ar neaiški kliento žinutė? Savais žodžiais pasakykite DI, ką atsakyti, ir jis parašys mandagiai.
minutes: 5
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-draft]
uses: [copy-paste, ask-ai]
platforms: [android, iphone, windows, mac, chromebook]
# Facts checked (not learner text):
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - Chats may be used to improve the model unless the setting is switched off, so personal details stay out
#   (step 3's line): https://help.openai.com/en/articles/7730893-data-controls-faq
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, „Naudojame slapukus“, keys "Atmesti nebūtinus" / "Priimti visus" (the Open key names it).
# - Step 2's prompt asked live 2026-12-24 on chatgpt.com, signed out, in Lithuanian, at 360 x 640 (Chromium set up as
#   a phone, not a real phone), word for word. Step 1 shows the answer whole; it came in a card „Rašymas“.
# - 2026-12-24, rewritten (See, Do, Your own, Test): 8 entries (a Try it on step 1, the last step written per
#   device) → 3 steps for every device: read, do, do. Step 2 is lesson 12's paste Do block; step 3 opens a new chat
#   for the learner's own client. The made-up client and his message are the review's.
# - 2026-12-24, after the pre-merge walk: step 3 says where the client's message comes from, to delete the surname
#   and address after pasting, and how the reply goes back to the client ("Griežčiau" stays first in the tip, to keep
#   the Do block high); steps 2 and 3 draw pasting on a phone and on a computer side by side (paste-devices.svg).
# - 2026-12-26, 320 px check: steps 2 and 3 are split by device. Phones get phone-paste.svg (the paste menu enlarged), computers
#   paste-computer.svg (the computer half of paste-devices.svg, Ctrl and V ringed).
# - 2026-12-28, after a walk as a newcomer: the short version asks for „Parašyk mandagų, trumpą atsakymą.“ and step 3
#   did not, so its tip now has the sentence for the case AI answers something else.
# Pictures: drawings of ChatGPT in a phone's browser beside a computer's (public/media/shared/chatgpt/), shared by
#   every language.
short:
  - Nukopijuokite kliento žinutę. Žemiau paspauskite **Atidaryti chatgpt.com** ir įklijuokite ją ten.
  - 'Savais žodžiais prirašykite, ką atsakyti, ir paprašykite: „Parašyk mandagų, trumpą atsakymą.“'
  - Per švelnu? Parašykite **Griežčiau**.
  - Prieš siųsdami patikrinkite datas ir pažadus. Atsakymas išeina jūsų vardu.
  - Tinka? Po atsakymu spauskite du lapelius ir įklijuokite jį pokalbyje su klientu.
open: https://chatgpt.com
explain:
  image: media/shared/explain/interpreter.svg
  alt: Trys žmonės stovi greta. Pirmasis kalba dygliuotu kalbos burbulu. Pagalbininkas viduryje perduoda tą patį trečiajam lygiu burbulu su tvarkingomis eilutėmis.
  lines:
    - DI – tarsi vertėjas tarp jūsų ir kliento.
    - 'Pasakote taip, kaip sakytumėte dirbtuvėse: ketvirtadienį, ne anksčiau, kaina ta pati.'
    - Vertėjas tą patį pasako mandagiai. Ką sakyti, vis tiek sprendžiate jūs.
    - Vertėjas gali pridėti žodį, kurio nesakėte. Prieš siųsdami atsakymą perskaitykite.
steps:
  - title: 'Pažiūrėkite: piktas klientas, ramus atsakymas'
    kind: read
    text: Ką atsakyti, pasakote jūs. DI tai parašo mandagiai.
    example:
      app: ChatGPT
      got:
        from: Marius
        text: Šildymas vėl neveikia! Sumokėjau 200 eurų, ir už ką? Kad rytoj būtumėt!
      turns:
        - me: Pasakyk, kad galiu atvažiuoti ketvirtadienį 10 valandą, už patikrą mokėti nereikės. Parašyk mandagų, trumpą atsakymą.
        - ai: Atsiprašau už nepatogumus. Galiu atvažiuoti ketvirtadienį 10 valandą ir dar kartą patikrinti šildymo sistemą. Už pakartotinę patikrą mokėti nereikės. Ačiū už kantrybę!
  - title: Pabandykite tą patį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys ramų atsakymą klientui.
    prompt: |
      Klientas parašė: „Šildymas vėl neveikia! Sumokėjau 200 eurų, ir už ką? Kad rytoj būtumėt!“
      Pasakyk, kad galiu atvažiuoti ketvirtadienį 10 valandą, už patikrą mokėti nereikės. Parašyk mandagų, trumpą atsakymą.
    there: Ten palaikykite pirštą ant laukelio, spauskite **Įklijuoti**, tada rodyklę.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: 'Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą.'
  - title: Pabandykite tą patį
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys ramų atsakymą klientui.
    prompt: |
      Klientas parašė: „Šildymas vėl neveikia! Sumokėjau 200 eurų, ir už ką? Kad rytoj būtumėt!“
      Pasakyk, kad galiu atvažiuoti ketvirtadienį 10 valandą, už patikrą mokėti nereikės. Parašyk mandagų, trumpą atsakymą.
    there: Ten spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – ⌘ Cmd), paspauskite V, tada – rodyklę.
    image:
      src: media/shared/chatgpt/paste-computer.svg
      alt: '„ChatGPT“ kompiuteryje, adreso eilutėje – chatgpt.com. Pelės žymeklis – teksto laukelyje, apačioje klaviatūroje apibrėžti klavišai Ctrl ir V.'
      marked: [Ctrl, V]
    tip: 'Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir, laikydami nuspaustą Ctrl („Mac“ – ⌘ Cmd), paspauskite V.'
  - title: Dabar – jūsų klientas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Atidarykite kliento žinutę ar laišką ir nukopijuokite tekstą. Įklijavę ištrinkite pavardę ir adresą.

      Pažadai teisingi? Po atsakymu spauskite du lapelius ir įklijuokite jį pokalbyje su klientu.
    there: Ten palaikykite pirštą ant laukelio, spauskite **Įklijuoti**, prirašykite, ką atsakyti, ir spauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: 'Per švelnu? Parašykite **Griežčiau**. DI parašė ne tai, ko prašėte? Prirašykite: „Parašyk mandagų, trumpą atsakymą klientui.“ Pažadai ne tie? Parašykite, ką pataisyti. Norėdami nukopijuoti žinutę, palaikykite pirštą ant jos ir spauskite **Kopijuoti**. Šiuo metu tokios žinutės neturite? Sugalvokite ją patys.'
  - title: Dabar – jūsų klientas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Atidarykite kliento žinutę ar laišką ir nukopijuokite tekstą. Įklijavę ištrinkite pavardę ir adresą.

      Pažadai teisingi? Po atsakymu spauskite du lapelius ir įklijuokite jį pokalbyje su klientu.
    there: Ten spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – ⌘ Cmd), paspauskite V, prirašykite, ką atsakyti, ir spauskite rodyklę.
    image:
      src: media/shared/chatgpt/paste-computer.svg
      alt: '„ChatGPT“ kompiuteryje, adreso eilutėje – chatgpt.com. Pelės žymeklis – teksto laukelyje, apačioje klaviatūroje apibrėžti klavišai Ctrl ir V.'
      marked: [Ctrl, V]
    tip: 'Per švelnu? Parašykite **Griežčiau**. DI parašė ne tai, ko prašėte? Prirašykite: „Parašyk mandagų, trumpą atsakymą klientui.“ Pažadai ne tie? Parašykite, ką pataisyti. Norėdami nukopijuoti žinutę, pažymėkite ją, tada, laikydami nuspaustą Ctrl („Mac“ – ⌘ Cmd), paspauskite C. Šiuo metu tokios žinutės neturite? Sugalvokite ją patys.'
---
Ką atsakyti, nusprendžiate jūs. DI padeda tai pasakyti mandagiai ir trumpai.

Atsakymas išeina jūsų vardu, todėl prieš siųsdami jį perskaitykite.
