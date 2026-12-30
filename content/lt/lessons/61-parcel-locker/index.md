---
# Pirmųjų žingsnių pamoka: siunta sekama iš parduotuvės laiško ir atsiimama iš paštomato kodu. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-25:
# - Paštomatai Lietuvoje (Omniva, LP Express, DPD, Smartposti) atidaromi kodu iš žinutės. DPD: „tap the screen,
#   click “Collect a parcel”, enter the PIN code you received in an SMS message. A compartment will open with your
#   parcel inside. Take out the parcel and close the door.“ (https://www.dpd.com/lt/en/faq/kaip-atsiimti-siunta-is-siuntu-terminalo-tasko/,
#   skaityta 2026-12-25). Omniva: kodas „by SMS or email“, ekrane „Receive parcel“, įveskite kodą, durelės atsidaro,
#   neatsiimta per 7 dienas grįžta siuntėjui (https://www.omniva.lt/private/parcel/how_to_receive_a_parcel_from_parcel_machine,
#   skaityta 2026-12-25). Omniva paštomatas su klaviatūra: „Press START… Enter the 6-digit door code… from SMS or in
#   the Omniva app… Press OK“ (https://www.omniva.lt/en/keypad-parcel-machine/, skaityta 2026-12-25).
# - Mygtukų žodžiai lietuviškai skiriasi pagal tarnybą ir nepatikrinti, todėl tekstas sako vietą („mygtukas siuntai
#   atsiimti“), ne žodį. Patikrinkite prie tikro paštomato.
# - Sukčių žinutės apie „sulaikytą siuntą“ su nuoroda sumokėti – žinomas būdas; Omniva: „Omniva never asks customers
#   for credit card details“ (https://omniva.ee/scam-messages, skaityta 2026-12-25). Todėl sekimas – iš parduotuvės
#   laiško ar užsakymo, ne iš žinutės su nuoroda.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/parcel/*.svg).
id: 61-parcel-locker
status: published
order: 160
group: life
reviewed: 2026-12-25
title: Sekite siuntą ir atsiimkite ją iš paštomato
summary: Užsisakėte prekę internetu? Pažiūrėkite, kur siunta, o paštomate atidarykite dureles kodu iš žinutės.
minutes: 4
recipe: how-to
level: everyday
teaches: [parcel-locker]
skills: {parcel-locker: Sekti siuntą ir atsiimti ją iš paštomato}
platforms: [android, iphone]
short:
  - Kur siunta? Atidarykite parduotuvės laišką apie užsakymą ir paspauskite siuntos sekimo nuorodą.
  - Siunta paštomate? Gausite žinutę su paštomato adresu ir kodu.
  - Prie paštomato paspauskite mygtuką siuntai atsiimti ir įrašykite kodą. Durelės atsidarys.
  - Žinutėje su nuoroda prašoma sumokėti už siuntą? Nuorodos nespauskite. Siuntą tikrinkite parduotuvės laiške ar siuntų tarnybos programėlėje.
steps:
  - title: Kam to reikia
    kind: read
    text: Siuntą iš paštomato galite atsiimti bet kuriuo paros metu. Kai ji atkeliaus, gausite žinutę su kodu. Tuo kodu atidarysite dureles.
    image:
      src: media/shared/parcel/parcel-idea.svg
      alt: 'Kairėje – telefonas su žinute, joje – šešių ženklų kodas. Rodyklė veda į paštomatą dešinėje: vienos jo durelės atidarytos, viduje – dėžė.'
  - title: Pažiūrėkite, kur siunta
    kind: do
    away: true
    text: |
      Atidarykite parduotuvės laišką apie užsakymą. Paspauskite siuntos sekimo nuorodą (1). Atsidarys puslapis, kuriame matysite, kur siunta dabar.
    image:
      src: media/shared/parcel/parcel-track.svg
      alt: 'Du telefonai. 1 – laiške apie užsakymą apibrėžtas mėlynas mygtukas. Paskui puslapis su siuntos keliu: trys žali taškai ir vienas tuščias.'
    tip: Laiško neradote? Parduotuvės svetainėje atidarykite savo užsakymus. Siuntos dar nėra? Grįžkite prie šios pamokos, kai ji atkeliaus.
  - title: Raskite kodą
    kind: do
    away: true
    sensitive: true
    text: |
      Atidarykite žinutes arba el. paštą. Siuntų tarnybos žinutėje rasite paštomato adresą ir kodą (1). Su telefonu eikite prie to paštomato.
    image:
      src: media/shared/parcel/parcel-code.svg
      marked: [kodą]
      alt: 'Telefonas su žinutėmis. Apatinėje žinutėje – šešių ženklų kodas. Dešinėje ta žinutė padidinta, kodas apibrėžtas (1).'
    tip: Siunta paštomate laukia tik kelias dienas. Kiek dienų – parašyta žinutėje.
    warning: 'Žinutėje su nuoroda prašoma sumokėti ar įrašyti kortelės duomenis? Nuorodos nespauskite – tai sukčiai.'
  - title: Atidarykite dureles
    kind: do
    away: none
    sensitive: true
    text: |
      Prie paštomato paspauskite mygtuką siuntai atsiimti (1). Įrašykite kodą iš žinutės (2). Atsidarys durelės: paimkite siuntą ir jas uždarykite.
    image:
      src: media/shared/parcel/parcel-open.svg
      alt: 'Paštomato ekranas. 1 – apibrėžtas viršutinis mėlynas mygtukas. 2 – kitame ekrane apibrėžtas šešių ženklų kodo laukelis virš skaičių. Dešinėje – atidarytos durelės, viduje dėžė.'
    tip: Ekrano nėra, tik klaviatūra? Paspauskite didįjį mygtuką, įrašykite kodą ir patvirtinkite. Kodas netinka? Patikrinkite, ar esate prie to paštomato, kurio adresas nurodytas žinutėje.
---
Siuntą atsiimkite per kelias dienas, kitaip ji grįš siuntėjui. Kiek dienų ji lauks, parašyta žinutėje.
