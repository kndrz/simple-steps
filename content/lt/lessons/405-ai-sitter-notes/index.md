---
# Pamoka: atmintinė kaimynui, kuris prižiūrės augintinį ar namus, parašyta su DI (DI kuria). Ne mokinio tekstas.
# Kodėl ši pamoka: išvykstant kaimynas ar draugas pašeria katę, palaisto gėles, ištraukia paštą, o daug smulkmenų
#   pasimiršta. Iš kelių eilučių DI per minutę sudeda aiškią atmintinę. Durų ar signalizacijos kodo ir rakto vietos DI
#   nerašoma – juos pasakote patys. Pavyzdyje DI prideda tai, ko niekas neprašė, todėl pamoka moko tokias eilutes
#   ištrinti. Šalia – 400 (raštelis kaimynams), 371 ir 398 (tas pats modelis), 13 (kiek galima tikėti DI).
# Faktai: išorinių faktų nėra. Šių prašymų „ChatGPT“ niekas nesiuntė – atsakymas gali būti kitoks nei 1 žingsnio
#   pavyzdys.
# Paveikslėliai: „ChatGPT“ piešiniai, bendri su kitomis pamokomis (media/shared/chatgpt/), su 280 pamokos alt.
id: 405-ai-sitter-notes
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokią atmintinę DI parašo"
order: 674
group: life
reviewed: 2026-12-28
title: Kaimynas pašers katę ir palaistys gėles? DI parašys atmintinę
summary: Parašykite DI, ką ir kada reikia daryti, kol jūsų nebus. Jis sudės viską į aiškią atmintinę. Durų kodą pasakykite patys.
minutes: 3
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-sitter-notes]
uses: [copy-paste, ask-ai]
skills: {ai-sitter-notes: Parašyti namų prižiūrėtojui atmintinę padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Parašyk aiškią atmintinę žmogui, kuris prižiūrės mano namus.“'
  - Pridėkite, ką ir kada reikia daryti, pavyzdžiui, kada šerti katę ar laistyti gėles.
  - Durų kodo DI nerašykite – pasakykite jį patys.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: katė ir gėlės'
    kind: read
    text: Šį pokalbį sugalvojome mes – DI gali atsakyti kitaip. Pasivaikščiojimų niekas neprašė – DI juos pridėjo pats. Tokias eilutes ištrinkite.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: 'Parašyk aiškią atmintinę kaimynei. Savaitę ji šers mano katę ir laistys gėles. Katė ėda ryte ir vakare, po pusę puodelio sauso ėdalo. Vandenį keisti kasdien. Gėles laistyti šeštadienį.'
        - ai: |
            **Katė**
            - Ryte ir vakare – po pusę puodelio sauso ėdalo.
            - Vandenį keiskite kasdien.
            - **Kasdien išleiskite katę pasivaikščioti.**

            **Gėlės**
            - Palaistykite šeštadienį.

            Kilus klausimų, skambinkite: [telefono numeris].
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys atmintinę mūsų sugalvotai kaimynei. Pažiūrėkite, kas išeis.
    there: Ten palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Tada paspauskite rodyklę.
    prompt: 'Parašyk aiškią atmintinę kaimynei. Savaitę ji šers mano katę ir laistys gėles. Katė ėda ryte ir vakare, po pusę puodelio sauso ėdalo. Vandenį keisti kasdien. Gėles laistyti šeštadienį.'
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
      „ChatGPT“ parašys atmintinę mūsų sugalvotai kaimynei. Pažiūrėkite, kas išeis.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Parašyk aiškią atmintinę kaimynei. Savaitę ji šers mano katę ir laistys gėles. Katė ėda ryte ir vakare, po pusę puodelio sauso ėdalo. Vandenį keisti kasdien. Gėles laistyti šeštadienį.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Paprašykite papildyti
    kind: do
    only: [android, iphone]
    text: |
      Ką nors pamiršote? Laukelyje (1) parašykite: „Pridėk: trečiadienį išnešti šiukšles.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: DI prisimena pokalbį, todėl visos atmintinės kartoti nereikia.
  - title: Paprašykite papildyti
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Ką nors pamiršote? Laukelyje (1) parašykite: „Pridėk: trečiadienį išnešti šiukšles.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: DI prisimena pokalbį, todėl visos atmintinės kartoti nereikia.
  - title: Dabar – jūsų atmintinė
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Durų kodo DI nerašykite – kaimynui jį pasakysite patys.
    there: Ten įklijuokite prašymą, po juo parašykite, ką reikia daryti, ir paspauskite rodyklę.
    prompt: 'Parašyk aiškią atmintinę žmogui, kuris prižiūrės mano namus, kol manęs nebus. Ką ir kada reikia daryti:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Patikrinkite laikus ir kiekius. Po atsakymu paspauskite du lapelius ir įklijuokite atmintinę žinutėje kaimynui.
  - title: Dabar – jūsų atmintinė
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Durų kodo DI nerašykite – kaimynui jį pasakysite patys.
    there: Ten įklijuokite prašymą, po juo parašykite, ką reikia daryti, ir paspauskite Enter.
    prompt: 'Parašyk aiškią atmintinę žmogui, kuris prižiūrės mano namus, kol manęs nebus. Ką ir kada reikia daryti:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Patikrinkite laikus ir kiekius. Po atsakymu spustelėkite du lapelius, įklijuokite atmintinę į dokumentą ir atsispausdinkite.
---
Atmintinę palikite matomoje vietoje, pavyzdžiui, ant šaldytuvo, o jos kopiją nusiųskite žinute.

Kada DI galima tikėti, rodo pamoka [„Kiek galima tikėti DI“](lesson:13-what-is-ai).
