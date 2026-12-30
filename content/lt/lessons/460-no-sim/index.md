---
# Pamoka: telefonas rašo „Nėra SIM kortelės“ – paleisti iš naujo, išimti ir vėl įdėti kortelę, tada kreiptis į operatorių.
#   Ne mokinio tekstas.
# Kodėl ši pamoka: telefonas staiga nebeskambina, žmonės mano, kad jis sugedo, ir perka naują. Šalia – 56 (telefono
#   paleidimas iš naujo), 221 (SIM PIN ir PUK), 200 (kortelės laikiklis).
# Faktai (skaityta 2026-12-28):
# - „Apple“ „If you see 'Invalid SIM' or 'No SIM'“ (https://support.apple.com/108914, paskelbta 2026-12-14): patikrinti, ar
#   galioja operatoriaus planas; paleisti iš naujo; patikrinti operatoriaus nustatymų naujinį; eSIM – kreiptis į
#   operatorių; išimti SIM kortelę iš laikiklio ir įdėti atgal; laikiklis turi užsidaryti iki galo; pabandyti kitą kortelę;
#   operatoriaus salone patikrinti su kita kortele – gali prireikti naujos.
# - „iPhone“ būsenos juostos užrašas lietuviškai – „Nėra SIM kortelės“ (iOS 26.7.1, SystemStatusServer.framework, NO_SIM;
#   https://applelocalization.com/api/ios/26/search?q=N%C4%97ra%20SIM&l=Lithuanian). „Android“ telefonų žodžiai gali skirtis.
# - Nauja kortelė su tuo pačiu numeriu („O2“, https://o2.co.uk/simswap): „If your SIM is lost or damaged“ – „Your replacement
#   SIM will come activated and set up with your existing number“.
# Paveikslėliai: naujas bežodis media/shared/nosim/status.svg; paleidimas – 56 pamokos media/shared/restart/; kortelės
#   laikiklis – 200 pamokos media/shared/erase/cards-iphone.svg (telefono šonas be gamintojo ženklų).
id: 460-no-sim
status: published
unverified: "„Android“ telefonų užrašo apie SIM kortelę niekas nematė – žodžiai gali skirtis"
order: 729
group: device
reviewed: 2026-12-28
title: Telefonas rodo „Nėra SIM kortelės“? Paleiskite jį iš naujo ir patikrinkite kortelę
summary: Viršuje vietoj ryšio stulpelių užrašas „Nėra SIM kortelės“? Telefonas nemato kortelės, todėl skambinti negalite. Paleiskite jį iš naujo, o kortelę išimkite ir įdėkite atgal.
minutes: 3
recipe: how-to
level: everyday
teaches: [no-sim]
skills: {no-sim: 'Susigrąžinti ryšį, kai telefonas nemato SIM kortelės'}
uses: [restart-phone]
platforms: [android, iphone]
short:
  - Užrašas „Nėra SIM kortelės“ reiškia, kad telefonas nemato kortelės. „Wi-Fi“ veikia.
  - Paleiskite telefoną iš naujo.
  - Nepadėjo? Išimkite kortelę ir įdėkite ją atgal, o laikiklį įstumkite iki galo.
  - Vis tiek nėra ryšio? Kreipkitės į operatorių – nauja kortelė bus su tuo pačiu numeriu.
steps:
  - title: Ką tai reiškia?
    kind: read
    text: |
      Ekrano viršuje vietoj ryšio stulpelių parašyta „Nėra SIM kortelės“ arba matyti perbraukta kortelė (1). Telefonas nemato kortelės: skambinti, siųsti SMS žinučių ir naudotis mobiliuoju internetu negalėsite. „Wi-Fi“ veikia.
    image:
      src: media/shared/nosim/status.svg
      alt: 'Padidinta telefono ekrano viršutinė dalis. 1 – vietoj ryšio stulpelių apibrėžta perbraukta SIM kortelė.'
  - title: Ką darote?
    kind: read
    text: |
      Rytą telefone pasirodė užrašas „Nėra SIM kortelės“. Ką darote?
    compare:
      - text: Perku naują telefoną
        why: Ne. Dažnai užtenka paleisti telefoną iš naujo.
        good: false
      - text: Paleidžiu telefoną iš naujo
        why: Tinka. Tai dažnai ir padeda.
        good: true
  - title: Paleiskite telefoną iš naujo
    kind: do
    only: [android]
    away: true
    text: Palaikykite nuspaudę šoninį ir garsumo mygtukus (1). „Samsung“ telefone – garsumo mažinimo, „Pixel“ – didinimo. Kai ekrane atsiras dideli mygtukai, paspauskite **Paleisti iš naujo** (2).
    image:
      src: media/shared/restart/restart-hold-android.svg
      alt: 'Du telefonai. 1 – dešiniajame šone apibrėžti mygtukai. 2 – patamsėjusiame ekrane du apvalūs mygtukai, apibrėžtas apatinis su rodykle ratu.'
      marked: [Paleisti iš naujo]
    tip: Po paleidimo telefonas prašo SIM PIN kodo? Padės pamoka „Telefonas prašo SIM PIN arba PUK kodo“.
  - title: Paleiskite telefoną iš naujo
    kind: do
    only: [iphone]
    away: true
    text: Palaikykite nuspaudę šoninį ir bet kurį garsumo mygtuką (1). Kai viršuje atsiras slankiklis, mygtukus atleiskite, o jį perbraukite į dešinę (2). Po pusės minutės palaikykite nuspaudę šoninį mygtuką, kol ekranas nušvis.
    image:
      src: media/shared/restart/restart-hold-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – apibrėžti šoninis mygtukas dešinėje ir garsumo mygtukas kairėje. 2 – viršuje apibrėžtas slankiklis su raudonu apskritimu ir rodykle į dešinę.'
    tip: Po paleidimo telefonas prašo SIM PIN kodo? Padės pamoka „Telefonas prašo SIM PIN arba PUK kodo“.
  - title: Išimkite ir įdėkite kortelę
    kind: do
    away: none
    text: Į skylutę telefono šone įspauskite sąvaržėlę (1) ir ištraukite laikiklį. Išimkite kortelę (2), įdėkite ją atgal ir įstumkite laikiklį iki galo.
    image:
      src: media/shared/erase/cards-iphone.svg
      alt: 'Telefono šonas ir ištrauktas kortelės laikiklis. 1 – apibrėžta maža skylutė, į ją įkištas smeigtukas. 2 – laikiklyje apibrėžta balta SIM kortelė.'
    tip: Sąvaržėlės nespauskite per jėgą. Kortelės nėra? Gal numeris yra eSIM, telefono viduje, – tada skambinkite operatoriui.
  - title: Nepadėjo?
    kind: do
    away: none
    text: Paskambinkite operatoriui iš kito telefono arba nueikite į jo saloną. Operatorius patikrins, ar numeris veikia. Jei kortelė sugedusi, gausite naują (1) – numeris liks tas pats.
    image:
      src: media/shared/nosim/new-card.svg
      alt: 'Sena SIM kortelė su raudonu kryželiu, rodyklė ir nauja kortelė. Virš abiejų – tas pats numeris, nupieštas taškeliais. 1 – apibrėžta nauja kortelė su žalia varnele.'
---
Kaip paleisti iš naujo užstrigusį telefoną, rodo pamoka [„Telefonas užstrigo? Paleiskite jį iš naujo“](lesson:56-restart-phone).

Telefonas prašo SIM PIN ar PUK kodo? Padės pamoka [„Telefonas prašo SIM PIN arba PUK kodo“](lesson:221-sim-pin).
