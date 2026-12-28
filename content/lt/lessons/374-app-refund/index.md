---
# Gyvenimo pamoka: paprašyti grąžinti pinigus už per klaidą nupirktą programėlę ar žaidimą. Ne mokinio tekstas.
# Kodėl ši pamoka: vaikas telefone paspaudė „Pirkti“ arba suklydote patys; žmonės mano, kad pinigai dingo, arba blokuoja
#   kortelę, nors parduotuvė turi trumpą formą pinigams grąžinti.
# Faktai (skaityta 2026-12-28):
# - „Google Play“ pagalba lietuviškai (https://support.google.com/googleplay/answer/15574897?hl=lt): play.google.com,
#   profilio nuotrauka, „Mokėjimai ir prenumeratos“, „Biudžetas ir užsakymų istorija“; prie užsakymo „Pranešti apie
#   problemą“; pasirinkti situaciją, užpildyti formą ir pažymėti, kad norite grąžinti lėšas; „Pateikti“; sprendimas per
#   vieną–keturias dienas; kelios užklausos dėl to paties pirkinio nepagreitina; praėjus 48 valandoms – rašyti kūrėjui.
#   Nuoroda atidaro užsakymų istoriją tiesiai (play.google.com/store/account/orderhistory).
# - „Apple“ pagalba lietuviškai (https://support.apple.com/lt-lt/118223, 2026-10-01): prisijungti prie
#   reportaproblem.apple.com; „I'd like to“ (norėčiau), „Request a refund“ (prašyti grąžinti pinigus); priežastis,
#   „Next“; pasirinkti programą, „Submit“; atsakymas per 24–48 valandas. Svetainės užrašai angliški.
# Pasirinkimų „Google Play“ formoje lietuviškai nematėme (unverified), todėl žingsnis sako „kas nutiko“.
# Paveikslėliai: nauji piešiniai be žodžių media/shared/refund/ (trys „Google Play“, trys „Apple“ puslapio).
# Šalia: 90 (prenumeratos atšaukimas), 325 (vaikas ir „YouTube“), 34 (programėlės).
id: 374-app-refund
status: published
unverified: "„Google Play“ formos pasirinkimų lietuviškai niekas nematė"
order: 643
group: life
reviewed: 2026-12-28
title: Programėlę nupirkote per klaidą? Paprašykite grąžinti pinigus
summary: Vaikas paspaudė „Pirkti“ ar suklydote patys? Užpildykite trumpą parduotuvės formą – atsakymą gausite per kelias dienas.
minutes: 3
recipe: how-to
level: everyday
teaches: [app-refund]
skills: {app-refund: Paprašyti grąžinti pinigus už per klaidą nupirktą programėlę}
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite „Google Play“ užsakymų istoriją ir prie pirkinio paspauskite **Pranešti apie problemą**.
  - „iPhone“ telefone atidarykite [„Apple“ pinigų grąžinimo puslapį](https://reportaproblem.apple.com), tada paspauskite „norėčiau“ (**I'd like to**) ir „prašyti grąžinti pinigus“ (**Request a refund**).
  - Pasirinkite, kas nutiko, ir pateikite formą.
  - Kuo greičiau paprašysite, tuo geriau. Kortelės blokuoti nereikia.
steps:
  - title: Ką daryti?
    kind: read
    text: Vaikas telefone paspaudė „Pirkti“, ir už žaidimą nurašyti pinigai. Ką darote?
    compare:
      - text: Laukiu – gal pinigai grįš patys
        why: Negrįš. Grąžinti reikia paprašyti.
        good: false
      - text: Skambinu bankui ir blokuoju kortelę
        why: Nereikia – tai ne vagystė. Užteks parduotuvės formos.
        good: false
      - text: Iškart užpildau parduotuvės formą
        why: Tinka. Kuo greičiau paprašysite, tuo didesnė tikimybė, kad pinigus grąžins.
        good: true
  - title: Raskite pirkinį
    kind: do
    only: [android]
    open: {url: 'https://play.google.com/store/account/orderhistory', name: Google Play}
    text: |
      Atsidarys jūsų „Google Play“ pirkinių sąrašas.
    there: Ten prie pirkinio paspauskite **Pranešti apie problemą** (1).
    image:
      src: media/shared/refund/play-list.svg
      alt: 'Telefone – pirkinių sąrašas: trys eilutės su spalvotomis programėlių piktogramomis. 1 – pirmojoje eilutėje apibrėžta mėlyna nuoroda.'
      marked: [Pranešti apie problemą]
    tip: Prašoma prisijungti? Prisijunkite prie tos pačios „Google“ paskyros, kurią naudojate telefone.
  - title: Pasirinkite, kas nutiko
    kind: do
    only: [android]
    away: true
    text: Sąraše pasirinkite, kas nutiko (1), pavyzdžiui, kad pirkote per klaidą.
    image:
      src: media/shared/refund/play-reason.svg
      alt: 'Telefone – keturi pasirinkimai su apskritimais. 1 – apibrėžtas antrasis, pažymėtas mėlynu tašku.'
  - title: Pateikite formą
    kind: do
    only: [android]
    away: true
    text: Pažymėkite, kad norite atgauti pinigus (1). Paspauskite **Pateikti** (2).
    image:
      src: media/shared/refund/play-submit.svg
      alt: 'Telefone – forma su teksto laukeliu. 1 – apibrėžta pažymėta varnelė. 2 – apačioje dešinėje apibrėžtas mėlynas mygtukas.'
      marked: [Pateikti]
    tip: Sprendimą paprastai gausite per vieną–keturias dienas. Antrą kartą tos pačios formos siųsti nereikia.
  - title: Atidarykite „Apple“ puslapį
    kind: do
    only: [iphone]
    open: {url: 'https://reportaproblem.apple.com', name: reportaproblem.apple.com}
    text: |
      Atsidarys „Apple“ puslapis. Prisijunkite prie savo „Apple“ paskyros.
    there: Ten paspauskite **I'd like to** (1), tada **Request a refund** (2).
    image:
      src: media/shared/refund/apple-menu.svg
      alt: '„iPhone“ telefone – puslapis su išskleidžiamu sąrašu. 1 – apibrėžtas sąrašo laukelis. 2 – po juo atsidariusiame sąraše apibrėžta pirmoji eilutė.'
      marked: [I'd like to, Request a refund]
    tip: Puslapis angliškas. „I'd like to“ reiškia „norėčiau“, „Request a refund“ – „prašyti grąžinti pinigus“.
  - title: Nurodykite priežastį
    kind: do
    only: [iphone]
    away: true
    text: Pasirinkite priežastį (1), pavyzdžiui, kad pirkote per klaidą. Paspauskite **Next** (2).
    image:
      src: media/shared/refund/apple-reason.svg
      alt: '„iPhone“ telefone – du išskleidžiami sąrašai. 1 – apibrėžtas antrasis sąrašas. 2 – po juo apibrėžtas mėlynas mygtukas.'
      marked: [Next]
  - title: Pasirinkite pirkinį
    kind: do
    only: [iphone]
    away: true
    text: Pažymėkite per klaidą nupirktą programėlę (1). Paspauskite **Submit** (2).
    image:
      src: media/shared/refund/apple-submit.svg
      alt: '„iPhone“ telefone – trys pirkiniai su langeliais. 1 – apibrėžtas pirmasis, pažymėtas varnele. 2 – apačioje dešinėje apibrėžtas mėlynas mygtukas.'
      marked: [Submit]
    tip: Atsakymo palaukite 24–48 valandas. Jei pinigus grąžins, jie grįš į kortelę, kuria mokėjote.
---
Mokate už programėlę kas mėnesį, nors jos nebenaudojate? Kaip tai sustabdyti, rodo pamoka [„Atšaukite nebereikalingą prenumeratą“](lesson:90-cancel-subscription).
