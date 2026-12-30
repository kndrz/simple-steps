---
# Saugumo pamoka: alergijos, ligos ir vaistai telefono pagalbos informacijoje (medicininė kortelė). Ne mokinio tekstas.
# Kodėl ši pamoka: nelaimės atveju medikai užrakintame telefone gali pamatyti, kam žmogus alergiškas ir kokius vaistus
#   vartoja; 60 pamoka toje pačioje vietoje įrašo artimojo numerį ir įjungia rodymą užrakintame ekrane.
# Faktai (skaityta 2026-12-28):
# - „iPhone“ (https://support.apple.com/lt-lt/guide/iphone/iph08022b192/ios, „„Medicininės kortelės“ nustatymas ir
#   peržiūra“): „Sveikata“ › nuotrauka › „Medicininė kortelė“ › „Pradėti“ arba „Redaguoti“ › įvesti informaciją ›
#   „Atlikta“; „Redaguoti“ › apačioje „Rodyti, kai užrakintas“. Pirmosios pagalbos teikėjas kortelę gali peržiūrėti
#   užrakintame ekrane.
# - „Samsung“ (https://www.samsung.com/lt/support/mobile-devices/how-to-use-galaxy-device-in-an-emergency-to-contact-emergency-contacts-and-view-important-medical-information/,
#   atnaujinta 2023-01-04): „Nustatymai“ › „Saugumas ir pavojus“ › „Medicininiai duomenys“ › įvesti › „Išsaugoti“;
#   yra ir rodymo užrakintame ekrane jungiklis. Puslapyje daug klaidų, todėl jungiklio pavadinimo necituojame.
# - Kiti „Android“ (https://support.google.com/android/answer/9319337?hl=lt): programa „Saugumas“ › „Jūsų informacija“ ›
#   „Medicininė informacija“ › sąrašo elementas (pvz., kraujo grupė, alergijos, vaistai).
# - Laukelių pavadinimų niekas nematė, todėl tekstas juos apibūdina, o ne cituoja.
# Paveikslėliai: 60 pamokos piešiniai su tais pačiais alt ir nauji piešiniai be žodžių media/shared/medinfo/.
# Šalia: 60 (artimojo numeris užrakintame ekrane), 126 (pagalbos skambutis šoniniais mygtukais).
id: 390-medical-info
status: published
unverified: "Visi lietuviški žodžiai paimti iš „Apple“, „Samsung“ ir „Google“ pagalbos puslapių, nuo tikro ekrano dar neperskaityti; laukelių pavadinimų niekas nematė"
order: 659
group: safe
reviewed: 2026-12-28
title: Alergija vaistams? Įrašykite ją telefono pagalbos informacijoje
summary: Nelaimės atveju medikai net užrakintame telefone pamatys, kam esate alergiški, kokiomis ligomis sergate ir kokius vaistus vartojate.
minutes: 4
recipe: how-to
level: everyday
teaches: [medical-info]
uses: [emergency-contact]
skills: {medical-info: Įrašyti sveikatos informaciją telefone}
platforms: [android, iphone]
short:
  - Telefone galite įrašyti alergijas, ligas ir vaistus. Jie bus matomi net užrakintame ekrane.
  - „Samsung“ telefone atidarykite programėlę **Nustatymai**, paspauskite **Saugumas ir pavojus**, tada **Medicininiai duomenys**.
  - „iPhone“ telefone atidarykite programėlę **Sveikata**, paspauskite savo nuotrauką ir **Medicininė kortelė**.
  - Įrašykite, kam esate alergiški, kokiomis ligomis sergate ir kokius vaistus vartojate.
  - Kodų čia nerašykite – šią informaciją gali matyti bet kas.
steps:
  - title: Kam to reikia
    kind: read
    text: Užrakintame ekrane yra mygtukas „Pagalba“ arba „Pagalbos skambutis“ (1). Jį paspaudęs medikas pamatys jūsų alergijas, ligas ir vaistus (2) – be jūsų kodo.
    image:
      src: media/shared/medinfo/why.svg
      alt: 'Du telefonai. Kairėje užrakintas ekranas, 1 – apačioje apibrėžtas mygtukas. Dešinėje sveikatos informacija, 2 – apibrėžtos trys eilutės su tabletės, kraujo lašo ir širdelės ženklais.'
  - title: Atidarykite saugumo nustatymus
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite **Saugumas ir pavojus** (1) – eilutę su raudonu skydo ženklu.
    image:
      src: media/shared/emergency/android-safety.svg
      alt: 'Telefone nustatymų sąrašas. 1 – apibrėžta eilutė su raudonu skydo ženklu.'
      marked: [Saugumas ir pavojus]
      unmarked: {Nustatymai: earlier}
    tip: 'Tokios eilutės nėra? Kituose telefonuose atidarykite programėlę „Saugumas“ ir paspauskite „Jūsų informacija“.'
  - title: Įrašykite sveikatos informaciją
    kind: do
    only: [android]
    away: true
    text: Paspauskite **Medicininiai duomenys** (1). Įrašykite alergijas, ligas ir vaistus (2), tada paspauskite **Išsaugoti**.
    image:
      src: media/shared/medinfo/android-fill.svg
      alt: 'Du telefonai. 1 – kairėje, saugumo nustatymuose, apibrėžta eilutė su širdele. 2 – dešinėje apibrėžti keli užpildyti laukeliai.'
      marked: [Medicininiai duomenys]
      unmarked: {Išsaugoti: later}
    tip: Programėlėje „Saugumas“ paspauskite „Medicininė informacija“ ir pasirinkite, ką pildysite.
  - title: Atidarykite medicininę kortelę
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Sveikata**. Viršuje paspauskite savo nuotrauką (1), tada **Medicininė kortelė** (2).
    image:
      src: media/shared/emergency/iphone-health.svg
      alt: 'Du „iPhone“ telefonai. 1 – programėlės viršuje dešinėje apibrėžta apvali nuotrauka. 2 – kitame lange apibrėžta eilutė su raudona žvaigždute.'
      marked: [Medicininė kortelė]
      unmarked: {Sveikata: earlier}
    tip: „Sveikata“ – balta programėlė su raudona širdele.
  - title: Įrašykite sveikatos informaciją
    kind: do
    only: [iphone]
    away: true
    text: Paspauskite **Redaguoti** arba **Pradėti**. Laukeliuose įrašykite ligas, alergijas ir vaistus (1). Viršuje paspauskite **Atlikta** (2).
    image:
      src: media/shared/medinfo/iphone-fill.svg
      alt: 'Telefone medicininės kortelės redagavimo puslapis. 1 – apibrėžti keli užpildyti laukeliai. 2 – viršuje dešinėje apibrėžtas mygtukas.'
      marked: [Atlikta]
      unmarked: {Redaguoti: earlier, Pradėti: earlier}
    tip: Slinkite į apačią – jungiklis „Rodyti, kai užrakintas“ turi būti įjungtas.
---
Pradėjote vartoti naujus vaistus ar kurių nors nebevartojate? Atnaujinkite informaciją telefone.

Užrakintame ekrane informacija matoma tik tada, kai įjungtas toks rodymas. Kaip jį įjungti ir kaip ten įrašyti artimojo numerį, rodo pamoka [„Artimojo numeris užrakintame ekrane“](lesson:60-emergency-contact).
