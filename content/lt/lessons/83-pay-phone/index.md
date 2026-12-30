---
# Įrenginio pamoka: mokėti telefonu parduotuvės terminale. Ne mokinio tekstas.
# Kodėl ši pamoka: kortelė lieka namie, o telefonas visada su savimi; parduotuvės bekontakčiai terminalai priima telefoną.
# Faktai (2026-12-25):
# - „Android“: programėlė „Google Wallet“ („Google“ piniginė); reikia ekrano užrakto
#   (https://support.google.com/wallet/answer/12059519?hl=lt) ir įjungto NFC („Samsung“: „Nustatymai“ › „Ryšiai“ ›
#   „NFC ir bekontakčiai mokėjimai“, https://www.samsung.com/lt/support/mobile-devices/nfc-ir-bekontakciai-mokejimai/).
#   Mokant – atrakinti telefoną ir priglausti nugarėlę prie terminalo.
# - „iPhone“: programa „Wallet“, pliusas viršuje dešinėje, kortelė nufotografuojama; mokant – du kartus paspausti
#   šoninį mygtuką, patvirtinti veidu ar kodu ir priglausti viršų prie terminalo (Apple Pay pagalba).
# - Kortelę patvirtina bankas (kodas žinute ar banko programėlėje); ne kiekvienas bankas tai palaiko.
# Programėlių mygtukų lietuviškų vardų niekas nepatikrino, todėl žingsniai rodo ženklus ir unverified:.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/pay/): piniginės programėlė su mėlynu
# mygtuku su pliusu apačioje („Android“) ar pliusu viršuje dešinėje („iPhone“) ir kamera, kuri kadruoja kortelę;
# mokėjimas – kortelė ekrane ir bekontakčio mokėjimo bangelės, žalia varnelė („Android“), šoninis mygtukas („iPhone“).
# Jokių žodžių, tekstas – juostos.
id: 83-pay-phone
status: published
order: 311
group: services
reviewed: 2026-12-25
sensitive: true
unverified: "Piniginės programėlių ekranai nubraižyti bendrai; mygtukų vietų ir lietuviškų vardų tikrame telefone niekas nepatikrino"
title: Sumokėkite telefonu parduotuvėje
summary: Kortelė liko namie? Pridėkite ją į telefoną vieną kartą – toliau mokėsite priglaudę telefoną prie terminalo.
minutes: 5
recipe: how-to
level: everyday
teaches: [pay-phone]
uses: [install-app]
skills: {pay-phone: Mokėti telefonu parduotuvėje}
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite programėlę „Google Wallet“, „iPhone“ telefone – „Wallet“.
  - Pridėkite banko kortelę ir patvirtinkite kodu iš banko.
  - Mokėdami atrakinkite telefoną ir priglauskite prie terminalo.
  - Pasigirsta signalas ar matote varnelę – sumokėta.
steps:
  - title: Pridėkite kortelę
    kind: do
    only: [android]
    away: true
    text: Atidarykite „Google Wallet“. Apačioje paspauskite mygtuką su pliusu (1) ir pasirinkite kortelę. Nukreipkite kamerą į kortelę (2) ir patvirtinkite kodu iš banko.
    image:
      src: media/shared/pay/pay-add-android.svg
      alt: 'Du telefonai. 1 – apačioje apibrėžtas mygtukas su pliusu. 2 – kameros vaizde apibrėžta banko kortelė.'
    tip: Programėlės nėra? Įsidiekite ją iš „Play“ parduotuvės. Telefonas klausia, ar naudoti ją kaip numatytąją? Paspauskite „Taip“. Bankas neleidžia pridėti kortelės? Paklauskite jo – ne visų bankų kortelės tam tinka.
  - title: Pridėkite kortelę
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite „Wallet“. Viršuje dešinėje paspauskite pliusą (1) ir pasirinkite banko kortelę. Nukreipkite kamerą į kortelę (2) ir patvirtinkite kodu iš banko.
    image:
      src: media/shared/pay/pay-add-iphone.svg
      alt: 'Du telefonai. 1 – viršuje dešinėje apibrėžtas pliusas. 2 – kameros vaizde apibrėžta banko kortelė.'
    tip: Bankas neleidžia pridėti kortelės? Paklauskite jo – ne visų bankų kortelės tam tinka. Planšete „iPad“ parduotuvėje nesumokėsite – mokėkite telefonu.
  - title: Sumokėkite
    kind: do
    only: [android]
    away: true
    text: Prie kasos atrakinkite telefoną. Priglauskite jo nugarėlę prie terminalo (1) ir palaikykite, kol pamatysite varnelę (2).
    image:
      src: media/shared/pay/pay-tap-android.svg
      alt: 'Du telefonai. 1 – po kortele apibrėžtos bekontakčio mokėjimo bangelės. 2 – kitame telefone apibrėžta žalia varnelė.'
    tip: Terminalas nereaguoja? Įjunkite NFC – nustatymuose ieškokite „NFC“.
  - title: Sumokėkite
    kind: do
    only: [iphone]
    away: true
    text: Prie kasos du kartus paspauskite šoninį mygtuką (1) ir pažiūrėkite į ekraną. Priglauskite telefono viršų prie terminalo (2) ir palaikykite, kol pasirodys varnelė.
    image:
      src: media/shared/pay/pay-tap-iphone.svg
      alt: 'Du telefonai. 1 – dešinėje apibrėžtas šoninis mygtukas. 2 – kitame telefone po kortele apibrėžtos bekontakčio mokėjimo bangelės.'
    tip: Turite „iPhone“ su apvaliu mygtuku apačioje? Uždėkite pirštą ant to mygtuko ir laikykite, kol priglausite telefoną prie terminalo.
  - title: Patikrinkite mokėjimą
    kind: do
    away: true
    text: Atidarykite piniginės programėlę ir paspauskite kortelę. Paskutinis mokėjimas – sąrašo viršuje (1). Patikrinkite sumą.
    image:
      src: media/shared/pay/pay-check.svg
      alt: 'Telefonas su kortele ir mokėjimų sąrašu po ja. 1 – apibrėžtas viršutinis mokėjimas.'
    tip: Mokėjimų sąrašo nėra? Patikrinkite banko programėlėje. Matote mokėjimą, kurio neatlikote? Iškart paskambinkite į banką.
    warning: Kortelės numerio ir banko kodo niekam nesakykite – net jei rašo ar skambina neva iš banko.
---
Pardavėjas nemato kortelės numerio, o telefonu parduotuvėje nesumokėsite, kol jo neatrakinsite.
