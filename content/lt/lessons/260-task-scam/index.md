---
# Saugumo pamoka: „darbas“ už „patinka“ paspaudimus, vaizdo įrašų žiūrėjimą ar atsiliepimus – užduočių apgaulė. Ne mokinio tekstas.
# Kodėl ši pamoka: tokios žinutės iš nepažįstamų (dažnai užsienio) numerių ateina daugybei žmonių per „WhatsApp“ ir
# „Telegram“; pirmą dieną sumoka kelis eurus, todėl žmonės patiki. Šalia – 04 (sukčiai), 196 (meilės apgaulė).
# Faktai (skaityta 2026-12-27):
# - JAV FTC, 2025-08-14: netikėtos darbo žinutės per „WhatsApp“ ar „Telegram“; užduotys – įvertinti prekes, „patinka“
#   vaizdo įrašams; pirmi išmokėjimai maži, paskui prašoma įmokėti (dažnai kriptovaliuta), kad „atrakintumėte“ užduotis
#   ar atsiimtumėte uždarbį; „niekada nemokėkite, kad gautumėte pinigų“; mokėjimas už įvertinimus ar „patinka“ – apgaulė.
# - Vokietijos ES vartotojų centras (EVZ): viešbučių įvertinimai, „patinka“, prekių testai; grupių pokalbiai, VIP lygiai;
#   tikram darbui išankstinio mokėjimo nereikia; pranešti policijai.
# - tv3.lt, 2025-10-27 (Lietuvos draudimas): netikri darbo pasiūlymai, registracijos ar užstato mokesčiai; pranešti
#   bankui ir policijai. ESET Lietuva – panašūs įspėjimai.
# - Pavyzdžio numeris +44 7700 900123 – iš JK reguliuotojo „Ofcom“ ribos, skirtos filmams ir knygoms (niekam
#   nepriskirtas). Bankui skambinti kuo greičiau, kaip 196 pamokoje.
# Paveikslėliai – piešiniai be žodžių (media/shared/taskscam/): pokalbis su nepažįstamuoju ir jo informacijos ekranas
# su raudona blokavimo eilute; pasitikrinimui – pokalbis, kuriame „patinka“ virsta monetomis.
id: 260-task-scam
status: published
order: 529
group: safe
reviewed: 2026-12-27
title: Moka už „patinka“ paspaudimus? Tai apgaulė
summary: '„Darbas iš namų“: spausti „patinka“ ar rašyti atsiliepimus. Pirmą dieną sumoka, o paskui prašo jūsų pinigų.'
minutes: 3
recipe: stay-safe
level: everyday
teaches: [task-scam]
skills: {task-scam: Atpažinti netikrą darbą už „patinka“ ir atsiliepimus}
uses: [spot-scam]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Nepažįstamasis siūlo mokėti už „patinka“ paspaudimus, vaizdo įrašų žiūrėjimą ar atsiliepimus? Tai apgaulė.
  - Pirma jums sumoka kelis eurus. Paskui liepia įmokėti, kad atsiimtumėte „uždarbį“. Įmokėtų pinigų nebeatgausite.
  - Tikras darbdavys iš jūsų pinigų neprašo. Neatsakinėkite ir užblokuokite numerį.
  - Jau sumokėjote? Tuoj pat skambinkite savo bankui, tada – policijai.
steps:
  - title: Lengvas darbas iš namų?
    kind: read
    text: Nepažįstamasis siūlo darbą – spausti „patinka“, žiūrėti vaizdo įrašus ar rašyti atsiliepimus. Už kiekvieną užduotį žada po kelis eurus. Tai apgaulė, net jei pirmą dieną jums tikrai sumokės.
    example:
      got:
        from: +44 7700 900123
        text: Sveiki! Ieškome žmonių darbui iš namų. Paspaudžiate „patinka“ po vaizdo įrašu ir gaunate 2 €. Per dieną – iki 150 €. Domina?
  - title: Kaip jus apgauna
    kind: read
    text: Pirma sumoka kelis eurus, kad patikėtumėte. Paskui pakviečia į grupę, kur „kiti“ giriasi uždarbiu. Kad atsiimtumėte „uždarbį“ ar gautumėte geresnių užduočių, liepia pirma įmokėti. Tų pinigų nebeatgausite.
    example:
      got:
        from: Užduočių grupė
        text: Jūsų sąskaitoje – 186 €. Kad juos atsiimtumėte, įmokėkite 100 € už VIP užduotį.
  - title: Tikras darbdavys pinigų neprašo
    kind: read
    text: Darbas, už kurį pirma turite sumokėti, visada yra apgaulė. Neatsakinėkite, nieko nemokėkite ir neduokite savo duomenų.
    compare:
      - text: Prašo sumokėti už užduotis ar „VIP lygį“
        why: Apgaulė – tikras darbdavys moka jums, ne jūs jam.
        good: false
      - text: Moka už atliktą darbą ir nieko neprašo įmokėti
        why: Taip atrodo tikras darbas.
        good: true
    warning: Jau pervedėte pinigus? Iškart skambinkite savo bankui, tada – policijai 112. Bankas kartais dar spėja sustabdyti mokėjimą.
    tip: Lietuvoje apie sukčius galite pranešti ir svetainėje epolicija.lt.
  - title: Užblokuokite numerį
    kind: do
    away: true
    text: Pokalbio viršuje paspauskite vardą ar numerį (1). Atsidariusio lango apačioje paspauskite **Blokuoti** (2) – iš šio numerio jums nebeparašys.
    image:
      src: media/shared/taskscam/block.svg
      alt: 'Du telefonai. 1 – pokalbio viršuje apibrėžtas nepažįstamojo numeris. 2 – kitame ekrane apibrėžta raudona eilutė su draudimo ženklu.'
      marked: [Blokuoti]
    tip: Žemiau matote ir **Pranešti**? Paspauskite – taip padėsite apsaugoti kitus.
country:
  step 3 warning: the police number, 112
  step 3 tip: 'where to report a scam in Lithuania: epolicija.lt'
---
Tokie pasiūlymai ateina ir SMS žinute, ir socialiniuose tinkluose. Užduotys būna įvairios: įvertinti viešbutį, parašyti atsiliepimą apie prekę, žiūrėti vaizdo įrašus. Taisyklė visada ta pati: kas pirma prašo jūsų pinigų, tas darbo nesiūlo.
