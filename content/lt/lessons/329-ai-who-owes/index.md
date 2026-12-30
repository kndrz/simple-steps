---
# DI pamoka: po kelionės ar bendrų pirkinių – kas kam kiek turi pervesti. DI paskaičiuoja, žmogus patikrina
#   skaičiuotuvu. Ne mokinio tekstas.
# Kodėl ši pamoka: kai moka keli žmonės, sunku suskaičiuoti, kas kam kiek skolingas. DI tai padaro per kelias
#   sekundes, bet gali suklysti, o skaičiuotuvas klaidą pagauna. 159 pamoka dalija sąskaitą, kai moka vienas.
# Faktai (skaityta 2026-12-27):
# - Pavyzdys: 240 + 120 + 80 + 0 = 440; 440 : 4 = 110. Jonas: 240 − 110 = +130; Rūta: 120 − 110 = +10;
#   Tomas: 80 − 110 = −30; Eglė: −110. Trys pervedimai, pvz., Eglė Jonui 110, Tomas Jonui 20 ir Rūtai 10
#   (DI gali pasiūlyti ir kitus tris, pvz., Eglė Jonui 100 ir Rūtai 10, Tomas Jonui 30 – irgi teisinga).
#   Skaičiuotuve: 240 + 120 + 80 = 440, tada ÷ 4 = 110 (po „=“ skaičiuotuvas tęsia nuo rezultato).
# - „ChatGPT“ be paskyros, mygtukas „Atidaryti“, laukai there ir prompt – kaip 261 pamokoje.
# - DI klysta: „Sometimes, it might sound confident—even when it's wrong“ (OpenAI pagalba 8313428, kaip 261 pamokoje).
# - Valiuta nerašoma: žingsnių tekste – tik skaičiai (docs/LESSONS.md#country-facts).
# 1 žingsnio atsakymai – mūsų sugalvoti, ne DI; žingsnis tai pasako.
# Paveikslėliai: „ChatGPT“ piešiniai – iš 203 pamokos (media/shared/chatgpt/); skaičiuotuvas – 261 pamokos
#   (media/shared/materials/calc.svg).
# Faktai patikrinti 2026-12-28: „ChatGPT“ be paskyros – „OpenAI“ pagalba, „The ChatGPT home page“ (straipsnis
#   9125172): veikia Europoje, bet „some users may be asked to log in or sign up before sending a message“, todėl
#   „Paskyros dažniausiai nereikia“ ir patarimas „Prašoma prisijungti?“ lieka.
# 2026-12-28, pradedančiojo perėjimas: skaičiuotuvo žingsnis pasako jį atidaryti, o patarimas – kaip jį rasti
#   (159 pamokos žodžiais): mokinys tos pamokos gali būti dar nedaręs.
id: 329-ai-who-owes
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokius pervedimus DI pasiūlys"
order: 598
group: ai
reviewed: 2026-12-27
title: Kas kam kiek skolingas? Apskaičiuos DI
summary: Kelionėje mokėjo keli žmonės? DI apskaičiuos, kas kam kiek turi pervesti. Skaičiuotuvu patikrinsite, ar jis nesuklydo.
minutes: 4
recipe: how-to
level: confident
ai-stage: check
teaches: [ai-split-costs]
uses: [ask-ai, calculator]
skills: {ai-split-costs: Padalyti bendras išlaidas padedant DI ir patikrinti skaičiavimą}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite, kas kiek sumokėjo, ir paprašykite: „Parašyk, kas kam kiek turi pervesti, kad visi sumokėtų po lygiai.“'
  - Skaičiuotuvu patikrinkite, kiek tenka kiekvienam.
  - Pinigus perveskite tik patikrinę.
open: https://chatgpt.com
steps:
  - title: Kuris atsakymas naudingesnis?
    kind: read
    text: 'Keturi draugai važiavo prie ežero. Jonas sumokėjo 240 už nakvynę, Rūta – 120 už maistą, Tomas – 80 už kurą, o Eglė – nieko. Štai du mūsų sugalvoti atsakymai.'
    compare:
      - text: Iš viso 440, kiekvienam po 110. Eglė perveda Jonui 110, Tomas – Jonui 20 ir Rūtai 10.
        why: Aišku, kas kam kiek perveda, ir viską patikrinsite per minutę.
        good: true
      - text: Eglė skolinga 110, Tomas – 30.
        why: Neaišku, kam pervesti – Jonui ar Rūtai – ir kiek kuriam.
        good: false
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Mūsų pavyzdys – kelionė prie ežero. „ChatGPT“ apskaičiuos per kelias sekundes.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: |
      Padėk pasidalyti išlaidas po lygiai. Keturiese važiavome prie ežero. Jonas sumokėjo 240 už nakvynę, Rūta – 120 už maistą, Tomas – 80 už kurą, Eglė – nieko. Apskaičiuok, kiek tenka kiekvienam, ir parašyk, kas kam kiek turi pervesti, kad pervedimų būtų kuo mažiau. Parodyk kiekvieną skaičiavimo žingsnį.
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
      Mūsų pavyzdys – kelionė prie ežero. „ChatGPT“ apskaičiuos per kelias sekundes.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: |
      Padėk pasidalyti išlaidas po lygiai. Keturiese važiavome prie ežero. Jonas sumokėjo 240 už nakvynę, Rūta – 120 už maistą, Tomas – 80 už kurą, Eglė – nieko. Apskaičiuok, kiek tenka kiekvienam, ir parašyk, kas kam kiek turi pervesti, kad pervedimų būtų kuo mažiau. Parodyk kiekvieną skaičiavimo žingsnį.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Patikrinkite skaičiuotuvu
    kind: do
    away: true
    onPhone: true
    text: 'Atidarykite skaičiuotuvą. Paspauskite 240 + 120 + 80 ir lygybės ženklą – gausite 440, tiek išleidote kartu. Tada paspauskite ÷ 4 = (1). Turi būti 110 (2) – tiek tenka kiekvienam. Ar DI parašė tą patį?'
    image:
      src: media/shared/materials/calc.svg
      alt: 'Telefono skaičiuotuvas. Viršuje – pilka surinkto skaičiavimo eilutė. 2 – po ja apibrėžtas atsakymas. 1 – apačioje dešinėje apibrėžtas lygybės klavišas.'
    tip: 'Skaičiuotuvo nerandate? Pradžios ekrane perbraukite žemyn („Android“ telefone – aukštyn) ir įrašykite „Skaičiuotuvas“. Patikrinkite ir pervedimus: kas sumokėjo daugiau nei 110, tas atgauna skirtumą. Jonui grąžinama 240 − 110 = 130.'
  - title: Dabar – jūsų išlaidos
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Prisiminkite, kas kiek sumokėjo: už kelionę, dovaną ar bendrą vakarienę.
    there: Ten įklijuokite prašymą, po juo parašykite, kas kiek sumokėjo, ir paspauskite rodyklę.
    prompt: 'Padėk pasidalyti išlaidas po lygiai. Apskaičiuok, kiek tenka kiekvienam, ir parašyk, kas kam kiek turi pervesti, kad pervedimų būtų kuo mažiau. Parodyk kiekvieną skaičiavimo žingsnį. Kas kiek sumokėjo:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Kas nors pirko ką nors tik sau? Parašykite ir tai – DI tą sumą paliks jam vienam.
  - title: Dabar – jūsų išlaidos
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Prisiminkite, kas kiek sumokėjo: už kelionę, dovaną ar bendrą vakarienę.
    there: Ten įklijuokite prašymą, po juo parašykite, kas kiek sumokėjo, ir paspauskite Enter.
    prompt: 'Padėk pasidalyti išlaidas po lygiai. Apskaičiuok, kiek tenka kiekvienam, ir parašyk, kas kam kiek turi pervesti, kad pervedimų būtų kuo mažiau. Parodyk kiekvieną skaičiavimo žingsnį. Kas kiek sumokėjo:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Kas nors pirko ką nors tik sau? Parašykite ir tai – DI tą sumą paliks jam vienam.
---
Taip pat galite paklausti apie bendrą nuomą, dovaną ar pirkinius. Užtenka vardų ir sumų – sąskaitų numerių DI nereikia. DI gali suklysti, todėl prieš pervesdami pinigus skaičius patikrinkite skaičiuotuvu.
