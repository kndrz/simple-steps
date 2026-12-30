---
# Pamoka: „Android“ telefonas įsijungė saugiuoju režimu – ekrano kampe užrašas, įdiegtos programėlės išjungtos. Paleisti
#   iš naujo; jei reikia – išjungti lėktuvo režimą; vėl tas pats – nuimti dėklą. Ne mokinio tekstas.
# Kodėl ši pamoka: dingus programėlėms žmonės mano, kad telefonas sugedo ar jas kažkas ištrynė, ir diegia jas iš naujo.
#   Šalia – 56 (telefono paleidimas iš naujo), 124 (lėktuvo režimas).
# Faktai (skaityta 2026-12-28):
# - „Samsung“ LT „Kaip įjungti mano „Galaxy“ prietaisą saugiu režimu“
#   (https://www.samsung.com/lt/support/mobile-devices/kaip-ijungti-mano-galaxy-prietaisa-saugiu-rezimu/, atnaujinta
#   2021-08-12): režimas vadinamas „Saugus režimas“; išeiti – „Paspauskite ir palaikykite maitinimo mygtuką.“,
#   „Palieskite „Paleisti iš naujo“.“
# - „Samsung“ US (https://www.samsung.com/us/support/answer/ANS00062983/, 2025-01-30): „"Safe mode" will display on the bottom
#   left corner of the screen“; „your device won't run any third-party apps“; režimas įsijungia laikant „Volume down“, kai
#   įsijungiant pasirodo logotipas; išeiti – paleisti iš naujo arba paspausti pranešimą „Safe mode is on“, tada „Turn off“.
# - „Google“ „Android“ pagalba (https://support.google.com/android/answer/7665064): „To exit safe mode, you can usually restart
#   your phone normally“; saugusis režimas nuima dalį pagrindinio ekrano valdiklių; po to – šalinti neseniai įdiegtas
#   programėles po vieną.
# - „Pixel“ (https://support.google.com/pixelphone/answer/2852139): „Safe mode“ ekrano apačioje; „Airplane mode is
#   automatically turned on when you enter safe mode“.
# - „Motorola“ lt (https://help.motorola.com/hc/3516/15/global/lt-lt/CGjcb1208210742.html): „negalėsite naudoti jokių
#   atsisiųstų programų“.
# - Dėklas, spaudžiantis garsumo mažinimo mygtuką telefonui įsijungiant, – mūsų išvada iš „Samsung“ įjungimo būdo;
#   šaltiniai to tiesiai nesako.
# Paveikslėliai: nauji bežodžiai media/shared/safemode/; paleidimas – 56 pamokos media/shared/restart/restart-hold-android.svg;
#   lėktuvo režimas – 124 pamokos media/shared/airplane/airplane-android.svg.
id: 458-safe-mode
status: published
unverified: "užrašą „Saugus režimas“ ekrano kampe rodo „Samsung“ puslapis; kitų gamintojų telefonuose žodžiai gali skirtis"
order: 727
group: device
reviewed: 2026-12-28
title: Ekrano kampe užrašas „Saugus režimas“? Paleiskite telefoną iš naujo
summary: Dalis programėlių dingo, o ekrano apačioje parašyta „Saugus režimas“? Telefonas įsijungė saugiuoju režimu. Programėlės neištrintos – grįš, kai telefoną paleisite iš naujo.
minutes: 2
recipe: how-to
level: everyday
teaches: [safe-mode]
skills: {safe-mode: Išjungti telefono saugųjį režimą}
uses: [restart-phone, airplane-mode]
platforms: [android]
short:
  - Užrašas „Saugus režimas“ reiškia, kad jūsų įdiegtos programėlės laikinai išjungtos. Jos neištrintos.
  - Paleiskite telefoną iš naujo – užrašas dings, o programėlės grįš.
  - Viršuje matyti lėktuvas? Išjunkite lėktuvo režimą.
  - Užrašas vėl atsirado? Nuimkite dėklą ir paleiskite telefoną iš naujo dar kartą.
steps:
  - title: Kas tai?
    kind: read
    text: |
      Ekrano apačioje kairėje parašyta „Saugus režimas“ (1), o dalies programėlių nėra. Telefonas įsijungė saugiuoju režimu. Jūsų įdiegtos programėlės neištrintos – tik laikinai išjungtos.
    image:
      src: media/shared/safemode/label.svg
      alt: 'Telefono pradžios ekranas su keliomis programėlėmis ir tuščiomis vietomis. 1 – apačioje kairėje apibrėžtas užrašas.'
  - title: Ką darote?
    kind: read
    text: |
      Dingo pokalbių programėlė. Ką darote?
    compare:
      - text: Diegiu ją iš naujo
        why: Ne. Ji neištrinta – grįš, kai telefoną paleisite iš naujo.
        good: false
      - text: Paleidžiu telefoną iš naujo
        why: Tinka. Telefonas pasileis įprastai, ir programėlės grįš.
        good: true
  - title: Paleiskite telefoną iš naujo
    kind: do
    away: true
    text: Palaikykite nuspaudę šoninį ir garsumo mygtukus (1). „Samsung“ telefone – garsumo mažinimo, „Pixel“ – didinimo. Kai ekrane atsiras dideli mygtukai, paspauskite **Paleisti iš naujo** (2).
    image:
      src: media/shared/restart/restart-hold-android.svg
      alt: 'Du telefonai. 1 – dešiniajame šone apibrėžti mygtukai. 2 – patamsėjusiame ekrane du apvalūs mygtukai, apibrėžtas apatinis su rodykle ratu.'
      marked: [Paleisti iš naujo]
    tip: Telefonas paprašė kodo? Taip ir turi būti – įrašykite jį.
  - title: Patikrinkite lėktuvo režimą
    kind: do
    away: true
    text: Pažiūrėkite į ekrano viršų. Jei ten lėktuvas, perbraukite žemyn nuo viršaus (1) ir paspauskite mygtuką su lėktuvu (2). Lėktuvas viršuje (3) dings.
    image:
      src: media/shared/airplane/airplane-android.svg
      alt: 'Telefonas su greitųjų nustatymų mygtukais. 1 – rodyklė žemyn nuo ekrano viršaus. 2 – apibrėžtas mėlynas mygtukas su lėktuvu. Dešinėje padidintas ekrano viršus; 3 – apibrėžtas lėktuvas šalia baterijos.'
    tip: Kai kurie telefonai, įjungdami saugųjį režimą, įjungia ir lėktuvo režimą. Lėktuvo nėra? Šį žingsnį praleiskite.
  - title: Užrašas vėl atsirado?
    kind: do
    away: none
    text: Telefonas vėl pasileido saugiuoju režimu? Nuimkite dėklą (1) – jis gali spausti garsumo mažinimo mygtuką (2). Tada paleiskite telefoną iš naujo dar kartą.
    image:
      src: media/shared/safemode/case.svg
      alt: 'Telefono šonas dėkle. 1 – apibrėžtas nuo telefono nuimamas dėklas, šalia rodyklė. 2 – apibrėžtas apatinis garsumo mygtukas.'
    tip: Nepadėjo? Kalta gali būti neseniai įdiegta programėlė. Ištrinkite naujausią ir vėl paleiskite telefoną iš naujo.
---
Kaip paleisti iš naujo užstrigusį telefoną, rodo pamoka [„Telefonas užstrigo? Paleiskite jį iš naujo“](lesson:56-restart-phone).

Kaip įjungti ir išjungti lėktuvo režimą, rodo pamoka [„Įjunkite ir išjunkite lėktuvo režimą“](lesson:124-airplane-mode).
