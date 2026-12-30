---
# Telefono pamoka: parodyti savo „Wi-Fi“ kaip kodą, kad svečias prisijungtų neįvesdamas slaptažodžio. Ne mokinio tekstas.
# Kodėl ši pamoka: svečiai prašo ilgo „Wi-Fi“ slaptažodžio ir jį perrašo su klaidomis; telefonas parodo jį kaip
# kodą, kurį svečias nuskaito fotoaparatu (44 pamoka – nuskaityti kodą, 37 – prisijungti prie „Wi-Fi“).
# Faktai (skaityta 2026-12-26):
# - „Android“ („Pixel“): „Wi-Fi“ sąraše krumpliaratis prie tinklo › „Bendrinti“ (kodo ženklas), telefonas prašo
#   atrakinti ir parodo kodą (Google „Pixel“ pagalba, support.google.com/pixelphone/answer/2819583).
#   „Samsung“: krumpliaratis › „QR kodas“ apačioje (tip'as).
# - „iPhone“: programėlė „Slaptažodžiai“ (iOS 18 ir naujesnė) › „Wi-Fi“ › tinklas › „Rodyti tinklo QR kodą“; šalia
#   esančiam „iPhone“ – „Bendrinti slaptažodį“ („Apple“ lt „iPhone“ vadovas „„Wi-Fi“ tinklo slaptažodžių radimas ir
#   bendrinimas“, support.apple.com/lt-lt/guide/iphone/iph96e6aa9bb/ios, skaityta 2026-12-26; docs/ui-labels.md).
# - Kodas leidžia tik prisijungti prie „Wi-Fi“; slaptažodį kodas turi savyje, todėl rodykite jį tik svečiams.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/wifiqr/); kodai piešti, netikri.
id: 109-wifi-qr
status: published
order: 349
group: device
reviewed: 2026-12-26
sensitive: true
unverified: "„Android“ ir „iPhone“ mygtukų vietų niekas nepatikrino tikrame telefone"
title: Prijunkite svečią prie „Wi-Fi“ be slaptažodžio
summary: Svečias klausia „Wi-Fi“ slaptažodžio? Parodykite kodą savo telefone – svečias jį nuskaitys ir prisijungs.
minutes: 3
recipe: how-to
level: everyday
teaches: [wifi-qr]
uses: [scan-qr, connect-wifi]
skills: {wifi-qr: Parodyti svečiui „Wi-Fi“ kodą}
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite savo „Wi-Fi“ tinklą ir paspauskite kodo ženklą.
  - „iPhone“ telefone atidarykite programėlę **Slaptažodžiai**, pasirinkite tinklą ir paspauskite **Rodyti tinklo QR kodą**.
  - Svečias nukreipia fotoaparatą į kodą ir prisijungia.
  - Slaptažodžio sakyti ar rašyti nereikia.
steps:
  - title: Kaip pasidalyti „Wi-Fi“?
    kind: read
    text: |
      Svečias klausia „Wi-Fi“ slaptažodžio, o jis ilgas ir painus.
    compare:
      - text: Padiktuoti slaptažodį
        why: Lengva suklysti, ir išgirs visi aplink.
        good: false
      - text: Užrašyti ant lapelio
        why: Lapelis liks gulėti, o perrašydamas svečias gali suklysti.
        good: false
      - text: Parodyti kodą telefone
        why: Tinka. Svečias nuskaitys jį ir prisijungs iš karto.
        good: true
  - title: Parodykite kodą
    kind: do
    only: [android]
    away: true
    text: Atidarykite nustatymus ir „Wi-Fi“ tinklų sąrašą. Prie savo tinklo paspauskite krumpliaratį (1). Paspauskite kodo ženklą (2) ir atrakinkite telefoną. Atsiras kodas.
    image:
      src: media/shared/wifiqr/wifiqr-android.svg
      alt: 'Du telefonai. 1 – „Wi-Fi“ sąraše prie pirmo tinklo apibrėžtas krumpliaratis. 2 – tinklo puslapyje apibrėžtas mygtukas su kodo ženklu.'
    tip: „Samsung“ telefone kodo mygtukas – puslapio apačioje.
  - title: Parodykite kodą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Slaptažodžiai**, tada skiltį **Wi-Fi**. Pasirinkite savo tinklą (1). Paspauskite **Rodyti tinklo QR kodą** (2).
    image:
      src: media/shared/wifiqr/wifiqr-iphone.svg
      alt: 'Du telefonai. 1 – sąraše apibrėžtas pirmas tinklas. 2 – tinklo puslapyje apibrėžta mėlyna eilutė.'
      marked: [Rodyti tinklo QR kodą]
      unmarked: {Slaptažodžiai: earlier, Wi-Fi: earlier}
    tip: Svečias irgi turi „iPhone“? Kai jis pasirinks jūsų tinklą, jūsų telefonas pasiūlys **Bendrinti slaptažodį**. Programėlės **Slaptažodžiai** nėra? Atnaujinkite telefoną (48 pamoka).
  - title: Svečias nuskaito kodą
    kind: do
    away: true
    text: Svečias nukreipia savo telefono fotoaparatą į kodą. Ekrane atsiras pasiūlymas prisijungti (1) – jį paspaudus, „Wi-Fi“ veiks.
    image:
      src: media/shared/wifiqr/wifiqr-guest.svg
      alt: 'Du telefonai. Kairėje – kodas ekrane. Dešinėje – fotoaparatas su tuo kodu. 1 – po juo apibrėžtas geltonas mygtukas su „Wi-Fi“ ženklu.'
    tip: Kode yra jūsų slaptažodis, todėl rodykite jį tik tiems, kam patys norite.
---
Svečias jau prisijungė? Kitą kartą jo telefonas prie jūsų „Wi-Fi“ prisijungs pats.
