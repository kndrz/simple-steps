---
# Darbo pamoka: kiek pirkti plytelių – DI paskaičiuoja, žmogus patikrina skaičiuotuvu. Ne mokinio tekstas.
# Kodėl ši pamoka: tvarkant vonią, tvorą ar kambarį kyla klausimas, kiek medžiagų pirkti. DI išmatavimus paverčia
#   dėžėmis ar litrais per kelias sekundes, bet gali suklysti. Skaičiuotuvas klaidą pagauna (159 pamoka).
#   DI etapas „check“ – iki šiol tik 3 pamokos.
# Faktai (skaityta 2026-12-27):
# - „Tile Mountain“, „How Many Tiles Do I Need?“: plotas = ilgis × plotis; pjovimui ir dužimui pridėti 10–15 %
#   (10 % klojant tiesiai, 15 % – įstrižai ar eglute); dėžes skaičiuoti dalijant iš dėžės ploto ir visada
#   apvalinti į didesnę pusę (https://www.tilemountain.co.uk/blog/how-many-tiles-do-i-need/).
# - Pavyzdys: 2,4 × 1,8 = 4,32 m²; × 1,1 = 4,752 m²; 4,752 : 1,44 = 3,3 → 4 dėžės.
#   Skaičiuotuve: 2,4 × 1,8 × 1,1 ÷ 1,44 = 3,3.
# - Dažai: ant skardinės parašyta, kiek m² nudažo litras; dažant du kartus plotas dvigubinamas
#   (3 klausimas: 30 m² × 2 = 60 m², 60 : 10 = 6 l).
# - „ChatGPT“ be paskyros, mygtukas „Atidaryti“, laukai there ir prompt – kaip 203 pamokoje.
# - DI klysta: „Sometimes, it might sound confident—even when it's wrong“
#   (https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth).
# - 2026-12-28, perėjus pamoką kaip naujokui: 4 žingsnis pasako atidaryti telefono skaičiuotuvą; „jūsų išmatavimų“
#   žingsnis matomai prašo atsakymą patikrinti, o patarime – ką spausti skaičiuotuve. Mokinio tekste – „apskaičiuoti“
#   (įgūdžio pavadinimas eilutėje skills: paliktas). „Tile Mountain“ puslapis tą dieną perskaitytas dar kartą: 10 %
#   klojant tiesiai, 15 % – įstrižai ar eglute, dėžes apvalinti į didesnę pusę.
# 1 žingsnio atsakymai – mūsų sugalvoti, ne DI; žingsnis tai pasako.
# Paveikslėliai: „ChatGPT“ piešiniai – iš 203 pamokos (media/shared/chatgpt/); skaičiuotuvas – naujas,
#   pagal 159 pamokos skaičiuotuvą (media/shared/materials/calc.svg).
id: 261-ai-materials
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, ar DI parodys kiekvieną žingsnį ir suapvalins iki 4 dėžių"
order: 530
group: work
reviewed: 2026-12-27
title: Kiek pirkti plytelių? DI apskaičiuos, o jūs patikrinsite
summary: DI išmatavimus paverčia dėžėmis su atsarga pjovimui. Skaičiuotuvu patikrinate, ar jis nesuklydo.
minutes: 4
recipe: how-to
level: confident
ai-stage: check
teaches: [ai-materials]
uses: [ask-ai, calculator]
skills: {ai-materials: Apskaičiuoti medžiagas padedant DI ir patikrinti skaičiavimą}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite išmatavimus metrais ir paprašykite: „Pridėk 10 % atsargą pjovimui. Parodyk kiekvieną skaičiavimo žingsnį ir dėžes suapvalink į didesnę pusę.“'
  - Kiekvieną žingsnį patikrinkite skaičiuotuvu.
  - Dėžių imkite daugiau, ne mažiau. Pritrūkus teks važiuoti antrą kartą.
open: https://chatgpt.com
steps:
  - title: Kuris atsakymas naudingesnis?
    kind: read
    text: 'Paprašykite DI parodyti, kaip jis skaičiavo, tada klaidą pastebėsite patys. Štai du mūsų sugalvoti atsakymai apie tas pačias grindis.'
    compare:
      - text: Plotas 4,32 m², su atsarga – 4,75 m². 4,75 padalijus iš 1,44, gaunama 3,3, todėl pirkite 4 dėžes.
        why: Matyti kiekvienas žingsnis – skaičiuotuvu patikrinsite per minutę.
        good: true
      - text: Jums reikės 3 dėžių.
        why: Neaišku, kaip skaičiuota. Be to, 3,3 dėžės reikia apvalinti iki 4 – trijų neužteks.
        good: false
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Mūsų pavyzdys – vonios grindys. „ChatGPT“ apskaičiuos per kelias sekundes.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: |
      Padėk apskaičiuoti, kiek pirkti plytelių. Vonios grindys – 2,4 m ilgio ir 1,8 m pločio. Vienoje dėžėje – 1,44 m² plytelių. Pridėk 10 % atsargą pjovimui. Parodyk kiekvieną skaičiavimo žingsnį ir dėžes suapvalink į didesnę pusę.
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
      Mūsų pavyzdys – vonios grindys. „ChatGPT“ apskaičiuos per kelias sekundes.
    there: Ten spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: |
      Padėk apskaičiuoti, kiek pirkti plytelių. Vonios grindys – 2,4 m ilgio ir 1,8 m pločio. Vienoje dėžėje – 1,44 m² plytelių. Pridėk 10 % atsargą pjovimui. Parodyk kiekvieną skaičiavimo žingsnį ir dėžes suapvalink į didesnę pusę.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Patikrinkite skaičiuotuvu
    kind: do
    away: true
    onPhone: true
    text: 'Atidarykite telefono skaičiuotuvą ir paspauskite 2,4 × 1,8 × 1,1 ÷ 1,44 = (1). Daugindami iš 1,1, pridedate 10 % atsargą. Turi būti 3,3 (2), vadinasi, reikia 4 dėžių. Ar DI parašė tą patį?'
    image:
      src: media/shared/materials/calc.svg
      alt: 'Telefono skaičiuotuvas. Viršuje – pilka surinkto skaičiavimo eilutė. 2 – po ja apibrėžtas atsakymas. 1 – apačioje dešinėje apibrėžtas lygybės klavišas.'
    tip: DI parašė kitą skaičių? Tame pačiame pokalbyje parašykite „Patikrink – mano skaičiuotuvas rodo 3,3“ ir pasitikėkite skaičiuotuvu.
  - title: Dabar – jūsų išmatavimai
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Išmatuokite grindis metrais. Kiek m² dėžėje, parašyta ant jos. Atsakymą patikrinkite skaičiuotuvu.
    there: Ten įklijuokite prašymą, po juo parašykite savo išmatavimus ir paspauskite rodyklę.
    prompt: 'Padėk apskaičiuoti, kiek pirkti plytelių. Pridėk 10 % atsargą pjovimui. Parodyk kiekvieną skaičiavimo žingsnį ir dėžes suapvalink į didesnę pusę. Mano išmatavimai:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: 'Skaičiuotuve paspauskite: ilgis × plotis × 1,1 ÷ dėžės m². Klosite įstrižai ar eglute? Parašykite ir tai – atsargos reikės daugiau, apie 15 %.'
  - title: Dabar – jūsų išmatavimai
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Išmatuokite grindis metrais. Kiek m² dėžėje, parašyta ant jos. Atsakymą patikrinkite skaičiuotuvu.
    there: Ten įklijuokite prašymą, po juo parašykite savo išmatavimus ir paspauskite Enter.
    prompt: 'Padėk apskaičiuoti, kiek pirkti plytelių. Pridėk 10 % atsargą pjovimui. Parodyk kiekvieną skaičiavimo žingsnį ir dėžes suapvalink į didesnę pusę. Mano išmatavimai:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: 'Skaičiuotuve paspauskite: ilgis × plotis × 1,1 ÷ dėžės m². Klosite įstrižai ar eglute? Parašykite ir tai – atsargos reikės daugiau, apie 15 %.'
---
Taip pat galite paklausti apie dažus, laminatą ar trinkeles. Parašykite, kiek kvadratinių metrų nudažo litras dažų ar padengia viena pakuotė – tai parašyta ant pakuotės. DI gali suklysti, todėl skaičius patikrinkite skaičiuotuvu, o abejodami paklauskite ir pardavėjo.
