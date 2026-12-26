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
# - Nutildytas telefonas neskamba, kad ir koks garsumas: tai 50 pamoka (uses: silent-mode; trumposios versijos 4
#   eilutė, klausimas 2).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/ringer/), 50 pamokos piešinių stiliumi.
id: 154-ringer-volume
status: published
order: 394
group: device
reviewed: 2026-12-26
title: Neišgirstate skambučio? Pagarsinkite skambėjimą
summary: Telefonas skamba per tyliai, nors spaudėte garsumo mygtuką? Skambėjimas turi savo garsumo juostą. Pagarsinsite ją per pusę minutės.
minutes: 2
recipe: how-to
level: everyday
teaches: [ringer-volume]
skills: {ringer-volume: Pagarsinti telefono skambėjimą}
uses: [silent-mode]
platforms: [android, iphone]
unverified: "„Samsung“ garsumo skydelio trys taškai ir kelias „Garsai ir vibracija“ › „Garsumas“ – iš „Google“ ir „Samsung“ pagalbos; tikrame „Samsung“ ekrane jų niekas nematė"
short:
  - Garsumo mygtukas šone keičia to, kas groja, garsą. Kai niekas negroja, „Android“ telefone jis keičia muzikos ir vaizdo įrašų garsą, ne skambučio.
  - „Android“ telefone paspauskite garsumo mygtuką, tada tris taškus prie juostos. Juostą su varpeliu patraukite aukštyn.
  - „iPhone“ telefone atidarykite „Nustatymai“ › „Garsai ir haptika“ ir garsumo juostą patraukite į dešinę.
  - Telefonas visai neskamba? Patikrinkite, ar jis nenutildytas.
steps:
  - title: Kodėl mygtukas nepadeda
    kind: read
    text: Garsumo mygtukas šone keičia to, kas tuo metu groja, garsą. Skambėjimas turi savo juostą, ir mygtukas jos ne visada keičia.
    example:
      call:
        - them: Skambinau tau tris kartus!
        - me: Telefonas buvo krepšyje, nieko negirdėjau. O juk pagarsinau mygtuku.
  - title: Pagarsinkite skambėjimą
    kind: do
    only: [android]
    away: none
    text: Paspauskite garsumo mygtuką (1), tada tris taškus prie juostos (2). Atsiras visos garsumo juostos. Juostą su varpeliu (3) patraukite aukštyn.
    image:
      src: media/shared/ringer/ringer-android.svg
      alt: 'Du „Android“ telefonai. 1 – apibrėžtas mygtukas šone. 2 – po juosta apibrėžtas mygtukas su trimis taškais. Kitame – keturios juostos; 3 – apibrėžta juosta su varpeliu ir rodykle aukštyn.'
    tip: Juosta dingo, kol skaitėte? Paspauskite mygtuką dar kartą. Arba atidarykite „Nustatymai“ › „Garsas ir vibravimas“ („Samsung“ – „Garsai ir vibracija“ › „Garsumas“).
  - title: Pagarsinkite skambėjimą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite **Nustatymai** ir paspauskite **Garsai ir haptika** – eilutę su garsiakalbio ženklu (1). Garsumo juostą (2) patraukite į dešinę.
    image:
      src: media/shared/ringer/ringer-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – nustatymuose apibrėžta eilutė su garsiakalbio ženklu. 2 – kitame puslapyje apibrėžta garsumo juosta tarp mažo ir didelio garsiakalbio; po ja – įjungtas jungiklis.'
      marked: [Garsai ir haptika]
      unmarked: {Nustatymai: earlier}
    tip: Norite, kad skambėjimą keistų ir mygtukai šone? Ten pat, po juosta, įjunkite „Keisti mygtukais“.
---
Kaip garsiai skamba, išgirsite, kai kas nors paskambins. Telefonas visai neskamba, nors juosta pilna? Gal jis nutildytas – grąžinkite garsą.
