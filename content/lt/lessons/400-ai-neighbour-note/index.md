---
# Pamoka: raštelis kaimynams apie remontą, parašytas su DI (DI kuria). Ne mokinio tekstas.
# Kodėl ši pamoka: daugiabutyje gręžimas ir triukšmas lengviau pakeliami, kai ant laiptinės durų kabo raštelis, kada
#   vyks darbai ir kam skambinti. Tuščias lapas stabdo, o DI iš kelių faktų per minutę parašo mandagų tekstą.
#   Telefono numerio ir buto numerio DI nerašoma – juos įrašote patys. Šalia – 280 (tostas su DI), 07 (žinutė šeimai),
#   371 ir 388 (tas pats modelis), 13 (kiek galima tikėti DI).
# Faktai: išorinių faktų nėra. Šių prašymų „ChatGPT“ niekas nesiuntė – atsakymas gali būti kitoks nei 1 žingsnio
#   pavyzdys.
# Paveikslėliai: „ChatGPT“ piešiniai, bendri su kitomis pamokomis (media/shared/chatgpt/), su 280 pamokos alt.
# Faktai, tikrinti 2026-12-28: „ChatGPT“ be paskyros – 05 pamokos antraštė (klausta gyvai 2026-12-23, neprisijungus);
#   po atsakymu pirmas ženklas – „Kopijuoti atsakymą“ (du lapeliai) – 07 pamokos antraštė (perskaityta gyvai 2026-12-24).
# 2026-12-28, perėjus pamoką iš eilės: 1 žingsnis nebekartoja pavyzdžio užrašo; patarimai sako, kuo nukopijuoti
#   raštelį; pasitikrinimo paaiškinimai nebeprasideda verdiktu.
id: 400-ai-neighbour-note
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokį raštelį DI parašo"
order: 669
group: life
reviewed: 2026-12-28
title: Ruošiatės remontui? DI parašys raštelį kaimynams
summary: Parašykite DI, kokie darbai ir kada jie vyks. Jis parašys mandagų raštelį, kurį pakabinsite laiptinėje. Telefono numerį įrašykite patys.
minutes: 3
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-neighbour-note]
uses: [copy-paste, ask-ai]
skills: {ai-neighbour-note: Parašyti raštelį kaimynams padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Parašyk trumpą mandagų raštelį kaimynams.“'
  - Pridėkite, kokie bus darbai, kada jie vyks ir kada bus triukšmingiausia.
  - Perskaitykite raštelį ir įrašykite savo telefono numerį patys.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: keičiamos grindys'
    kind: read
    text: Jūsų telefono numerio DI nežino, todėl paliko jam vietą. Numerį įrašykite patys.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: 'Parašyk trumpą mandagų raštelį kaimynams. Bute keisime grindis. Darbai vyks kitą savaitę, nuo pirmadienio iki penktadienio, nuo 9 iki 18 valandos. Triukšmingiausia bus antradienį.'
        - ai: |
            **Mieli kaimynai,**

            kitą savaitę, nuo pirmadienio iki penktadienio, mūsų bute bus keičiamos grindys. Darbai vyks nuo 9 iki 18 valandos. Triukšmingiausia bus antradienį.

            Atsiprašome už nepatogumus ir dėkojame už kantrybę. Kilus klausimų, skambinkite: [telefono numeris].
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys raštelį mūsų sugalvotam remontui. Pažiūrėkite, ką gausite.
    there: Ten palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Tada paspauskite rodyklę.
    prompt: 'Parašyk trumpą mandagų raštelį kaimynams. Bute keisime grindis. Darbai vyks kitą savaitę, nuo pirmadienio iki penktadienio, nuo 9 iki 18 valandos. Triukšmingiausia bus antradienį.'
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
      „ChatGPT“ parašys raštelį mūsų sugalvotam remontui. Pažiūrėkite, ką gausite.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Parašyk trumpą mandagų raštelį kaimynams. Bute keisime grindis. Darbai vyks kitą savaitę, nuo pirmadienio iki penktadienio, nuo 9 iki 18 valandos. Triukšmingiausia bus antradienį.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Paprašykite pataisyti
    kind: do
    only: [android, iphone]
    text: |
      Raštelis per ilgas? Laukelyje (1) parašykite: „Sutrumpink iki trijų sakinių.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: Po atsakymu paspauskite du lapelius – raštelį galėsite įklijuoti ir namo pokalbių grupėje.
  - title: Paprašykite pataisyti
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Raštelis per ilgas? Laukelyje (1) parašykite: „Sutrumpink iki trijų sakinių.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: Po atsakymu paspauskite du lapelius, įklijuokite raštelį į dokumentą ir atsispausdinkite stambiu šriftu.
  - title: Dabar – jūsų raštelis
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite, kokie bus darbai, kada jie vyks ir kada bus triukšmingiausia.
    there: Ten įklijuokite prašymą, po juo parašykite apie darbus ir paspauskite rodyklę.
    prompt: 'Parašyk trumpą mandagų raštelį kaimynams. Kokie bus darbai, kada jie vyks ir kada bus triukšmingiausia:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Patikrinkite dienas ir valandas. Telefono numerį įrašykite patys.
  - title: Dabar – jūsų raštelis
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite, kokie bus darbai, kada jie vyks ir kada bus triukšmingiausia.
    there: Ten įklijuokite prašymą, po juo parašykite apie darbus ir paspauskite Enter.
    prompt: 'Parašyk trumpą mandagų raštelį kaimynams. Kokie bus darbai, kada jie vyks ir kada bus triukšmingiausia:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Patikrinkite dienas ir valandas. Telefono numerį įrašykite patys.
---
Raštelį pakabinkite kelias dienas prieš darbus, kad kaimynai spėtų pasiruošti.

DI padės ir pakviesti kaimynus į namo susirinkimą ar paprašyti nestatyti automobilio prie vartų. Kada DI galima tikėti, rodo pamoka [„Kiek galima tikėti DI“](lesson:13-what-is-ai).
