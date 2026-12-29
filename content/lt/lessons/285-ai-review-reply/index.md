---
# DI pamoka (darbas): DI padeda ramiai atsakyti į blogą atsiliepimą internete. Ne mokinio tekstas.
# Kodėl ši pamoka: meistras ar maža parduotuvė gauna piktą atsiliepimą „Google“ ar „Facebook“ ir atsako piktai
# arba visai neatsako; atsakymą skaito ir būsimi klientai. Sudaryta kaip 270 pamoka, su tais pačiais „ChatGPT“
# piešiniais (media/shared/chatgpt/).
# Patarimai bendri, be vienos svetainės taisyklių: atsakymas viešas, todėl jame nėra kliento vardo, adreso ar kainų;
# ginčas viešai atbaido kitus; ramus atsakymas siūlo susisiekti. Pavyzdys sugalvotas.
# 2026-12-28, perėjus pamoką kaip naujokui: „jūsų atsiliepimo“ žingsnyje atsiliepimas parašomas savais žodžiais, nes
# mygtukas „1. Kopijuoti“ iškarpinėje pakeičia anksčiau nukopijuotą atsiliepimą; ilgo atsiliepimo kelias – patarime.
# Eilutė „Kliento vardo nerašykite“ perkelta iš patarimo į matomą tekstą.
id: 285-ai-review-reply
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokį atsakymą DI parašys"
order: 554
group: work
reviewed: 2026-12-27
title: Gavote blogą atsiliepimą? DI padės atsakyti ramiai
summary: Klientas internete parašė piktą atsiliepimą? DI padės parašyti trumpą ir ramų atsakymą, kurį skaitys ir būsimi klientai.
minutes: 5
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-review-reply]
uses: [copy-paste, ask-ai]
skills: {ai-review-reply: Atsakyti į blogą atsiliepimą padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Įklijuokite atsiliepimą, parašykite, kas nutiko iš tikrųjų, ir paprašykite: „Parašyk trumpą, ramų viešą atsakymą.“'
  - Kliento vardo, adreso ir kainų DI nereikia – jų nerašykite.
  - Atsakymą perskaitykite – jame neturi būti ginčo, tik atsiprašymas, jei yra už ką, ir pasiūlymas susisiekti.
open: https://chatgpt.com
steps:
  - title: Kuris atsakymas padės?
    kind: read
    text: |
      Klientas parašė: „Meistras vėlavo dvi valandas, daugiau nekviesiu.“ Atsakymą matys ir būsimi klientai.
    compare:
      - text: „Patys kalti – nebuvote namie.“
        why: Viešą ginčą skaito ir kiti – ir pasirenka kitą meistrą.
        good: false
      - text: Nieko neatsakyti
        why: Kiti mato tik skundą ir nežino, ką apie tai manote jūs.
        good: false
      - text: „Atsiprašau už vėlavimą. Paskambinkite – susitarsime.“
        why: Trumpa, ramu ir aišku, kad problemas sprendžiate.
        good: true
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys ramų atsakymą į sugalvotą atsiliepimą.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: 'Esu santechnikas. Klientas parašė atsiliepimą: „Vėlavo dvi valandas ir net nepaskambino. Daugiau nekviesiu.“ Tikrai vėlavau, nes užtruko ankstesnis darbas. Parašyk trumpą, ramų viešą atsakymą: atsiprašyk, ilgai nesiteisink ir pasiūlyk paskambinti. Iki 4 sakinių.'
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
      „ChatGPT“ parašys ramų atsakymą į sugalvotą atsiliepimą.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Esu santechnikas. Klientas parašė atsiliepimą: „Vėlavo dvi valandas ir net nepaskambino. Daugiau nekviesiu.“ Tikrai vėlavau, nes užtruko ankstesnis darbas. Parašyk trumpą, ramų viešą atsakymą: atsiprašyk, ilgai nesiteisink ir pasiūlyk paskambinti. Iki 4 sakinių.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Patikrinkite ir pataisykite
    kind: do
    only: [android, iphone]
    text: |
      Skamba per oficialiai? Laukelyje (1) parašykite, pavyzdžiui: „Paprasčiau, savais žodžiais.“ Paspauskite rodyklę (2) – DI atsakymą perrašys.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Atsakymą skaitys visi, todėl jame neturi būti kliento vardo, adreso ar darbo kainos.
  - title: Patikrinkite ir pataisykite
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Skamba per oficialiai? Laukelyje (1) parašykite, pavyzdžiui: „Paprasčiau, savais žodžiais.“ Paspauskite rodyklę (2) – DI atsakymą perrašys.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Atsakymą skaitys visi, todėl jame neturi būti kliento vardo, adreso ar darbo kainos.
  - title: Dabar – jūsų atsiliepimas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Po prašymu parašykite, ką rašė klientas ir kas nutiko iš tikrųjų. Kliento vardo nerašykite.
    there: Ten įklijuokite prašymą, parašykite, ką rašė klientas ir kas nutiko. Paspauskite rodyklę.
    prompt: 'Parašyk trumpą, ramų viešą atsakymą į kliento atsiliepimą. Nesiginčyk, padėkok už nuomonę, atsiprašyk, jei yra už ką, ir pasiūlyk susisiekti. Iki 4 sakinių. Atsiliepimas ir kas nutiko:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Atsiliepimas ilgas? Pirma įklijuokite prašymą. Tada grįžkite prie atsiliepimo, nukopijuokite jį ir įklijuokite po prašymu.
  - title: Dabar – jūsų atsiliepimas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Po prašymu parašykite, ką rašė klientas ir kas nutiko iš tikrųjų. Kliento vardo nerašykite.
    there: Ten įklijuokite prašymą, parašykite, ką rašė klientas ir kas nutiko. Paspauskite Enter.
    prompt: 'Parašyk trumpą, ramų viešą atsakymą į kliento atsiliepimą. Nesiginčyk, padėkok už nuomonę, atsiprašyk, jei yra už ką, ir pasiūlyk susisiekti. Iki 4 sakinių. Atsiliepimas ir kas nutiko:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Atsiliepimas ilgas? Pirma įklijuokite prašymą. Tada grįžkite prie atsiliepimo, nukopijuokite jį ir įklijuokite po prašymu.
---
Atsakymą skaito ne tik piktas klientas, bet ir būsimi klientai. Ramus atsakymas rodo, kad problemas sprendžiate. Ar atsakyti ir į gerus atsiliepimus? Verta – užtenka trumpo „Ačiū“.

Atsiliepimas melagingas ar įžeidžiantis? Daugelyje svetainių apie tokį galima pranešti – šalia jo yra tam skirtas mygtukas. Kaip atsakyti klientui laišku, rodo [pamoka apie atsakymus klientams](lesson:10-client-reply).
