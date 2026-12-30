---
# DI pamoka: perskaičiuoti receptą kitam žmonių skaičiui padedant DI ir vieną kiekį patikrinti skaičiuotuvu.
# Ne mokinio tekstas.
# Kodėl ši pamoka: receptas keturiems, o svečių – dešimt, arba kiekiai stiklinėmis; DI perskaičiuoja iš karto, bet
# gali suklysti, todėl prašoma parodyti daugiklį, o vienas kiekis patikrinamas ranka.
# Sandara – kaip 261 pamokos (plytelės): du sugalvoti atsakymai, mūsų pavyzdys, patikrinimas skaičiuotuvu, savas
# atvejis. Paveikslėliai – tos pačios pamokos ir „ChatGPT“ piešiniai (media/shared/chatgpt/, media/shared/materials/calc.svg).
# Pavyzdys: blynai keturiems (250 g miltų, 2 kiaušiniai, 0,5 l pieno, 1 valgomasis šaukštas cukraus, žiupsnelis
# druskos) dešimčiai – daugiklis 2,5: 625 g, 5 kiaušiniai, 1,25 l, 2,5 šaukšto. Skaičiuota ranka.
# Prašymo „ChatGPT“ niekas nesiuntė – žr. unverified.
# Šalia: 239 (iš šaldytuvo), 261 (plytelės, patikrinti), 274 (savaitės valgiaraštis), 159 (skaičiuotuvas).
# Faktai patikrinti 2026-12-28: „ChatGPT“ be paskyros – „OpenAI“ pagalba, „The ChatGPT home page“ (straipsnis
#   9125172): veikia Europoje, bet „some users may be asked to log in or sign up before sending a message“, todėl
#   „Paskyros dažniausiai nereikia“ ir patarimas „Prašoma prisijungti?“ lieka.
# 2026-12-28, pradedančiojo perėjimas: skaičiuotuvo žingsnis pasako jį atidaryti, o patarimas – kaip jį rasti
#   (159 pamokos žodžiais): mokinys tos pamokos gali būti dar nedaręs.
#   Savo recepto žingsnis: trumpą receptą paprasčiausia perrašyti; kas kopijuoja iš svetainės, pirma įklijuoja
#   prašymą (kitaip mygtukas „Kopijuoti“ pakeistų nukopijuotą receptą).
id: 350-ai-recipe
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, ar DI parodys daugiklį ir kiekius gramais"
order: 619
group: ai
reviewed: 2026-12-28
title: Gaminsite didesniam būriui? DI perskaičiuos receptą, o jūs patikrinsite
summary: Receptas keturiems, o svečių bus dešimt? DI per kelias sekundes perskaičiuos visus kiekius. Vieną kiekį patikrinsite skaičiuotuvu.
minutes: 4
recipe: how-to
level: confident
ai-stage: check
teaches: [ai-recipe]
uses: [ask-ai, calculator]
skills: {ai-recipe: Perskaičiuoti receptą padedant DI ir patikrinti}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite arba įklijuokite receptą ir paprašykite: „Perskaičiuok šį receptą 10 žmonių. Parodyk, iš kiek dauginai.“'
  - Vieną kiekį patikrinkite skaičiuotuvu.
open: https://chatgpt.com
steps:
  - title: Kuris atsakymas naudingesnis?
    kind: read
    text: 'Paprašykite DI parodyti, iš kiek jis daugino, tada klaidą pastebėsite patys. Štai du mūsų sugalvoti atsakymai apie tuos pačius blynus.'
    compare:
      - text: Daugiklis 10 ÷ 4 = 2,5. Miltų 250 g × 2,5 = 625 g, kiaušinių 2 × 2,5 = 5, pieno 0,5 l × 2,5 = 1,25 l.
        why: Matyti, iš kiek dauginta, – skaičiuotuvu patikrinsite per minutę.
        good: true
      - text: Jums reikės 600 g miltų, 4 kiaušinių ir 1 l pieno.
        why: Neaišku, kaip skaičiuota. Be to, visko per mažai.
        good: false
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Mūsų pavyzdys – blynai keturiems žmonėms. „ChatGPT“ perskaičiuos per kelias sekundes.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: |
      Perskaičiuok šį receptą 10 žmonių. Dabar jis 4 žmonėms. Parodyk, iš kiek dauginai, ir kiekius parašyk gramais, litrais ir vienetais. Receptas: 250 g miltų, 2 kiaušiniai, 0,5 l pieno, 1 valgomasis šaukštas cukraus, žiupsnelis druskos.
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
      Mūsų pavyzdys – blynai keturiems žmonėms. „ChatGPT“ perskaičiuos per kelias sekundes.
    there: Ten spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), spauskite V, tada Enter.
    prompt: |
      Perskaičiuok šį receptą 10 žmonių. Dabar jis 4 žmonėms. Parodyk, iš kiek dauginai, ir kiekius parašyk gramais, litrais ir vienetais. Receptas: 250 g miltų, 2 kiaušiniai, 0,5 l pieno, 1 valgomasis šaukštas cukraus, žiupsnelis druskos.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Patikrinkite skaičiuotuvu
    kind: do
    away: true
    onPhone: true
    text: 'Atidarykite skaičiuotuvą ir paspauskite 250 × 2,5 = (1). Turi būti 625 (2) – tiek gramų miltų reikės dešimčiai. Ar DI parašė tą patį?'
    image:
      src: media/shared/materials/calc.svg
      alt: 'Telefono skaičiuotuvas. Viršuje – pilka surinkto skaičiavimo eilutė. 2 – po ja apibrėžtas atsakymas. 1 – apačioje dešinėje apibrėžtas lygybės klavišas.'
    tip: 'Skaičiuotuvo nerandate? Pradžios ekrane braukite žemyn („Android“ telefone – aukštyn) ir įrašykite „Skaičiuotuvas“. DI parašė kitą skaičių? Tame pačiame pokalbyje parašykite: „Patikrink – mano skaičiuotuvas rodo 625.“ Pasitikėkite skaičiuotuvu.'
  - title: Dabar – jūsų receptas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Susiraskite savo receptą. Trumpą receptą paprasčiausia perrašyti.
    there: Ten įklijuokite prašymą, parašykite receptą ir žmonių skaičių, tada paspauskite rodyklę.
    prompt: 'Perskaičiuok šį receptą kitam žmonių skaičiui. Parodyk, iš kiek dauginai, ir kiekius parašyk gramais, litrais ir vienetais. Receptas ir žmonių skaičius:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: 'Receptas svetainėje? Pirma įklijuokite prašymą. Tada svetainėje nukopijuokite receptą ir įklijuokite jį po prašymu. Kaip tai padaryti, rodo pamoka [„Nukopijuokite ir įklijuokite“](lesson:25-copy-paste). Kiekiai stiklinėmis? Paprašykite: „Stiklines paversk gramais.“'
  - title: Dabar – jūsų receptas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Susiraskite savo receptą. Trumpą receptą paprasčiausia perrašyti.
    there: Ten įklijuokite prašymą, parašykite receptą ir žmonių skaičių, tada paspauskite Enter.
    prompt: 'Perskaičiuok šį receptą kitam žmonių skaičiui. Parodyk, iš kiek dauginai, ir kiekius parašyk gramais, litrais ir vienetais. Receptas ir žmonių skaičius:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: 'Receptas svetainėje? Pirma įklijuokite prašymą. Tada svetainėje nukopijuokite receptą ir įklijuokite jį po prašymu. Kaip tai padaryti, rodo pamoka [„Nukopijuokite ir įklijuokite“](lesson:25-copy-paste). Kiekiai stiklinėmis? Paprašykite: „Stiklines paversk gramais.“'
---
Gaminant didesnį kiekį, kepimo ar virimo laikas gali pailgėti – žiūrėkite, ar jau iškepė. Prieskonius dėkite pamažu ir ragaukite.

DI gali suklysti, todėl bent vieną kiekį patikrinkite skaičiuotuvu. Kaip juo naudotis, rodo pamoka [„Skaičiuotuvas telefone – procentai ir padalinta sąskaita“](lesson:159-calculator).
