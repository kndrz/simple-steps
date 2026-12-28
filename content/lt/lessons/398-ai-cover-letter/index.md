---
# Pamoka: motyvacinis laiškas darbdaviui, parašytas su DI (DI kuria). Ne mokinio tekstas.
# Kodėl ši pamoka: darbo skelbimuose dažnai prašoma motyvacinio laiško, o tuščias lapas sustabdo net patyrusį
#   darbuotoją. Iš kelių faktų DI per minutę parašo juodraštį. DI mėgsta pagražinti ir pridėti, ko nebuvo, todėl
#   pamoka moko perskaityti kiekvieną sakinį ir ištrinti netiesą. Vardo, telefono ir adreso DI nerašoma.
#   Šalia – 145 (gyvenimo aprašymas su DI), 244 (pokalbis dėl darbo), 275 (didesnis atlyginimas), 371 ir 388 (tas pats
#   modelis), 13 (kiek galima tikėti DI).
# Faktai: išorinių faktų nėra. Šių prašymų „ChatGPT“ niekas nesiuntė – atsakymas gali būti kitoks nei 1 žingsnio
#   pavyzdys.
# Paveikslėliai: „ChatGPT“ piešiniai, bendri su kitomis pamokomis (media/shared/chatgpt/), su 280 pamokos alt.
id: 398-ai-cover-letter
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokį laišką DI parašo"
order: 667
group: work
reviewed: 2026-12-28
title: Skelbime prašoma motyvacinio laiško? DI parašys juodraštį
summary: Parašykite DI, į kokį darbą kandidatuojate ir ką mokate. Jis parašys trumpą laišką. Perskaitykite jį ir ištrinkite, kas netiesa.
minutes: 4
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-cover-letter]
uses: [copy-paste, ask-ai]
skills: {ai-cover-letter: Parašyti motyvacinį laišką padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Parašyk trumpą motyvacinį laišką. Nieko nepridėk.“'
  - Pridėkite, į kokį darbą kandidatuojate, ką dirbote ir ką mokate. Vardo ir telefono nerašykite.
  - Perskaitykite laišką ir ištrinkite, kas netiesa. Vardą ir telefoną įrašykite patys.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: laiškas sandėlio pamainos vadovo darbui'
    kind: read
    text: Šį pokalbį sugalvojome mes – DI gali atsakyti kitaip. Paryškinto sakinio prašyme nebuvo, DI jį pridėjo pats. Tokį sakinį ištrinkite.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: 'Parašyk trumpą motyvacinį laišką. Nieko nepridėk. Darbas: sandėlio pamainos vadovas. Aštuonerius metus dirbu sandėlyje krovėju. Turiu krautuvo pažymėjimą, naudojuosi skeneriu ir apskaitos programa.'
        - ai: |
            Laba diena,

            norėčiau dirbti sandėlio pamainos vadovu. Aštuonerius metus dirbu sandėlyje, todėl gerai žinau, kaip jis veikia.

            Turiu krautuvo pažymėjimą, naudojuosi skeneriu ir apskaitos programa. **Esu vadovavęs dešimties žmonių komandai.**

            Norėčiau prisiimti daugiau atsakomybės ir padėti komandai dirbti sklandžiai.

            Pagarbiai
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys laišką mūsų sugalvotam darbuotojui. Pažiūrėkite, ar nieko nepridėjo.
    there: Ten palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Tada paspauskite rodyklę.
    prompt: 'Parašyk trumpą motyvacinį laišką, ne ilgesnį nei 150 žodžių. Nieko nepridėk. Darbas: sandėlio pamainos vadovas. Aštuonerius metus dirbu sandėlyje krovėju. Turiu krautuvo pažymėjimą, naudojuosi skeneriu ir apskaitos programa.'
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
      „ChatGPT“ parašys laišką mūsų sugalvotam darbuotojui. Pažiūrėkite, ar nieko nepridėjo.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Parašyk trumpą motyvacinį laišką, ne ilgesnį nei 150 žodžių. Nieko nepridėk. Darbas: sandėlio pamainos vadovas. Aštuonerius metus dirbu sandėlyje krovėju. Turiu krautuvo pažymėjimą, naudojuosi skeneriu ir apskaitos programa.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Paprašykite pataisyti
    kind: do
    only: [android, iphone]
    text: |
      Laiškas per ilgas ar jame per daug pagyrų? Laukelyje (1) parašykite: „Trumpiau ir paprasčiau, be pagyrų.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: Norite laišką išsaugoti? Po atsakymu spauskite du lapelius ir įklijuokite jį į telefono užrašus.
  - title: Paprašykite pataisyti
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Laiškas per ilgas ar jame per daug pagyrų? Laukelyje (1) parašykite: „Trumpiau ir paprasčiau, be pagyrų.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: Po atsakymu spauskite du lapelius, įklijuokite laišką į el. laišką ar dokumentą ir ten jį pataisykite.
  - title: Dabar – jūsų laiškas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite, į kokį darbą kandidatuojate ir ką mokate. Vardo ir telefono nerašykite.
    there: Ten įklijuokite prašymą, po juo parašykite apie save ir paspauskite rodyklę.
    prompt: 'Parašyk trumpą motyvacinį laišką, ne ilgesnį nei 150 žodžių. Nieko nepridėk. Darbas, mano patirtis ir ką moku:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Perskaitykite kiekvieną sakinį. Ko nedarėte, ištrinkite. Prieš siųsdami įrašykite vardą ir telefoną.
  - title: Dabar – jūsų laiškas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite, į kokį darbą kandidatuojate ir ką mokate. Vardo ir telefono nerašykite.
    there: Ten įklijuokite prašymą, po juo parašykite apie save ir paspauskite Enter.
    prompt: 'Parašyk trumpą motyvacinį laišką, ne ilgesnį nei 150 žodžių. Nieko nepridėk. Darbas, mano patirtis ir ką moku:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Perskaitykite kiekvieną sakinį. Ko nedarėte, ištrinkite. Prieš siųsdami įrašykite vardą ir telefoną.
---
Kiekvienam skelbimui laišką pritaikykite: po prašymu įklijuokite skelbimo reikalavimus ir paprašykite DI juos paminėti.

Gyvenimo aprašymą padės parašyti pamoka [„Gyvenimo aprašymas – padės DI“](lesson:145-cv-with-ai). Kaip pasiruošti pokalbiui, rodo pamoka [„Repetuokite darbo pokalbį su DI“](lesson:244-ai-interview).
