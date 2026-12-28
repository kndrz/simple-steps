---
# Pamoka: pakeitus „Wi-Fi“ slaptažodį ar modemą, telefonas nebeprisijungia – pamiršti tinklą ir prisijungti iš naujo.
#   Ne mokinio tekstas.
# Kodėl ši pamoka: įrengėjas pakeitė modemą ar kas nors pakeitė slaptažodį, o telefonas vis bando prisijungti su
#   senuoju ir rašo, kad nepavyksta. Žmogus spaudžia tinklą vėl ir vėl. Pamiršus tinklą, telefonas paprašys naujo
#   slaptažodžio. Šalia – 37 (prisijungti prie „Wi-Fi“), 140 (sužinoti slaptažodį), 142 (kompiuteris ir „Wi-Fi“).
# Faktai (skaityta 2026-12-28):
# - „Android“ pagalba „Prisijungimas prie „Wi-Fi“ tinklų „Android“ įrenginyje“
#   (https://support.google.com/android/answer/9075847?hl=lt): „Palieskite ir palaikykite išsaugotą tinklą.“
#   „Palieskite Pamiršti.“ „Samsung“ lietuviškų žodžių nerasta (unverified).
# - „iPhone“ žodžiai iš „iOS“ 26.7.1 eilučių (applelocalization.com): „Pamiršti šį tinklą“ (Forget This Network,
#   WiFiSettingsKit, WiFiKitUI), patvirtinimo mygtukas „Pamiršti“ (kWFLocForgetNetworkForgetButton).
# - „Wi-Fi“ sąrašo atidarymas ir prisijungimas – kaip 37 pamokoje, su tais pačiais piešiniais ir alternatyviaisiais
#   tekstais; slaptažodis – modemo lipduke (37, 140).
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/forgetwifi/; kiti – media/shared/wifi/. Šalies faktų nėra.
id: 443-wifi-new-password
status: published
unverified: "Tikrame ekrane niekas nematė: „Android“ lango eilučių tvarka paimta iš „Android“ kodo, o „Samsung“ telefone „Pamiršti“ gali būti kitoje vietoje"
order: 712
group: device
reviewed: 2026-12-28
title: Pakeitus „Wi-Fi“ slaptažodį, telefonas nebeprisijungia? Pamirškite tinklą
summary: Pakeitus „Wi-Fi“ slaptažodį ar modemą, telefonas vis bando prisijungti su senu slaptažodžiu. Liepkite telefonui tinklą pamiršti ir prisijunkite iš naujo – su nauju slaptažodžiu.
minutes: 3
recipe: how-to
level: everyday
teaches: [wifi-new-password]
skills: {wifi-new-password: Prisijungti prie „Wi-Fi“ su nauju slaptažodžiu}
uses: [connect-wifi]
platforms: [android, iphone]
short:
  - Pasikeitė „Wi-Fi“ slaptažodis ar modemas? Telefonas vis bando prisijungti su senuoju.
  - „Android“ telefone „Wi-Fi“ sąraše palaikykite pirštą ant savo tinklo ir paspauskite **Pamiršti**.
  - „iPhone“ telefone paspauskite mėlyną „i“ šalia tinklo, tada **Pamiršti šį tinklą** ir **Pamiršti**.
  - Tada paspauskite savo tinklą ir įrašykite naują slaptažodį.
steps:
  - title: Kas nutiko?
    kind: read
    text: |
      Meistras pakeitė modemą, o telefonas rašo, kad prisijungti prie „Wi-Fi“ nepavyksta. Ką darote?
    compare:
      - text: Spaudžiu tinklą vėl ir vėl
        why: Nepadės – telefonas vis bandys senąjį slaptažodį.
        good: false
      - text: Liepiu telefonui tinklą pamiršti
        why: Tinka. Tada galėsite įrašyti naują slaptažodį.
        good: true
    tip: Naujo slaptažodžio ieškokite lipduke ant modemo.
  - title: Atidarykite „Wi-Fi“ sąrašą
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite didinamąjį stiklą (1). Parašykite „Wi-Fi“ ir paspauskite pirmąją eilutę **„Wi-Fi“** (2).
    image:
      src: media/shared/wifi/android-open.svg
      alt: 'Du telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis su didinamuoju stiklu. 2 – paieškos rezultatuose apibrėžta eilutė su „Wi-Fi“ ženklu.'
      marked: [didinamąjį stiklą, „Wi-Fi“]
      unmarked: {Nustatymai: earlier}
  - title: Atidarykite „Wi-Fi“ sąrašą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite **„Wi-Fi“** (1).
    image:
      src: media/shared/wifi/iphone-open.svg
      alt: '„iPhone“ nustatymai. 1 – apibrėžta eilutė su „Wi-Fi“ ženklu. Dešinėje ta pati eilutė padidinta.'
      marked: [„Wi-Fi“]
      unmarked: {Nustatymai: earlier}
  - title: Pamirškite tinklą
    kind: do
    only: [android]
    away: true
    text: Palaikykite pirštą ant savo tinklo pavadinimo (1). Atsidariusiame lange paspauskite **Pamiršti** (2).
    image:
      src: media/shared/forgetwifi/android.svg
      alt: 'Du telefonai. 1 – tinklų sąraše apibrėžtas pirmasis tinklas, ant jo pirštas. 2 – atsidariusiame mažame lange apibrėžta vidurinė eilutė.'
      marked: [Pamiršti]
    tip: Langas neatsidarė? Paspauskite krumpliaratį šalia tinklo ir ieškokite mygtuko „Pamiršti“.
  - title: Pamirškite tinklą
    kind: do
    only: [iphone]
    away: true
    text: Šalia savo tinklo paspauskite mėlyną „i“ (1). Paspauskite **Pamiršti šį tinklą** (2), tada **Pamiršti** (3).
    image:
      src: media/shared/forgetwifi/iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – tinklų sąraše apibrėžtas mėlynas „i“ šalia pirmojo tinklo. 2 – tinklo puslapyje apibrėžta pirmoji eilutė. 3 – atsidariusiame lange apibrėžtas raudonas žodis dešinėje.'
      marked: [Pamiršti šį tinklą, Pamiršti]
  - title: Prisijunkite iš naujo
    kind: do
    sensitive: true
    only: [android]
    away: true
    text: Paspauskite savo tinklo pavadinimą (1). Įrašykite naują slaptažodį (2) ir paspauskite **Prisijungti** (3).
    image:
      src: media/shared/wifi/android-join.svg
      alt: 'Du telefonai. 1 – tinklų sąraše apibrėžtas pirmasis tinklas su spynos ženklu. 2 – atsidariusiame lange apibrėžtas slaptažodžio laukelis. 3 – apibrėžtas tamsus mygtukas po juo.'
      marked: [Prisijungti]
  - title: Prisijunkite iš naujo
    kind: do
    sensitive: true
    only: [iphone]
    away: true
    text: Paspauskite savo tinklo pavadinimą (1). Įrašykite naują slaptažodį (2) ir paspauskite žodį viršuje dešinėje (3).
    image:
      src: media/shared/wifi/iphone-join.svg
      alt: 'Du „iPhone“ ekranai. 1 – tinklų sąraše apibrėžtas pirmasis tinklas su spynos ženklu. 2 – apibrėžtas slaptažodžio laukelis. 3 – apibrėžtas žodis viršuje dešinėje.'
---
Nežinote naujo slaptažodžio? Kur jį rasti, rodo pamoka [„Sužinokite savo „Wi-Fi“ slaptažodį“](lesson:140-wifi-password).

Prie „Wi-Fi“ prisijungiate pirmą kartą? Pradėkite nuo pamokos [„Prisijunkite prie „Wi-Fi““](lesson:37-connect-wifi).
