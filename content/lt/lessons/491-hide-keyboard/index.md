---
# Pamoka: telefone paslėpti klaviatūrą, kai ji uždengia mygtuką, kurį reikia paspausti, ir vėl ją atidaryti. Ne mokinio
#   tekstas.
# Kodėl ši pamoka: pildant formą (registracija, užsakymas, prisijungimas) mygtukas „Toliau“ ar „Siųsti“ lieka po
#   klaviatūra. Pradedantieji nežino, kaip ją paslėpti, todėl uždaro programėlę ir viską rašo iš naujo arba kelis
#   kartus grįžta atgal ir praranda tai, ką parašė. Šalia – 23 (rašyti ir taisyti tekstą).
# Faktai (skaityta 2026-12-28):
# - „Android“ kūrėjų puslapis „Handle input method visibility“ (https://developer.android.com/training/keyboard-input/visibility):
#   klaviatūrą naudotojas paslepia sistemos valdikliu, pavyzdžiui, mygtuku „Atgal“ („The user presses the back key or
#   swipe gestures with the back navigation“).
# - „Google“ „Android“ pagalba „Get around on your Android phone“ (https://support.google.com/android/answer/9079644):
#   naršant gestais grįžtama perbraukus nuo kairiojo ar dešiniojo ekrano krašto, naršant trimis mygtukais – mygtuku
#   „Back“.
# - AOSP „SystemUI“ (NavigationBarFragment, NAVIGATION_HINT_BACK_ALT; kopija
#   https://gitlab.e.foundation/e/os/android_frameworks_base/-/commit/137ae697c359bcf7b97c7d6597fa433b23478488): kol
#   atidaryta klaviatūra, mygtukas „Atgal“ rodomas kaip jos paslėpimo mygtukas – trijų mygtukų juostoje rodyklė žemyn.
# - „Samsung“ bendruomenė (https://eu.community.samsung.com/t5/galaxy-s23-series/minor-suggestion-show-button-to-hide-keyboard/td-p/7505304):
#   Nustatymai › Ekranas › Naršymo juosta › „Show button to hide keyboard“ – naršant braukimo gestais, klaviatūros
#   paslėpimo mygtukas rodomas ekrano apačioje; išjungus jį, klaviatūra pasislepia paspaudus ekraną virš jos.
# - „iPhone“ atskiro klaviatūros paslėpimo mygtuko neturi (jis yra tik „iPad“). Dažniausiai klaviatūra pasislepia
#   paspaudus tuščią vietą virš jos arba perbraukus žemyn, bet ne visose programėlėse (AppleVis diskusija
#   https://www.applevis.com/comment/112337; „Apple“ bendruomenė https://discussions.apple.com/thread/255897235 –
#   „iOS 18“ vienoje programėlėje nepadėjo nei viena, nei kita). Todėl pamoka moko ir slinkti žemyn iki mygtuko.
# Paveikslėliai: nauji bežodžiai media/shared/hidekb/covered.svg, android.svg, iphone.svg, button.svg.
id: 491-hide-keyboard
status: published
order: 760
group: device
reviewed: 2026-12-28
title: Klaviatūra uždengė mygtuką? Paslėpkite ją
summary: Pildote formą telefone, o mygtuką, kurį reikia paspausti, uždengė klaviatūra? Paslėpkite ją – tai, ką parašėte, liks, o mygtukas vėl bus matyti.
minutes: 2
recipe: how-to
level: start
teaches: [hide-keyboard]
skills: {hide-keyboard: Paslėpti klaviatūrą telefone}
uses: [type-text]
platforms: [android, iphone]
short:
  - Klaviatūra uždengė mygtuką? Paslėpkite ją – tai, ką parašėte, liks.
  - „Android“ telefone paspauskite rodyklę žemyn ekrano apačioje arba vieną kartą grįžkite atgal.
  - „iPhone“ telefone paspauskite tuščią vietą virš klaviatūros.
  - Klaviatūros vėl reikia? Paspauskite laukelį.
steps:
  - title: Kada to reikia?
    kind: read
    text: |
      Pildote formą, o mygtuką, kurį reikia paspausti, uždengė klaviatūra (1). Paslėpkite ją – mygtukas vėl bus matyti (2), o tai, ką parašėte, liks.
    image:
      src: media/shared/hidekb/covered.svg
      alt: 'Du telefonai, tarp jų rodyklė. Kairėje – forma su dviem laukeliais, 1 – apačioje apibrėžta klaviatūra. Dešinėje klaviatūros nebėra, 2 – apačioje apibrėžtas mėlynas mygtukas.'
  - title: Ką darote?
    kind: read
    text: |
      Registruojatės pas gydytoją ir parašėte savo telefono numerį. Mygtuko, kurį reikia paspausti, nematyti – jį uždengė klaviatūra. Ką darote?
    compare:
      - text: Uždarau programėlę ir pradedu iš naujo
        why: Ne. Tai, ką parašėte, dings. Užtenka paslėpti klaviatūrą.
        good: false
      - text: Paslepiu klaviatūrą
        why: Tinka. Numeris liks, o mygtukas bus matyti.
        good: true
  - title: Paspauskite rodyklę žemyn
    kind: do
    only: [android]
    away: none
    field: Parašykite čia
    text: Paspauskite laukelį žemiau. Kai atsiras klaviatūra, ekrano apačioje paspauskite rodyklę žemyn (1).
    image:
      src: media/shared/hidekb/android.svg
      alt: 'Du telefonai, tarp jų rodyklė. Kairėje – atidaryta klaviatūra, po ja trys ženklai, 1 – apibrėžta rodyklė žemyn. Dešinėje klaviatūros nebėra, matyti mėlynas mygtukas.'
    tip: Rodyklės nėra? Perbraukite pirštu nuo kairiojo ar dešiniojo ekrano krašto į vidurį.
    warning: Spauskite vieną kartą. Paspaudę antrą kartą, grįšite į ankstesnį puslapį.
  - title: Paspauskite virš klaviatūros
    kind: do
    only: [iphone]
    away: none
    field: Parašykite čia
    text: Paspauskite laukelį žemiau. Kai atsiras klaviatūra, paspauskite tuščią vietą virš jos (1).
    image:
      src: media/shared/hidekb/iphone.svg
      alt: 'Du telefonai, tarp jų rodyklė. Kairėje – atidaryta klaviatūra, 1 – virš jos apibrėžta tuščia vieta. Dešinėje klaviatūros nebėra, matyti mėlynas mygtukas.'
    tip: Nepasislėpė? Perbraukite pirštu žemyn per ekraną virš klaviatūros.
  - title: Paspauskite mygtuką
    kind: do
    away: true
    text: Grįžkite į savo formą ir paslėpkite klaviatūrą. Paspauskite mygtuką (1). Jo nematote? Slinkite žemyn (2).
    image:
      src: media/shared/hidekb/button.svg
      alt: 'Du telefonai. Kairėje – forma be klaviatūros, 1 – apačioje apibrėžtas mėlynas mygtukas. Dešinėje – ilgesnė forma, 2 – apibrėžtas pirštas ir rodyklė į viršų.'
    tip: Reikia pataisyti, ką parašėte? Paspauskite laukelį – klaviatūra vėl atsiras.
---
Kaip rašyti ir taisyti tekstą telefone, rodo pamoka [„Rašykite ir taisykite žinutę“](lesson:23-type-text).
