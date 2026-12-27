---
# Paskyros pamoka: „Google“ saugykla pilna – atlaisvinti vietos. Ne mokinio tekstas.
# Kodėl ši pamoka: nemokamai iki 15 GB, bendrai „Gmail“, „Drive“ ir „Nuotraukoms“; prisipildžius laiškai nebeateina ir
# grįžta siuntėjui. Pamokos 33 (vieta telefone) ir 36 (nuotraukų kopija) šalia.
# Šaltiniai (skaityta 2026-12-26): https://support.google.com/googleone/answer/9776477?hl=lt – saugyklos tvarkytuvė
# https://one.google.com/storage/management, „Išvalyti siūlomus elementus“, pažymėti failus, „viršuje dešinėje
# spustelėkite Ištrinti“, perskaityti sutikimą, pažymėti laukelį ir „Ištrinti visam laikui“ (ištrinta negrąžinama;
# nuotraukoms – „Perkelti į šiukšliadėžę“); ištrynus daug failų, paprastai praeina iki 48–72 val. Pilnoje saugykloje
# „Negalite siųsti ir gauti el. laiškų“ (https://support.google.com/mail/answer/6374270?hl=lt). „Iki 15 GB“:
# https://support.google.com/googleone/answer/2375123?hl=lt. Ištrinta „Google“ nuotraukose dingsta ir iš
# sinchronizuotų įrenginių, šiukšliadėžėje lieka 30 dienų (https://support.google.com/photos/answer/6128858?hl=lt).
# Pagalbos telefono skirtukai veda per programėles („Tvarkyti saugyklą“, „Peržiūrėti“, „Ištrinti“), todėl telefone
# patarimas apie programėlę. Lietuviškų užrašų tikrame ekrane niekas nematė.
# Paveikslėliai – piešiniai be žodžių (media/shared/storage/): telefonui ir kompiuteriui atskirai.
id: 173-google-storage
status: published
order: 413
group: device
reviewed: 2026-12-26
unverified: "„Išvalyti siūlomus elementus“, „Ištrinti“ viršuje dešinėje, sutikimo langelis ir „Ištrinti visam laikui“ paimti iš „Google One“ pagalbos kompiuteriui; telefone ir tikrame ekrane niekas nematė"
title: „Google“ saugykla pilna? Atlaisvinkite vietos
summary: Gavote laišką, kad „Google“ saugykla pilna, o laiškai nebeateina? Mokėti nereikia – ištrinkite senus didelius failus ir išvalykite šiukšliadėžę.
minutes: 4
recipe: how-to
level: everyday
sensitive: true
teaches: [google-storage]
skills: {google-storage: Atlaisvinti vietos „Google“ paskyroje}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti one.google.com** ir prisijunkite.
  - Paspauskite siūlomą grupę, pavyzdžiui, šiukšliadėžę ar didelius failus.
  - Pažymėkite, ko nereikia, paspauskite **Ištrinti**, tada **Ištrinti visam laikui**.
  - Nuotraukų, kurių neturite kitur, netrinkite – jos dings ir iš telefono.
open: {url: https://one.google.com/storage/management, name: Google One}
steps:
  - title: Kodėl nebeateina laiškai
    kind: read
    text: |
      Nemokamai gaunate iki 15 GB vietos. Ja dalijasi el. paštas, failai ir nuotraukos. Kai vieta baigiasi, laiškai nebeateina ir neišsiunčiami.
    compare:
      - text: Išvalau šiukšliadėžę ir trinu senus laiškus su dideliais priedais
        why: Tinka, jei jų nebereikia. Vietos atsiranda daug.
        good: true
      - text: Ištrinu nuotraukas, kurių neturiu niekur kitur
        why: Rizikinga. Jos dings ir iš telefono. Rinkitės kitas grupes.
        good: false
  - title: Atidarykite saugyklos tvarkytuvę
    kind: do
    only: [android, iphone]
    open: {url: https://one.google.com/storage/management, name: Google One}
    text: |
      Mygtukas žemiau atidaro „Google One“ saugyklos tvarkytuvę. Pirkti vietos nereikia.
    there: Prisijunkite. Skiltyje „Išvalyti siūlomus elementus“ paspauskite grupę (1).
    image:
      src: media/shared/storage/storage-open-phone.svg
      alt: 'Telefone tvarkytuvė. 1 – po raudona saugyklos juosta apibrėžta pirmoji grupė su šiukšliadėžės ženklu.'
    tip: Atsidarė programėlė? Ką trinti, braukite į dešinę, ką palikti – į kairę, tada paspauskite **Peržiūrėti** ir **Ištrinti**.
  - title: Atidarykite saugyklos tvarkytuvę
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://one.google.com/storage/management, name: Google One}
    text: |
      Mygtukas žemiau atidaro „Google One“ saugyklos tvarkytuvę. Pirkti vietos nereikia.
    there: Prisijunkite. Skiltyje „Išvalyti siūlomus elementus“ paspauskite grupę (1).
    image:
      src: media/shared/storage/storage-open-computer.svg
      alt: 'Naršyklės lange tvarkytuvė. 1 – po raudona saugyklos juosta apibrėžta pirmoji grupė su šiukšliadėžės ženklu.'
  - title: Ištrinkite, ko nereikia
    kind: do
    only: [android, iphone]
    text: |
      Pažymėkite, ko nereikia (1), ir viršuje dešinėje paspauskite **Ištrinti** (2). Lange pažymėkite langelį ir paspauskite **Ištrinti visam laikui** (3). Vieta atsilaisvins per 2–3 dienas.
    image:
      src: media/shared/storage/storage-delete-phone.svg
      alt: 'Du telefonai. 1 – apibrėžtas pažymėtas langelis sąraše. 2 – viršuje dešinėje apibrėžtas mygtukas su šiukšliadėže. 3 – lange apibrėžtas pažymėtas langelis ir mėlynas mygtukas.'
      marked: [Ištrinti, Ištrinti visam laikui]
    warning: Ištrintų failų atgauti nebepavyks. Nuotraukų, kurių neturite kitur, netrinkite.
    tip: Nuotraukoms mygtukas vadinasi **Perkelti į šiukšliadėžę** – jos dar 30 dienų lieka šiukšliadėžėje. Vis tiek trūksta vietos? Peržiūrėkite didelius „Gmail“ laiškus.
  - title: Ištrinkite, ko nereikia
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Pažymėkite, ko nereikia (1), ir viršuje dešinėje paspauskite **Ištrinti** (2). Lange pažymėkite langelį ir paspauskite **Ištrinti visam laikui** (3). Vieta atsilaisvins per 2–3 dienas.
    image:
      src: media/shared/storage/storage-delete-computer.svg
      alt: 'Du naršyklės langai. 1 – apibrėžtas pažymėtas langelis sąraše. 2 – viršuje dešinėje apibrėžtas mygtukas su šiukšliadėže. 3 – lange apibrėžtas pažymėtas langelis ir mėlynas mygtukas.'
      marked: [Ištrinti, Ištrinti visam laikui]
    warning: Ištrintų failų atgauti nebepavyks. Nuotraukų, kurių neturite kitur, netrinkite.
    tip: Nuotraukoms mygtukas vadinasi **Perkelti į šiukšliadėžę** – jos dar 30 dienų lieka šiukšliadėžėje. Vis tiek trūksta vietos? Peržiūrėkite didelius „Gmail“ laiškus.
---
Saugykla vėl artėja prie ribos? Tvarkytuvę atidarykite šios pamokos mygtuku, ne per laiško nuorodą: tokius laiškus siunčia ir sukčiai.
