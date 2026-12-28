---
# Kasdienė pamoka: tarpmiestinio autobuso ar traukinio bilietas perkamas vežėjo svetainėje ar programėlėje ir rodomas
# telefone. Ne mokinio tekstas. Nuo 26 pamokos (kino bilietas) skiriasi: ten mokoma klausti DI pagal ekrano kopiją, čia –
# užpildyti kelionės paiešką (iš kur, kur, kada), pasirinkti reisą ir nuolaidą, parodyti bilietą kontrolei.
# Faktai patikrinti 2026-12-25 (vienos šalies faktai – tik vietose, išvardytose country:):
# - Traukiniai: „LTG Link“ bilietus parduoda svetainėje ltglink.lt (nuo 2022 m. vietoje traukiniobilietas.lt) ir programėlėje
#   „LTG Link“, kurioje „visi traukinio bilietai vienoje vietoje“, galima juos keisti ir grąžinti
#   (https://sumin.lrv.lt/en/news/traukiniobilietas-lt-becomes-ltglink-lt-a-new-ticketing-system-is-launched;
#   https://apps.apple.com/lt/app/ltg-link/id1594730224, skaityta 2026-12-25).
# - Autobusai: „Kautra“ programėlė „Autobusų bilietai“ (autobusubilietai.lt), daugiau nei 40 vežėjų; bilietą „vieno mygtuko
#   paspaudimu atsidarysite ir parodysite autobuso vairuotojui telefone“, spausdinti nereikia
#   (https://apps.apple.com/us/app/id1468253904, skaityta 2026-12-25).
# - Mygtukų žodžiai svetainėse skiriasi ir nepatikrinti, todėl tekstas sako vietą ir ženklą, ne žodį.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/ticket/*.svg).
id: 65-bus-train-ticket
status: published
order: 264
group: life
reviewed: 2026-12-25
title: Nusipirkite autobuso ar traukinio bilietą internetu
summary: Važiuojate į kitą miestą? Bilietą iš anksto nusipirkite telefonu, o kelionėje parodykite jį ekrane.
minutes: 5
recipe: how-to
level: everyday
teaches: [travel-ticket]
skills: {travel-ticket: Nusipirkti autobuso ar traukinio bilietą internetu}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Atidarykite traukinių ar autobusų bendrovės svetainę ar programėlę.
  - Įrašykite, iš kur ir į kur važiuojate ir kurią dieną, tada paspauskite paieškos mygtuką.
  - Pasirinkite laiką ir, jei turite, nuolaidą. Sumokėkite.
  - Bilietas ateis laišku. Kelionėje parodykite jį telefone.
  - Traukinių bilietai parduodami svetainėje ltglink.lt ir programėlėje „LTG Link“, autobusų – svetainėje autobusubilietai.lt.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  short 5: where the country's train and bus tickets are sold online
  step 2 tip: the railway's and the bus companies' own websites and apps
steps:
  - title: Kam to reikia
    kind: read
    text: Bilietą galite nusipirkti iš anksto telefonu ar kompiuteriu, nestovėdami eilėje prie kasos. Kelionėje jį parodysite telefono ekrane.
    image:
      src: media/shared/ticket/ticket-idea.svg
      alt: 'Telefonas su bilietu: kelionės kryptis ir kvadratinis brūkšninis kodas. Rodyklė veda į autobusą.'
  - title: Raskite kelionę
    kind: do
    away: true
    text: |
      Atidarykite traukinių ar autobusų bendrovės svetainę ar programėlę. Įrašykite, iš kur ir į kur važiuojate (1) ir kurią dieną (2). Paspauskite mygtuką su didinamuoju stiklu (3).
    image:
      src: media/shared/ticket/ticket-search.svg
      alt: 'Du telefonai. 1 – apibrėžti du laukeliai su vietos ženklu. 2 – laukelis su kalendoriaus ženklu. 3 – mėlynas mygtukas su didinamuoju stiklu. Paskui – reisų sąrašas.'
    tip: Pirkite bendrovės, stoties ar jų oficialioje bilietų svetainėje, ne per reklamą paieškoje. Traukinių bilietai parduodami svetainėje ltglink.lt ir programėlėje „LTG Link“, autobusų – svetainėje autobusubilietai.lt ir programėlėje „Autobusų bilietai“.
  - title: Pasirinkite reisą
    kind: do
    away: true
    text: |
      Sąraše paspauskite tinkamą laiką (1). Turite nuolaidą? Pažymėkite ją (2). Paspauskite mygtuką apačioje.
    image:
      src: media/shared/ticket/ticket-pick.svg
      alt: 'Du telefonai. 1 – reisų sąraše apibrėžta antra eilutė. 2 – kitame ekrane apibrėžta pažymėta eilutė su varnele.'
    tip: Pirkę bilietą su nuolaida, kelionėje turėkite dokumentą, kuris ją įrodo. Kontrolierius gali jo paprašyti.
  - title: Sumokėkite
    kind: do
    sensitive: true
    away: true
    text: |
      Įrašykite el. pašto adresą, pasirinkite, kaip mokėsite, ir paspauskite mokėjimo mygtuką (1). Gali atsidaryti banko puslapis: patvirtinkite mokėjimą – tada grįšite į bilietų puslapį. Bilietas ateis laišku.
    image:
      src: media/shared/ticket/ticket-pay.svg
      alt: 'Du telefonai. 1 – mokėjimo ekrane apibrėžtas mėlynas mygtukas apačioje. Paskui – bilietas su kvadratiniu brūkšniniu kodu.'
    warning: Kortelės numerio ir banko kodų nesiųskite niekam, net DI, – nei žinute, nei ekrano kopija.
  - title: Parodykite bilietą
    kind: do
    away: true
    sensitive: true
    text: |
      Kelionėje atidarykite laišką ar programėlę ir parodykite bilieto kodą (1).
    image:
      src: media/shared/ticket/ticket-show.svg
      alt: 'Telefonas su bilietu. 1 – apibrėžtas kvadratinis brūkšninis kodas.'
    tip: Pirkote kompiuteriu ar bijote, kad telefonas išsikraus? Laišką su bilietu atsidarykite telefone arba bilietą atsispausdinkite.
---
Laiško su bilietu nėra? Pažiūrėkite aplanke „Šlamštas“. Pakeisti ar grąžinti bilietą dažniausiai galima ten, kur jį pirkote.
