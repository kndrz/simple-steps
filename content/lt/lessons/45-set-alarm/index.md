---
# Pirmųjų žingsnių pamoka: žadintuvas programėlėje „Laikrodis“. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-24:
# - „Android“ („Google“ programėlė „Laikrodis“): „Palieskite Signalas“, „palieskite Pridėti“, nustatykite valandą ir
#   minutes, „Palieskite Gerai“ (https://support.google.com/android/answer/2840926?hl=lt, skaityta 2026-12-24).
#   „Pridėti“ ekrane – pliuso mygtukas, todėl tekstas sako **+**. „Samsung“ laikrodis rodo ratukus ir „Išsaugoti“
#   apačioje (peržiūra, tikru telefonu dar nepatikrinta): eilutė „Android“ laiko žingsnyje, kabutėse.
# - „iPhone“ („iOS 26“): „Open the Clock app, then tap the Alarms tab. Tap the Add button“ (pliusas), nustatykite
#   laiką, „Tap the Done button (the checkmark icon)“ (https://support.apple.com/en-gb/118444). „iOS 18“ lietuviškai:
#   „Palieskite Žadintuvai“, „Įtraukti“, „Palieskite Išsaugoti“ (support.apple.com/lt-lt/guide/iphone/iph2909d3a74/18.0,
#   skaityta 2026-12-25). Žodynas (docs/ui-labels.md) skirtuką vadina „Žadintuvas“, todėl skirtuko žodžio nevartojame:
#   „iPhone“ žingsniai sako „žadintuvo ženklą apačioje“ ir „varnelę“.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/basics/alarm-*.svg).
id: 45-set-alarm
status: published
order: 114
group: device
reviewed: 2026-12-24
title: Nustatykite žadintuvą telefone
summary: Telefonas primins atsikelti, išgerti vaistus ar išeiti laiku. Žadintuvą nustatysite per minutę.
minutes: 3
recipe: how-to
level: everyday
teaches: [set-alarm]
skills: {set-alarm: Nustatyti žadintuvą telefone}
platforms: [android, iphone]
short:
  - Atidarykite programėlę **Laikrodis**.
  - „Android“ telefone paspauskite skirtuką **Signalas**, tada **+**. Nustatykite laiką ir paspauskite **Gerai**.
  - „iPhone“ telefone paspauskite žadintuvo ženklą apačioje, tada **+**. Nustatykite laiką ir paspauskite varnelę viršuje dešinėje.
  - Nustatytu laiku telefonas suskambės vieną kartą, net jei ekranas užrakintas. Kad skambėtų kasdien, pažymėkite savaitės dienas.
steps:
  - title: Kam to reikia
    kind: read
    text: Žadintuvas – ne tik rytui. Jis primins išgerti vaistus, išeiti pas gydytoją ar pasiimti vaikus.
    example:
      call:
        - them: Vizitas pas gydytoją rytoj 10 valandą. Prašome nevėluoti.
        - me: Ačiū, nusistatysiu žadintuvą 9 valandai.
  - title: Atidarykite žadintuvus
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite programėlę **Laikrodis**. Paspauskite skirtuką **Signalas** (1), tada **+** (2). „Samsung“ telefone **+** dažnai būna viršuje.
    image:
      src: media/shared/basics/alarm-add-android.svg
      alt: 'Du „Android“ telefonai. 1 – apatinė juosta padidinta, joje apibrėžtas žadintuvo ženklas. 2 – žadintuvų sąraše apačioje apibrėžtas mygtukas su pliusu.'
      marked: [Signalas, +]
      unmarked: {Laikrodis: earlier}
    tip: Programėlės nerandate? Pradiniame ekrane braukite aukštyn ir parašykite „Laikrodis“.
  - title: Atidarykite žadintuvus
    kind: do
    only: [iphone]
    away: true
    text: |
      Atidarykite programėlę **Laikrodis**. Paspauskite žadintuvo ženklą apačioje (1), tada **+** viršuje (2).
    image:
      src: media/shared/basics/alarm-add-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – apatinė juosta padidinta, joje apibrėžtas žadintuvo ženklas. 2 – žadintuvų puslapyje pliusas viršuje dešinėje padidintas ir apibrėžtas.'
      marked: [+]
      unmarked: {Laikrodis: earlier}
    tip: Programėlės nerandate? Pradiniame ekrane braukite žemyn ir parašykite „Laikrodis“.
  - title: Nustatykite laiką
    kind: do
    only: [android]
    away: true
    text: |
      Ant apskrito laikrodžio paspauskite valandą, tada minutes (1). Paspauskite **Gerai** (2). Žadintuvas atsiras sąraše su įjungtu jungikliu.

      „Samsung“ telefone pirštu sukite valandas ir minutes, tada apačioje paspauskite „Išsaugoti“.
    image:
      src: media/shared/basics/alarm-time-android.svg
      alt: 'Du „Android“ telefonai su laikrodžio langu. 1 – apibrėžtas apskritas laikrodis. 2 – nustačius laiką, apačioje dešinėje apibrėžtas mygtukas.'
      marked: [Gerai]
    tip: Kad skambėtų kasdien, paspauskite žadintuvą sąraše ir pažymėkite savaitės dienas. Žadintuvo nebereikia? Išjunkite jo jungiklį sąraše.
  - title: Nustatykite laiką
    kind: do
    only: [iphone]
    away: true
    text: |
      Pirštu sukite valandas ir minutes (1). Tada paspauskite varnelę viršuje dešinėje (2). Senesniame „iPhone“ ten parašyta „Išsaugoti“. Žadintuvas atsiras sąraše su įjungtu jungikliu.
    image:
      src: media/shared/basics/alarm-time-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – apibrėžta paryškinta valandų ir minučių eilutė. 2 – viršuje dešinėje apibrėžta varnelė mėlyname apskritime.'
    tip: Kad skambėtų kasdien, paspauskite žadintuvą sąraše ir pažymėkite savaitės dienas. Žadintuvo nebereikia? Išjunkite jo jungiklį sąraše.
---
Žadintuvas suskamba vieną kartą. Kad kasdien primintų apie vaistus, paspauskite jį sąraše ir pažymėkite savaitės dienas. Telefonas turi būti įjungtas, o interneto nereikia.
