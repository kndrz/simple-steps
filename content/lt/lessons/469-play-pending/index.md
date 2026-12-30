---
# Pamoka: „Google Play“ programėlės atsisiuntimas neprasideda (laukia eilėje) – pažiūrėti, kas atnaujinama, palaukti,
#   tada paleisti telefoną iš naujo ir patikrinti vietą. Ne mokinio tekstas.
# Kodėl ši pamoka: paspaudus „Įdiegti“ aplink programėlės ženklą tik sukasi ratas, ir žmonės mano, kad parduotuvė
#   sugedo, arba ieško programėlės kitose svetainėse. Šalia – 34 (programėlės diegimas), 33 (vieta telefone),
#   56 (telefono paleidimas iš naujo).
# Faktai (skaityta 2026-12-28):
# - „Samsung“ „Ką daryti, jei neveikia Google Play parduotuvė?“ (https://www.samsung.com/lt/support/mobile-devices/atsisiuntimo-google-play-store-parduotuveje-trikties-salinimas,
#   2021-05-14): užstrigęs „pending“ (laukiama) ekranas; „„Google Play Store“ vienu kartu gali atsisiųsti tik vieną
#   programėlę“; kai laisvos vietos mažiau nei 1 GB – atlaisvinti; paleisti iš naujo.
# - „Google Play“ pagalba lietuviškai „Programų atsisiuntimo problemų sprendimas atliekant pagrindinius trikčių šalinimo
#   veiksmus“ (https://support.google.com/googleplay/answer/7513003?hl=lt): patikrinti ryšį ir vietą saugykloje,
#   paleisti įrenginį iš naujo.
# - „Kaip atnaujinti programas sistemoje „Android““ (https://support.google.com/googleplay/answer/113412?hl=lt):
#   „profilio piktogramą“ › „Tvarkyti programas ir įrenginį“; „Yra naujinių“, „Atnaujinti viską“.
# - Lietuviško užrašo prie laukiančios programėlės niekas nematė, todėl pamoka jo necituoja – aprašo besisukantį ratą.
# Paveikslėliai: nauji bežodžiai media/shared/playwait/spinner.svg ir progress.svg; parduotuvės meniu – 227 pamokos
#   media/shared/appupdate/path-android.svg; paleidimas iš naujo – 56 pamokos media/shared/restart/restart-hold-android.svg.
id: 469-play-pending
status: published
unverified: "lietuviško „Google Play“ užrašo prie laukiančios programėlės niekas nematė"
order: 738
group: device
reviewed: 2026-12-28
title: „Google Play“ neatsisiunčia programėlės? Leiskite baigtis kitiems atsisiuntimams
summary: Norėjote įsidiegti programėlę, bet aplink jos piktogramą tik sukasi ratas? „Google Play“ atsisiunčia po vieną programėlę, todėl jūsiškė laukia eilėje. Leiskite baigtis kitiems atsisiuntimams, o jei nepadės, paleiskite telefoną iš naujo.
minutes: 3
recipe: how-to
level: everyday
teaches: [play-pending]
skills: {play-pending: 'Pradėti įstrigusį programėlės atsisiuntimą iš „Google Play“'}
uses: [install-app, restart-phone]
platforms: [android]
short:
  - „Google Play“ atsisiunčia po vieną programėlę. Jūsiškė laukia, kol baigsis kiti atsisiuntimai.
  - Parduotuvės viršuje paspauskite savo nuotrauką ar raidę, tada **Tvarkyti programas ir įrenginį** – ten matyti, ar atnaujinamos kitos programėlės.
  - Palaukite, kol jos bus atnaujintos, – tada prasidės ir jūsų atsisiuntimas.
  - Programėlė vis tiek laukia? Paleiskite telefoną iš naujo ir patikrinkite, ar jame yra laisvos vietos.
steps:
  - title: Kas tai?
    kind: read
    text: |
      Norėjote įsidiegti programėlę, bet aplink jos piktogramą tik sukasi ratas (1). Atsisiuntimas neprasideda. „Google Play“ atsisiunčia po vieną programėlę, todėl jūsiškė laukia eilėje.
    image:
      src: media/shared/playwait/spinner.svg
      alt: 'Programėlės puslapis „Google Play“ parduotuvėje. 1 – apibrėžta programėlės piktograma, aplink ją – besisukantis ratas.'
  - title: Ką darote?
    kind: read
    text: |
      Programėlė laukia jau kelias minutes. Ką darote?
    compare:
      - text: Ieškau programėlės kitoje svetainėje
        why: Ne. Programėlės iš kitų svetainių gali būti pavojingos.
        good: false
      - text: Pažiūriu, kas dar atsisiunčiama, ir palaukiu
        why: Tinka. Kai kiti atsisiuntimai baigsis, prasidės ir jūsiškis.
        good: true
  - title: Pažiūrėkite, kas atnaujinama
    kind: do
    away: true
    text: Parduotuvės viršuje dešinėje paspauskite savo nuotrauką ar raidę (1), tada **Tvarkyti programas ir įrenginį** (2). Atnaujinamos kitos programėlės? Palaukite, kol jos bus atnaujintos.
    image:
      src: media/shared/appupdate/path-android.svg
      alt: '„Android“ telefone – parduotuvė. 1 – paieškos juostos dešinėje apibrėžtas apskritas profilio ženklas. Šalia – atsidaręs meniu, 2 – apibrėžta pirmoji eilutė su keturių kvadratėlių ženklu.'
      marked: [Tvarkyti programas ir įrenginį]
  - title: Palaukite
    kind: do
    away: none
    text: Padėkite telefoną kelioms minutėms (1). Kai kiti atsisiuntimai baigsis, ratas aplink jūsų programėlės piktogramą ims pildytis – atsisiuntimas prasidėjo.
    image:
      src: media/shared/playwait/progress.svg
      alt: 'Programėlės piktograma su iš dalies užpildytu žaliu ratu ir laikrodis šalia. 1 – apibrėžtas laikrodis.'
  - title: Vis tiek laukia?
    kind: do
    away: true
    text: Palaikykite nuspaudę šoninį ir garsumo mygtukus (1). „Samsung“ telefone – garsumo mažinimo, „Pixel“ – didinimo. Kai ekrane atsiras dideli mygtukai, paspauskite **Paleisti iš naujo** (2).
    image:
      src: media/shared/restart/restart-hold-android.svg
      alt: 'Du telefonai. 1 – dešiniajame šone apibrėžti mygtukai. 2 – patamsėjusiame ekrane du apvalūs mygtukai, apibrėžtas apatinis su rodykle ratu.'
      marked: [Paleisti iš naujo]
    tip: Po paleidimo programėlė vis tiek laukia? Gal telefone trūksta vietos – padės pamoka „Atlaisvinkite vietos telefono atmintyje“.
---
Kaip įsidiegti programėlę, rodo pamoka [„Įsidiekite programėlę“](lesson:34-install-app).

Telefone trūksta vietos? Padės pamoka [„Atlaisvinkite vietos telefono atmintyje“](lesson:33-free-space).
