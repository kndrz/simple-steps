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
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq); 4 žingsnio Do blokas – 12 pamokos
#   3 žingsnio, žodis žodin.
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

      1. Didžiulė nuolaida, per gera, kad būtų tiesa.
      2. Nėra adreso ir telefono, tik laukelis žinutei.
      3. Mokėti galima tik pavedimu.
    image:
      src: media/shared/shop/fake-shop.svg
      alt: 'Išgalvota parduotuvė shop.example telefone, apačia padidinta. 1 – raudona nuolaida -80 % prie kainos. 2 – vietoj adreso ir telefono tik laukelis žinutei. 3 – vienintelis mokėjimo būdas: bankas.'
    tip: Lietuvoje, kaip atpažinti netikrą parduotuvę, aiškina Valstybinė vartotojų teisių apsaugos tarnyba.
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
      Padarykite parduotuvės puslapio ekrano kopiją.
    only: [android, iphone]
    prompt: Noriu pirkti šioje internetinėje parduotuvėje. Nuotraukoje – jos puslapis. Ar ji atrodo patikima? Ką dar patikrinti prieš mokant?
    there: Ten spauskite **+** (1), **Nuotraukos** (2) ar **Nuotraukų biblioteka** (3), įklijuokite klausimą.
    image:
      src: media/shared/chatgpt/phone-plus.svg
      alt: 'Du telefonai su „ChatGPT“. Kairėje „Android“: 1 – pliusas, 2 – antroji meniu eilutė su paveikslėliu. Dešinėje „iPhone“: 1 – jo pliusas, 3 – pirmoji jo meniu eilutė su paveikslėliu.'
      marked: [+, Nuotraukos, Nuotraukų biblioteka]
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Abejojate ir po to? Tą pačią prekę dažnai rasite ir kitoje parduotuvėje. Galima mokėti atsiimant prekę? Rinkitės tai.
  - title: Paklauskite DI
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Padarykite parduotuvės puslapio ekrano kopiją.
    only: [windows, mac, chromebook]
    prompt: Noriu pirkti šioje internetinėje parduotuvėje. Nuotraukoje – jos puslapis. Ar ji atrodo patikima? Ką dar patikrinti prieš mokant?
    there: Ten spustelėkite **+** (1), **Pridėti nuotraukų** (2), pasirinkite kopiją, įklijuokite klausimą.
    image:
      src: media/shared/chatgpt/plus.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. 1 – pliusas prie laukelio. 2 – pirmoji meniu eilutė su sąvaržėle.'
      marked: [+, Pridėti nuotraukų]
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Ekrano kopiją rasite paveikslėlių aplanke arba darbalaukyje. Abejojate ir po to? Tą pačią prekę dažnai rasite ir kitoje parduotuvėje.
---
Dvi minutės patikrinimo – ir perkate ramiai.
