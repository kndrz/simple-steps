---
# Įrenginio pamoka: atsispausdinti bilietą, prašymą ar nuotrauką tiesiai iš telefono „Wi-Fi“ spausdintuvu.
# Ne mokinio tekstas. Kompiuterio kelias – 57 pamoka; ši – telefonams.
# Faktai patikrinti (Facts checked) 2026-12-26:
# - „Android“ („Chrome“): „Viršuje dešinėje palieskite „Daugiau“ › „Bendrinti“ › „Spausdinti“; viršuje
#   pasirinkite spausdintuvą (arba „Išsaugoti kaip PDF“); „Spausdinti“ dar kartą
#   (https://support.google.com/chrome/answer/1069693?hl=lt&co=GENIE.Platform%3DAndroid, skaityta 2026-12-26).
#   Galutinis mygtukas pagalboje vadinamas „Spausdinti“, bet ekrane tai apvalus mygtukas su spausdintuvu be
#   žodžio, todėl žingsnis jį vadina pagal išvaizdą.
# - „Android“ bendrai: „meniu“ › „Bendrinti“ › „Spausdinti“; programa be spausdinimo – ekrano kopija ir
#   spausdinti ją (https://support.google.com/pixelphone/answer/3473588?hl=lt, skaityta 2026-12-26). Užduotyje
#   minėtas support.google.com/android/answer/14025399 lietuviškai neatsidarė.
# - „iPhone“: „Bakstelėkite „Spausdinti“, tada „Spausdintuvas nepasirinktas“ ir pasirinkite „AirPrint“
#   spausdintuvą; nematote „Spausdinti“ – braukite aukštyn; mygtukas, kuriuo pradedama (bendrinti, daugiau,
#   atsakyti ar veiksmų meniu), priklauso nuo programos; „iPhone“ ir spausdintuvas turi būti tame pačiame
#   „Wi-Fi“ tinkle (https://support.apple.com/lt-lt/guide/iphone/iph92628b8f/ios, skaityta 2026-12-26).
#   „Safari“ kelias trys taškai apačioje dešinėje › „Bendrinti“ – kaip 92 pamokos tip'e.
#   Spausdinimo parinkčių mygtuko viršuje dešinėje vardo vadovas nemini, todėl žingsnis jį vadina pagal vietą.
# - Spausdintuvas turi būti įjungtas ir tame pačiame „Wi-Fi“ kaip telefonas (abu šaltiniai; 37 pamoka).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/printphone/): „Android“ – dvi
# padidintos iškarpos: trys taškai ir meniu eilutė su bendrinimo ženklu, tada bendrinimo lapas su spausdintuvo
# ženklu; „iPhone“ – trys taškai apačioje dešinėje ir meniu eilutė su bendrinimo ženklu, tada bendrinimo lapo
# eilutė su spausdintuvu; spausdinimo langas su telefonu ir padidinta viršaus dalimi: „Android“ – spausdintuvo
# laukelis ir apvalus tamsus mygtukas su spausdintuvu, „iPhone“ – spausdintuvo eilutė ir tamsus mygtukas
# viršuje dešinėje. Bilietas – juostos ir QR kodo piešinys.
id: 230-print-phone
status: published
order: 499
group: device
reviewed: 2026-12-26
unverified: "„Bendrinti“ ir „Spausdinti“ – iš „Google“ ir „Apple“ pagalbos lietuviškai; nuo tikro ekrano niekas neperskaitė"
title: Atsispausdinkite iš telefono
summary: Bilietas, prašymas ar nuotrauka – telefone? Tiesiai iš jo atsispausdinkite „Wi-Fi“ spausdintuvu, kompiuterio nereikia.
minutes: 3
recipe: how-to
level: confident
teaches: [print-phone]
uses: [connect-wifi]
skills: {print-phone: Atsispausdinti iš telefono}
platforms: [android, iphone]
short:
  - Spausdintuvas turi būti įjungtas ir tame pačiame „Wi-Fi“ kaip telefonas.
  - „Android“ telefone paspauskite tris taškus, tada „Bendrinti“ ir „Spausdinti“.
  - „iPhone“ telefone paspauskite bendrinimo ženklą (kvadratą su rodykle), tada „Spausdinti“.
  - Viršuje pasirinkite spausdintuvą ir paspauskite spausdinimo mygtuką.
steps:
  - title: Kaip atsispausdinti bilietą iš telefono?
    kind: read
    text: |
      Bilietas ar prašymas – telefone, o reikia popierinio. Užtenka, kad spausdintuvas būtų įjungtas ir tame pačiame „Wi-Fi“ kaip telefonas (kaip prisijungti, rodo pamoka [Prisijunkite prie „Wi-Fi“](lesson:37-connect-wifi)).
    compare:
      - text: Persisiųsti į kompiuterį ir spausdinti ten
        why: Veiks, bet užtruks.
        good: false
      - text: Nešti telefoną į kopijavimo centrą
        why: Reikia eiti, nors namie stovi spausdintuvas.
        good: false
      - text: Spausdinti tiesiai iš telefono
        why: Tinka. Užtenka kelių paspaudimų.
        good: true
  - title: Atidarykite spausdinimą čia pat
    kind: do
    only: [android]
    away: browser
    text: Viršuje dešinėje paspauskite tris taškus (1), tada **Bendrinti** (2). Atsidariusiame sąraše pasirinkite **Spausdinti** (3).
    image:
      src: media/shared/printphone/print-open-android.svg
      alt: 'Dvi padidintos „Android“ telefono vietos. 1 – viršuje dešinėje apibrėžti trys taškai. 2 – meniu apibrėžta eilutė su bendrinimo ženklu. 3 – apačios sąraše apibrėžtas spausdintuvo ženklas.'
      marked: [tris taškus, Bendrinti, Spausdinti]
    tip: Viršuje trijų taškų nėra? Adreso eilutė gali būti apačioje – tada ir jie ten. Spausdintuvo ženklo nematote? Paslinkite apatinę eilutę į kairę.
  - title: Atidarykite spausdinimą čia pat
    kind: do
    only: [iphone]
    away: browser
    text: Apačioje dešinėje paspauskite tris taškus (1), tada **Bendrinti** (2). Paslinkite sąrašą aukštyn ir pasirinkite **Spausdinti** (3).
    image:
      src: media/shared/printphone/print-open-iphone.svg
      alt: 'Dvi padidintos „iPhone“ telefono vietos. 1 – apačioje dešinėje apibrėžti trys taškai. 2 – meniu viršuje apibrėžta eilutė su kvadratu ir rodykle. 3 – sąraše apibrėžta eilutė su spausdintuvo ženklu.'
      marked: [tris taškus, Bendrinti, Spausdinti]
    tip: Naudojate ne „Safari“? Ieškokite bendrinimo ženklo – kvadrato su rodykle aukštyn.
  - title: Pasirinkite spausdintuvą
    kind: do
    only: [android]
    away: browser
    text: Viršuje paspauskite laukelį (1) ir pasirinkite savo spausdintuvą. Tada paspauskite apvalų mygtuką su spausdintuvu (2).
    image:
      src: media/shared/printphone/print-send-android.svg
      alt: 'Telefonas su spausdinimo langu ir padidinta jo viršutine dalimi. 1 – viršuje apibrėžtas laukelis su spausdintuvo ženklu. 2 – dešinėje apibrėžtas apvalus tamsus mygtukas su spausdintuvu.'
    tip: Sąraše spausdintuvo nėra? Patikrinkite, ar jis įjungtas ir tame pačiame „Wi-Fi“. Nenorite eikvoti popieriaus? Laukelyje pasirinkite „Išsaugoti kaip PDF“.
  - title: Pasirinkite spausdintuvą
    kind: do
    only: [iphone]
    away: browser
    text: Paspauskite viršutinę eilutę (1) ir pasirinkite savo spausdintuvą. Tada paspauskite tamsų mygtuką viršuje dešinėje (2).
    image:
      src: media/shared/printphone/print-send-iphone.svg
      alt: 'Telefonas su spausdinimo parinktimis ir padidinta jų viršutine dalimi. 1 – apibrėžta pirmoji eilutė su rodykle dešinėje. 2 – viršuje dešinėje apibrėžtas tamsus mygtukas.'
    tip: Sąraše spausdintuvo nėra? Patikrinkite, ar jis įjungtas ir tame pačiame „Wi-Fi“. „iPhone“ mato tik spausdintuvus su „AirPrint“ – ar jūsų toks, parašyta spausdintuvo instrukcijoje.
  - title: Dabar – jūsų bilietas
    kind: do
    only: [android]
    away: true
    text: Atidarykite bilietą ar nuotrauką ir meniu raskite **Spausdinti**. Pasirinkite spausdintuvą (1) ir paspauskite apvalų mygtuką (2).
    image:
      src: media/shared/printphone/print-send-android.svg
      alt: 'Telefonas su spausdinimo langu ir padidinta jo viršutine dalimi. 1 – viršuje apibrėžtas laukelis su spausdintuvo ženklu. 2 – dešinėje apibrėžtas apvalus tamsus mygtukas su spausdintuvu.'
      marked: [apvalų mygtuką]
      unmarked: {Spausdinti: earlier}
    tip: Meniu nėra eilutės „Spausdinti“? Ieškokite paspaudę „Bendrinti“. Programėlė visai nespausdina? Padarykite ekrano kopiją ir atsispausdinkite ją iš nuotraukų.
  - title: Dabar – jūsų bilietas
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite bilietą ar nuotrauką, paspauskite bendrinimo ženklą, tada **Spausdinti**. Pasirinkite spausdintuvą (1) ir paspauskite mygtuką viršuje dešinėje (2).
    image:
      src: media/shared/printphone/print-send-iphone.svg
      alt: 'Telefonas su spausdinimo parinktimis ir padidinta jų viršutine dalimi. 1 – apibrėžta pirmoji eilutė su rodykle dešinėje. 2 – viršuje dešinėje apibrėžtas tamsus mygtukas.'
      marked: [mygtuką viršuje dešinėje]
      unmarked: {Spausdinti: earlier}
    tip: Bendrinimo ženklo nėra? Jis priklauso nuo programėlės – ieškokite trijų taškų arba rodyklės. Programėlė visai nespausdina? Atsispausdinkite jos ekrano kopiją iš programėlės „Nuotraukos“.
---
Reikia tik vieno lapo? Prieš spausdindami atidarykite parinktis – ten galima pasirinkti puslapius ir kopijų skaičių.
