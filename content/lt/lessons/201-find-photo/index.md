---
# Kasdienė pamoka: sena nuotrauka randama paieška („Google“ nuotraukos ir „iPhone“ programėlė „Nuotraukos“). Ne mokinio tekstas.
# Kaimynės: 114 (ta pati mintis el. laiškams), 54 (ištrinti nuotrauką), 36 (atsarginė kopija).
# Faktai (puslapiai atverti ir perskaityti 2026-12-26):
# - „Android“ (https://support.google.com/photos/answer/15235862?hl=lt): „Apačioje palieskite „Paieška“ arba „Klausti““,
#   „Įveskite paiešką teksto laukelyje“; be kabučių randama ne tik tai, kas užrašyta, su kabutėmis – tikslus tekstas nuotraukoje.
# - Tik su atsargine kopija (https://support.google.com/photos/answer/6306652?hl=lt): „Galite ieškoti tik nuotraukų, kurių
#   atsarginės kopijos jau sukurtos“, „Prisijunkite prie savo „Google“ paskyros“; pavyzdžiai „šunys“, „Niujorkas“; ieškoti
#   „tinkamų datų ar raktinių žodžių“; neradus – kitas raktinis žodis arba vėl po 3–5 dienų.
# - „Klausti Nuotraukų“ (https://support.google.com/photos/answer/15318661?hl=lt): DI paieška, tik kai kuriose šalyse ir tik
#   ją pasirinkus; pasirinkus skirtukas „Paieška“ virsta „Klausti“; be jos veikia klasikinė paieška. Pamoka nuo jos nepriklauso.
# - „iPhone“ (https://support.apple.com/lt-lt/guide/iphone/iph392d77d5f/ios): mygtukas „Ieškoti“ apatiniame dešiniajame kampe;
#   data (mėnuo arba metai), vieta, kategorija (paplūdimys), tekstas nuotraukoje; rūšiavimas; išeiti iš paieškos – mygtuku
#   (kryželis – to paties puslapio ekrano vaizde, ten pat laukelis virš klaviatūros ir mėlynas paieškos mygtukas).
#   Apie atsarginę kopiją ar „iCloud“ puslapis nieko nesako. Sakiniais ieško tik „Apple Intelligence“, lietuvių kalbos jos sąraše nėra.
# - Lietuviški žodžiai: lietuviškuose „Google“ ir „Apple“ puslapiuose pavyzdžiai lietuviški, bet tai vertimas; paieškos kalbų
#   sąrašo nė viename nėra. Todėl 4 žingsnis (mėnuo, metai, vieta) ir 5 žingsnis (slinkti) – atsarginiai keliai.
# - Neperskaityta: „Apple“ puslapis apie paiešką pagal datą (iph0ea0234e0) du kartus atsakė 429 (per daug užklausų).
#   Slinkimo kryptys – be oficialaus šaltinio; šliaužiklis dešinėje – tik iš „Google“ bendruomenės atsakymų paieškos santraukos.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/findphoto/): open-* – nuotraukų tinklelis ir padidinta
# apatinė juosta su apibrėžtu didinamuoju stiklu; type-* – laukelis (1), klaviatūros paieškos mygtukas (2), abu padidinti, ir rastos šunų
# nuotraukos; when-* – tas pats, rastos kitokios nuotraukos; date-* – išeiti iš paieškos (1, padidinta) ir rodyklė, kur braukti (2);
# many – daug paplūdimio nuotraukų, be žymų (klausimui).
id: 201-find-photo
status: published
unverified: "mygtukų pavadinimai ir vietos – iš „Google“ ir „Apple“ pagalbos puslapių; tikrame telefone niekas nepatikrino, kaip paieška supranta lietuviškus žodžius ir mėnesius, kur „Android“ telefone yra paieškos laukelis ir grįžimo rodyklė, į kurią pusę slenka senesnės nuotraukos ir ar yra slankiklis"
order: 471
group: device
reviewed: 2026-12-26
title: Raskite seną nuotrauką
summary: Telefone tūkstančiai nuotraukų, o reikia vienos? Raskite ją pagal žodį, vietą ar mėnesį.
minutes: 4
recipe: how-to
level: everyday
teaches: [find-photo]
skills: {find-photo: Rasti seną nuotrauką telefone}
uses: [take-photo, type-text]
platforms: [android, iphone]
short:
  - Atidarykite programėlę „Nuotraukos“ ir apačioje paspauskite paiešką (didinamąjį stiklą).
  - Įrašykite, kas nuotraukoje matyti, pavyzdžiui, „šuo“.
  - Neradote? Įrašykite vietą, mėnesį arba metus.
  - „Android“ telefone paieška randa tik tas nuotraukas, kurios turi atsarginę kopiją.
  - Vis tiek neradote? Slinkite per nuotraukas iki to laiko, kai fotografavote.
steps:
  - title: Kokį žodį rašyti?
    kind: read
    text: Paieškai reikia užuominos. Kurios iš šių tinka?
    compare:
      - text: Šuo
        why: Tinka. Tai matyti nuotraukoje.
        good: true
      - text: Palanga
        why: Tinka, jei telefonas įsiminė, kur fotografavote.
        good: true
      - text: Ta graži nuotrauka
        why: Netinka. Iš šių žodžių neaišku, kas joje matyti, kur ir kada fotografuota.
        good: false
  - title: Atidarykite paiešką
    kind: do
    only: [android]
    away: true
    text: Atidarykite „Google“ programėlę **Nuotraukos**. Apačioje paspauskite **Paieška** (1). Ten parašyta „Klausti“? Paspauskite šį žodį. Paieška randa tik tas nuotraukas, kurios turi atsarginę kopiją.
    image:
      src: media/shared/findphoto/open-android.svg
      alt: 'Telefonas su nuotraukų tinkleliu. Apatinė juosta padidinta dešinėje: 1 – apibrėžtas skirtukas su didinamuoju stiklu.'
      marked: [Paieška]
      unmarked: {Nuotraukos: earlier}
    tip: Atsarginės kopijos neturite? Nuotrauką rasite slinkdami, kaip paskutiniame žingsnyje. Telefonas siūlo įjungti „Klausti Nuotraukų“? Nebūtina – paprasta paieška veikia ir be šito.
  - title: Atidarykite paiešką
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nuotraukos**. Apačioje dešinėje paspauskite didinamąjį stiklą (1). Senesnėje „iPhone“ sistemoje jis gali būti viršuje dešinėje.
    image:
      src: media/shared/findphoto/open-iphone.svg
      alt: '„iPhone“ su nuotraukų tinkleliu. Apatinė juosta padidinta dešinėje: 1 – apibrėžtas apvalus mygtukas su didinamuoju stiklu.'
      marked: [didinamąjį stiklą]
      unmarked: {Nuotraukos: earlier}
    tip: Apačioje didinamojo stiklo nėra? Uždarykite atidarytą nuotrauką.
  - title: Įrašykite, kas nuotraukoje
    kind: do
    only: [android]
    away: true
    text: Paspauskite paieškos laukelį (1) ir įrašykite, kas nuotraukoje matyti, pavyzdžiui, „šuo“. Klaviatūroje paspauskite paieškos mygtuką (2). Neradote? Kitame žingsnyje ieškosite kitaip.
    image:
      src: media/shared/findphoto/type-android.svg
      alt: 'Du telefonai. Kairėje 1 – padidintas ir apibrėžtas paieškos laukelis viršuje, 2 – padidintas ir apibrėžtas klaviatūros mygtukas su didinamuoju stiklu. Dešinėje – rastos šunų nuotraukos.'
    tip: Ieškote žmogaus? Įrašykite jo vardą. Pavyks, jei nuotraukose jau esate pažymėję, kas tai. Ieškote sąskaitos ar skaitiklio? Įrašykite žodį, kuris nuotraukoje užrašytas, pavyzdžiui, įmonės pavadinimą.
  - title: Įrašykite, kas nuotraukoje
    kind: do
    only: [iphone]
    away: true
    text: Paieškos laukelyje (1) įrašykite, kas nuotraukoje matyti, pavyzdžiui, „šuo“. Klaviatūroje paspauskite mėlyną paieškos mygtuką (2). Neradote? Kitame žingsnyje ieškosite kitaip.
    image:
      src: media/shared/findphoto/type-iphone.svg
      alt: 'Du „iPhone“ ekranai. Kairėje 1 – padidintas ir apibrėžtas paieškos laukelis virš klaviatūros, 2 – padidintas ir apibrėžtas mėlynas klaviatūros mygtukas. Dešinėje – rastos šunų nuotraukos.'
    tip: Ieškote žmogaus? Įrašykite jo vardą. Pavyks, jei nuotraukose jau esate pažymėję, kas tai. Ieškote sąskaitos ar skaitiklio? Įrašykite žodį, kuris nuotraukoje užrašytas, pavyzdžiui, įmonės pavadinimą.
  - title: Ieškokite pagal laiką ar vietą
    kind: do
    only: [android]
    away: true
    text: Dabar paieškos laukelyje (1) vietoj žodžio „šuo“ įrašykite mėnesį, metus arba miestą. Pavyzdžiui, „liepa“, jei fotografavote liepą. Vėl paspauskite paieškos mygtuką (2).
    image:
      src: media/shared/findphoto/when-android.svg
      alt: 'Du telefonai. Kairėje 1 – padidintas ir apibrėžtas paieškos laukelis viršuje, 2 – padidintas ir apibrėžtas klaviatūros mygtukas su didinamuoju stiklu. Dešinėje – rastų nuotraukų tinklelis.'
    tip: Ką tik fotografavote? Naujos nuotraukos paieškoje kartais atsiranda tik po kelių dienų.
  - title: Ieškokite pagal laiką ar vietą
    kind: do
    only: [iphone]
    away: true
    text: Dabar paieškos laukelyje (1) vietoj žodžio „šuo“ įrašykite mėnesį, metus arba miestą. Pavyzdžiui, „liepa“, jei fotografavote liepą. Vėl paspauskite paieškos mygtuką (2).
    image:
      src: media/shared/findphoto/when-iphone.svg
      alt: 'Du „iPhone“ ekranai. Kairėje 1 – padidintas ir apibrėžtas paieškos laukelis virš klaviatūros, 2 – padidintas ir apibrėžtas mėlynas klaviatūros mygtukas. Dešinėje – rastų nuotraukų tinklelis.'
    tip: Kai rašote, telefonas pats siūlo vietas ir datas. Matote tinkamą? Paspauskite ją.
  - title: Neradote? Slinkite iki to laiko
    kind: do
    only: [android]
    away: true
    text: Spauskite rodyklę atgal (1), kol pamatysite visas nuotraukas. Jos sudėtos pagal datą. Braukite pirštu aukštyn (2), kol pasieksite reikiamą mėnesį.
    image:
      src: media/shared/findphoto/date-android.svg
      alt: 'Du telefonai. 1 – padidinto paieškos laukelio kairėje apibrėžta rodyklė atgal. 2 – visų nuotraukų tinklelyje geltona rodyklė rodo aukštyn.'
    tip: Slinkti tektų ilgai? Slenkant dešiniajame krašte gali pasirodyti slankiklis. Pavilkite jį žemyn – metai keisis greičiau.
  - title: Neradote? Slinkite iki to laiko
    kind: do
    only: [iphone]
    away: true
    text: Paspauskite kryželį paieškos laukelio dešinėje (1) – vėl matysite visas nuotraukas. Jos sudėtos pagal datą. Braukite pirštu žemyn (2), kol pasieksite reikiamą mėnesį.
    image:
      src: media/shared/findphoto/date-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – padidinto paieškos laukelio dešinėje apibrėžtas kryželis. 2 – visų nuotraukų tinklelyje geltona rodyklė rodo žemyn.'
    tip: Matote aplankus, o ne nuotraukas? Apačioje paspauskite **Biblioteka**.
---
Radote? Paspauskite nuotrauką ir galėsite ją nusiųsti ar parodyti. Panašiai randamas ir [senas el. laiškas](lesson:114-search-email). „Android“ telefono paieškai reikia [atsarginės kopijos](lesson:36-photo-backup).
