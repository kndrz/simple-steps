---
# Interneto pamoka: užblokuoti el. laiškų siuntėją „Gmail“ pašte. Ne mokinio tekstas.
# Kodėl ši pamoka: buvęs kolega, įkyrus pardavėjas ar nepažįstamasis vis rašo; atsisakyti prenumeratos galima tik
# naujienlaiškio, o užblokavus žmogaus laiškai keliauja į šlamštą.
# Faktai (skaityta 2026-12-27): „Gmail“ pagalba lietuviškai (8151; kompiuteris, „Android“, „iPhone“): atidaryti
# laišką, viršuje dešinėje šalia „Atsakyti“ spustelėti ar paliesti „Daugiau“ (trys taškai), tada „Blokuoti
# „{siuntėjas}““; būsimi siuntėjo laiškai keliauja į šlamšto aplanką; atblokuoti – tame pačiame meniu „Panaikinti
# „{siuntėjas}“ blokavimą“. Šalia: 43 (užblokuoti numerį), 190 (atsisakyti parduotuvių laiškų), 147 (šlamštas).
# Paveikslėliai – piešiniai be žodžių (media/shared/blocksender/): telefono laiškas ir meniu; kompiuterio laiškas
# ir meniu.
id: 332-block-sender
status: published
order: 601
group: internet
reviewed: 2026-12-27
title: Kas nors vis rašo el. laiškus? Užblokuokite siuntėją
summary: Įkyrus pardavėjas ar nepažįstamasis vis rašo? „Gmail“ pašte siuntėją galima užblokuoti – jo laiškai keliaus į aplanką „Šlamštas“.
minutes: 2
recipe: how-to
level: everyday
teaches: [block-sender]
skills: {block-sender: Užblokuoti el. laiškų siuntėją}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Atidarykite laišką nuo to žmogaus.
  - Šalia atsakymo rodyklės paspauskite tris taškus.
  - Pasirinkite **Blokuoti** su siuntėjo vardu.
  - Būsimi jo laiškai keliaus į aplanką „Šlamštas“.
steps:
  - title: Kai prenumeratos atsisakyti negalima
    kind: read
    text: Buvęs kolega, įkyrus pardavėjas ar nepažįstamasis vis rašo, nors nenorite. Tai ne naujienlaiškis, todėl prenumeratos atsisakyti nepavyks.
    compare:
      - text: Kaskart ištrinti jo laišką
        why: Galima, bet laiškai vis tiek ateis į gautuosius.
        good: false
      - text: Užblokuoti siuntėją
        why: Tinka. Jo laiškai keliaus tiesiai į aplanką „Šlamštas“.
        good: true
  - title: Užblokuokite telefone
    kind: do
    only: [android, iphone]
    away: true
    text: Programėlėje „Gmail“ atidarykite laišką nuo to žmogaus. Šalia atsakymo rodyklės paspauskite tris taškus (1), tada **Blokuoti** (2).
    image:
      src: media/shared/blocksender/phone.svg
      alt: 'Du telefonai. Kairėje – atidarytas laiškas, 1 – apibrėžti trys taškai šalia atsakymo rodyklės. Dešinėje – meniu, 2 – apibrėžta eilutė su perbraukto apskritimo ženklu.'
      marked: [Blokuoti]
  - title: Užblokuokite kompiuteryje
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://mail.google.com/, label: mail.google.com, name: Gmail}
    text: Atsidarys „Gmail“. Atidarykite laišką nuo to žmogaus.
    there: Šalia atsakymo rodyklės spustelėkite tris taškus (1), tada **Blokuoti** (2).
    image:
      src: media/shared/blocksender/computer.svg
      alt: 'Naršyklės langas su atidarytu laišku. 1 – apibrėžti trys taškai šalia atsakymo rodyklės. Žemiau – meniu, 2 – apibrėžta eilutė su perbraukto apskritimo ženklu.'
      marked: [Blokuoti]
---
Užblokuoto žmogaus laiškai keliaus į aplanką „Šlamštas“. Persigalvojote? Atidarykite jo laišką ir tame pačiame meniu pasirinkite „Panaikinti … blokavimą“.

Parduotuvių laiškų atsisakyti padės pamoka [„Per daug parduotuvių laiškų? Atsisakykite jų“](lesson:190-unsubscribe). Įkyrų telefono numerį užblokuoti padės pamoka [„Užblokuokite įkyrų numerį“](lesson:43-block-number).
