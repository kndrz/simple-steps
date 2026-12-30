---
# DI pamoka: DI parašo mandagų, bet aiškų priminimą klientui dėl nesumokėtos sąskaitos. Ne mokinio tekstas.
# Kodėl ši pamoka: meistrai ir mažos įmonės laukia pinigų ir nežino, kaip paprašyti nesupykdžius kliento; geras priminimas
# turi sąskaitos numerį, sumą ir terminą, be grasinimų. Pamokos 10 (atsakymas klientui) ir 246 (skelbimas) – greta,
# 255 (santrauka) – modelis. Pavyzdys sugalvotas: sąskaita Nr. 15 už vonios remontą (be vardų, adresų ir banko sąskaitų).
# 2026-12-28, perėjus pamoką kaip naujokui: 3 eilutė sako, ką parašyti (numerį, sumą, terminą), kad „sąskaitos
#   duomenys“ nebūtų suprasti kaip banko sąskaita; patarimas sako, kuo priminimą nukopijuoti (du lapeliai po atsakymu).
id: 270-payment-reminder
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokį priminimą DI parašys"
order: 539
group: work
reviewed: 2026-12-27
title: Klientas nesumokėjo? DI parašys mandagų priminimą
summary: Laukiate pinigų už darbą? DI parašys aiškų ir mandagų priminimą, kuris kliento nesupykdys.
minutes: 5
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-payment-reminder]
uses: [copy-paste, ask-ai]
skills: {ai-payment-reminder: Parašyti priminimą apie mokėjimą padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Paprašykite: „Parašyk mandagų, bet aiškų priminimą dėl nesumokėtos sąskaitos, be grasinimų.“ Pridėkite sąskaitos numerį, sumą ir terminą.'
  - Kliento vardą ir savo banko sąskaitos numerį įrašykite patys – DI jų nereikia.
  - Priminimą perskaitykite ir tik tada siųskite.
open: https://chatgpt.com
steps:
  - title: Koks priminimas veikia?
    kind: read
    text: Klientas jau dvi savaites nemoka už darbą. Kurį priminimą gavęs jis supras ir sumokės?
    compare:
      - text: '„Sąskaita Nr. 15, 450 eurų, apmokėti reikėjo iki kovo 10 d. Gal galėtumėte sumokėti šią savaitę?“'
        why: Aišku, už ką, kiek ir iki kada, o tonas mandagus.
        good: true
      - text: '„Kada pagaliau sumokėsite?!“'
        why: Piktas tonas klientą atstums, o greičiau mokėti neprivers.
        good: false
      - text: '„Primenu dėl sąskaitos.“'
        why: Klientas gali nežinoti, apie kurią sąskaitą kalbama ir kiek mokėti.
        good: false
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys priminimą pagal mūsų sugalvotą sąskaitą.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: Parašyk mandagų, bet aiškų priminimą klientui dėl nesumokėtos sąskaitos. Sąskaita Nr. 15 už vonios remontą, 450 eurų, apmokėti reikėjo iki kovo 10 dienos. Be grasinimų, iki 5 sakinių.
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
      „ChatGPT“ parašys priminimą pagal mūsų sugalvotą sąskaitą.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: Parašyk mandagų, bet aiškų priminimą klientui dėl nesumokėtos sąskaitos. Sąskaita Nr. 15 už vonios remontą, 450 eurų, apmokėti reikėjo iki kovo 10 dienos. Be grasinimų, iki 5 sakinių.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Patikrinkite ir pataisykite
    kind: do
    only: [android, iphone]
    text: |
      Patikrinkite numerį, sumą ir datą: Nr. 15, 450 eurų, kovo 10 diena. Norite švelniau ar trumpiau? Parašykite tai laukelyje (1) ir paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Per švelnu? Parašykite „Šiek tiek griežčiau, bet mandagiai“.
  - title: Patikrinkite ir pataisykite
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Patikrinkite numerį, sumą ir datą: Nr. 15, 450 eurų, kovo 10 diena. Norite švelniau ar trumpiau? Parašykite tai laukelyje (1) ir paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Per švelnu? Parašykite „Šiek tiek griežčiau, bet mandagiai“.
  - title: Dabar – jūsų klientas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Kliento vardo ir savo banko sąskaitos numerio DI nerašykite – juos įrašysite patys.
    there: Ten įklijuokite prašymą, pridėkite sąskaitos numerį, sumą ir terminą. Paspauskite rodyklę.
    prompt: 'Parašyk mandagų, bet aiškų priminimą klientui dėl nesumokėtos sąskaitos. Be grasinimų, iki 5 sakinių. Sąskaitos numeris, darbas, suma ir terminas:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Po atsakymu paspauskite du lapelius ir įklijuokite priminimą į žinutę ar laišką klientui. Ten įrašykite ir kliento vardą.
  - title: Dabar – jūsų klientas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Kliento vardo ir savo banko sąskaitos numerio DI nerašykite – juos įrašysite patys.
    there: Ten įklijuokite prašymą, pridėkite sąskaitos numerį, sumą ir terminą. Paspauskite Enter.
    prompt: 'Parašyk mandagų, bet aiškų priminimą klientui dėl nesumokėtos sąskaitos. Be grasinimų, iki 5 sakinių. Sąskaitos numeris, darbas, suma ir terminas:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Po atsakymu spustelėkite du lapelius ir įklijuokite priminimą į laišką klientui. Ten įrašykite ir kliento vardą.
---
Vis tiek nemoka? Paskambinkite – pokalbis kartais padeda greičiau nei laiškai. Kaip atsakyti į piktą ar neaiškią kliento žinutę, rodo [pamoka apie atsakymus klientams](lesson:10-client-reply).
