---
# Pamoka: kompiuteris neįsijungia – kroviklis, ilgas mygtuko paspaudimas, priedai. Ne mokinio tekstas.
# Kodėl ši pamoka: paspaudus mygtuką, ekranas lieka juodas, ir žmogus iškart galvoja apie taisyklą ar dingusias
#   nuotraukas. Dažniausiai kaltas išsikrovęs akumuliatorius, neįkištas kroviklis ar užstrigęs kompiuteris. Šalia – 125
#   (paleisti iš naujo), 120 (užstrigusi programa), 198 (nešiojamojo kompiuterio akumuliatorius), 215 (telefono krovimas).
# Faktai (skaityta 2026-12-28):
# - „Apple“ pagalba „If your Mac doesn't turn on“ (https://support.apple.com/102623, paskelbta 2025-06-02): patikrinti
#   maitinimo laidą ir lizdą, pabandyti kitą laidą ar adapterį; palaikyti įjungimo mygtuką apie 10 sekundžių (nešiojamuose
#   su „Touch ID“ – „Touch ID“), tada paspausti įprastai; atjungti priedus (spausdintuvus, diskus, USB šakotuvus) ir
#   kartoti; nepadėjo – į servisą.
# - HP „How do I fix a laptop that won't turn on?“ (https://hp.com/us-en/shop/tech-takes/how-do-i-fix-laptop-that-wont-turn-on,
#   2026-07-23): kroviklio lemputė, kitas lizdas; palaikyti įjungimo mygtuką 15 sekundžių; ekrano ryškumas klaviatūra;
#   visiškai išsikrovusį akumuliatorių krauti bent 15 minučių.
# - Ekrano žodžių nėra. Pamoka bendra visiems kompiuteriams.
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/nopower/. Šalies faktų nėra.
id: 444-computer-wont-start
status: published
order: 713
group: device
reviewed: 2026-12-28
title: Kompiuteris neįsijungia? Patikrinkite kroviklį ir palaikykite mygtuką
summary: Paspaudus mygtuką, ekranas lieka juodas? Dažniausiai išsikrovė akumuliatorius arba kompiuteris užstrigo. Prijunkite kroviklį, palaukite ir palaikykite nuspaudę įjungimo mygtuką apie 10 sekundžių.
minutes: 3
recipe: how-to
level: everyday
teaches: [computer-wont-start]
skills: {computer-wont-start: Įjungti neįsijungiantį kompiuterį}
platforms: [windows, mac, chromebook]
short:
  - Patikrinkite, ar kroviklis tvirtai įkištas į kompiuterį ir į veikiantį lizdą.
  - Kompiuteris ilgai gulėjo nenaudojamas? Palaukite 15 minučių, kol akumuliatorius prisikraus.
  - Palaikykite nuspaudę įjungimo mygtuką apie 10 sekundžių, atleiskite ir paspauskite dar kartą.
  - Ištraukite kitus laidus ir USB atmintines, tada bandykite vėl.
  - Nepadėjo? Neškite kompiuterį į taisyklą ir pasakykite, ką jau bandėte.
steps:
  - title: Ką darote?
    kind: read
    text: |
      Paspaudėte įjungimo mygtuką, o ekranas liko juodas. Ką darote?
    compare:
      - text: Iškart nešu kompiuterį į taisyklą
        why: Palaukite. Dažniausiai padeda kroviklis arba ilgas mygtuko paspaudimas.
        good: false
      - text: Patikrinu kroviklį
        why: Tinka. Dažniausiai būna išsikrovęs akumuliatorius.
        good: true
  - title: Prijunkite kroviklį
    kind: do
    away: none
    text: Patikrinkite, ar kroviklio laidas tvirtai įkištas į kompiuterį ir į lizdą (1). Daugelyje kompiuterių šalia kroviklio lizdo užsidega lemputė (2).
    image:
      src: media/shared/nopower/charger.svg
      alt: 'Nešiojamasis kompiuteris juodu ekranu ir kroviklis. 1 – apibrėžti abu laido galai: kompiuterio šone ir sieniniame lizde. 2 – apibrėžta deganti lemputė šalia laido.'
    tip: Lemputė nedega? Įkiškite kroviklį į kitą lizdą. Kompiuteris ilgai gulėjo nenaudojamas? Prieš įjungdami palaukite 15 minučių.
  - title: Palaikykite mygtuką
    kind: do
    away: none
    text: Palaikykite nuspaudę įjungimo mygtuką (1) apie 10 sekundžių. Atleiskite jį, tada paspauskite vieną kartą įprastai.
    image:
      src: media/shared/nopower/hold.svg
      alt: 'Nešiojamojo kompiuterio klaviatūra. 1 – apibrėžtas mygtukas viršuje dešinėje, ant jo pirštas; šalia laikrodis.'
    tip: „Mac“ nešiojamajame kompiuteryje palaikykite nuspaudę „Touch ID“ mygtuką klaviatūros viršuje dešinėje.
  - title: Atjunkite priedus
    kind: do
    away: none
    text: Ištraukite USB atmintines, spausdintuvo ir kitus laidus (1) – palikite tik kroviklį. Tada vėl palaikykite nuspaudę įjungimo mygtuką.
    image:
      src: media/shared/nopower/unplug.svg
      alt: 'Nešiojamasis kompiuteris. 1 – apibrėžti iš šono ištraukiami USB atmintinė ir laidas, rodyklės nuo kompiuterio.'
  - title: Vis tiek tamsu?
    kind: read
    text: |
      Girdite ventiliatorių, bet ekranas juodas? Pabandykite padidinti ekrano šviesumą klaviatūros klavišu. Jei nepadėjo nė vienas žingsnis, neškite kompiuterį į taisyklą ir pasakykite, ką jau bandėte.
---
Kompiuteris įsijungia, bet užstringa? Kaip jį tvarkingai paleisti iš naujo, rodo pamoka [„Tvarkingai paleiskite kompiuterį iš naujo“](lesson:125-restart-computer).

Nešiojamasis kompiuteris greitai išsikrauna? Padės pamoka [„Pataupykite nešiojamojo kompiuterio akumuliatorių“](lesson:198-laptop-battery-saver).
