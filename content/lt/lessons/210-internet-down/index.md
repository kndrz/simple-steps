---
# Pamoka: namuose dingo internetas – kaip rasti, kur bėda. Ne mokinio tekstas.
# Kodėl ši pamoka: žmonės iškart kviečiasi pagalbą, nors dažnai užtenka vieno palyginimo ir modemo perkrovimo.
# Šaltiniai (puslapiai atidaryti ir perskaityti 2026-12-26):
# - Kur bėda („Microsoft“, https://support.microsoft.com/lt-lt/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows):
#   prisijungus prie „Wi-Fi“ „problema gali būti susijusi su konkrečia programa ar svetaine“; „Jei galite prisijungti [kitame
#   įrenginyje], problemos šaltinis greičiausiai kilo dėl jūsų įrenginio“. „Apple“ (https://support.apple.com/lt-lt/111786):
#   „Jei prie interneto neprisijungiate ir iš kitų įrenginių, gali būti sustabdytas paslaugos teikimas“. Tą patį sako
#   „Samsung“ (https://www.samsung.com/lt/support/mobile-devices/ka-daryti-jei-samsung-telefono-nepavyksta-prijungti-prie-wi-fi-tinklo/).
# - Kodėl lyginant telefone išjungiami mobilieji duomenys: „Connectivity Assist uses cellular data to improve your connection
#   when Wi-Fi is slow or unusable“ (https://support.apple.com/en-us/127686); „Pixel“ – „Automatinis perjungimas į mobiliojo
#   ryšio tinklą“, kai „nėra interneto ryšio per „Wi-Fi““ (https://support.google.com/pixelphone/answer/6183600?hl=lt).
# - „Wi-Fi“ įjungtas, lėktuvo režimas išjungtas: tie patys „Microsoft“, „Apple“ ir „Pixel“ puslapiai; „Pixel“ dar pataria
#   telefoną paleisti iš naujo. „Mac“ – „Restart your Mac“ (https://support.apple.com/en-us/101588).
# - Kur mygtukai: „Android“ „perbraukite žemyn nuo ekrano viršaus“, visi – „dar kartą“, „Pritemdyti nustatymai yra išjungti“
#   (https://support.google.com/android/answer/9083864?hl=lt); „Samsung“ – „from the top right corner“
#   (https://www.samsung.com/us/support/answer/ANS10002524/); „iPhone“ – „nuo viršutinio dešiniojo ekrano krašto“, „iPhone SE“ –
#   „aukštyn nuo apačios“ (https://support.apple.com/lt-lt/guide/iphone/iph59095ec58/ios); „Windows“ – „tinklo, garsumo arba
#   akumuliatoriaus piktogramą užduočių juostoje, tada pasirinkite lėktuvo režimą“ (support.microsoft.com, „Essential Network
#   Settings and Tasks in Windows“, lt); „Mac“ – „Wi-Fi“ ženklas meniu juostoje, „Turn Wi-Fi on or off“
#   (https://support.apple.com/guide/mac-help/mchlfad426fa/mac); „Chromebook“ – „apačioje dešinėje pasirinkite laiką“
#   (https://support.google.com/chromebook/answer/1047420?hl=lt).
# - Laidai ir lemputės: „Patikrinkite, ar visi laidai yra saugūs abiejuose galuose“, „Palaukite kelias minutes, kol modemo ir
#   maršruto parinktuvo lemputės ims veikti“ („Pixel“ puslapis).
# - Perkrovimas: „Microsoft“ – „Palaukite bent 30 sekundžių“, pirma modemas, tada kelvedis, „Palaukite kelias minutes“, visi
#   prisijungę „bus laikinai atjungti“, kai kuriuose modemuose yra akumuliatorius. „Google Play“ – 30 sek.
#   (https://support.google.com/googleplay/answer/2651367?hl=lt); „TP-Link“ – „unplugging it for 30 seconds and plugging it
#   back in. Your settings stay intact“ (puslapis žemiau). Kiti „Google“ puslapiai: „Pixel“ – 15 sek., „Nest“ – 2–3
#   minutės (https://support.google.com/googlehome/answer/6246479). Pamoka ima „bent 30 sekundžių“.
# - „Reset“ skylutė: „All current settings will be deleted … internet settings, the SSID and the password“
#   (https://www.asus.com/support/faq/1000925/); „a small, recessed button on the back or bottom“, „erasing your WiFi password,
#   network name“ (tp-link.com/ph/blog/1886, „How to Factory Reset a TP-Link Router“).
# - Tiekėjas: „gali būti sutrikęs paslaugų teikimas arba gali reikėti iš naujo nustatyti interneto ryšį“ („Pixel“ puslapis).
# Svetainė be interneto neveikia (jokio išsaugojimo naršyklėje nėra), todėl pamoka to nežada: siūlo perskaityti iš anksto,
#   atsispausdinti (tai svetainė moka) arba atidaryti per mobiliuosius duomenis.
# „Modemas (interneto dėžutė)“ – kaip 37 ir 140 pamokose; juo vadiname ir maršrutizatorių. Pokalbis 5 žingsnyje sugalvotas.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/internet/): compare-*.svg (kita svetainė, kitas
#   įrenginys), device-*.svg (kur kiekviename įrenginyje lėktuvo režimas ir „Wi-Fi“; lėktuvo režimas nupieštas įjungtas,
#   „Wi-Fi“ – išjungtas, kaip mokinys juos rastų), router-check.svg (lemputės, lizdas, laidas), router-restart.svg
#   (ištrauktas kištukas, 30 sekundžių, įkištas kištukas).
id: 210-internet-down
status: published
unverified: "tikrame įrenginyje žingsnių niekas neperėjo, keliai – iš „Google“, „Samsung“, „Microsoft“ ir „Apple“ pagalbos puslapių; nematyta, kur tiksliai skydelyje yra lėktuvo ir „Wi-Fi“ mygtukai, o modemų lemputės ir laidai kiekvieno gamintojo kitokie"
order: 480
group: device
reviewed: 2026-12-26
title: Neveikia internetas? Raskite, kur bėda
summary: Vienas palyginimas parodys, ar sutriko svetainė, jūsų įrenginys ar visų namų internetas. Tada gali užtekti paleisti modemą iš naujo.
minutes: 5
recipe: how-to
level: everyday
teaches: [internet-down]
uses: [connect-wifi]
skills: {internet-down: 'Rasti, kodėl namuose neveikia internetas'}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Be interneto ši pamoka neatsidarys, todėl perskaitykite ją iš anksto. Prireikus ją atidarysite telefone per mobiliuosius duomenis.
  - Pabandykite atidaryti kitą svetainę, tada pabandykite kitu įrenginiu. Taip sužinosite, kur bėda.
  - Neveikia tik viename įrenginyje? Patikrinkite, ar jame įjungtas „Wi-Fi“ ir išjungtas lėktuvo režimas.
  - Neveikia niekur? Ištraukite modemo kištuką, palaukite bent 30 sekundžių, įkiškite ir palaukite kelias minutes.
  - Vis tiek neveikia? Skambinkite interneto tiekėjui. Mygtuko „Reset“ ant modemo nespauskite.
steps:
  - title: Palyginkite
    kind: do
    only: [android, iphone]
    away: true
    text: Pirma telefone išjunkite mobiliuosius duomenis. Atidarykite kitą svetainę (1). Jei ji veikia, tikriausiai sutriko tik pirmoji – palaukite. Jei ne, bandykite kitu įrenginiu, prijungtu prie to paties „Wi-Fi“ (2). Paskui duomenis vėl įjunkite.
    image:
      src: media/shared/internet/compare-phone.svg
      alt: 'Telefonas ir kompiuterio ekranas. 1 – telefono naršyklėje apibrėžta adreso eilutė, po ja – įspėjimo ženklas, svetainė neatsidarė. 2 – apibrėžtas kompiuterio ekranas, jame svetainė atsidarė.'
    tip: Kam išjungti mobiliuosius duomenis? Dingus namų internetui, telefonas gali pats pereiti prie jų, ir atrodys, kad viskas veikia.
  - title: Palyginkite
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Atidarykite kitą svetainę (1). Jei ji veikia, tikriausiai sutriko tik pirmoji – palaukite. Jei ne, bandykite kitu įrenginiu, prijungtu prie to paties „Wi-Fi“ (2). Jei tai telefonas, prieš bandydami išjunkite jame mobiliuosius duomenis, o paskui vėl įjunkite.
    image:
      src: media/shared/internet/compare-computer.svg
      alt: 'Kompiuterio ekranas ir telefonas. 1 – kompiuterio naršyklėje apibrėžta adreso eilutė, po ja – įspėjimo ženklas, svetainė neatsidarė. 2 – apibrėžtas telefonas, jame svetainė atsidarė.'
    tip: Kam išjungti mobiliuosius duomenis? Dingus namų internetui, telefonas gali pats pereiti prie jų, ir atrodys, kad viskas veikia.
  - title: Neveikia tik telefone
    kind: do
    only: [android]
    away: true
    text: Perbraukite žemyn nuo viršutinio dešiniojo kampo, jei reikia – du kartus. Jei lėktuvo mygtukas (1) ryškus, paspauskite, ir režimas išsijungs. Jei „Wi-Fi“ arba „Internetas“ (2) blankus, paspauskite ir įjunkite. Nepadeda – paleiskite telefoną iš naujo.
    image:
      src: media/shared/internet/device-android.svg
      alt: 'Telefonas su rodykle žemyn nuo viršutinio dešiniojo kampo ir padidintas mygtukų skydelis. 1 – apibrėžtas įjungtas lėktuvo mygtukas. 2 – apibrėžtas išjungtas „Wi-Fi“ mygtukas.'
    tip: Atsidarė tinklų sąrašas? Pasirinkite savo namų tinklą. Kaip paleisti iš naujo, rodo pamoka „Telefonas užstrigo? Paleiskite jį iš naujo“.
  - title: Neveikia tik telefone
    kind: do
    only: [iphone]
    away: true
    text: Perbraukite žemyn nuo viršutinio dešiniojo kampo (telefone su pradžios mygtuku – aukštyn nuo apačios). Jei lėktuvo mygtukas (1) ryškus, paspauskite, ir režimas išsijungs. Jei „Wi-Fi“ (2) blankus, paspauskite ir jį. Nepadeda – paleiskite telefoną iš naujo.
    image:
      src: media/shared/internet/device-iphone.svg
      alt: '„iPhone“ su rodykle žemyn nuo viršutinio dešiniojo kampo ir padidinti keturi apvalūs mygtukai. 1 – apibrėžtas įjungtas lėktuvo mygtukas. 2 – apibrėžtas išjungtas „Wi-Fi“ mygtukas.'
    tip: Nustatymuose prie „Wi-Fi“ turi būti jūsų namų tinklo pavadinimas. Kaip paleisti iš naujo, rodo pamoka „Telefonas užstrigo? Paleiskite jį iš naujo“.
  - title: Neveikia tik kompiuteryje
    kind: do
    only: [windows]
    away: true
    text: Apačioje dešinėje spustelėkite tinklo, garso ar akumuliatoriaus ženklą (1). Jei lėktuvo mygtukas (2) ryškus, spustelėkite, ir režimas išsijungs. Jei „Wi-Fi“ (3) blankus, spustelėkite, kad įsijungtų. Nepadeda – paleiskite kompiuterį iš naujo.
    image:
      src: media/shared/internet/device-windows.svg
      alt: '„Windows“ ekranas. 1 – užduočių juostos dešinėje apibrėžti tinklo, garso ir akumuliatoriaus ženklai. Virš jų: 2 – apibrėžtas įjungtas lėktuvo mygtukas, 3 – apibrėžtas išjungtas „Wi-Fi“.'
    tip: Kompiuteris prijungtas laidu? Tada patikrinkite, ar laidas tvirtai įkištas ir į kompiuterį, ir į modemą.
  - title: Neveikia tik kompiuteryje
    kind: do
    only: [mac]
    away: true
    text: Ekrano viršuje dešinėje spustelėkite „Wi-Fi“ ženklą (1). Jei jungiklis (2) išjungtas, spustelėkite, kad įsijungtų. Sąraše turi būti pažymėtas jūsų namų tinklas. Nepadeda – paleiskite kompiuterį iš naujo.
    image:
      src: media/shared/internet/device-mac.svg
      alt: '„Mac“ ekranas. 1 – viršutinėje juostoje apibrėžtas blankus „Wi-Fi“ ženklas. 2 – po juo atsidariusiame lange apibrėžtas išjungtas jungiklis.'
    tip: „Wi-Fi“ ženklo nėra? Šalia laiko spustelėkite valdymo centro ženklą – du jungiklius vieną virš kito.
  - title: Neveikia tik kompiuteryje
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje dešinėje spustelėkite laiką (1). Jei „Wi-Fi“ mygtukas (2) blankus, spustelėkite jį ir įjunkite „Wi-Fi“. Tada pasirinkite savo namų tinklą. Nepadeda – paleiskite kompiuterį iš naujo.
    image:
      src: media/shared/internet/device-chromebook.svg
      alt: '„Chromebook“ ekranas. 1 – apačioje dešinėje apibrėžtas laikas. 2 – virš jo atsidariusiame skydelyje apibrėžtas išjungtas „Wi-Fi“ mygtukas.'
    tip: Kaip paleisti kompiuterį iš naujo, rodo pamoka „Tvarkingai paleiskite kompiuterį iš naujo“.
  - title: Neveikia niekur namuose
    kind: do
    away: none
    text: Pažiūrėkite, ar šviečia modemo (interneto dėžutės) lemputės (1). Jei ne, patikrinkite, ar maitinimo laidas gerai įkištas į lizdą (2) ir į modemą. Tada tvirtai įspauskite ir kitus laidus (3).
    image:
      src: media/shared/internet/router-check.svg
      alt: 'Modemas su dviem antenomis. 1 – apibrėžtos trys lemputės. 2 – prie sienos apibrėžtas lizdas su įkištu kištuku. 3 – modemo šone apibrėžta interneto laido jungtis.'
    tip: Lemputės vis tiek nešviečia? Išbandykite lizdą – prijunkite prie jo lempą ar kitą prietaisą.
  - title: Paleiskite modemą iš naujo
    kind: do
    away: none
    text: Ištraukite modemo kištuką (1). Palaukite bent 30 sekundžių, įkiškite atgal (2) ir palaukite dar kelias minutes. Jei dėžutės dvi, išjunkite abi, o pirma įjunkite tą, į kurią ateina tiekėjo laidas.
    image:
      src: media/shared/internet/router-restart.svg
      alt: 'Kairėje modemas nešviečia, 1 – apibrėžtas iš lizdo ištrauktas kištukas. Viduryje – laikmatis su skaičiumi 30. Dešinėje modemo lemputės šviečia, 2 – apibrėžtas lizdas su įkištu kištuku.'
    warning: Skylutės „Reset“ nelieskite – ištrintumėte nustatymus.
    tip: Antrą dėžutę įjunkite, kai pirmosios lemputės nustos mirksėti. Ištraukėte, o lemputės dar šviečia? Gal dėžutė turi bateriją – paklauskite tiekėjo.
  - title: Vis tiek neveikia – skambinkite
    kind: read
    text: Skambinkite savo interneto tiekėjui – gali būti gedimas. Pasakykite, kad internetas neveikia nė viename įrenginyje, kokios lemputės šviečia ir kad modemą jau paleidote iš naujo. Štai mūsų sugalvotas pokalbis.
    example:
      call:
        - me: Laba diena. Nuo ryto namuose neveikia internetas – nei telefone, nei kompiuteryje.
        - them: Ar bandėte paleisti modemą iš naujo?
        - me: Taip, buvo išjungtas pusę minutės. Dvi lemputės šviečia žaliai, viena mirksi raudonai.
        - them: Ačiū, patikrinsiu jūsų liniją.
    tip: Tiekėjo numerio paieškokite sąskaitoje arba sutartyje. Nusifotografuokite jį dabar, kol internetas veikia. Apie gedimą gali būti parašyta ir tiekėjo svetainėje. Atidarykite ją per mobiliuosius duomenis.
---
Dingus internetui, neatsidarys ir ši svetainė. Todėl perskaitykite žingsnius dabar arba juos atsispausdinkite. Prireikus pamoką atidarykite telefone: išjunkite „Wi-Fi“ ir įjunkite mobiliuosius duomenis.
