---
# Faktai patikrinti 2026-12-24 (ne mokinio tekstas):
# - „Android“, „Google Žemėlapiai“ (https://support.google.com/maps/answer/144339?hl=lt&co=GENIE.Platform%3DAndroid):
#   „Ieškokite kelionės tikslo arba palieskite jį žemėlapyje“, „Apačioje kairėje palieskite „Nuorodos““, judėjimo
#   režimai „Važiavimas“, „Viešasis transportas“, „Ėjimas“; pradinis taškas – jūsų vieta. Navigacija
#   (https://support.google.com/maps/answer/3273406?hl=lt&co=GENIE.Platform%3DAndroid): „palieskite „Pradėti““,
#   sustabdyti – „Uždaryti“.
# - „iPhone“, programa „Žemėlapiai“ (https://support.apple.com/lt-lt/guide/iphone/ipha84a94043/26/ios/26):
#   „įveskite adresą paieškos lauke, tada paspauskite „Maršruto nurodymai““, „Paspauskite „Pradėti“ arba
#   „Žingsniai“ šalia norimo maršruto“. Maršruto nurodymų mygtukas rodo transporto ženklą ir kelionės laiką,
#   todėl 3 žingsnis moko ženklo, ne žodžio (abiejų programų žodžiai skiriasi: „Nuorodos“ ir „Maršruto nurodymai“).
# - Abiejose programose ta pati eiga: paieška, maršrutas, kaip keliausite, „Pradėti“.
# Programų ekranai – piešiniai be žodžių, bendri visoms kalboms (media/shared/maps/).
id: 39-find-way
status: published
order: 155
group: life
reviewed: 2026-12-24
unverified: "Mygtukų žodžiai ir piešiniai paimti iš „Google“ ir „Apple“ pagalbos puslapių (skaityta 2026-12-24), ne iš tikro ekrano. Dar pamatyti: „iPhone“ maršruto pradžios mygtuką („Apple“ tekste – „Pradėti“, jo paveikslėlio aprašyme – „Pirmyn“) ir kaip baigti maršrutą, „Android“ mygtukus „Nuorodos“, „Pradėti“, „Uždaryti“ ir kelionės būdų eilutę"
title: Raskite kelią telefonu
summary: Telefonas parodo kelią pėsčiomis, automobiliu ar autobusu. Užtenka žemėlapių programėlės, kuri jau yra telefone.
minutes: 5
recipe: how-to
level: everyday
teaches: [find-way]
uses: [type-text]
platforms: [android, iphone]
short:
  - Atidarykite programėlę „Žemėlapiai“ ir paieškoje parašykite, kur norite nueiti.
  - 'Paspauskite maršruto mygtuką ir pasirinkite, kaip keliausite: automobiliu, autobusu ar pėsčiomis.'
  - 'Paspauskite **Pradėti** („iPhone“ – žalią mygtuką) ir keliaukite pagal nurodymus.'
  - Pirmą kartą ieškokite kelio į vietą, kurią žinote.
steps:
  - title: Taip telefonas rodo kelią
    kind: read
    text: |
      Mėlynas taškas (1) – tai jūs, raudonas smeigtukas (2) – kur einate. Juosta viršuje (3) rodo, ką daryti dabar, pvz., „Po 100 m sukite į kairę“.
    image:
      src: media/shared/maps/route.svg
      alt: 'Žemėlapis telefone, per jį eina mėlyna maršruto linija. 1 – mėlynas taškas maršruto pradžioje. 2 – raudonas smeigtukas jo gale. 3 – žalia juosta su posūkio rodykle.'
  - title: Suraskite vietą
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite programėlę „Žemėlapiai“. Paieškos laukelyje viršuje parašykite vietą, kurią žinote, ir pasirinkite ją sąraše.

      Telefonas prašo leidimo naudoti jūsų buvimo vietą? Leiskite, kai naudojate programėlę: tada jis žinos, kur esate.
    image:
      src: media/shared/maps/search-android.svg
      alt: 'Žemėlapis „Android“ telefone. Apibrėžtas paieškos laukelis viršuje.'
    tip: Programėlės nerandate? Visų programėlių sąraše ieškokite pavadinimo „Žemėlapiai“ arba atidarykite aplanką „Google“.
  - title: Suraskite vietą
    kind: do
    only: [iphone]
    away: true
    text: |
      Atidarykite programėlę „Žemėlapiai“. Paieškos laukelyje apačioje parašykite vietą, kurią žinote, ir pasirinkite ją sąraše.

      Telefonas prašo leidimo naudoti jūsų buvimo vietą? Leiskite, kai naudojate programėlę: tada jis žinos, kur esate.
    image:
      src: media/shared/maps/search-iphone.svg
      alt: 'Žemėlapis „iPhone“ telefone. Apibrėžtas paieškos laukelis apačioje.'
    tip: Programėlės nerandate? Perbraukite pradžios ekraną žemyn ir parašykite „Žemėlapiai“.
  - title: Pasirinkite, kaip keliausite
    kind: do
    only: [android]
    away: true
    text: |
      Paspauskite **Nuorodos** (1), mėlyną mygtuką su rodykle. Viršuje pasirinkite, kaip keliausite (2).
    image:
      src: media/shared/maps/directions-android.svg
      alt: 'Du „Android“ telefonai. 1 – vietos kortelėje apibrėžtas mėlynas mygtukas su rodykle rombe. 2 – maršruto ekrane ši eilutė su automobiliu, autobusu, einančiu žmogumi ir dviračiu padidinta ir apibrėžta.'
      marked: [Nuorodos]
    tip: Laikas ir atstumas rodomi apačioje. Pasirinkus kitą būdą, jie pasikeičia.
  - title: Pasirinkite, kaip keliausite
    kind: do
    only: [iphone]
    away: true
    text: |
      Paspauskite mėlyną mygtuką su automobiliu (1). Kortelėje virš maršrutų pasirinkite, kaip keliausite (2).
    image:
      src: media/shared/maps/directions-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – vietos kortelėje apibrėžtas mėlynas mygtukas su automobiliu. 2 – maršruto kortelėje ši eilutė su automobiliu, einančiu žmogumi, autobusu ir dviračiu padidinta ir apibrėžta.'
    tip: Laikas ir atstumas rodomi prie kiekvieno maršruto. Pasirinkus kitą būdą, jie pasikeičia.
  - title: Pradėkite ir patikrinkite
    kind: do
    only: [android]
    away: true
    text: |
      Paspauskite **Pradėti** (1). Viršuje, juostoje, matysite pirmą nurodymą. Ar jis teisingas? Tada navigacijos ekrane paspauskite ✕ apačioje kairėje (2) ir grįžkite čia.
    image:
      src: media/shared/maps/start-android.svg
      alt: 'Du „Android“ telefonai. 1 – maršruto ekrane apibrėžtas mėlynas mygtukas su rodykle apačioje. 2 – navigacijos ekrane padidintas ir apibrėžtas mygtukas su ✕ apačioje kairėje.'
      marked: [Pradėti]
    tip: Nuklydote? Programėlė pati randa naują kelią.
  - title: Pradėkite ir patikrinkite
    kind: do
    only: [iphone]
    away: true
    text: |
      Prie maršruto paspauskite žalią mygtuką. Viršuje, juostoje, matysite pirmą nurodymą. Ar jis teisingas? Tada apačioje paspauskite kortelę, baikite maršrutą ir grįžkite čia.
    image:
      src: media/shared/maps/start-iphone.svg
      alt: 'Maršrutai „iPhone“ telefone. Žalias mygtukas su rodykle prie pirmo maršruto padidintas šalia ir apibrėžtas.'
    tip: Nuklydote? Programėlė pati randa naują kelią.
---
Lygiai taip rasite kelią ir į naują vietą: pas gydytoją, į svečius ar į stotį.
