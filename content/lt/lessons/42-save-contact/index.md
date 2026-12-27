---
# Pirmųjų žingsnių pamoka: numeris iš skambučių sąrašo išsaugomas su vardu. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-24:
# - „Android“ (programėlė „Telefonas“, „Google“): „Jei norite numerį iš skambučių istorijos pridėti prie kontaktų
#   sąrašo, palieskite skambutį ir tada Pridėti prie kontakto arba Kurti naują kontaktą“
#   (https://support.google.com/phoneapp/answer/2811854?hl=lt, skaityta 2026-12-24). Išsaugojimo mygtukas
#   „Išsaugoti“ – kaip 4 pamokoje („Baigę palieskite Išsaugoti“, https://support.google.com/contacts/answer/1069522?hl=lt).
#   „Samsung“ savo programėlės žodžiai netikrinti: 2 žingsnio tip moko ieškoti žmogaus su pliusu, 4 žingsnis sako,
#   kad „Samsung“ išsaugojimo mygtukas – ekrano apačioje (vieta, ne žodis: žodis šaltinyje neperskaitytas).
# - „iPhone“ („iOS 26“): „Tap a number in the Calls list. Tap Create New Contact, then enter the contact's
#   information“ (https://support.apple.com/en-za/guide/iphone/iph9b90d0aba/26/ios/26, „Add a recent caller to
#   Contacts“). Lietuviškai „Create New Contact“ = „Sukurti naują adresatą“ (ADD_TO_NEW, kaip 4 pamokoje, iOS 26.7.1),
#   išsaugoti – „Atlikta“ (https://support.apple.com/lt-lt/guide/iphone/iph3e0ca2db/ios).
# - 1 žingsnio pavyzdys (pokalbis) išgalvotas.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/basics/contact-*.svg).
id: 42-save-contact
status: published
order: 110
group: device
reviewed: 2026-12-24
title: Išsaugokite numerį su vardu
summary: Paskambino meistras ar registratūra? Išsaugokite numerį su vardu ir kitą kartą matysite, kas skambina.
minutes: 3
recipe: how-to
level: everyday
teaches: [save-contact]
uses: [type-text]
platforms: [android, iphone]
short:
  - Atidarykite programėlę **Telefonas** ir skambučių sąrašą.
  - „Android“ telefone paspauskite skambutį iš numerio be vardo, tada **Kurti naują kontaktą**.
  - „iPhone“ telefone paspauskite ⓘ šalia numerio be vardo, tada **Sukurti naują adresatą**.
  - Įrašykite vardą ir paspauskite **Išsaugoti** („iPhone“ – **Atlikta**).
steps:
  - title: Kam to reikia
    kind: read
    text: Išsaugotą numerį rasite pagal vardą, o kai tas žmogus skambins, ekrane matysite jo vardą, ne skaitmenis.
    example:
      call:
        - them: Laba diena, čia elektrikas Tomas. Atvažiuosiu ketvirtadienį. Jei kas pasikeis, skambinkite šiuo numeriu.
        - me: Gerai, išsaugosiu jūsų numerį.
  - title: Raskite skambutį
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite programėlę **Telefonas** ir skambučių sąrašą. Paspauskite skambutį iš numerio be vardo (1), tada **Kurti naują kontaktą** (2).

      Tokio skambučio nėra? Grįžkite prie šios pamokos, kai sulauksite skambučio iš nepažįstamo numerio.
    image:
      src: media/shared/basics/contact-new-android.svg
      alt: 'Du „Android“ telefonai. 1 – skambučių sąraše apibrėžtas viršutinis skambutis. 2 – po juo atsidariusiame meniu apibrėžta eilutė su žmogumi ir pliusu.'
      marked: [Kurti naują kontaktą]
      unmarked: {Telefonas: earlier}
    tip: 'Telefone kiti žodžiai? Ieškokite ženklo: žmogus su pliusu.'
  - title: Raskite skambutį
    kind: do
    only: [iphone]
    away: true
    text: |
      Atidarykite programėlę **Telefonas** ir skambučių sąrašą. Paspauskite ⓘ šalia numerio be vardo (1), tada **Sukurti naują adresatą** (2).

      Tokio skambučio nėra? Grįžkite prie šios pamokos, kai sulauksite skambučio iš nepažįstamo numerio.
    image:
      src: media/shared/basics/contact-new-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – skambučių sąraše apibrėžtas raidės i ženklas apskritime šalia viršutinio numerio. 2 – atsidariusiame puslapyje apibrėžta pirmoji eilutė.'
      marked: [Sukurti naują adresatą]
      unmarked: {Telefonas: earlier}
  - title: Įrašykite vardą
    kind: do
    only: [android]
    away: true
    text: |
      Įrašykite vardą (1), pavyzdžiui, „Elektrikas Tomas“. Tada paspauskite **Išsaugoti** (2). „Samsung“ telefone šis mygtukas – ekrano apačioje.
    image:
      src: media/shared/basics/contact-save-android.svg
      alt: 'Du „Android“ telefonai su nauju kontaktu. 1 – apibrėžtas pirmasis laukelis vardui. 2 – įrašius vardą, apibrėžtas mygtukas viršuje dešinėje.'
      marked: [Išsaugoti]
    tip: Rašykite taip, kaip ieškosite. Prirašykite, kuo žmogus dirba, ir rasite greičiau.
  - title: Įrašykite vardą
    kind: do
    only: [iphone]
    away: true
    text: |
      Įrašykite vardą (1), pavyzdžiui, „Elektrikas Tomas“. Tada paspauskite **Atlikta** (2).
    image:
      src: media/shared/basics/contact-save-iphone.svg
      alt: 'Du „iPhone“ telefonai su nauju adresatu. 1 – apibrėžtas pirmasis laukelis vardui. 2 – įrašius vardą, apibrėžtas žodis viršuje dešinėje.'
      marked: [Atlikta]
    tip: Rašykite taip, kaip ieškosite. Prirašykite, kuo žmogus dirba, ir rasite greičiau.
---
Kai skambins iš išsaugoto numerio, ekrane matysite vardą, ne skaitmenis. Numerį rasite ir kontaktuose.
