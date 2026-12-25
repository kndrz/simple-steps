---
# Pirmųjų žingsnių pamoka (review 2026-12-20, finding 10): rašyti laukelyje, kol dar nereikia DI.
# Ne mokinio tekstas. Klaviatūra (3 žingsnis): didžiosios raidės klavišas – rodyklė aukštyn (⇧), tarpas –
# ilgiausias klavišas, trynimo klavišas – rodyklė su kryželiu (⌫), kaip „Android“ ir „iPhone“ klaviatūrose.
# Kompiuteryje: „Shift“, tarpo klavišas, „Backspace“ (virš „Enter“). Užrašų programėlė (4 žingsnis):
# „iPhone“ – „Užrašai“ (iOS 26, applelocalization.com, MobileNotes.app), „Android“ – „Keep“ arba „Samsung Notes“.
# „Mac“ – „Notes“: „macOS“ 26 lietuviškai nebūna (applelocalization.com, Notes.app), tad rašome angliškai; „Cmd“ ir tarpas – paieška.
# Visi paveikslėliai – piešiniai, bendri visoms kalboms (media/shared/basics/), be žodžių.
id: 23-type-text
status: published
order: 23
group: device
title: Rašykite laukelyje
summary: Paspauskite laukelį, parašykite kelis žodžius, ištaisykite klaidą. Pirmiausia pasipraktikuokite pavyzdinėje žinučių programėlėje.
minutes: 5
recipe: how-to
practiceFirst: true
level: start
teaches: [type-text]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Vieną kartą paspauskite laukelį. Jame ima mirksėti brūkšnelis – ten atsiras raidės. Telefone dar atsiranda klaviatūra.
  - Rašykite žodžius. Tarpas – ilgiausias klavišas.
  - Suklydote? Rodyklė su kryželiu ištrina raidę prieš brūkšnelį. Kompiuteryje tai „Backspace“.
  - Parašę paspauskite siuntimo mygtuką – rodyklę šalia laukelio.
explain:
  diagram: flow
  parts: [you, {show: pen-line, look: amber}, file-pen-line]
  alt: 'Iš kairės į dešinę: jūs, geltonas rašiklis ir pildoma forma.'
  lines:
    - Rašyti laukelyje – tarsi pildyti popierinę formą.
    - Pirmiausia rašiklį dedate ant reikiamos eilutės – paspaudžiate laukelį.
    - Mirksintis brūkšnelis – rašiklio galiukas. Raidės atsiranda ten.
    - Klaidingą raidę ištrina trynimo klavišas, tarsi trintukas.
steps:
  - title: Pasipraktikuokite pavyzdinėje žinučių programėlėje
    kind: do
    text: |
      Išbandykite iš karto, pavyzdinėje žinučių programėlėje.

      Kiti žingsniai paaiškins kiekvieną dalį.
  - title: Laukelis ir mirksintis brūkšnelis
    kind: read
    text: |
      Laukelis, kuriame galima rašyti, yra baltas. Jame dažnai būna pilki žodžiai, kurie sako, ką rašyti.

      Paspaudus jį vieną kartą, jame ima mirksėti brūkšnelis: raidės atsiras ten. Telefone dar atsiranda klaviatūra.
    image:
      src: media/shared/basics/type-box.svg
      alt: Žinučių programėlė telefone. Laukelis po žinutėmis su mirksinčiu brūkšneliu apibrėžtas. Po juo atsivėrusi klaviatūra.
  - title: Trys klavišai, kurių prireiks
    kind: read
    text: |
      1. Didžioji raidė: pirmiausia paspauskite rodyklę aukštyn, tada raidę.
      2. Tarpas: ilgiausias klavišas.
      3. Klaida: rodyklė su kryželiu ištrina raidę prieš brūkšnelį.

      Kompiuteryje: laikykite „Shift“ ir paspauskite raidę, klaidai – „Backspace“.
    image:
      src: media/shared/basics/keyboard-keys.svg
      alt: 'Telefono klaviatūra, jos apačia padidinta. 1 – rodyklė aukštyn, 2 – ilgasis tarpo klavišas, 3 – rodyklė su kryželiu.'
    tip: Kompiuteryje rodyklė aukštyn vadinasi „Shift“. Laikykite ją nuspaudę ir paspauskite raidę. Trynimo klavišas – „Backspace“, virš „Enter“.
  - title: Atsidarykite užrašų programėlę
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Dabar – savo telefone. Raskite užrašų programėlę – jos piktograma panaši į bloknotą („Keep“ – lemputė). Paspauskite ją.

      Jos nėra? Atidarykite bet kurį žinučių pokalbį. Paspauskite rašymo laukelį apačioje.
    image:
      src: media/shared/basics/home-notes.svg
      alt: Telefono pradžios ekranas su programėlių piktogramomis. Apibrėžta užrašų programėlė, panaši į bloknotą.
    tip: „iPhone“ telefone ji vadinasi „Užrašai“, „Android“ telefone – „Keep“ arba „Samsung Notes“.
  - title: Atsidarykite „Užrašinę“
    kind: do
    only: [windows]
    away: true
    text: |
      Dabar – savo kompiuteryje. Paspauskite pradžios mygtuką ekrano apačioje (1). Įrašykite „Užrašinė“ arba „Notepad“ (2), tada paspauskite „Enter“.
    image:
      src: media/shared/basics/computer-start.svg
      alt: 'Kompiuterio ekranas. 1 – apibrėžtas pradžios mygtukas apačioje. Virš jo atidarytas pradžios meniu; 2 – apibrėžtas jo paieškos laukelis viršuje.'
  - title: Atsidarykite „Notes“
    kind: do
    only: [mac]
    away: true
    text: |
      Dabar – savo kompiuteryje. Laikykite „Cmd“ ir paspauskite tarpą: ekrano viduryje atsiras paieškos laukelis (1). Įrašykite „Notes“ ir paspauskite „Enter“.

      Naujas užrašas – laikykite „Cmd“ ir paspauskite „N“.
    image:
      src: media/shared/basics/computer-spotlight-mac.svg
      alt: 'Kompiuterio ekranas su meniu juosta viršuje ir programų juosta apačioje. Ekrano viduryje – paieškos laukelis su mirksinčiu brūkšneliu, apibrėžtas ir pažymėtas 1.'
  - title: Pradėkite naują laišką
    kind: do
    only: [chromebook]
    away: true
    text: |
      Dabar – savo kompiuteryje. Naršyklėje atidarykite „Gmail“ ar kitą savo el. paštą ir paspauskite „Rašyti“ (1). Atsidarys tuščias laiškas: jame ir rašysite.
    image:
      src: media/shared/basics/computer-compose-chromebook.svg
      alt: 'Kompiuterio ekranas, naršyklėje atidarytas el. paštas. Kairėje viršuje apibrėžtas mygtukas su pieštuku, pažymėtas 1. Dešinėje – laiškų sąrašas.'
    tip: Ne „Gmail“? Ieškokite mygtuko „Naujas laiškas“ arba pieštuko.
  - title: Parašykite trumpą sąrašą
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Užrašų programėlėje pradėkite naują užrašą: paspauskite pliuso ženklą **+** arba pieštuką (1). Pokalbyje to nereikia: rašykite iš karto.

      Parašykite trumpą sąrašą (2), pavyzdžiui: duona, pienas, obuoliai. Pokalbio nesiųskite.
    image:
      src: media/shared/basics/note-type.svg
      alt: 'Du telefonai su užrašų programėle. 1 – apibrėžtas apvalus pliuso ženklas užrašų sąraše. 2 – naujas užrašas su trimis parašytomis eilutėmis, jos apibrėžtos.'
      marked: [+]
    tip: Parašyti užrašai išsisaugo patys.
  - title: Parašykite trumpą sąrašą
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: |
      Spustelėkite baltą lapą. Parašykite trumpą sąrašą (1), pavyzdžiui: duona, pienas, obuoliai. Nauja eilutė – „Enter“.

      Rašote el. laiške? Jo nesiųskite.
    image:
      src: media/shared/basics/computer-type.svg
      alt: '„Užrašinės“ langas kompiuteryje. 1 – apibrėžtos trys trumpos parašytos eilutės balto lapo viršuje.'
  - title: Ištaisykite žodį
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Pasipraktikuokite taisyti: paspauskite iškart už vieno žodžio, kad brūkšnelis mirksėtų ten (1).

      Spauskite rodyklę su kryželiu (2), kol žodis išnyks. Tada parašykite jį iš naujo.
    image:
      src: media/shared/basics/note-fix.svg
      alt: 'Užrašas ir klaviatūra telefone. 1 – mirksintis brūkšnelis iškart už pabraukto žodžio. 2 – apibrėžta rodyklė su kryželiu.'
  - title: Ištaisykite žodį
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: |
      Pasipraktikuokite taisyti: spustelėkite iškart už vieno žodžio, kad brūkšnelis mirksėtų ten (1).

      Spauskite „Backspace“ (2), kol žodis išnyks. Tada parašykite jį iš naujo. „Mac“ kompiuteryje šis klavišas vadinasi „delete“.
    image:
      src: media/shared/basics/computer-fix.svg
      alt: 'Kairėje – eilutės kompiuteryje, 1 – apibrėžtas mirksintis brūkšnelis už pabraukto žodžio. Dešinėje – klaviatūros kampas, 2 – apibrėžtas ilgas klavišas su rodykle į kairę.'
    tip: Brūkšnelį į kitą vietą galima nukelti ir rodyklių klavišais.
---
Ko išmokote čia, prireiks beveik kiekvienoje kitoje pamokoje: el. laiške, paieškoje ir rašant DI.
