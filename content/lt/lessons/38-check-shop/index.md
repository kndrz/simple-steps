---
# Faktai patikrinti 2026-12-24 (ne mokinio tekstas):
# - Netikros internetinės parduotuvės ženklai: nėra adreso, telefono ir el. pašto, tik žinutės laukelis; per žema
#   kaina, didelės nuolaidos; atsiliepimus skaityti nepriklausomose svetainėse, ne pačios parduotuvės ar jos
#   socialinio tinklo puslapyje (fiktyvių parduotuvių atsiliepimai „itin teigiami“); jei galima, mokėti atsiimant.
#   Valstybinė vartotojų teisių apsaugos tarnyba (VVTAT), „Fiktyvios internetinės parduotuvės: kaip atpažinti ir
#   neapsigauti“ (2019-05-08, perskaityta 2026-12-24):
#   https://vvtat.lrv.lt/lt/naujienos-ir-pranesimai-ziniasklaidai-377/fiktyvios-internetines-parduotuves-kaip-atpazinti-ir-neapsigauti-977/
# - Mokėjimas tik pavedimu neaiškiam gavėjui – VVTAT ženklas (tyrimo santrauka 2026-12-24); pamokoje: „tik pavedimu“.
# - 14 dienų grąžinimo teisė pamokoje neminima: oficialiame puslapyje dar nepatikrinta.
# - „ChatGPT“: paveikslėliai priimami ir nemokamame plane, telefono naršyklėje ir be paskyros
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq); 4 žingsnis telefone – kaip 12
#   pamokos; kompiuteryje kopija įklijuojama Ctrl ir V, nes 31 pamokos kopija lieka iškarpinėje (Kopijuoti ją pakeistų).
# Nė viena tikra parduotuvė neįvardyta nei gera, nei bloga. Piešiniai – bendri, be žodžių (media/shared/shop/):
# išgalvota parduotuvė shop.example.
id: 38-check-shop
status: published
order: 245
group: safe
reviewed: 2026-12-24
title: Ar ši internetinė parduotuvė tikra?
summary: Prieš pirkdami naujoje parduotuvėje, per dvi minutes patikrinkite, ar ja galima pasitikėti.
minutes: 5
recipe: stay-safe
level: confident
ai-stage: check
teaches: [check-shop]
uses: [web-search, screenshot, ask-ai]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Prieš pirkdami naujoje parduotuvėje, patikrinkite ją per dvi minutes.
  - Puslapio apačioje turi būti adresas, telefonas ir kaip grąžinti prekę.
  - Paieškoje parašykite parduotuvės pavadinimą ir žodį „atsiliepimai“. Skaitykite kitas svetaines, ne pačios parduotuvės.
  - Abejojate? Žemiau paspauskite **Atidaryti chatgpt.com** ir parodykite DI parduotuvės ekrano kopiją.
  - Didžiulė nuolaida, nėra kontaktų, mokėti tik pavedimu? Pirkite kitur.
open: https://chatgpt.com
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 1 tip: who in Lithuania warns about fake online shops (the consumer authority)
steps:
  - title: Trys netikros parduotuvės ženklai
    kind: spot
    text: |
      Dauguma parduotuvių tikros. Netikrą išduoda trys dalykai:

      1. Didžiulė nuolaida: kaina daug mažesnė nei kitur.
      2. Nėra adreso ir telefono, tik laukelis žinutei.
      3. Mokėti galima tik pavedimu.
    image:
      src: media/shared/shop/fake-shop.svg
      alt: 'Išgalvota parduotuvė shop.example telefone, apačia padidinta. 1 – raudona nuolaida -80 % prie kainos. 2 – vietoj adreso ir telefono tik laukelis žinutei. 3 – vienintelis mokėjimo būdas: bankas.'
    tip: Lietuvoje Valstybinė vartotojų teisių apsaugos tarnyba aiškina, kaip atpažinti netikrą parduotuvę.
  - title: Raskite adresą ir telefoną
    kind: do
    away: true
    text: |
      Atidarykite parduotuvę, kurią norite patikrinti, ir nuslinkite į apačią. Ar yra adresas, telefonas (1) ir kaip grąžinti prekę (2)?
    image:
      src: media/shared/shop/contacts.svg
      alt: 'Parduotuvės puslapio apačia telefone, padidinta. 1 – adresas su smeigtuku, telefonas ir el. paštas. 2 – eilutė su grąžinimo rodykle.'
    tip: Apačioje nieko nėra? Pažiūrėkite meniu ☰ arba puslapyje apie parduotuvę.
  - title: Paieškokite atsiliepimų
    kind: do
    open: https://www.google.com
    text: |
      Paieškoje parašykite parduotuvės pavadinimą ir žodį „atsiliepimai“ (1). Skaitykite kitas svetaines (2).
    image:
      src: media/shared/shop/search-reviews.svg
      alt: 'Paieška telefone, viršuje – google.com. 1 – paieškos laukelis su dviem žodžiais. 2 – pirmojo rezultato žvaigždutės.'
    tip: 'Pačios parduotuvės puslapio atsiliepimai neverti pasitikėjimo: ten ji rašo, ką nori. Atsiliepimų niekur nėra? Ir tai ženklas.'
  - title: Paklauskite DI
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Grįžkite į parduotuvės puslapį ir padarykite jo ekrano kopiją.
    only: [android]
    prompt: Ar ši parduotuvė patikima? Ką dar patikrinti prieš mokant?
    there: Ten spauskite **+** (1), **Nuotraukos** (2), kopiją. Įklijuokite klausimą, tada rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ „Android“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsivėrusio meniu antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Abejojate ir po to? Tą pačią prekę dažnai rasite ir kitoje parduotuvėje. Galima mokėti atsiimant prekę? Rinkitės tai.
  - title: Paklauskite DI
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Grįžkite į parduotuvės puslapį ir padarykite jo ekrano kopiją.
    only: [iphone]
    prompt: Ar ši parduotuvė patikima? Ką dar patikrinti prieš mokant?
    there: Ten spauskite **+** (1), **Nuotraukų biblioteka** (2), kopiją. Įklijuokite klausimą, tada rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsivėrusio meniu pirmoji eilutė su paveikslėliu.'
      marked: [+, Nuotraukų biblioteka]
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Abejojate ir po to? Tą pačią prekę dažnai rasite ir kitoje parduotuvėje. Galima mokėti atsiimant prekę? Rinkitės tai.
  - title: Paklauskite DI
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Grįžkite į parduotuvės puslapį ir padarykite jo ekrano kopiją.
    only: [windows, mac, chromebook]
    there: Ten spustelėkite laukelį, Ctrl ir V, parašykite **Ar ji patikima?** (1), tada rodyklę (2).
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas paveikslėlis, po juo klausimas (1), o dešiniajame krašte – apvalus siuntimo mygtukas su rodykle (2).'
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: „Mac“ kompiuteryje vietoj Ctrl spauskite Cmd. Abejojate ir po to? Tą pačią prekę dažnai rasite ir kitoje parduotuvėje.
---
Dvi minutės patikrinimo – ir perkate ramiai.
