---
# Pamoka: belaidė pelė nustojo veikti – jungiklis, baterijos, imtuvas. Ne mokinio tekstas.
# Kodėl ši pamoka: žymeklis ekrane nebejuda, ir žmogus galvoja, kad sugedo kompiuteris, arba eina pirkti naujos
#   pelės. Dažniausiai išsikrovė baterijos, jungiklis apačioje išjungtas ar imtuvas iškrito iš lizdo. Šalia – 169
#   (pelė ir jutiklinis pultas), 238 („Bluetooth“ ausinės kompiuteryje), 444 (kompiuteris neįsijungia).
# Faktai (skaityta 2026-12-28):
# - „Logitech“ pagalba „Mouse isn't working“ (https://support.logi.com/hc/en-us/articles/360023247594, data nenurodyta):
#   įdėti naujas baterijas; jei lemputė viršuje nedega, jungiklį pelės apačioje perjungti į „ON“; imtuvą įkišti tiesiai
#   į veikiantį kompiuterio USB lizdą, ne į šakotuvą; pelę laikyti arčiau imtuvo; imtuvą perkišti į kitą USB lizdą;
#   ant metalinio paviršiaus ryšys trūkinėja.
# - „Dell“ pagalba „Mouse Not Working: USB, Bluetooth, or Wireless Mice“
#   (https://www.dell.com/support/contents/article/product-support/self-support-knowledgebase/mouse-keyboard-touchpad/mouse):
#   išsikrovusios baterijos – dažna priežastis, pakeisti arba įkrauti; imtuvą ištraukti, palaukti kelias sekundes ir
#   įkišti vėl; nuvalyti jutiklį ir paviršių; „Bluetooth“ pelė gali būti praradusi ryšį su kompiuteriu – susieti iš naujo.
# - Ekrano žodžių nėra. Pamoka bendra visiems kompiuteriams.
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/mouse/. Šalies faktų nėra.
id: 443-mouse-not-working
status: published
order: 712
group: device
reviewed: 2026-12-28
title: Belaidė pelė nustojo veikti? Patikrinkite jungiklį, baterijas ir imtuvą
summary: Žymeklis ekrane nebejuda, nors pelę stumdote? Dažniausiai išsikrovė baterijos, išjungtas jungiklis pelės apačioje arba imtuvas blogai įkištas. Patikrinkite visus tris dalykus – naujos pelės dažnai nereikia.
minutes: 3
recipe: how-to
level: everyday
teaches: [mouse-not-working]
uses: [mouse-touchpad]
skills: {mouse-not-working: Vėl prijungti neveikiančią belaidę pelę}
platforms: [windows, mac, chromebook]
short:
  - Apverskite pelę ir patikrinkite, ar jungiklis apačioje įjungtas.
  - Įdėkite naujas baterijas arba pakraukite pelę.
  - Mažą imtuvą ištraukite ir įkiškite tiesiai į kitą kompiuterio USB lizdą.
  - Pelė su „Bluetooth“? Susiekite ją su kompiuteriu iš naujo.
  - Kol taisote, nešiojamajame kompiuteryje naudokitės jutikliniu pultu.
steps:
  - title: Ką darote?
    kind: read
    text: |
      Stumdote pelę, o žymeklis ekrane nejuda. Ką darote?
    compare:
      - text: Perku naują pelę
        why: Palaukite. Dažniausiai kaltos išsikrovusios baterijos ar išjungtas jungiklis.
        good: false
      - text: Patikrinu jungiklį ir baterijas
        why: Tinka. Tai užtruks vos minutę.
        good: true
    tip: Nešiojamajame kompiuteryje kol kas naudokitės jutikliniu pultu.
  - title: Įjunkite pelę
    kind: do
    away: none
    text: Apverskite pelę ir raskite mažą jungiklį (1). Jei jis išjungtas, pastumkite jį. Daugelio pelių viršuje tada trumpai užsidega lemputė.
    image:
      src: media/shared/mouse/switch.svg
      alt: 'Apversta pelė. 1 – apačioje apibrėžtas mažas jungiklis. Dešinėje ta pati pelė, viršuje šviečia lemputė.'
  - title: Pakeiskite baterijas
    kind: do
    away: none
    text: Atidarykite pelės dangtelį ir įdėkite naujas baterijas (1) – pliusu į tą pusę, kur nupieštas pliusas. Pelė įkraunama? Prijunkite jos laidą ir palaukite kelias minutes.
    image:
      src: media/shared/mouse/battery.svg
      alt: 'Pelė nuimtu dangteliu. 1 – apibrėžta įdedama baterija, ant jos galo pliuso ženklas.'
  - title: Perkiškite imtuvą
    kind: do
    away: none
    text: Ištraukite mažą imtuvą iš kompiuterio (1). Palaukite kelias sekundes ir įkiškite jį į kitą USB lizdą (2).
    image:
      src: media/shared/mouse/receiver.svg
      alt: 'Nešiojamojo kompiuterio šonas su dviem USB lizdais. 1 – apibrėžtas ištraukiamas mažas imtuvas. 2 – apibrėžtas kitas lizdas, į jį rodo rodyklė.'
    tip: Imtuvas įkištas į klaviatūrą ar monitorių? Įkiškite jį tiesiai į kompiuterį.
  - title: Pelė vis tiek neveikia?
    kind: read
    text: |
      Pelė be imtuvo, su „Bluetooth“? Susiekite ją su kompiuteriu iš naujo, kaip ausines. Nepadėjo? Pabandykite prijungti pelę prie kito kompiuterio – gal ji sugedo.
    tip: Žymeklis trūkčioja? Nuvalykite pelės apačią ir padėkite pelę ant kilimėlio ar popieriaus lapo.
---
Kaip naudotis pele ir jutikliniu pultu, rodo pamoka [„Naudokitės pele ir jutikliniu pultu“](lesson:169-mouse-touchpad). „Bluetooth“ pelė susiejama taip pat kaip ausinės. Kaip tai padaryti, rodo pamoka [„Prijunkite belaides ausines prie kompiuterio“](lesson:238-headphones-computer).

Neveikia visas kompiuteris, ne tik pelė? Padės pamoka [„Kompiuteris neįsijungia? Patikrinkite kroviklį ir palaikykite mygtuką“](lesson:444-computer-wont-start).
