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
# - 2026-12-24, perrašyta („See, Do, Your own, Test“): 9 įrašai → 3 žingsniai. 2 žingsnis: prompt: su
#   klavišu „Kopijuoti“ ir field: be open: (įklijuojama ir taisoma pačiame puslapyje, away: none).
#   3 žingsnis: Anos klausimas – tekste, ne example: (do žingsniui reikia paveikslėlio, o example: ir
#   paveikslėlis kartu negalimi: taisyklės kind ir example).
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
level: start
teaches: [type-text]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Vieną kartą paspauskite laukelį. Telefone atsiras klaviatūra.
  - Klaida? Paspauskite iškart už klaidingo žodžio, ištrinkite jį ir parašykite iš naujo. Telefone trina rodyklė su kryželiu, kompiuteryje – „Backspace“.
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
  - title: Klaida ir pataisymas
    kind: read
    text: Klaidą taisote vietoje. Pataisomas vienas žodis, visa kita lieka.
    compare:
      - text: Atvažiuosim penktadeni apie šešias.
        why: Žodyje „penktadeni“ – klaida.
        good: false
      - text: Atvažiuosim penktadienį apie šešias.
        why: Pataisytas vienas žodis, visa kita liko.
        good: true
  - title: Pataisykite vieną žodį
    kind: do
    away: none
    prompt: Atvažiuosim penktadeni apie šešias.
    field: Įklijuokite ir pataisykite čia
    text: Įklijuokite sakinį žemiau. Paspauskite iškart už „penktadeni“ (1), ištrinkite jį (2) ir parašykite teisingai.
    image:
      src: media/shared/basics/note-fix.svg
      alt: 'Užrašas ir klaviatūra telefone. 1 – mirksintis brūkšnelis iškart už pabraukto žodžio. 2 – apibrėžta rodyklė su kryželiu.'
    tip: 'Telefone: įklijuoja palaikytas pirštas laukelyje ir **Įklijuoti**, trina rodyklė su kryželiu. Kompiuteryje: įklijuoja „Ctrl“ ir „V“, trina „Backspace“ („Mac“ – „Cmd“ ir „V“, „delete“).'
  - title: Parašykite atsakymą
    kind: do
    away: none
    field: Jūsų atsakymas
    text: |
      Ana klausia: „Ar atvažiuosite šeštadienį?“ Parašykite jai atsakymą laukelyje žemiau.
    image:
      src: media/shared/basics/type-box.svg
      alt: Žinučių programėlė telefone. Laukelis po žinutėmis su mirksinčiu brūkšneliu apibrėžtas. Po juo atsivėrusi klaviatūra.
    tip: Nerandate „š“? Palaikykite pirštą ant „s“. Klaviatūros nėra? Vieną kartą paspauskite laukelį. Kompiuterio lietuviškoje klaviatūroje „š“ ir kitos lietuviškos raidės yra skaičių eilutėje.
---
Ištaisyti vieną žodį ir parašyti atsakymą prireiks kasdien: žinutėse, el. laiškuose ir rašant DI.
