---
# Kasdienė pamoka: prijungti telefoną prie automobilio per „Bluetooth“. Ne mokinio tekstas.
# Kodėl ši pamoka: skambučiai abiem rankoms esant ant vairo, muzika ir maršruto balsas – per automobilio garsiakalbius.
# Kaimynė – 58 pamoka (ausinės): telefono žodžiai tie patys, čia naujas tik automobilio meniu ir kodas.
# Faktai (visi puslapiai atverti ir perskaityti 2026-12-26):
# - Automobilio pusė, „Kia“ vadovas (https://ownersmanual.kia.com/ivi/ccNC_Lite/AV/EUR/Lithuanian/Phone_btconnect.html):
#   „Prieš prijungdami „Bluetooth“ įrenginį prie sistemos, pastatykite automobilį saugioje vietoje“; „Telefonas“ pradžios
#   ekrane arba skambinimo mygtukas ant vairo, „Naujai pridėti“; automobilio pavadinimas rodomas jo ekrane; telefone ir
#   ekrane turi būti tas pats kodas, ryšys patvirtinamas telefone; telefonas prašo leisti perduoti kontaktus; vėliau
#   prisijungia pats.
# - „Tesla“ vadovas (https://service.tesla.com/docs/Public/diy/model3/lt_lt/GUID-1E34B9B4-A9F2-4832-8BE9-307564974393.html):
#   tas pats skaičius abiejuose ekranuose, patvirtinti telefone, leisti ar neleisti kontaktus; čia telefoną renkasi
#   automobilio ekrane (todėl 4 žingsnio patarimas).
# - „Android“ (https://support.google.com/android/answer/9075925?hl=lt): perbraukti žemyn, palaikyti „Bluetooth“,
#   „Susieti naują įrenginį“, paspausti pavadinimą; prašo slaptažodžio – 0000 arba 1234.
# - „iPhone“ (https://support.apple.com/lt-lt/guide/iphone/iph3c50f191/ios): „Nustatymai“ › „Bluetooth“, įjungti;
#   automobilis (https://support.apple.com/lt-lt/102521, puslapis angliškas): daugumoje automobilių telefoną reikia
#   pridėti automobilio ekrane, tiksliai – automobilio instrukcijoje; „CarPlay“ – automobilio ekrane.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/bluetooth/car-*.svg).
id: 177-car-bluetooth
status: published
unverified: "telefono ir automobilio žodžiai – iš „Google“, „Apple“, „Kia“ ir „Tesla“ pagalbos puslapių; mygtuko „Susieti“, garso šaltinio pasirinkimo ir degimo įjungimo tikrame telefone ir automobilyje niekas nepatikrino"
order: 417
group: device
reviewed: 2026-12-26
title: Prijunkite telefoną prie automobilio
summary: Kalbėkite telefonu abi rankas laikydami ant vairo, o muziką ir maršrutą girdėkite per automobilio garsiakalbius. Prijungti reikia tik vieną kartą.
minutes: 5
recipe: how-to
level: everyday
teaches: [car-bluetooth]
skills: {car-bluetooth: Prijungti telefoną prie automobilio}
platforms: [android, iphone]
short:
  - Telefoną junkite tik tada, kai automobilis stovi saugioje vietoje. Įjunkite degimą.
  - Automobilio ekrane atidarykite telefono meniu ir pridėkite naują telefoną.
  - Telefone atidarykite „Bluetooth“ ir sąraše paspauskite automobilio pavadinimą.
  - Telefone ir automobilio ekrane tas pats kodas? Patvirtinkite. Automobilis ne jūsų? Neleiskite jam matyti kontaktų.
  - Paleiskite dainą – ji skambės per automobilio garsiakalbius.
steps:
  - title: Paruoškite automobilį
    kind: do
    away: none
    text: Telefoną junkite tik tada, kai automobilis stovi saugioje vietoje. Įjunkite degimą. Automobilio ekrane paspauskite telefono ženklą (1), tada eilutę, kuria pridedamas naujas telefonas (2).
    image:
      src: media/shared/bluetooth/car-menu.svg
      alt: 'Du automobilio ekrano vaizdai. 1 – pradžios ekrane apibrėžtas telefono ragelio ženklas. 2 – kitame vaizde apibrėžta viršutinė eilutė su pliusu.'
    tip: Kiekvieno automobilio meniu kitoks. Telefono ženklo nėra? Ieškokite „Bluetooth“ nustatymuose. Ekranas į prisilietimą nereaguoja? Rinkitės mygtukais šalia jo. Tikslų kelią rasite automobilio instrukcijoje.
  - title: Atidarykite „Bluetooth“ telefone
    kind: do
    only: [android]
    away: true
    text: Perbraukite nuo ekrano viršaus žemyn („Samsung“ – nuo viršutinio dešiniojo kampo). Palaikykite pirštą ant „Bluetooth“ ženklo (1), tada paspauskite **Susieti naują įrenginį** (2). „Samsung“ telefone tokios eilutės nėra, automobilis atsiras sąraše iškart.
    image:
      src: media/shared/bluetooth/car-bt-android.svg
      alt: 'Du „Android“ telefonai. 1 – greitųjų nustatymų plytelė su „Bluetooth“ ženklu, apibrėžta. 2 – kitame lange apibrėžta eilutė su pliusu.'
      marked: [Susieti naują įrenginį]
    tip: Sąraše nieko nėra, o jungiklis viršuje išjungtas? Įjunkite jį.
  - title: Atidarykite „Bluetooth“ telefone
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite **„Bluetooth“** (1). Jungiklis išjungtas? Įjunkite jį (2).
    image:
      src: media/shared/bluetooth/car-bt-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – nustatymų sąraše apibrėžta eilutė su „Bluetooth“ ženklu. 2 – kitame lange viršuje apibrėžtas jungiklis.'
      marked: [„Bluetooth“]
      unmarked: {Nustatymai: earlier}
    tip: Nustatymai – pilkas krumpliaratis pradžios ekrane.
  - title: Pasirinkite automobilį
    kind: do
    away: true
    text: Po kelių sekundžių telefono sąraše atsiras jūsų automobilis (1). Paspauskite jo pavadinimą. Matote kelis automobilius? Rinkitės tą pavadinimą, kurį rodo jūsų automobilio ekranas.
    image:
      src: media/shared/bluetooth/car-list.svg
      alt: 'Telefone įrenginių sąrašas. 1 – apibrėžta eilutė su automobilio ženklu. Dešinėje ji padidinta.'
    tip: Sąraše automobilio nėra? Jo ekrane dar kartą atidarykite telefono meniu – galbūt automobilis nustojo laukti. Kai kurie automobiliai patys rodo rastus telefonus, tada savąjį paspauskite automobilio ekrane.
  - title: Palyginkite kodą
    kind: do
    away: true
    text: Kodas telefone ir automobilio ekrane turi būti tas pats. Jei automobilis ne jūsų, „Android“ telefone pirma išjunkite kontaktų ir skambučių istorijos jungiklį. Tada telefone paspauskite **Susieti** (1), o jei klausia ir automobilis – patvirtinkite ten (2). Kodai skiriasi? Atšaukite.
    image:
      src: media/shared/bluetooth/car-code.svg
      alt: 'Telefone ir automobilio ekrane tas pats kodas 482 913. 1 – telefone apibrėžtas tamsus patvirtinimo mygtukas. 2 – toks pat mygtukas apibrėžtas automobilio ekrane.'
      marked: [Susieti]
    tip: „iPhone“ apie kontaktus paklaus po susiejimo – svetimam automobiliui rinkitės **Neleisti**. Kodai skyrėsi? Pradėkite iš naujo. Prašoma įrašyti kodą? Pažiūrėkite, ar jį rodo automobilio ekranas. Jei ne, bandykite 0000 arba 1234.
  - title: Išbandykite
    kind: do
    away: true
    text: Kol automobilis dar stovi, telefone paleiskite dainą (1). Ji suskambės per automobilio garsiakalbius. Negirdite? Automobilio muzikos meniu pasirinkite „Bluetooth“ (kartais – „BT Audio“). Važiuodami atsiliepkite automobilio mygtuku, o telefono į rankas neimkite.
    image:
      src: media/shared/bluetooth/car-play.svg
      alt: 'Telefone groja daina. 1 – apibrėžtas apvalus leidimo mygtukas. Rodyklė veda į automobilio ekraną – jame ta pati daina ir garsiakalbio ženklas.'
    tip: Norite automobilio ekrane matyti ir žemėlapį? Tam skirti „Android Auto“ ir „CarPlay“. Ar jūsų automobilis juos turi, parašyta jo instrukcijoje.
---
Kitą kartą telefonas prisijungs pats, kai įjungsite degimą – tik palikite telefone įjungtą „Bluetooth“. Panašiai prijungiamos ir [belaidės ausinės](lesson:58-bluetooth).

Grąžinate nuomotą ar svetimą automobilį? Jo ekrane atidarykite telefono meniu ir ištrinkite savo telefoną – dažniausiai kartu dings kontaktai ir skambučių istorija.
