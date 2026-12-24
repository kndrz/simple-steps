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
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq); 3 žingsnis telefone – kaip 12
#   pamokos 3 žingsnis; kompiuteryje kopija įklijuojama Ctrl ir V, nes 31 pamokos kopija lieka iškarpinėje (Kopijuoti ją pakeistų).
# Nė viena tikra parduotuvė neįvardyta nei gera, nei bloga. Piešinys – bendras, be žodžių (media/shared/shop/search-reviews.svg);
# 1 ir 2 žingsnių pavyzdys – išgalvota parduotuvė shop.example.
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
  - Paieškoje parašykite parduotuvės pavadinimą ir žodį „atsiliepimai“. Atsiliepimus skaitykite kitose svetainėse, ne pačios parduotuvės puslapyje.
  - Abejojate? Žemiau paspauskite **Atidaryti chatgpt.com** ir parodykite DI parduotuvės ekrano kopiją.
  - Didžiulė nuolaida, nėra kontaktų, mokėti tik pavedimu? Pirkite kitur.
open: https://chatgpt.com
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 1 tip: who in Lithuania warns about fake online shops (the consumer authority)
steps:
  - title: Pažiūrėkite, kaip DI tikrina parduotuvę
    kind: read
    text: "Pavyzdys: DI parodomas išgalvotos parduotuvės puslapio tekstas. Taip jis gali atsakyti."
    example:
      app: ChatGPT
      got:
        from: shop.example
        text: 'Visoms prekėms −80 %! Kontaktai: tik laukelis žinutei. Mokėjimas: tik bankiniu pavedimu.'
      turns:
        - me: |
            Noriu pirkti šioje parduotuvėje. Ar ji patikima?
            „Visoms prekėms −80 %! Kontaktai: tik laukelis žinutei. Mokėjimas: tik bankiniu pavedimu.“
        - ai: |
            **Labai panašu į netikrą parduotuvę.**

            - Kaina daug mažesnė nei kitur.
            - Nėra adreso ir telefono, tik laukelis žinutei.
            - Mokėti galima tik pavedimu: tokių pinigų dažnai nebeatgausite.

            Prieš pirkdami paieškokite atsiliepimų kitose svetainėse.
    tip: Lietuvoje Valstybinė vartotojų teisių apsaugos tarnyba aiškina, kaip atpažinti netikrą parduotuvę.
  - title: Dabar paklauskite patys
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      DI pirmiausia pasakys, ar parduotuvė atrodo patikima, ir paaiškins kodėl.
    there: Ten palaikykite pirštą laukelyje, spauskite **Įklijuoti**, tada rodyklę.
    prompt: |
      Noriu pirkti šioje parduotuvėje. Ar ji patikima?
      „Visoms prekėms −80 %! Kontaktai: tik laukelis žinutei. Mokėjimas: tik bankiniu pavedimu.“
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas teksto laukelyje. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Bakstelėkite laukelį vieną kartą, tada vėl palaikykite pirštą.
  - title: Dabar paklauskite patys
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      DI pirmiausia pasakys, ar parduotuvė atrodo patikima, ir paaiškins kodėl.
    there: Ten spustelėkite laukelį, paspauskite Ctrl ir V („Mac“ – Cmd ir V), tada rodyklę.
    prompt: |
      Noriu pirkti šioje parduotuvėje. Ar ji patikima?
      „Visoms prekėms −80 %! Kontaktai: tik laukelis žinutei. Mokėjimas: tik bankiniu pavedimu.“
    image:
      src: media/shared/chatgpt/send.svg
      alt: „ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas tekstas, dešiniajame jo krašte apibrėžtas apvalus mygtukas su rodykle.
  - title: Dabar – jūsų parduotuvė
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Patikrinkite parduotuvės adresą apačioje. Padarykite ekrano kopiją ir grįžkite.

      Kopija – naujausia nuotrauka. Ją pridėję, palaikykite pirštą laukelyje, įklijuokite klausimą ir paspauskite rodyklę.
    only: [android]
    prompt: Ar ši parduotuvė patikima? Ką dar patikrinti prieš mokant?
    there: Ten spauskite **+** (1), **Nuotraukos** (2) ir pasirinkite ekrano kopiją.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ „Android“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsivėrusio meniu antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Abejojate ir po to? Tą pačią prekę dažnai rasite ir kitoje parduotuvėje. Galima mokėti atsiimant prekę? Rinkitės tai.
  - title: Dabar – jūsų parduotuvė
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Patikrinkite parduotuvės adresą apačioje. Padarykite ekrano kopiją ir grįžkite.

      Kopija – naujausia nuotrauka. Ją pridėję, palaikykite pirštą laukelyje, įklijuokite klausimą ir paspauskite rodyklę.
    only: [iphone]
    prompt: Ar ši parduotuvė patikima? Ką dar patikrinti prieš mokant?
    there: Ten spauskite **+** (1), **Nuotraukų biblioteka** (2) ir pasirinkite ekrano kopiją.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsivėrusio meniu pirmoji eilutė su paveikslėliu.'
      marked: [+, Nuotraukų biblioteka]
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Abejojate ir po to? Tą pačią prekę dažnai rasite ir kitoje parduotuvėje. Galima mokėti atsiimant prekę? Rinkitės tai.
  - title: Dabar – jūsų parduotuvė
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Naujame skirtuke atidarykite parduotuvę ir nuslinkite į apačią: ar yra adresas ir telefonas? Tada padarykite ekrano kopiją ir grįžkite čia.
    only: [windows, mac, chromebook]
    there: Ten spustelėkite laukelį, Ctrl ir V, parašykite **Ar ji patikima?** (1), tada rodyklę (2).
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas paveikslėlis, po juo klausimas (1), o dešiniajame krašte – apvalus siuntimo mygtukas su rodykle (2).'
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: „Mac“ kompiuteryje vietoj Ctrl spauskite Cmd. Abejojate ir po to? Tą pačią prekę dažnai rasite ir kitoje parduotuvėje.
  - title: Paieškokite atsiliepimų
    kind: do
    open: https://www.google.com
    text: |
      Paieškoje parašykite parduotuvės pavadinimą ir žodį „atsiliepimai“ (1). Atsiliepimus skaitykite kitose svetainėse (2), ne pačios parduotuvės puslapyje.
    image:
      src: media/shared/shop/search-reviews.svg
      alt: 'Paieška telefone, viršuje – google.com. 1 – paieškos laukelis su dviem žodžiais. 2 – pirmojo rezultato žvaigždutės.'
    tip: 'Pačios parduotuvės puslapio atsiliepimai neverti pasitikėjimo: ten ji rašo, ką nori. Atsiliepimų niekur nėra? Tai irgi įspėjamasis ženklas.'
---
Dvi minutės patikrinimo – ir perkate ramiai.
