---
# Pamoka: telefonas įsikrauna tik iki 80 % – tai akumuliatoriaus apsauga, ne gedimas; prireikus įkrauti iki galo
#   („iPhone“ – „Įkrauti dabar“, „Samsung“ – „Akumuliatoriaus apsauga“ › „Pagrindinis“). Ne mokinio tekstas.
# Kodėl ši pamoka: telefonas kas naktį sustoja ties 80 %, ir žmonės mano, kad sugedo kroviklis ar akumuliatorius, ir
#   perka naujus. Šalia – 215 (telefonas nesikrauna), 46 (akumuliatoriaus taupymas), 206 (kas naudoja akumuliatorių).
# Faktai (skaityta 2026-12-28):
# - „Apple“ „About charging your iPhone battery“ (https://support.apple.com/108055, paskelbta 2025-12-08): „Optimized
#   Battery Charging“ sulaiko įkrovimą ties 80 % ir baigia krauti prieš tai, kai telefoną paprastai atjungiate; „iPhone
#   15“ ir naujesni turi „Charge Limit“ (80–100 %, „Settings > Battery > Charging“); senesni – „Settings > Battery >
#   Battery Health & Charging“; užrakinimo ekrano pranešimą palaikius pirštu – „Charge Now“.
# - „iPhone“ žodžiai lietuviškai (iOS 26.7.1, https://applelocalization.com): „Įkrauti dabar“ (OBC_RESUME_CHARGING_ACTION,
#   smartcharging), „Akumuliatorius → Įkrovimas“, „Optimizuotas akumuliatoriaus įkrovimas“, „Akumuliatoriaus būklė ir
#   įkrovimas“.
# - „Samsung“ „Akumuliatoriaus apsaugos patarimai“ (https://www.samsung.com/lt/support/galaxy-battery/battery-protection-tips/,
#   2026-06-15): „Nustatymai“ → „Akumuliatorius“ → „Akumuliatoriaus apsauga“; „Pagrindinis (numatytasis)“ – iki 100 %,
#   vėl kraunasi nukritus iki 95 %; „Aukščiausias“ – iki 80, 85, 90 ar 95 % („One UI 7.0“); „Miego laiko apsauga“ –
#   miegant apie 80 %, iki 100 % prieš pabudimą.
# - „Google“ „Pixel“ (https://support.google.com/pixelphone/answer/6090612): „Settings > Battery > Battery health >
#   Charging optimization“ – prisitaikantis įkrovimas arba riba 80 %. Lietuviškų „Pixel“ žodžių niekas netikrino, todėl
#   pamoka siūlo nustatymų paiešką (134 pamoka).
# Paveikslėliai: nauji bežodžiai media/shared/charge80/battery.svg, notice-iphone.svg, now-iphone.svg,
#   protect-android.svg, basic-android.svg.
id: 470-charge-limit
status: published
order: 739
group: device
reviewed: 2026-12-28
title: Telefonas sustoja ties 80 procentų ir toliau nesikrauna? Taip jis saugo akumuliatorių
summary: Telefonas įsikrauna iki 80 procentų ir sustoja? Jis nesugedęs – taip ilgiau tarnauja akumuliatorius. Reikia įkrauti iki galo? Tai galite padaryti iš karto.
minutes: 3
recipe: how-to
level: everyday
teaches: [charge-limit]
skills: {charge-limit: 'Įkrauti telefoną iki galo, kai jis sustoja ties 80 procentų'}
uses: [phone-charging]
platforms: [android, iphone]
short:
  - Daug telefonų įsikrauna iki 80 % ir sustoja. Tai ne gedimas – taip akumuliatorius ilgiau tarnauja.
  - Kasdien 80 % dažniausiai užtenka.
  - „iPhone“ telefone palaikykite pirštą ant pranešimo apie įkrovimą ir paspauskite **Įkrauti dabar**.
  - "„Samsung“ telefone atidarykite programėlę **Nustatymai** ir paspauskite **Akumuliatorius** › **Akumuliatoriaus apsauga** › **Pagrindinis**."
steps:
  - title: Kas tai?
    kind: read
    text: |
      Telefonas įsikrovė iki 80 % ir toliau nesikrauna, nors kroviklis prijungtas (1). Tai ne gedimas: kai akumuliatorius ilgai būna pilnas, jis greičiau sensta. Todėl telefonas sustoja ties 80 %, o kartais įsikrauna iki galo tik paryčiais.
    image:
      src: media/shared/charge80/battery.svg
      alt: 'Telefono užrakinimo ekranas, apačioje prijungtas laidas. 1 – apibrėžtas akumuliatoriaus ženklas, užpildytas iki 80 %, šalia – skydas.'
  - title: Ką darote?
    kind: read
    text: |
      Telefonas kas naktį įsikrauna tik iki 80 %. Ką darote?
    compare:
      - text: Perku naują kroviklį
        why: Ne. Kroviklis veikia – telefonas sustoja tyčia.
        good: false
      - text: Nieko – telefonas saugo akumuliatorių
        why: Tinka. Kasdien 80 % dažniausiai užtenka.
        good: true
  - title: Raskite pranešimą
    kind: do
    only: [iphone]
    away: true
    text: Užrakinimo ekrane raskite pranešimą apie įkrovimą (1). Palaikykite pirštą ant jo.
    image:
      src: media/shared/charge80/notice-iphone.svg
      alt: '„iPhone“ užrakinimo ekranas. 1 – apibrėžtas pranešimas su akumuliatoriaus ženklu, ant jo uždėtas pirštas.'
  - title: Įkraukite iki galo
    kind: do
    only: [iphone]
    away: true
    text: Paspauskite **Įkrauti dabar** (1). Telefonas krausis toliau, iki 100 %.
    image:
      src: media/shared/charge80/now-iphone.svg
      alt: '„iPhone“ užrakinimo ekranas, pranešimas išskleistas. 1 – po juo apibrėžtas mygtukas.'
      marked: [Įkrauti dabar]
    tip: Pranešimo nėra? Programėlėje „Nustatymai“ paspauskite „Akumuliatorius“, tada „Įkrovimas“, ir slankiklį patraukite iki 100 %.
  - title: Atidarykite apsaugą
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite **Akumuliatorius** (1), tada **Akumuliatoriaus apsauga** (2).
    image:
      src: media/shared/charge80/protect-android.svg
      alt: 'Du „Android“ telefono ekranai. 1 – nustatymų sąraše apibrėžta eilutė su akumuliatoriaus ženklu. 2 – kitame ekrane apibrėžta eilutė su skydo ženklu.'
      marked: [Akumuliatorius, Akumuliatoriaus apsauga]
      unmarked: {Nustatymai: earlier}
    tip: Ne „Samsung“ telefonas? Nustatymų paieškoje parašykite „įkrov“ ir atidarykite rastą eilutę.
  - title: Įkraukite iki galo
    kind: do
    only: [android]
    away: true
    text: Pasirinkite **Pagrindinis** (1) – telefonas vėl krausis iki 100 %. Apsaugą galėsite vėl įjungti čia pat.
    image:
      src: media/shared/charge80/basic-android.svg
      alt: '„Android“ telefono ekranas su trimis parinktimis. 1 – apibrėžta viršutinė, pažymėta.'
      marked: [Pagrindinis]
---
Telefonas visai nesikrauna? Padės pamoka [„Telefonas nesikrauna? Ką patikrinti pirmiausia“](lesson:215-phone-charging).

Akumuliatorius greitai išsikrauna? Pamoka [„Pažiūrėkite, kas naudoja akumuliatorių“](lesson:206-battery-use) parodo, kurios programėlės jį naudoja daugiausia.
