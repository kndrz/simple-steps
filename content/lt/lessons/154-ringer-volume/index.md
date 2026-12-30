---
# Telefono skambėjimo pagarsinimas: dirbtuvėse, gatvėje ar krepšyje skambutis praleidžiamas, nes pagarsinus mygtuku
# pagarsėjo ne skambėjimas. Ne mokinio tekstas.
# Faktai (skaityta 2026-12-26):
# - „Android“ žinynas lietuviškai, „Garsumo, garso ir vibravimo nustatymų keitimas“
#   (https://support.google.com/android/answer/9082609?hl=lt): „Paspauskite garsumo mygtuką.“, „Dešinėje palieskite
#   meniu“ (piktograma „Daugiau“), „Slinkite garsumo šliaužiklį į pageidaujamą lygį.“; „Jei garsumo mygtukus
#   paspausite nieko nesiklausydami, bus pakeistas medijos garsumas.“ Lietuviškame žinyne skambėjimo juosta vadinama
#   „Skambučio garsumas“, kaip ir pokalbio juosta (angliškai „Ring volume“ ir „Call volume“), todėl pamoka ją vadina
#   pagal varpelį. Kelias nustatymuose – „Garsas ir vibravimas“ (tas pats puslapis).
# - „Samsung“: „Settings“ › „Sounds and vibration“ › „Volume“ valdo „ringtone, media, notifications, and system sounds“
#   (https://www.samsung.com/ca/support/mobile-devices/sounds-vibrations-and-notifications-on-your-samsung-galaxy-devices/,
#   2026-08-21); lietuviškai „Nustatymai“ › „Garsai ir vibracija“
#   (https://www.samsung.com/lt/support/mobile-devices/kaip-nustatyti-samsung-telefone-saugoma-garso-faila-kaip-skambejimo-garsa,
#   2022-12-14). „Garsumas“ ir skydelio trys taškai „Samsung“ ekrane nematyti: todėl unverified.
# - „iPhone“ vadovas lietuviškai (iOS 27): „kai garsas neatkuriamas, garsumo mygtukais valdomas skambučių ir įspėjimų
#   garsumas“, bet „Kai nustatymas „Keisti mygtukais“ išjungtas, garsumo mygtukais valdomas tik medijos atkūrimas.“
#   (https://support.apple.com/lt-lt/guide/iphone/iphb71f9b54d/ios); „Nustatymai“ › „Garsai ir haptika“, skiltis
#   „Skambučio melodija“: „Reguliuokite skambėjimo garsumą: vilkite garsumo slankiklį.“ ir „Valdykite skambėjimo
#   garsumą mygtukais: įjunkite arba išjunkite funkciją „Keisti mygtukais““
#   (https://support.apple.com/lt-lt/guide/iphone/iph07c867f28/ios).
# - „Pixel“ skydelyje po „Daugiau“ juostos gulsčios (traukiama į dešinę), „Samsung“ – stačios (aukštyn); kompaktiškame
#   „Pixel“ skydelyje varpelis yra ir virš medijos juostos (skambėjimo režimo mygtukas, 50 pamoka). Todėl tekstas sako
#   „Atsiras kelios juostos. Tą, prie kurios varpelis (3), patraukite iki galo“ – kryptis neminima (peržiūra round24, S1–S2).
#   Senesniame „Samsung“ vietoj trijų taškų – rodyklė žemyn (patarimas).
# - „iPhone“ vadovas lietuviškai, „Nutildykite „iPhone““ (https://support.apple.com/lt-lt/guide/iphone/iph81c7fd7d1/ios):
#   režimas „Tylusis“; „bakstelėti „Garsai ir haptika“, o tada įjungti arba išjungti tylųjį režimą“. Jungiklio užrašo
#   vadovas nerodo, todėl tekstas jį aprašo („tylusis režimas“, mažąja raide). Susitelkimas: „Įjunkite arba suplanuokite
#   „Susitelkimo“ režimą“ (ten pat); „Android“ – „Netrukdyti“. Abu nutildo skambučius esant ir pilnai juostai.
# - Nutildytas telefonas neskamba, kad ir koks garsumas: tai 50 pamoka (uses: silent-mode; trumposios versijos 4
#   eilutė, klausimas 2).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/ringer/), 50 pamokos piešinių stiliumi.
id: 154-ringer-volume
status: published
order: 394
group: device
reviewed: 2026-12-26
title: Neišgirstate skambučio? Pagarsinkite skambėjimą
summary: Telefonas skamba per tyliai, nors spaudėte garsumo mygtuką? Skambėjimas turi savo garsumo juostą. Pagarsinsite per pusę minutės.
minutes: 2
recipe: how-to
level: everyday
teaches: [ringer-volume]
skills: {ringer-volume: Pagarsinti telefono skambėjimą}
uses: [silent-mode]
platforms: [android, iphone]
unverified: "„Samsung“ garsumo skydelio trys taškai ir kelias „Garsai ir vibracija“ › „Garsumas“ – iš „Google“ ir „Samsung“ pagalbos; tikrame „Samsung“ ekrane jų niekas nematė"
short:
  - Garsumo mygtukas šone pagarsina ar patildo tai, kas tuo metu groja. Kai niekas negroja, „Android“ telefone jis keičia muzikos ir vaizdo įrašų garsą, ne skambučio.
  - „Android“ telefone paspauskite garsumo mygtuką, tada tris taškus prie juostos. Juostą su varpeliu patraukite iki galo.
  - „iPhone“ telefone atidarykite skiltį „Nustatymai“ › „Garsai ir haptika“ ir garsumo juostą patraukite į dešinę.
  - Telefonas visai neskamba? Patikrinkite, ar jis nenutildytas.
steps:
  - title: Kodėl mygtukas nepadeda
    kind: read
    text: Garsumo mygtukas šone pagarsina ar patildo tai, kas tuo metu groja. Skambėjimas turi savo juostą, ir mygtukas ją keičia ne visada.
    example:
      call:
        - them: Skambinau tau tris kartus!
        - me: Telefonas buvo krepšyje, nieko negirdėjau. O juk pagarsinau mygtuku.
  - title: Pagarsinkite skambėjimą
    kind: do
    only: [android]
    away: none
    text: Paspauskite garsumo mygtuką (1), tada tris taškus (2). Atsiras kelios juostos. Tą, prie kurios varpelis (3), patraukite iki galo.
    image:
      src: media/shared/ringer/ringer-android.svg
      alt: 'Du „Android“ telefonai. 1 – apibrėžtas mygtukas šone. 2 – po juosta apibrėžtas mygtukas su trimis taškais. Kitame – keturios juostos; 3 – apibrėžta juosta su varpeliu ir rodykle aukštyn.'
    tip: Vietoj trijų taškų – rodyklė žemyn? Paspauskite ją. Juosta su varpeliu pilka ir nejuda? Gal telefonas nutildytas – pirmiau grąžinkite garsą. Juosta dingo, kol skaitėte? Paspauskite mygtuką dar kartą arba atidarykite skiltį „Nustatymai“ › „Garsas ir vibravimas“ („Samsung“ – „Garsai ir vibracija“ › „Garsumas“).
  - title: Pagarsinkite skambėjimą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite **Garsai ir haptika** (1). Įjungtas tylusis režimas? Išjunkite jį. Juostą (2) patraukite į dešinę.
    image:
      src: media/shared/ringer/ringer-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – nustatymuose apibrėžta eilutė su garsiakalbio ženklu. 2 – kitame puslapyje apibrėžta garsumo juosta; virš jos – pilkas, išjungtas jungiklis, po ja – įjungtas.'
      marked: [Garsai ir haptika]
      unmarked: {Nustatymai: earlier}
    tip: Norite, kad skambėjimą keistų ir mygtukai šone? Ten pat, po juosta, įjunkite jungiklį „Keisti mygtukais“.
---
Kaip garsiai skamba, išgirsite, kai kas nors paskambins. Telefonas visai neskamba, nors juosta pilna? Gal jis nutildytas – grąžinkite garsą. Arba įjungtas režimas „Netrukdyti“ („iPhone“ – „Susitelkimas“): išjunkite jį.
