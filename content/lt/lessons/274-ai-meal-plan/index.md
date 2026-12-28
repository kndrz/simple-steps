---
# Buities DI pamoka: savaitės vakarienių planas ir vienas pirkinių sąrašas su „ChatGPT“. Ne mokinio tekstas.
# Kodėl ši pamoka: kasdienis „ką gaminti?“ ir kelios kelionės į parduotuvę; DI per minutę sudaro planą ir sąrašą,
# o žmogus prideda tai, ką žino tik jis (kas namuose jau yra, kas ko nevalgo, kiek norisi išleisti).
# Faktai: 239 pamoka (gaminti iš to, kas yra šaldytuve) ir 269 pamoka (planas savaitėmis) – ta pati eiga ir piešiniai
# (media/shared/chatgpt/*.svg, žodis „Įklijuoti“ sutikrintas ten). Pavyzdžio pokalbį sugalvojome patys.
# Faktai, tikrinti 2026-12-28: „ChatGPT“ be paskyros – 05 pamokos antraštė (klausta gyvai 2026-12-23, neprisijungus);
#   po atsakymu pirmas ženklas – „Kopijuoti atsakymą“ (du lapeliai) – 07 pamokos antraštė (perskaityta gyvai 2026-12-24).
# 2026-12-28, perėjus pamoką iš eilės: 3 žingsnyje – trumpesnis sakinys rašyti; patarimas nebeprašo DI sutilpti į
#   sumą (DI nežino parduotuvės kainų – taip sako ir tekstas po žingsnių); patarimas sako, kuo nukopijuoti sąrašą.
id: 274-ai-meal-plan
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kaip DI suskirstys sąrašą"
order: 543
group: life
reviewed: 2026-12-27
title: Ką valgysime šią savaitę? DI sudarys meniu ir pirkinių sąrašą
summary: Kasdien sukate galvą, ką gaminti? DI sudarys savaitės vakarienių planą ir vieną pirkinių sąrašą parduotuvei.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-meal-plan]
uses: [copy-paste, ask-ai]
skills: {ai-meal-plan: Sudaryti savaitės meniu ir pirkinių sąrašą padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite, kiek jūsų ir ko nevalgote, ir paprašykite: „Sudaryk 7 vakarienių planą ir pirkinių sąrašą.“'
  - Paprašykite sąrašą suskirstyti pagal parduotuvės skyrius.
  - Išbraukite tai, ką jau turite namie. Kainas ir produktų sudėtį tikrinkite patys.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: vakarienės trims'
    kind: read
    text: Kiekvienai dienai – vakarienė, o pabaigoje – vienas pirkinių sąrašas.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: Mūsų šeimoje trys žmonės, vaikas nevalgo žuvies. Sudaryk 3 vakarienių planą ir pirkinių sąrašą.
        - ai: |
            - Pirmadienis: vištienos troškinys su ryžiais.
            - Antradienis: makaronai su malta mėsa ir pomidorais.
            - Trečiadienis: omletas su daržovėmis.
            - Pirkiniai: vištiena, ryžiai, makaronai, malta mėsa, pomidorai, kiaušiniai, paprika.
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ sudarys savaitės meniu ir pirkinių sąrašą.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: 'Mūsų šeimoje trys žmonės, vaikas nevalgo žuvies. Sudaryk 7 paprastų vakarienių planą, kad likučiai tiktų kitos dienos pietums. Pabaigoje – vienas pirkinių sąrašas, suskirstytas pagal parduotuvės skyrius. Rašyk trumpai.'
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ sudarys savaitės meniu ir pirkinių sąrašą.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Mūsų šeimoje trys žmonės, vaikas nevalgo žuvies. Sudaryk 7 paprastų vakarienių planą, kad likučiai tiktų kitos dienos pietums. Pabaigoje – vienas pirkinių sąrašas, suskirstytas pagal parduotuvės skyrius. Rašyk trumpai.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Išbraukite tai, ką jau turite
    kind: do
    only: [android, iphone]
    text: |
      Laukelyje (1) parašykite, pavyzdžiui: „Ryžių ir bulvių jau turime.“ Paspauskite rodyklę (2) – DI išbrauks juos iš sąrašo.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Meniu per brangus? Parašykite: „Pasiūlyk pigesnių patiekalų.“'
  - title: Išbraukite tai, ką jau turite
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Laukelyje (1) parašykite, pavyzdžiui: „Ryžių ir bulvių jau turime.“ Paspauskite rodyklę (2) – DI išbrauks juos iš sąrašo.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Meniu per brangus? Parašykite: „Pasiūlyk pigesnių patiekalų.“'
  - title: Dabar – jūsų šeima
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Po prašymu parašykite, kiek jūsų ir ko nevalgote.
    there: Ten įklijuokite prašymą, po juo parašykite apie savo šeimą ir paspauskite rodyklę.
    prompt: 'Sudaryk 7 paprastų vakarienių planą ir pirkinių sąrašą, suskirstytą pagal parduotuvės skyrius. Rašyk trumpai, be įžangos. Kiek mūsų ir ko nevalgome:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Po atsakymu paspauskite du lapelius ir įklijuokite sąrašą į telefono užrašus. Parduotuvėje žymėsite, ką jau įsidėjote.
  - title: Dabar – jūsų šeima
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Po prašymu parašykite, kiek jūsų ir ko nevalgote.
    there: Ten įklijuokite prašymą, po juo parašykite apie savo šeimą ir paspauskite Enter.
    prompt: 'Sudaryk 7 paprastų vakarienių planą ir pirkinių sąrašą, suskirstytą pagal parduotuvės skyrius. Rašyk trumpai, be įžangos. Kiek mūsų ir ko nevalgome:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Sąrašą galite atsispausdinti arba nusiųsti tam, kas eis į parduotuvę.
---
DI nežino, kas yra jūsų šaldytuve ir kiek kas kainuoja jūsų parduotuvėje. Sąrašą peržiūrėkite ir išbraukite tai, ką jau turite. Jei kas nors šeimoje alergiškas, produktų sudėtį tikrinkite patys.

Sąrašą galite nusikopijuoti į telefono užrašus ir parduotuvėje žymėti, ką jau įsidėjote. Kaip tai padaryti, rodo pamoka [Pirkinių sąrašas telefone](lesson:115-shopping-list).
