---
# Kompiuterio pamoka: perkrauti kompiuterį tvarkingai, per meniu. Ne mokinio tekstas.
# Kodėl ši pamoka: 56 pamokos (telefono perkrovimas) dvynė kompiuteriui; perkrovimas išsprendžia daug lėtumo ir
# keistų klaidų, o įjungimo mygtuko laikymas gali prarasti neišsaugotą darbą. 120 pamoka (užstrigusi programa) – greta.
# Faktai (skaityta 2026-12-26, vidutinis tikrumas):
# - „Windows“: Pradžia › įjungimo ženklas › perkrauti (Microsoft „Shut down, sleep, or hibernate your PC“).
# - „Mac“: Apple meniu › Restart… (Apple „Shut down or restart your Mac“). Nustatymai „Mac“ – angliški, kaip 107 pamokoje.
# - „Chromebook“: laikas › „Maitinimas“ › „Paleisti iš naujo“ (Google „Atsijungimas arba „Chromebook“ išjungimas“,
#   https://support.google.com/chromebook/answer/3420029?hl=lt).
# - „Windows“ eilutė „Paleisti iš naujo“ – tikėtina, bet „Microsoft“ lietuviškame puslapyje jos nėra: todėl unverified.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/restart/).
id: 125-restart-computer
status: published
order: 365
group: device
reviewed: 2026-12-26
unverified: "„Windows“ eilutės „Paleisti iš naujo“ nėra „Microsoft“ lietuviškame puslapyje; tikrame ekrane jos niekas nematė"
title: Tvarkingai paleiskite kompiuterį iš naujo
summary: Kompiuteris lėtas ar keistai elgiasi? Paleiskite jį iš naujo per meniu, o ne laikydami nuspaustą įjungimo mygtuką.
minutes: 3
recipe: how-to
level: everyday
teaches: [restart-computer]
skills: {restart-computer: Paleisti kompiuterį iš naujo}
platforms: [windows, mac, chromebook]
short:
  - Pirmiausia išsaugokite, ką rašote.
  - „Windows“ kompiuteryje paspauskite pradžios mygtuką, įjungimo ženklą, tada **Paleisti iš naujo**.
  - „Mac“ kompiuteryje paspauskite obuolį viršuje kairėje, tada paleidimo iš naujo eilutę (**Restart**).
  - „Chromebook“ kompiuteryje paspauskite laiką apačioje dešinėje, įjungimo ženklą, tada **Paleisti iš naujo**.
  - Įjungimo mygtuką laikykite nuspaustą tik tada, kai niekas kita nepadeda.
steps:
  - title: Kompiuteris lėtas jau visą dieną
    kind: read
    text: |
      Programos atsidaro lėtai, garsas dingo, spausdintuvas nespausdina.
    compare:
      - text: Laikyti nuspaustą įjungimo mygtuką, kol kompiuteris užges
        why: Neišsaugotas darbas gali dingti. Šis būdas – tik kraštutiniam atvejui.
        good: false
      - text: Kentėti iki vakaro
        why: Nereikia. Kompiuteris iš naujo pasileidžia per kelias minutes.
        good: false
      - text: Paleisti iš naujo per meniu
        why: Tinka. Kompiuteris pats tvarkingai viską uždaro.
        good: true
  - title: Paleiskite iš naujo
    kind: do
    only: [windows]
    away: true
    text: Išsaugokite, ką rašote. Paspauskite „Windows“ klavišą, apačioje dešinėje – įjungimo ženklą (1), tada **Paleisti iš naujo** (2).
    image:
      src: media/shared/restart/restart-windows.svg
      alt: 'Atidarytas pradžios meniu. 1 – apačioje dešinėje apibrėžtas įjungimo ženklas. 2 – iššokusiame meniu apibrėžta paskutinė eilutė.'
      marked: [Paleisti iš naujo]
    tip: Po kelių minučių vėl atidarykite šią svetainę – pamoką rasite ten pat.
  - title: Paleiskite iš naujo
    kind: do
    only: [mac]
    away: true
    text: Išsaugokite, ką rašote. Viršuje kairėje paspauskite obuolį (1), tada **Restart** (2) ir patvirtinkite.
    image:
      src: media/shared/restart/restart-mac.svg
      alt: 'Viršutinė meniu juosta. 1 – kairėje apibrėžtas obuolio ženklas. 2 – atsidariusiame meniu apibrėžta viena eilutė.'
      marked: [Restart]
    tip: Po kelių minučių vėl atidarykite šią svetainę – pamoką rasite ten pat.
  - title: Paleiskite iš naujo
    kind: do
    only: [chromebook]
    away: true
    text: Išsaugokite, ką rašote. Apačioje dešinėje paspauskite laiką, tada įjungimo ženklą (1) ir **Paleisti iš naujo** (2). Kompiuteriui įsijungus, vėl prisijunkite.
    image:
      src: media/shared/restart/restart-chromebook.svg
      alt: 'Atidarytas greitųjų nustatymų langas. 1 – viršuje dešinėje apibrėžtas įjungimo ženklas. 2 – iššokusiame meniu apibrėžta viena eilutė.'
      marked: [Paleisti iš naujo]
    tip: Po kelių minučių vėl atidarykite šią svetainę – pamoką rasite ten pat.
---
Kompiuteris visai nereaguoja, net pelės žymeklis nejuda? Tada apie 10 sekundžių laikykite nuspaustą įjungimo mygtuką, kol kompiuteris užges, ir vėl jį įjunkite. Užstrigo viena programa, o visa kita veikia? Tada užteks uždaryti tą programą. Kaip tai padaryti, rodo 120 pamoka.
