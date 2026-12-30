---
# Įrenginio pamoka: sužinoti savo namų „Wi-Fi“ slaptažodį – ant modemo lipduko arba jau prisijungusiame telefone. Ne mokinio tekstas.
# Kodėl ši pamoka: naujam telefonui ar svečiui reikia slaptažodžio, o jo niekas neprisimena. 37 pamoka (prisijungti
# prie „Wi-Fi“) lipduką tik paminėja; 109 pamoka (kodas svečiui) – kaimynė.
# Faktai (skaityta 2026-12-26):
# - „iPhone“ („iOS“ 16 ir naujesnė): Nustatymai › „Wi-Fi“ › informacijos mygtukas prie tinklo › Slaptažodis; atrakinama
#   kodu, „Face ID“ ar „Touch ID“ („Apple“ 104961). „iOS“ 18 – dar ir programėlė „Slaptažodžiai“ › „Wi-Fi“.
# - „Android“ („Pixel“, „Android“ 10 ir naujesnė): Nustatymai › Tinklas ir internetas › Internetas › tinklas ›
#   „Bendrinti“ su kodo ženklu; gali paprašyti piršto ar kodo; po kodu parašytas slaptažodis (xda-developers, Pixel 7).
#   „Samsung“: Ryšiai › „Wi-Fi“ › krumpliaratis prie tinklo › „QR kodas“ (samsung.com); nuo „One UI“ 7 (2025) ten pat,
#   „Peržiūrėti daugiau“, slaptažodį atskleidžia akies ženklas (SamMobile, One UI 7.0 saved Wi-Fi passwords).
# - Lipduke slaptažodis pažymėtas „Password“, „Key“, „WPA key“ arba rakto ženklu (37 pamoka).
# Ekranų tikrame telefone lietuviškai niekas nematė, todėl unverified. Piešiniai be žodžių (media/shared/wifi/; lipdukas –
# 37 pamokos router-label.svg).
id: 140-wifi-password
status: published
order: 380
group: device
reviewed: 2026-12-26
unverified: "Žingsniai – iš „Apple“ ir „Google“ telefonų aprašų; lietuviškų užrašų tikrame ekrane niekas nematė"
title: Sužinokite savo „Wi-Fi“ slaptažodį
summary: Naujam telefonui ar svečiui reikia slaptažodžio, o jo niekas neprisimena? Jį rasite ant modemo arba jau prisijungusiame telefone.
minutes: 3
recipe: how-to
level: everyday
teaches: [wifi-password]
uses: [connect-wifi]
skills: {wifi-password: Sužinoti savo „Wi-Fi“ slaptažodį}
platforms: [android, iphone]
short:
  - Pažiūrėkite į lipduką ant modemo (interneto dėžutės) – prie žodžio „Password“ ar „Key“.
  - Lipduko slaptažodis netinka? Jį parodys telefonas, kuris jau prisijungęs.
  - „iPhone“ telefono nustatymuose paspauskite „Wi-Fi“, mygtuką „i“ prie savo tinklo, tada „Slaptažodis“.
  - „Android“ telefono nustatymuose paspauskite „Wi-Fi“, savo tinklo pavadinimą, tada kodo ženklą.
steps:
  - title: Pažiūrėkite į modemo lipduką
    kind: read
    text: |
      Ant modemo (interneto dėžutės) šono ar apačios yra lipdukas. Jame – tinklo pavadinimas (1) ir slaptažodis (2).
    image:
      src: media/shared/wifi/router-label.svg
      alt: 'Modemas su dviem antenomis ir jo lipdukas, padidintas. 1 – eilutė su „Wi-Fi“ ženklu, tinklo pavadinimas. 2 – eilutė su rakto ženklu, slaptažodis.'
    tip: Slaptažodis pažymėtas žodžiu „Password“, „Key“ ar rakto ženklu. Rašykite tiksliai – didžiosios ir mažosios raidės skiriasi, o 0 (nulis) ir O (raidė) nėra tas pats.
  - title: Pažiūrėkite telefone
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Lipduko slaptažodis netinka? Telefone, kuris jau prisijungęs, atidarykite „Wi-Fi“ nustatymus. Prie savo tinklo paspauskite „i“ (1), tada slaptažodžio eilutę (2).
    image:
      src: media/shared/wifi/wifi-pass-iphone.svg
      alt: 'Du telefonai. Kairiajame „Wi-Fi“ sąrašas, prijungto tinklo eilutė šalia parodyta padidinta; 1 – joje apibrėžtas mėlynas „i“. Dešiniajame – tinklo duomenys, 2 – apibrėžta eilutė su taškeliais.'
    tip: Telefonas paprašys atrakinti – veidu, pirštu ar kodu. Tada vietoj taškelių atsiras slaptažodis. Reikia „iOS“ 16 ar naujesnės.
  - title: Pažiūrėkite telefone
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Lipduko slaptažodis netinka? Telefone, kuris jau prisijungęs, atidarykite „Wi-Fi“ nustatymus ir paspauskite savo tinklo pavadinimą. Tada paspauskite kodo ženklą (1). Po kodu parašytas slaptažodis (2).
    image:
      src: media/shared/wifi/wifi-share-android.svg
      alt: 'Du telefonai. Kairiajame tinklo duomenys, jų du mygtukai šalia parodyti padidinti; 1 – apibrėžtas mygtukas su kodo ženklu. Dešiniajame – didelis kodas, 2 – po juo apibrėžta eilutė.'
    tip: „Samsung“ telefone paspauskite krumpliaratį prie tinklo. Paspaudę akies ženklą, pamatysite slaptažodį, o paspaudę „QR kodas“ – kodą svečiui (109 pamoka).
---
Niekur nerandate? Paskambinkite interneto tiekėjui. Mygtuko „Reset“ ant modemo nespauskite – jis ištrins visus nustatymus.
