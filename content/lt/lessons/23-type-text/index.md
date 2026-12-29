---
# Ne mokinio tekstas. Facts checked:
# - Laukelis atveria klaviatūrą, kai jį vieną kartą paspaudžiate: „Gboard“ pagalba lietuviškai
#   (https://support.google.com/gboard/answer/2842292?hl=lt, perskaityta 2026-12-24): „Palieskite, kur norite
#   įvesti teksto. Klaviatūra bus rodoma ekrano apačioje.“
# - Lietuviškos raidės (š, ą, ė…) ekrano klaviatūroje – palaikius pamatinę raidę. „Gboard“: „palieskite ir
#   palaikykite klavišą“ (tas pats puslapis); „iPhone“: „pasiekiamos tik ilgai palaikius pamatinę raidę“
#   (https://lietuvybė.lt/naudotojams/ios-lietuvinimas/) ir „nuspaudę mygtuką, jį šiek tiek palaikykite“
#   (https://www.bite.lt/profai/lietuviu-kalba-iphone), abu perskaityti 2026-12-24. Ant tikro telefono NEBANDYTA;
#   kai kuri „Android“ klaviatūra lietuviškas raides gali rodyti ir atskiroje eilutėje viršuje.
# - Kompiuteryje: „Backspace“ (virš „Enter“), „Mac“ – „delete“; lietuviška kompiuterio klaviatūra raides
#   ą č ę ė į š ų ū ž turi skaičių eilutėje.
# - 2026-12-24, perrašyta („See, Do, Your own, Test“). 1 žingsnis – „Išbandykite“ (practiceFirst: „Pradėkite čia“
#   atveria jį iš karto, sprendimas 010). Taisymo žingsnis: prompt: su klavišu „Kopijuoti“ ir field: be open:
#   (įklijuojama ir taisoma pačiame puslapyje, away: none). Atsakymo žingsnis: Anos klausimas – tekste, ne
#   example: (do žingsniui reikia paveikslėlio, o example: ir paveikslėlis kartu negalimi: taisyklės kind ir example).
# - 2026-12-25 (sujungus su main): taisymo ir atsakymo žingsniai – po du variantus, telefonams ir kompiuteriams
#   (only:), kad kompiuterio klavišai nesimatytų telefone (apžvalga, 23 ratas, A8). Visi įrenginiai rašo pamokos
#   puslapyje, tad atskiro „Mac“ ar „Chromebook“ kelio nereikia.
# Visi paveikslėliai – piešiniai, bendri visoms kalboms (media/shared/basics/), be žodžių.
id: 23-type-text
status: published
order: 23
group: device
reviewed: 2026-12-24
title: Rašykite ir taisykite žinutę
summary: Pataisykite vieną klaidingą žodį neperrašydami visos žinutės ir parašykite trumpą atsakymą.
minutes: 3
recipe: how-to
practiceFirst: true
level: start
teaches: [type-text]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Vieną kartą paspauskite laukelį. Telefone atsiras klaviatūra.
  - Klaida? Paspauskite iškart už klaidingo žodžio, ištrinkite jį ir parašykite iš naujo. Telefone trina rodyklė su kryželiu, kompiuteryje – klavišas Backspace.
  - Telefone nerandate „š“? Palaikykite pirštą ant „s“.
explain:
  diagram: flow
  parts: [you, {show: pen-line, look: amber}, file-pen-line]
  alt: 'Iš kairės į dešinę: jūs, geltonas rašiklis ir pildoma forma.'
  lines:
    - Rašyti laukelyje – tarsi pildyti popierinę formą.
    - Pirmiausia rašiklį dedate ant reikiamos eilutės – paspaudžiate laukelį.
    - Mirksintis brūkšnelis – rašiklio galiukas. Raidės atsiranda ten.
    - Klaidingą žodį ištrinate ir parašote iš naujo. Visa kita lieka, kaip buvo.
steps:
  - title: Pasipraktikuokite žinučių programėlėje
    kind: do
    text: Tai bandomasis pokalbis su drauge Ana – ji kviečia jus šeštadienį į svečius. Atsakykite, ištaisykite klaidą ir nusiųskite. Žinutė niekam nenueis.
  - title: Klaida ir pataisymas
    kind: read
    text: Klaidą taisote ten, kur ji yra. Pataisomas vienas žodis, visa kita lieka.
    compare:
      - text: Atvažiuosim penktadeni.
        why: Žodyje „penktadeni“ – klaida.
        good: false
      - text: Atvažiuosim penktadienį.
        why: Pataisytas vienas žodis, visa kita liko.
        good: true
  - title: Pataisykite vieną žodį
    kind: do
    only: [android, iphone]
    away: none
    field: Pataisykite čia
    fieldText: Atvažiuosim penktadeni.
    text: Laukelyje žemiau – sakinys su klaida. Paspauskite iškart už žodžio „penktadeni“ (1). Spauskite rodyklę su kryželiu, kol žodis išnyks (2), ir parašykite „penktadienį“.
    image:
      src: media/shared/basics/note-fix.svg
      alt: 'Tekstas ir klaviatūra telefone. 1 – mirksintis brūkšnelis iškart už pabraukto žodžio. 2 – apibrėžta rodyklė su kryželiu.'
    tip: Raidę „į“ rasite palaikę pirštą ant „i“. Rodyklė su kryželiu ištrina raidę prieš brūkšnelį.
  - title: Pataisykite vieną žodį
    kind: do
    only: [windows, mac, chromebook]
    away: none
    field: Pataisykite čia
    fieldText: Atvažiuosim penktadeni.
    text: Laukelyje žemiau – sakinys su klaida. Paspauskite iškart už žodžio „penktadeni“ (1). Spauskite Backspace, kol žodis išnyks (2), ir parašykite „penktadienį“.
    image:
      src: media/shared/basics/computer-fix.svg
      alt: 'Kairėje – eilutės kompiuteryje, 1 – apibrėžtas mirksintis brūkšnelis už pabraukto žodžio. Dešinėje – klaviatūros kampas, 2 – apibrėžtas ilgas klavišas su rodykle į kairę.'
    tip: „Mac“ kompiuteryje trina klavišas delete. Lietuviškoje klaviatūroje „į“ ir kitos lietuviškos raidės yra skaičių eilutėje.
  - title: Parašykite atsakymą
    kind: do
    only: [android, iphone]
    away: none
    field: Jūsų atsakymas
    text: |
      Draugė Ana klausia: „Ar atvažiuosi pas mus šeštadienį?“ Parašykite jai atsakymą laukelyje žemiau.
    image:
      src: media/shared/basics/type-box.svg
      alt: Žinučių programėlė telefone. Laukelis su mirksinčiu brūkšneliu apibrėžtas. Po juo atsidariusi klaviatūra.
    tip: Tarpas – ilgiausias klavišas apačioje. Rodyklė aukštyn – didžiajai raidei. Nerandate „š“? Palaikykite pirštą ant „s“.
  - title: Parašykite atsakymą
    kind: do
    only: [windows, mac, chromebook]
    away: none
    field: Jūsų atsakymas
    text: |
      Draugė Ana klausia: „Ar atvažiuosi pas mus šeštadienį?“ Parašykite jai atsakymą laukelyje žemiau.
    image:
      src: media/shared/basics/computer-type.svg
      alt: Kompiuterio langas. Apibrėžtos trys parašytos eilutės su mirksinčiu brūkšneliu.
    tip: Norite didžiosios raidės? Laikydami nuspaustą Shift, paspauskite raidę. Lietuviškoje klaviatūroje „š“ ir kitos lietuviškos raidės yra skaičių eilutėje.
---
Taisyti žodį ir rašyti atsakymą teks kasdien: žinutėse, el. laiškuose ir rašant DI.
