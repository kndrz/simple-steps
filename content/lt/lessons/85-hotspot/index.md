---
# Įrenginio pamoka: telefono interneto dalijimasis su nešiojamuoju kompiuteriu (saitavietė). Ne mokinio tekstas.
# Kodėl ši pamoka: sodyboje, kelionėje ar dingus namų internetui kompiuteris gali naudotis telefono internetu.
# Faktai (2026-12-25):
# - „Samsung“: „Nustatymai“ › „Ryšiai“ › „Mobilioji saitvietė ir siejimas“ › „Mobilioji saitvietė“ – įjungti; ten pat
#   matyti tinklo pavadinimas ir slaptažodis (https://www.samsung.com/lt/support/mobile-devices/mobilioji-saitaviete/).
#   Kiti „Android“ telefonai – panašiai, todėl žingsnis moko ieškoti nustatymuose.
# - „iPhone“: „Settings“ › „Personal Hotspot“ › „Allow Others to Join“; slaptažodis – „Wi-Fi Password“
#   (https://support.apple.com/111785). Lietuviškame „iOS“ eilutė – „Mobilusis ryšys“ › „Asmeninis interneto prieigos taškas“
#   (applelocalization.com, iOS 26.7.1, CELLULAR_SETTINGS_PERSONAL_HOTSPOT_PATH).
# - Kompiuteris jungiasi kaip prie bet kurio „Wi-Fi“; naudojami plano duomenys.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/hotspot/): paieška ir eilutė su grandinės
# ženklu („Android“) ar žalia eilutė su grandinės ženklu („iPhone“), tada jungiklis, tinklo pavadinimas ir slaptažodis;
# nešiojamasis kompiuteris ir padidintas jo kampas: „Wi-Fi“ ženklas apačioje dešinėje, „Wi-Fi“ mygtukas su rodykle ›,
# tinklų sąrašas ir slaptažodžio laukelis; jungiklis, kurį reikia išjungti. Jokių žodžių, tekstas – juostos.
id: 85-hotspot
status: published
order: 313
group: device
reviewed: 2026-12-25
sensitive: true
unverified: "„Samsung“ žodžiai – iš lietuviško „Samsung“ pagalbos puslapio; „iPhone“ lietuviško nustatymo vardo ir kitų „Android“ telefonų žodžių niekas nepatikrino"
title: Pasidalykite telefono internetu su kompiuteriu
summary: Nėra „Wi-Fi“? Telefonas gali tapti „Wi-Fi“ tašku – nešiojamasis kompiuteris naudosis jo internetu.
minutes: 4
recipe: how-to
level: confident
teaches: [hotspot]
uses: [connect-wifi]
skills: {hotspot: Pasidalyti telefono internetu}
platforms: [android, iphone]
short:
  - „Android“ telefono nustatymuose ieškokite žodžių „prieigos taškas“ („Samsung“ telefone – „saitvietė“), „iPhone“ telefono nustatymuose atidarykite eilutę „Asmeninis interneto prieigos taškas“.
  - Įjunkite jungiklį ir įsidėmėkite tinklo pavadinimą ir slaptažodį.
  - Kompiuteryje pasirinkite tą tinklą ir įrašykite slaptažodį.
  - Baigę išjunkite jungiklį – kitaip plano duomenys bus naudojami toliau.
steps:
  - title: Įjunkite saitvietę
    kind: do
    only: [android]
    away: true
    text: Nustatymuose ieškokite žodžių „prieigos taškas“ („Samsung“ telefone – „saitvietė“) ir atidarykite eilutę (1). Įjunkite jungiklį (2). Žemiau matysite tinklo pavadinimą ir slaptažodį (3).
    image:
      src: media/shared/hotspot/hotspot-on-android.svg
      alt: 'Telefonas, rodyklė ir padidintas kitas puslapis. 1 – po paieška apibrėžta eilutė su grandinės ženklu. 2 – apibrėžtas dar išjungtas pilkas jungiklis. 3 – po juo apibrėžti tinklo pavadinimas ir slaptažodis.'
    tip: Daugelyje telefonų eilutė vadinasi **„Wi-Fi“ viešosios interneto prieigos taškas**. „Samsung“ telefone kelias – „Ryšiai“ › „Mobilioji saitvietė ir siejimas“ › „Mobilioji saitvietė“.
  - title: Įjunkite saitvietę
    kind: do
    only: [iphone]
    away: true
    text: Nustatymuose paspauskite žalią eilutę su grandinės ženklu (1). Įjunkite jungiklį (2). Žemiau matysite slaptažodį (3). Tinklas vadinasi taip pat kaip telefonas.
    image:
      src: media/shared/hotspot/hotspot-on-iphone.svg
      alt: '„iPhone“, rodyklė ir padidintas kitas puslapis. 1 – nustatymuose apibrėžta žalia eilutė su grandinės ženklu. 2 – apibrėžtas dar išjungtas pilkas jungiklis. 3 – po juo apibrėžtos dvi eilutės.'
    tip: Eilutė vadinasi „Asmeninis interneto prieigos taškas“. Nėra? Ieškokite skiltyje „Mobilusis ryšys“. Telefono kalba – anglų? Ieškokite „Personal Hotspot“. „iPad“ planšetė be SIM kortelės internetu dalytis negali.
  - title: Prijunkite kompiuterį
    kind: do
    text: Kompiuteryje apačioje dešinėje paspauskite „Wi-Fi“ ženklą (1), tada rodyklę › šalia žodžio „Wi-Fi“. Pasirinkite telefono tinklą (2), paspauskite „Prisijungti“ ir įrašykite telefone rodomą slaptažodį (3).
    image:
      src: media/shared/hotspot/hotspot-laptop.svg
      alt: 'Kompiuteris ir padidintas ekrano kampas. 1 – dešinėje apačioje apibrėžtas „Wi-Fi“ ženklas. Nuo mygtuko › – rodyklė į tinklus. 2 – apibrėžtas pirmas tinklas. 3 – apibrėžtas slaptažodžio laukelis.'
    tip: „Mac“ kompiuteryje „Wi-Fi“ ženklas yra viršuje dešinėje. „iPhone“ telefone, kol kompiuteris prisijungs, laikykite atidarytą prieigos taško puslapį.
  - title: Išjunkite baigę
    kind: do
    away: true
    text: Baigę telefone išjunkite tą patį jungiklį (1).
    image:
      src: media/shared/hotspot/hotspot-off.svg
      alt: 'Telefonas, šalia – padidinta jo viršutinė dalis. 1 – apibrėžtas įjungtas žalias jungiklis.'
    warning: Kompiuteris per valandą gali suvartoti daug duomenų – vaizdo įrašai ir naujinimai greitai išnaudoja planą.
---
Telefonas tampa mažu „Wi-Fi“ tašku. Kompiuteris prie jo prisijungia taip pat, kaip prie namų „Wi-Fi“.
