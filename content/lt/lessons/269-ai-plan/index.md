---
# DI pamoka: didelį darbą (kraustymąsi, remontą, šventę) DI išdėlioja savaitėmis. Ne mokinio tekstas.
# Kodėl ši pamoka: didelis darbas atrodo neaprėpiamas, kol nesuskirstytas; DI per minutę pasiūlo planą, o žmogus pataiso
# tai, ko DI nežino (savo laiką, šeimą, gyvūnus). Pamokos 224 (dienos išvyka) ir 255 (santrauka) – modelis.
# Pavyzdžiai sugalvoti: jubiliejus namuose ir kraustymasis tame pačiame mieste (be vardų ir adresų).
# Faktai, tikrinti 2026-12-28: „ChatGPT“ be paskyros – 05 pamokos antraštė (klausta gyvai 2026-12-23, neprisijungus);
#   po atsakymu pirmas ženklas – „Kopijuoti atsakymą“ (du lapeliai) – 07 pamokos antraštė (perskaityta gyvai 2026-12-24);
#   nemokamos paskyros teksto pokalbiai neriboti nuo 2026-08: https://engadget.com/2234173/chatgpt-free-features-2026
# 2026-12-28, perėjus pamoką iš eilės: 1 žingsnis nebekartoja pavyzdžio užrašo; 3 žingsnyje – trumpesnis sakinys
#   rašyti; patarimai sako, kuo nukopijuoti atsakymą.
id: 269-ai-plan
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kaip DI išdėlios darbus"
order: 538
group: life
reviewed: 2026-12-27
title: Laukia didelis darbas? DI sudarys planą savaitėmis
summary: Kraustymasis, remontas ar šventė? DI išdėlios darbus savaitėmis, o jūs pridėsite tai, ką žinote tik jūs.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-plan]
uses: [copy-paste, ask-ai]
skills: {ai-plan: Suplanuoti didelį darbą padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite, kas laukia ir kiek turite laiko, ir paprašykite: „Sudaryk planą savaitėmis, po 3–4 darbus.“'
  - Pridėkite, ko DI nežino, pavyzdžiui, kada dirbate ir kas jums padės.
  - Planą perskaitykite ir pataisykite pagal save.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: šventė po 3 savaičių'
    kind: read
    text: Vieną didelį darbą DI išskaidė į mažus – po kelis kiekvienai savaitei.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: Po 3 savaičių namuose švęsiu jubiliejų, bus 15 svečių. Sudaryk planą savaitėmis.
        - ai: |
            - Pirma savaitė: pakviesti svečius, nuspręsti, ką gaminti.
            - Antra savaitė: užsakyti tortą, nupirkti gėrimų ir to, kas negenda.
            - Trečia savaitė: nupirkti šviežių produktų, paruošti stalą ir indus.
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ sudarys kraustymosi planą.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: 'Po 4 savaičių kraustausi į kitą butą tame pačiame mieste. Sudaryk darbų planą savaitėmis: kiekvienai savaitei 3–4 trumpi darbai. Rašyk paprastai, be įžangos.'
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
      „ChatGPT“ sudarys kraustymosi planą.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Po 4 savaičių kraustausi į kitą butą tame pačiame mieste. Sudaryk darbų planą savaitėmis: kiekvienai savaitei 3–4 trumpi darbai. Rašyk paprastai, be įžangos.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Pridėkite, ko DI nežino
    kind: do
    only: [android, iphone]
    text: |
      Laukelyje (1) parašykite, pavyzdžiui: „Turiu katę, o vakarais dirbu.“ Paspauskite rodyklę (2) – DI pataisys planą.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Planas per ilgas? Parašykite „Trumpiau ir paprasčiau“.
  - title: Pridėkite, ko DI nežino
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Laukelyje (1) parašykite, pavyzdžiui: „Turiu katę, o vakarais dirbu.“ Paspauskite rodyklę (2) – DI pataisys planą.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Planas per ilgas? Parašykite „Trumpiau ir paprasčiau“.
  - title: Dabar – jūsų darbas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Po prašymu įrašykite darbą ir kiek turite laiko.
    there: Ten įklijuokite prašymą, po juo įrašykite savo darbą ir paspauskite rodyklę.
    prompt: 'Sudaryk planą savaitėmis: kiekvienai savaitei 3–4 trumpi darbai. Rašyk paprastai, be įžangos. Mano darbas ir kiek laiko turiu:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Norite planą turėti telefone? Po atsakymu paspauskite du lapelius, tada įklijuokite planą į užrašus.
  - title: Dabar – jūsų darbas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Po prašymu įrašykite darbą ir kiek turite laiko.
    there: Ten įklijuokite prašymą, po juo įrašykite savo darbą ir paspauskite Enter.
    prompt: 'Sudaryk planą savaitėmis: kiekvienai savaitei 3–4 trumpi darbai. Rašyk paprastai, be įžangos. Mano darbas ir kiek laiko turiu:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Po atsakymu paspauskite du lapelius – planas bus nukopijuotas. Įklijuokite jį į dokumentą ar laišką šeimai.
---
DI nežino jūsų kainų, terminų ir to, kas jums padės. Planą perskaitykite ir pataisykite pagal save.

Darbus galite nusikopijuoti į telefono užrašus ir pažymėti, ką jau padarėte, kaip [pirkinių sąraše](lesson:115-shopping-list).
