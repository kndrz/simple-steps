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
# - 2026-12-28, perėjus pamoką kaip naujokui: „jūsų parduotuvės“ žingsnis sako, ką daryti (perskaityti adresą, slinkti
#   į apačią, padaryti kopiją), 3 eilutė trumpesnė, paieškos žingsnio tekstas telpa virš mygtuko. VVTAT puslapis tą
#   dieną perskaitytas dar kartą: kontaktai (adresas, telefonas, el. paštas), per gera kaina, atsiliepimai kitose
#   svetainėse, mokėti atsiimant – kaip pamokoje; apie pavedimą tame puslapyje nerašoma (šaltinis – aukščiau minėta santrauka).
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
  - 'Perskaitykite svetainės adresą: ar nepakeista raidė? Puslapio apačioje turi būti nurodytas įmonės adresas, telefonas ir tai, kaip grąžinti prekę.'
  - Paieškoje parašykite parduotuvės pavadinimą ir žodį „atsiliepimai“. Atsiliepimus skaitykite kitose svetainėse, ne pačios parduotuvės puslapyje.
  - Abejojate? Žemiau paspauskite **Atidaryti chatgpt.com** ir parodykite DI parduotuvės ekrano kopiją.
  - Didžiulė nuolaida, nėra kontaktų, mokėti galima tik pavedimu? Pirkite kitur.
open: https://chatgpt.com
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 1 tip: who in Lithuania warns about fake online shops (the consumer authority)
steps:
  - title: Pažiūrėkite, kaip DI tikrina parduotuvę
    kind: read
    text: "Pavyzdys: DI gavo išgalvotos parduotuvės puslapio tekstą. Štai ką jis atsakė."
    example:
      app: ChatGPT
      got:
        from: shop.example
        text: 'Visoms prekėms −80 %! Kontaktai: tik laukelis žinutei. Mokėjimas: tik bankiniu pavedimu.'
      turns:
        - me: |
            Ar ši parduotuvė patikima? „Visoms prekėms −80 %! Kontaktai: tik laukelis žinutei. Mokėjimas: tik bankiniu pavedimu.“
        - ai: |
            **Labai panašu į netikrą parduotuvę.**

            - Kaina daug mažesnė nei kitur.
            - Nėra adreso ir telefono, tik laukelis žinutei.
            - Mokėti galima tik pavedimu: taip sumokėtų pinigų dažnai nebeatgausite.

            Prieš pirkdami paieškokite atsiliepimų kitose svetainėse.
    tip: Lietuvoje Valstybinė vartotojų teisių apsaugos tarnyba aiškina, kaip atpažinti netikrą parduotuvę.
  - title: Paklauskite patys
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      DI pasakys, ar parduotuvė atrodo patikima, ir kodėl.
    there: Ten palaikykite pirštą ant laukelio, spauskite **Įklijuoti**, tada paspauskite rodyklę.
    prompt: |
      Ar ši parduotuvė patikima? „Visoms prekėms −80 %! Kontaktai: tik laukelis žinutei. Mokėjimas: tik bankiniu pavedimu.“
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą.
  - title: Paklauskite patys
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      DI pasakys, ar parduotuvė atrodo patikima, ir kodėl.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), spauskite V, tada spustelėkite rodyklę.
    prompt: |
      Ar ši parduotuvė patikima? „Visoms prekėms −80 %! Kontaktai: tik laukelis žinutei. Mokėjimas: tik bankiniu pavedimu.“
    image:
      src: media/shared/chatgpt/send.svg
      alt: „ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas tekstas, dešiniajame jo krašte apibrėžtas apvalus mygtukas su rodykle.
  - title: Dabar – parduotuvė, kurioje norite pirkti
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Atidarykite parduotuvę ir perskaitykite jos adresą. Slinkite į apačią ir padarykite ekrano kopiją.
    only: [android]
    prompt: Ar ši parduotuvė patikima? Ką tikrinti prieš mokant?
    there: Ten paspauskite **+** (1), **Nuotraukos** (2) ir kopiją. Įklijuokite klausimą, paspauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ „Android“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Netikros parduotuvės adresas nuo tikrosios dažnai skiriasi viena raide, todėl skaitykite jį paraidžiui. Apačioje turi būti nurodytas įmonės adresas, telefonas ir tai, kaip grąžinti prekę. Nieko panašaus nėra? Tai įspėjamasis ženklas. Vis dar abejojate? Tą pačią prekę dažnai rasite ir kitoje parduotuvėje. Galima mokėti atsiimant prekę? Taip ir mokėkite.
  - title: Dabar – parduotuvė, kurioje norite pirkti
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Atidarykite parduotuvę ir perskaitykite jos adresą. Slinkite į apačią ir padarykite ekrano kopiją.
    only: [iphone]
    prompt: Ar ši parduotuvė patikima? Ką tikrinti prieš mokant?
    there: Ten paspauskite **+** (1), **Nuotraukų biblioteka** (2) ir kopiją. Įklijuokite klausimą, paspauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu pirmoji eilutė su paveikslėliu.'
      marked: [+, Nuotraukų biblioteka]
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Netikros parduotuvės adresas nuo tikrosios dažnai skiriasi viena raide, todėl skaitykite jį paraidžiui. Apačioje turi būti nurodytas įmonės adresas, telefonas ir tai, kaip grąžinti prekę. Nieko panašaus nėra? Tai įspėjamasis ženklas. Vis dar abejojate? Tą pačią prekę dažnai rasite ir kitoje parduotuvėje. Galima mokėti atsiimant prekę? Taip ir mokėkite.
  - title: Dabar – parduotuvė, kurioje norite pirkti
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Atidarykite parduotuvę ir perskaitykite jos adresą. Slinkite į apačią ir padarykite ekrano kopiją.
    only: [windows, mac, chromebook]
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), spauskite V. Parašykite **Ar parduotuvė tikra?** (1), spauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas paveikslėlis, po juo klausimas (1), o dešiniajame krašte – apvalus siuntimo mygtukas su rodykle (2).'
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Netikros parduotuvės adresas nuo tikrosios dažnai skiriasi viena raide, todėl skaitykite jį paraidžiui. Apačioje turi būti nurodytas įmonės adresas, telefonas ir tai, kaip grąžinti prekę. Vis dar abejojate? Tą pačią prekę dažnai rasite ir kitoje parduotuvėje. „ChatGPT“ prašo prisijungti? Tinka nemokama paskyra.
  - title: Paieškokite atsiliepimų
    kind: do
    open: https://www.google.com
    text: |
      Parašykite parduotuvės pavadinimą ir žodį „atsiliepimai“ (1). Skaitykite, ką rašo kitose svetainėse (2).
    image:
      src: media/shared/shop/search-reviews.svg
      alt: 'Paieška (piešinyje – telefone, kompiuteryje ji platesnė), viršuje – google.com. 1 – paieškos laukelis su dviem žodžiais. 2 – pirmojo rezultato žvaigždutės.'
    tip: 'Atsiliepimais pačios parduotuvės puslapyje nepasitikėkite: ten ji rašo, ką nori. Atsiliepimų niekur nėra? Tai irgi įspėjamasis ženklas.'
---
Per dvi minutes patikrinę parduotuvę, rizikuosite mažiau. Jei galima, mokėkite atsiimdami prekę arba kortele: pavedimu sumokėtus pinigus atgauti sunku.
