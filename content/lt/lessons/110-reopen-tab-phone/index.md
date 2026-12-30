---
# Naršyklės pamoka: telefone grąžinti netyčia uždarytą skirtuką. Ne mokinio tekstas.
# Kodėl ši pamoka: uždarytas skirtukas su pusiau užpildyta forma ar rastu puslapiu atrodo prarastas; telefono
# naršyklė jį grąžina. Kompiuterio pusė – 103 pamoka.
# Faktai (skaityta 2026-12-26):
# - „Android“ („Chrome“): trys taškai viršuje dešinėje › „Istorija“, tada paspausti puslapį („Chrome“ pagalba 95589,
#   lt). Kai kuriuose telefonuose meniu yra ir „Naujausi skirtukai“ (pagalba 95622 rašo apie planšetes), bet
#   „Istorija“ yra visur, todėl tekstas siūlo ją. Iškart po uždarymo apačioje trumpam atsiranda „Anuliuoti“. Skirtukas uždaromas skirtukų rodinyje
#   (kvadratėlis su skaičiumi) kryžiuku.
# - „iPhone“ („Safari“): skirtukų rodinys (du kvadratėliai; kompaktiškoje juostoje ⋯ › „Visi skirtukai“, kaip
#   0 pamokoje), palaikyti „+“ ir sąraše pasirinkti neseniai uždarytą („Apple“ lt vadovas iph489b9313f:
#   „Palieskite ir palaikykite mygtuką „Naujas skirtukas“…“).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/tabback/).
id: 110-reopen-tab-phone
status: published
order: 350
group: internet
reviewed: 2026-12-26
unverified: "Mygtukų vietų „Chrome“ ir „Safari“ telefone niekas nepatikrino tikrame telefone"
title: Grąžinkite uždarytą skirtuką telefone
summary: Netyčia uždarėte svetainę telefone? Naršyklė ją grąžins – ieškoti iš naujo nereikia.
minutes: 3
recipe: how-to
level: everyday
teaches: [reopen-tab-phone]
skills: {reopen-tab-phone: Grąžinti uždarytą skirtuką telefone}
platforms: [android, iphone]
short:
  - „Android“ telefone „Chrome“ naršyklėje paspauskite tris taškus viršuje dešinėje, tada „Istorija“, ir pasirinkite svetainę.
  - „iPhone“ telefone „Safari“ naršyklėje atidarykite skirtukus, palaikykite pirštą ant pliuso ir pasirinkite svetainę.
  - Svetainė vėl atsidarys.
steps:
  - title: Uždarėte ne tą skirtuką?
    kind: read
    text: |
      Radote gerą receptą ir netyčia uždarėte skirtuką.
    compare:
      - text: Ieškoti iš naujo
        why: Ilgai, ir gali nepavykti rasti to paties.
        good: false
      - text: Numoti ranka
        why: Gaila – receptas ką tik buvo prieš akis.
        good: false
      - text: Grąžinti uždarytą skirtuką
        why: Tinka. Naršyklė jį prisimena.
        good: true
  - title: Uždarykite bandomąjį skirtuką
    kind: do
    only: [android]
    away: browser
    text: Naujame skirtuke atidarykite bet kurią svetainę. Paspauskite kvadratėlį su skaičiumi (1), tada kryželį ant tos svetainės (2).
    image:
      src: media/shared/tabback/tabback-close-android.svg
      alt: 'Du telefonai, šalia kiekvieno padidinta jo dalis. 1 – padidintoje viršutinėje juostoje apibrėžtas kvadratėlis su skaičiumi. 2 – padidintame pirmame skirtuke apibrėžtas kryželis.'
    tip: Neuždarykite šios pamokos skirtuko – uždarykite tą, kurį ką tik atidarėte. Vos uždarius, apačioje trumpam atsiras mygtukas, kuris skirtuką grąžina.
  - title: Grąžinkite jį
    kind: do
    only: [android]
    away: browser
    text: Viršuje dešinėje paspauskite tris taškus (1), tada **Istorija** (2). Sąraše paspauskite ką tik uždarytą svetainę (pirmoji eilutė).
    image:
      src: media/shared/tabback/tabback-open-android.svg
      alt: 'Du telefonai, šalia kiekvieno padidinta jo dalis. 1 – padidintoje viršutinėje juostoje dešinėje apibrėžti trys taškai. 2 – padidintame meniu apibrėžta eilutė su laikrodžio ženklu.'
      marked: [Istorija]
  - title: Uždarykite bandomąjį skirtuką
    kind: do
    only: [iphone]
    away: browser
    text: Naujame skirtuke atidarykite bet kurią svetainę. Apačioje dešinėje paspauskite du kvadratėlius (1), tada kryželį ant tos svetainės (2).
    image:
      src: media/shared/tabback/tabback-close-iphone.svg
      alt: 'Du telefonai, šalia kiekvieno padidinta jo dalis. 1 – padidintoje apatinėje juostoje dešinėje apibrėžti du kvadratėliai. 2 – padidintame pirmame skirtuke apibrėžtas kryželis.'
    tip: Apačioje tik adreso eilutė? Paspauskite tris taškus, tada **Visi skirtukai**. Neuždarykite šios pamokos skirtuko.
  - title: Grąžinkite jį
    kind: do
    only: [iphone]
    away: browser
    text: Skirtukų sąraše palaikykite pirštą ant pliuso apačioje (1). Atsiras neseniai uždarytų skirtukų sąrašas – paspauskite ką tik uždarytą svetainę (2).
    image:
      src: media/shared/tabback/tabback-open-iphone.svg
      alt: 'Du telefonai. 1 – šalia pirmo padidinta apatinė juosta, joje apibrėžtas pliusas. 2 – neseniai uždarytų skirtukų sąraše apibrėžta pirma eilutė.'
---
Naudojatės kita naršykle? Ieškokite istorijos – ten yra visos neseniai atidarytos svetainės.
