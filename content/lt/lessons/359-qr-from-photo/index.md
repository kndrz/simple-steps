---
# Telefono pamoka: QR kodą, esantį nuotraukoje ar ekrano kopijoje, atidaryti be kameros. Ne mokinio tekstas.
# Kodėl ši pamoka: bilietą ar skelbimą su kodu atsiunčia žinute, bet savo ekrano kamera nenuskaitysi. 44 pamoka moko
#   nuskaityti kodą kamera, 336 – atpažinti sukčių kodą; čia – kaip kodą atidaryti iš nuotraukos.
# Faktai (skaityta 2026-12-28):
# - „Google“ nuotraukos (pagalba 7539151, lietuviškai): atidarius nuotrauką, „Google Lens“ atpažįsta, kas joje yra;
#   tekstą galima pažymėti.
# - „iPhone“ („iDownloadBlog“, 2023-11-15, atnaujinta 2026-06-04): programėlėje „Nuotraukos“ palaikius pirštą ant QR
#   kodo atsiranda nuoroda ir meniu („Open in Safari“); arba teksto atpažinimo ženklas apačioje dešinėje.
# - 2 žingsnio paveikslėlio kodas tikras: jis atidaro pavyzdinį puslapį https://example.com (domenas rezervuotas
#   pavyzdžiams, RFC 2606), kad būtų ką išbandyti. Kitų šios pamokos piešinių kodai veda ten pat.
# Paveikslėliai – piešiniai be žodžių (media/shared/qrshot/).
id: 359-qr-from-photo
status: published
unverified: "„Google“ nuotraukų „Lens“ ženklo ir „iPhone“ meniu lietuviškai tikrame telefone niekas nematė"
order: 628
group: device
reviewed: 2026-12-28
title: QR kodas jūsų ekrane? Atidarykite jį be kameros
summary: Draugas atsiuntė bilieto ar skelbimo nuotrauką su QR kodu? Telefonas kodą perskaitys tiesiai iš nuotraukos.
minutes: 3
recipe: how-to
level: everyday
teaches: [qr-from-photo]
uses: [scan-qr, screenshot]
skills: {qr-from-photo: Atidaryti QR kodą iš nuotraukos}
platforms: [android, iphone]
short:
  - Kodo savo ekrane kamera nenuskaitysite, bet telefonas jį perskaitys iš nuotraukos.
  - „Android“ telefone atidarykite nuotrauką programėlėje „Google“ nuotraukos ir paspauskite „Lens“ ženklą.
  - „iPhone“ telefone atidarykite nuotrauką ir palaikykite pirštą ant kodo.
  - Prieš atidarydami nuorodą perskaitykite adresą.
steps:
  - title: Kodas jūsų pačių ekrane
    kind: read
    text: Bilietą ar skelbimą su QR kodu dažnai atsiunčia žinute. Kodo savo ekrane kamera nenuskaitysite, bet telefonas jį perskaitys iš nuotraukos ar ekrano kopijos.
    image:
      src: media/shared/qrshot/chat.svg
      alt: 'Telefone – pokalbis. Atsiųsta nuotrauka: bilietas su mėlyna juosta viršuje ir dideliu QR kodu.'
  - title: Padarykite ekrano kopiją
    kind: do
    away: none
    text: Šiame biliete – tikras QR kodas (1), jis atidaro pavyzdinį puslapį. Padarykite šio ekrano kopiją, kaip [pamokoje apie ekrano kopiją](lesson:31-take-screenshot).
    image:
      src: media/shared/qrshot/practice.svg
      alt: 'Didelis bilietas su mėlyna juosta viršuje, dviem eilutėmis ir dideliu QR kodu. 1 – visas bilietas apibrėžtas.'
  - title: Atidarykite „Lens“
    kind: do
    away: true
    only: [android]
    text: Atidarykite ekrano kopiją programėlėje „Google“ nuotraukos. Apačioje paspauskite „Lens“ ženklą (1).
    image:
      src: media/shared/qrshot/lens-android.svg
      alt: 'Telefone tamsiame fone atidaryta bilieto su QR kodu nuotrauka. Apačioje keturi ženklai, 1 – apibrėžtas trečiasis.'
    tip: Nuotrauka atsidarė kitoje programėlėje? Atidarykite programėlę „Google“ nuotraukos ir raskite ją ten.
  - title: Perskaitykite adresą
    kind: do
    away: true
    only: [android]
    text: Apačioje atsiras nuoroda su adresu (1). Perskaitykite jį. Adresą pažįstate? Paspauskite nuorodą.
    image:
      src: media/shared/qrshot/link-android.svg
      alt: 'Telefone – nuotrauka su QR kodu, kodas apibrėžtas kampučiais. Apačioje nedidelis baltas langas, 1 – apibrėžta nuoroda su gaublio ženklu ir adresu example.com.'
    tip: Šios pamokos kodas veda į pavyzdinį puslapį – jį atidaryti saugu.
  - title: Palaikykite pirštą ant kodo
    kind: do
    away: true
    only: [iphone]
    text: Atidarykite ekrano kopiją programėlėje „Nuotraukos“. Palaikykite pirštą ant QR kodo (1). Atsiras nuoroda su adresu (2) – perskaitykite jį. Adresą pažįstate? Paspauskite nuorodą.
    image:
      src: media/shared/qrshot/hold-iphone.svg
      alt: 'Telefone atidaryta bilieto nuotrauka. 1 – apibrėžtas QR kodas. Virš jo atsidarė meniu, 2 – apibrėžta jo pirmoji eilutė su gaublio ženklu ir adresu example.com.'
    tip: Meniu neatsiranda? Apačioje dešinėje paspauskite ženklą su kampučiais, tada kodą. Šios pamokos kodas veda į pavyzdinį puslapį – jį atidaryti saugu.
---
Taip atidarysite kodą iš bet kurios nuotraukos: atsiųsto bilieto, plakato ar ekrano kopijos. Kodas ragina mokėti? Pirma perskaitykite pamoką [„QR kodas ragina mokėti? Pirma patikrinkite“](lesson:336-qr-scam).
