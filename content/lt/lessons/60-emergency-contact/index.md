---
# Kasdienė pamoka: artimojo numeris užrakintame telefono ekrane (skubios pagalbos kontaktas). Ne mokinio tekstas.
# Faktai patikrinti 2026-12-25:
# - „iPhone“ (https://support.apple.com/lt-lt/guide/iphone/iph08022b192/ios, „Medicininės kortelės nustatymas ir
#   peržiūra“): „Sveikata“ › nuotrauka › „Medicininė kortelė“ › „Pradėti“ arba „Redaguoti“ › „Adresatai nelaimės
#   atveju“ › „Įtraukti adresatą nelaimės atveju“ › „Atlikta“; apačioje „Rodyti, kai užrakintas“. Užrakintame
#   ekrane: perbraukti aukštyn (su mygtuku – paspausti jį) › „Pagalba“ › „Medicininė kortelė“.
#   EN: https://support.apple.com/105072.
# - „Samsung“ (https://www.samsung.com/lt/support/mobile-devices/how-to-use-galaxy-device-in-an-emergency-to-contact-emergency-contacts-and-view-important-medical-information/):
#   „Nustatymai“ › „Saugumas ir pavojus“ › avarinių kontaktų eilutė › „Pridėti narį“ › „Atlikta“; jungiklis
#   „Rodyti užrakintame ekrane“. Užrakintame ekrane: „Pagalbos skambutis“. Puslapio žodžiai su klaidomis
#   („Pagalbos tamybų nr.“), tad kontaktų eilutės pavadinimo nerašome.
# - Kiti „Android“ (https://support.google.com/android/answer/9319337?hl=lt): programa „Saugumas“ › „Jūsų
#   informacija“ › „Kritinės padėties kontaktai“ › „Pridėti kontaktą“; „Kritinės padėties informacijos prieiga“ ›
#   „Rodyti, kai užrakinta“. Užrakintame ekrane: perbraukti aukštyn › „Kritinė padėtis“ › „Peržiūrėti kritinės
#   padėties informaciją“.
# - Visi paryškinti ir kabutėse rašomi žodžiai sutikrinti su šiais oficialiais lietuviškais puslapiais (2026-12-25);
#   nuo tikro ekrano dar neperskaityti: todėl unverified.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/emergency/*.svg).
id: 60-emergency-contact
status: published
unverified: "Visi lietuviški žodžiai sutikrinti su oficialiais „Apple“, „Samsung“ ir „Google“ pagalbos puslapiais lietuviškai (2026-12-25), bet nuo tikro ekrano dar neperskaityti"
order: 285
group: safe
reviewed: 2026-12-25
title: Artimojo numeris užrakintame ekrane
summary: Nutiko nelaimė arba pametėte telefoną? Kitas žmogus užrakintame ekrane pamatys, kam skambinti.
minutes: 4
recipe: how-to
level: everyday
sensitive: true
teaches: [emergency-contact]
skills: {emergency-contact: Parodyti artimojo numerį užrakintame ekrane}
platforms: [android, iphone]
short:
  - Telefonas gali rodyti artimojo numerį net užrakintas. Kodo jis neatskleidžia.
  - „iPhone“ telefone atidarykite programėlę **Sveikata**, paspauskite savo nuotrauką, tada **Medicininė kortelė**.
  - „Samsung“ telefone atidarykite programėlę **Nustatymai** ir paspauskite **Saugumas ir pavojus**, kituose telefonuose atidarykite programėlę „Saugumas“.
  - Įtraukite artimąjį ir įjunkite rodymą užrakintame ekrane.
  - 'Pasitikrinkite užrakintame ekrane: „iPhone“ telefone paspauskite „Pagalba“ ir „Medicininė kortelė“, „Samsung“ – „Pagalbos skambutis“ ir žalią rinktuvo ženklą.'
steps:
  - title: Kaip tai veikia
    kind: read
    text: Užrakintame ekrane yra mygtukas „Pagalba“ arba „Pagalbos skambutis“ (1). Jį paspaudęs bet kas pamatys jūsų artimojo vardą (2) ir galės jam paskambinti – be jūsų kodo. Kodas lieka paslaptis.
    image:
      src: media/shared/emergency/lock-emergency.svg
      alt: 'Du telefonai. Kairėje užrakintas ekranas su klaviatūra kodui, 1 – apačioje apibrėžtas mygtukas. Dešinėje pagalbos informacija, 2 – viršuje apibrėžta eilutė su žmogaus ženklu ir širdele.'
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
    tip: '„Sveikata“ – balta programėlė su raudona širdele. Matote mygtuką „Pradėti“? Paspauskite jį.'
  - title: Įtraukite artimąjį
    kind: do
    only: [android]
    away: true
    text: Paspauskite avarinių kontaktų eilutę. Tada paspauskite **Pridėti narį** (1), pasirinkite artimąjį ir paspauskite **Atlikta**.
    image:
      src: media/shared/emergency/android-add.svg
      alt: 'Telefone kontaktų puslapis. 1 – apibrėžta eilutė su pliusu.'
      marked: [Pridėti narį]
      unmarked: {Atlikta: later}
    tip: Programėlėje „Saugumas“ paspauskite „Kritinės padėties kontaktai“, tada „Pridėti kontaktą“.
  - title: Įtraukite artimąjį
    kind: do
    only: [iphone]
    away: true
    text: Paspauskite **Redaguoti**. Slinkite iki skilties „Adresatai nelaimės atveju“ ir paspauskite **Įtraukti adresatą nelaimės atveju** (1). Pasirinkite artimąjį.
    image:
      src: media/shared/emergency/iphone-add.svg
      alt: 'Telefone redagavimo puslapis. 1 – apibrėžta eilutė su žaliu pliusu.'
      marked: [Įtraukti adresatą nelaimės atveju]
      unmarked: {Redaguoti: earlier}
    tip: Telefonas paklaus, kas jums tas žmogus. Pasirinkite, pavyzdžiui, „Sutuoktinis“ ar „Draugas“. Kitų laukelių pildyti nebūtina.
  - title: Rodykite numerį užrakintame ekrane
    kind: do
    only: [android]
    away: true
    text: Tame pačiame puslapyje įjunkite jungiklį **Rodyti užrakintame ekrane** (1).
    image:
      src: media/shared/emergency/android-show-locked.svg
      alt: 'Telefone kontaktų puslapis. 1 – viršuje apibrėžtas jungiklis.'
      marked: [Rodyti užrakintame ekrane]
    tip: Programėlėje „Saugumas“ paspauskite „Kritinės padėties informacijos prieiga“, tada įjunkite jungiklį „Rodyti, kai užrakinta“.
  - title: Rodykite numerį užrakintame ekrane
    kind: do
    only: [iphone]
    away: true
    text: Slinkite į apačią ir įjunkite jungiklį **Rodyti, kai užrakintas** (1). Viršuje paspauskite **Atlikta**.
    image:
      src: media/shared/emergency/iphone-show-locked.svg
      alt: 'Telefone redagavimo puslapio apačia. 1 – apibrėžtas pirmasis jungiklis.'
      marked: ['Rodyti, kai užrakintas']
      unmarked: {Atlikta: later}
  - title: Pasitikrinkite
    kind: do
    only: [android]
    away: true
    text: Nerinkite jokio numerio. Užrakintame ekrane perbraukite aukštyn. Paspauskite „Pagalbos skambutis“ (1), tada žalią rinktuvo ženklą. Matote artimojo vardą (2)?
    image:
      src: media/shared/emergency/lock-emergency.svg
      alt: 'Du telefonai. Kairėje užrakintas ekranas su klaviatūra kodui, 1 – apačioje apibrėžtas mygtukas. Dešinėje pagalbos informacija, 2 – viršuje apibrėžta eilutė su žmogaus ženklu ir širdele.'
    warning: Paskambinote? Pasakykite, kad suklydote.
    tip: Kituose telefonuose paspauskite „Kritinė padėtis“, tada „Peržiūrėti kritinės padėties informaciją“.
  - title: Pasitikrinkite
    kind: do
    only: [iphone]
    away: true
    text: Nerinkite jokio numerio. Užrakintame ekrane perbraukite aukštyn. Apačioje paspauskite „Pagalba“ (1), tada „Medicininė kortelė“. Matote artimojo vardą (2)?
    image:
      src: media/shared/emergency/lock-emergency.svg
      alt: 'Du telefonai. Kairėje užrakintas ekranas su klaviatūra kodui, 1 – apačioje apibrėžtas mygtukas. Dešinėje pagalbos informacija, 2 – viršuje apibrėžta eilutė su žmogaus ženklu ir širdele.'
    warning: Paskambinote? Pasakykite, kad suklydote.
    tip: Telefonas su mygtuku apačioje? Užuot braukę, paspauskite jį.
---
Ten pat galite įrašyti alergijas ar vaistus. Juos matys kiekvienas, paspaudęs „Pagalba“, – ir medikai.
