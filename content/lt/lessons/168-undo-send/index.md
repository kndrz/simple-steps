---
# Įrenginio pamoka: atšaukti ką tik išsiųstą „Gmail“ laišką. Ne mokinio tekstas.
# Kodėl ši pamoka: atsakymas visiems, pamirštas priedas ar ne tas gavėjas; „Gmail“ laišką kelias sekundes palaiko.
# Pamokos 56 (dokumentas el. paštu) ir 116 (atsakyti ir persiųsti) šalia.
# Šaltiniai (skaityta 2026-12-26): https://support.google.com/mail/answer/2645922?hl=lt – kompiuteryje „Apačioje kairėje
# bus rodoma „Pranešimas išsiųstas“ ir parinktis „Anuliuoti“…“; laikas keičiamas „Nustatymai“ › „Visų nustatymų peržiūra“ ›
# „Anuliuoti siuntimą“ – 5, 10, 20 arba 30 sekundžių › „Išsaugoti pakeitimus“. Telefono programėlėje – juosta apačioje
# su „Anuliuoti“ dešinėje (https://blog.google/products/gmail/how-to-unsend-email-gmail/, numatytai 5 sekundės).
# Paveikslėliai – piešiniai be žodžių (media/shared/email/undo-*.svg).
id: 168-undo-send
status: published
order: 408
group: device
reviewed: 2026-12-26
unverified: "Telefono programėlės juosta paimta iš „Google“ tinklaraščio, ne iš lietuviško ekrano"
title: Išsiuntėte per anksti? Atšaukite „Gmail“ laišką
summary: Pamiršote priedą ar parašėte ne tam žmogui? Kelias sekundes po išsiuntimo laišką dar galite sugrąžinti.
minutes: 2
recipe: how-to
level: everyday
teaches: [undo-send]
skills: {undo-send: Atšaukti ką tik išsiųstą laišką}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Išsiuntę laišką, iškart žiūrėkite į apačią.
  - Paspauskite „Anuliuoti“ – laiškas vėl atsidarys ir galėsite jį taisyti.
  - Tam turite vos kelias sekundes.
  - Kompiuteryje laiką galite pailginti iki 30 sekundžių.
steps:
  - title: Kelios sekundės pasitaisyti
    kind: read
    text: |
      Laišką „Gmail“ išsiunčia ne iš karto, o po kelių sekundžių. Tuo metu apačioje rodo žodį „Anuliuoti“.
    compare:
      - text: Pamiršau priedą ir iškart spaudžiu „Anuliuoti“
        why: Tinka. Laiškas grįš, pridėsite priedą.
        good: true
      - text: Pamiršau priedą ir laukiu, kol juosta dings
        why: Tada laiškas išeis be priedo.
        good: false
  - title: Paspauskite „Anuliuoti“
    kind: do
    away: true
    only: [android, iphone]
    text: Išsiuntę laišką, iškart pažiūrėkite į apačią. Juostoje dešinėje paspauskite **Anuliuoti** (1). Laiškas vėl atsidarys – galėsite taisyti (2).
    image:
      src: media/shared/email/undo-phone.svg
      alt: 'Du telefonai. 1 – apačioje, tamsioje juostoje, apibrėžtas mėlynas žodis dešinėje. 2 – apibrėžtas vėl atidarytas laiškas.'
      marked: [Anuliuoti]
    tip: Juosta jau dingo? Laiškas išsiųstas. Parašykite antrą, trumpą laišką su pataisymu.
  - title: Paspauskite „Anuliuoti“
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Išsiuntę laišką, iškart pažiūrėkite į apačią kairėje. Tamsioje juostoje paspauskite **Anuliuoti** (1) – laiškas vėl atsidarys ir galėsite jį taisyti.
    image:
      src: media/shared/email/undo-computer.svg
      alt: 'Kompiuterio ekranas su laiškų sąrašu. 1 – apačioje kairėje, tamsioje juostoje, apibrėžtas pirmasis mėlynas žodis.'
      marked: [Anuliuoti]
    tip: Juosta jau dingo? Laiškas išsiųstas. Parašykite antrą, trumpą laišką su pataisymu.
  - title: Pailginkite laiką
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Viršuje dešinėje paspauskite krumpliaratį, tada „Visų nustatymų peržiūra“. Eilutėje „Anuliuoti siuntimą“ pasirinkite 30 (1). Apačioje paspauskite **Išsaugoti pakeitimus** (2).
    image:
      src: media/shared/email/undo-settings.svg
      alt: 'Kompiuterio ekranas su nustatymais. 1 – apibrėžtas laukelis su skaičiumi 30. 2 – apačioje apibrėžtas mėlynas mygtukas.'
      marked: [Išsaugoti pakeitimus]
---
Atšauktas laiškas niekur nenukeliauja – pataisykite jį ir siųskite iš naujo.
