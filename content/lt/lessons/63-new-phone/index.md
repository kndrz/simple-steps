---
# Kasdienė pamoka: perkelti nuotraukas, adresatus ir programėles į naują telefoną. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-25:
# - „Android“ (https://support.google.com/android/answer/13761358?hl=lt): abu telefonai įkrauti, internetas
#   (geriausia „Wi-Fi“); naujajame „Pradėti“, „Wi-Fi“; laido klausia – laidas arba „Nėra laido“ › „Kitas“ › senojo
#   telefono PIN kodas; senajame „Kitas“, patikrinti, ar kodai sutampa, „Kopijuoti“, pasirinkti, „Kopijuoti“.
#   Perkelti galima vieną kartą, geriausia nustatant; trunka nuo kelių minučių iki kelių valandų. Neperkeliama:
#   atsisiuntimai, ne „Play“ programėlės, kai kurių programėlių duomenys (WhatsApp – savo atsarginė kopija).
# - „iPhone“ (https://support.apple.com/lt-lt/102659, https://support.apple.com/lt-lt/guide/iphone/iph1fd7e482f/ios):
#   senasis atrakintas, prie „Wi-Fi“, „Bluetooth“ įjungtas; naująjį įjungti ir padėti šalia; „vykdykite ekrane
#   pateikiamas instrukcijas“; pasirinkti, kaip perkelti; laikyti šalia ir prijungtus prie maitinimo, kol baigsis.
#   Mygtukų pavadinimų lietuviškai puslapiai neduoda, todėl jų nerašome. Iš „Android“: naujajame „Iš „Android““,
#   senajame programa „Perkėlimas į „iOS““.
# - Lietuviški žodžiai iš pagalbos puslapių, niekas neperkėlė tikrų telefonų: todėl unverified.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/new-phone/*.svg).
id: 63-new-phone
status: published
unverified: "„Android“ žodžiai („Pradėti“, „Nėra laido“, „Kitas“, „Kopijuoti“) ir „iPhone“ programų vardai – iš oficialių „Google“ ir „Apple“ pagalbos puslapių lietuviškai (2026-12-25); niekas neperkėlė tikrų telefonų"
order: 290
group: device
reviewed: 2026-12-25
title: Perkelkite viską į naują telefoną
summary: Naujas telefonas? Nuotraukas, adresatus ir programėles jis pasiims iš senojo pats.
minutes: 5
recipe: how-to
level: everyday
teaches: [move-phone]
skills: {move-phone: Perkelti viską į naują telefoną}
platforms: [android, iphone]
short:
  - Įkraukite abu telefonus ir padėkite šalia. Jei galite, pamoką atidarykite kompiuteryje – telefonai bus užimti.
  - Įjunkite naująjį ir darykite, ką rodo jo ekranas.
  - Senajame iššokusiame lange paspauskite mygtuką ir patvirtinkite.
  - Palaukite, kol perkėlimas baigsis – tai gali užtrukti valandą.
  - Senojo netrinkite, kol nepatikrinote naujojo.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 7 warning: the sign-in and bank apps that must be set up again on a new phone (Smart-ID)
steps:
  - title: Kaip tai veikia
    kind: read
    text: Naujas telefonas (2) pats nusikopijuoja viską iš senojo (1) – nuotraukas, adresatus, programėles. Jie turi būti šalia ir prie „Wi-Fi“. Senajame niekas nedingsta.
    image:
      src: media/shared/new-phone/two-phones.svg
      alt: 'Du telefonai, tarp jų rodyklė ir „Wi-Fi“ ženklas. 1 – kairėje senasis su programėlėmis. 2 – dešinėje naujasis, kuriame sukasi ratas.'
  - title: Pasiruoškite
    kind: do
    away: none
    sensitive: false
    text: Įkraukite abu telefonus – senąjį (1) ir naująjį (2). Senajame įjunkite „Wi-Fi“ ir „Bluetooth“. Prisiminkite senojo kodą ir „Google“ ar „Apple“ paskyros slaptažodį. Turite kompiuterį ar planšetę? Šią pamoką atidarykite ten – telefonai bus užimti.
    image:
      src: media/shared/new-phone/charge.svg
      alt: 'Du telefonai su įkrovikliais, tarp jų „Wi-Fi“ ženklas. 1 – kairėje senasis. 2 – dešinėje naujasis.'
    tip: 'Numeris – SIM kortelėje: perkelkite ją į naująjį arba pasirinkite ekrane siūlomą eSIM. Naudojate „WhatsApp“? Senajame dabar padarykite jos atsarginę kopiją: „WhatsApp“ › Nustatymai › Pokalbiai.'
  - title: Įjunkite naująjį
    kind: do
    only: [android]
    away: true
    text: Įjunkite naująjį, paspauskite „Pradėti“ ir prisijunkite prie „Wi-Fi“. Paklaus laido? Paspauskite **Nėra laido** (1), tada „Kitas“ ir įveskite senojo kodą. „Samsung“ rodo QR kodą? Nuskaitykite jį senuoju.
    image:
      src: media/shared/new-phone/android-no-cable.svg
      alt: 'Naujo telefono nustatymo langas su kištuko paveikslėliu. 1 – apačioje kairėje apibrėžtas mygtukas be rėmelio.'
      marked: [Nėra laido]
    tip: Senasis – „iPhone“? Naujasis telefonas pats parodys, ką daryti.
  - title: Įjunkite naująjį
    kind: do
    only: [iphone]
    away: true
    text: Atrakinkite senąjį ir šalia įjunkite naująjį. Senajame paspauskite iššokusio lango mygtuką (1). Senojo kamerą laikykite virš mėlyno debesėlio naujajame, tada ten įveskite senojo kodą.
    image:
      src: media/shared/new-phone/iphone-old-card.svg
      alt: 'Senasis „iPhone“, apačioje iššokęs langas. 1 – apibrėžtas mėlynas mygtukas lango apačioje.'
    tip: 'Langas neiššoko? Įjunkite „Bluetooth“ ir paleiskite abu telefonus iš naujo. Nespauskite „Nustatyti be kito įrenginio“. Senasis – „Android“? Naujajame pasirinkite „Iš „Android““, o senajame atidarykite programėlę „Perkėlimas į „iOS““.'
  - title: Perkelkite ir palaukite
    kind: do
    only: [android]
    away: true
    text: Senajame iššoks langas. Paspauskite **Kitas** ir patikrinkite, ar kodai abiejuose sutampa. Tada **Kopijuoti** (1). Paklaus, ką kopijuoti? Palikite viską pažymėtą ir tęskite. Palaukite, kol perkėlimas baigsis – telefonai turi būti šalia, prie įkroviklio.
    image:
      src: media/shared/new-phone/android-copy.svg
      alt: 'Senasis telefonas, apačioje iššokęs langas. 1 – apibrėžtas geltonas mygtukas dešinėje apačioje.'
      marked: [Kopijuoti]
      unmarked: {Kitas: earlier}
    tip: Senajame niekas neiššoko? Atidarykite „Google“ programėlę ir paieškoje įrašykite „set up my device“.
  - title: Perkelkite ir palaukite
    kind: do
    only: [iphone]
    away: none
    text: Naujajame pasirinkite perkelti tiesiai iš senojo „iPhone“ (1). Palaukite, kol perkėlimas baigsis – telefonai turi būti šalia, prie įkroviklio.
    image:
      src: media/shared/new-phone/iphone-choose.svg
      alt: 'Naujojo „iPhone“ langas su dviem pasirinkimais. 1 – apibrėžtas viršutinis, su rodykle.'
  - title: Patikrinkite
    kind: do
    away: none
    sensitive: false
    text: Naujajame atidarykite nuotraukas ir adresatus (1). Viskas vietoje? Perkėlimas pavyko.
    image:
      src: media/shared/new-phone/new-home-check.svg
      alt: 'Naujo telefono pradžios ekranas. 1 – apibrėžtos dvi pirmosios programėlės: nuotraukos ir adresatai.'
    warning: „Smart-ID“ ir banko programėlę naujajame reikės įjungti iš naujo – dažnai su senuoju telefonu. Senojo netrinkite, kol jos neveiks, ir dar kelias savaites.
    tip: Ausines ir laikrodį prijunkite iš naujo.
---
Senąjį telefoną prieš atiduodami ar parduodami turėsite išvalyti – tam bus atskira pamoka.
