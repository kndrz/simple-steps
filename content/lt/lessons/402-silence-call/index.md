---
# Pamoka: skambančio telefono nutildymas vienu mygtuku (skambutis nenutrūksta). Ne mokinio tekstas.
# Kodėl ši pamoka: susirinkime, eilėje ar kino salėje telefonas suskamba, o žmogus skubiai ieško, kaip atmesti
#   skambutį. Užtenka paspausti mygtuką šone: skambėjimas nutyla, o skambutis lieka – galima atsiliepti arba vėliau
#   perskambinti.
# Faktai (skaityta 2026-12-28):
# - „Google“ „Android“ pagalba (https://support.google.com/android/answer/9082609?hl=lt): „Jei norite nutildyti
#   telefono skambėjimą, kai jums skambinama, paspauskite garsumo mygtuką.“
# - „Apple“ „iPhone“ naudotojo vadovas („Answer or decline incoming calls on iPhone“,
#   https://support.apple.com/guide/iphone/iph3c9947bf/ios): skambutį nutildo šoninis arba bet kuris garsumo
#   mygtukas; nutildytą skambutį dar galima priimti, kol jis nenukeliauja į balso paštą; du kartus greitai paspaudus
#   šoninį mygtuką, skambutis atmetamas.
# - Nutildžius skambėjimas nutyla tik jūsų telefone, todėl skambinantysis girdi įprastą signalą.
# Paveikslėliai: nauji piešiniai be žodžių media/shared/silencecall/.
# Šalia: 50 (tylusis režimas), 82 (skambinti ir atsiliepti), 154 (skambučio garsas).
id: 402-silence-call
status: published
order: 671
group: talk
reviewed: 2026-12-28
title: Skambutis netinkamu metu? Nutildykite jį vienu mygtuku
summary: Paspauskite mygtuką telefono šone – skambėjimas nutils, o skambutis nenutrūks. Atsiliepsite ar perskambinsite, kai galėsite.
minutes: 2
recipe: how-to
level: everyday
teaches: [silence-call]
uses: [phone-call]
skills: {silence-call: Nutildyti skambantį telefoną}
platforms: [android, iphone]
short:
  - Kai jums skambinama, paspauskite garsumo mygtuką telefono šone – skambėjimas nutils.
  - „iPhone“ telefone tinka ir šoninis mygtukas.
  - Skambutis nenutrūksta – dar galite atsiliepti.
  - Jei neatsiliepsite, skambutis bus rodomas tarp praleistų. Perskambinsite, kai galėsite.
steps:
  - title: Ką daryti?
    kind: read
    text: |
      Susirinkime suskamba jūsų telefonas. Atsiliepti dabar negalite.
    compare:
      - text: Ieškoti ekrane, kaip atmesti skambutį
        good: false
        why: Kol ieškote, telefonas skamba toliau.
      - text: Paspausti mygtuką telefono šone
        good: true
        why: Tinka. Telefonas iškart nutyla, o skambutis nenutrūksta – galėsite atsiliepti ar perskambinti.
  - title: Nutildykite skambutį
    kind: do
    only: [android]
    text: 'Kai jums skambinama, paspauskite garsumo mygtuką (1) – telefonas nutils. Skambutis nenutrūks: dar galėsite atsiliepti (2).'
    image:
      src: media/shared/silencecall/android.svg
      alt: 'Skambinama į telefoną, dešinėje padidintas jo šonas. 1 – apibrėžtas ilgasis garsumo mygtukas. 2 – ekrano apačioje apibrėžtas žalias mygtukas su rageliu.'
    tip: Norite išbandyti? Paprašykite ko nors jums paskambinti.
  - title: Nutildykite skambutį
    kind: do
    only: [iphone]
    text: 'Kai jums skambinama, vieną kartą paspauskite šoninį mygtuką (1) – telefonas nutils. Skambutis nenutrūks: dar galėsite atsiliepti (2).'
    image:
      src: media/shared/silencecall/iphone.svg
      alt: 'Skambinama į „iPhone“ telefoną, dešinėje padidintas jo šonas. 1 – apibrėžtas šoninis mygtukas. 2 – ekrano apačioje apibrėžta juosta su žaliu rageliu.'
    tip: Tinka ir bet kuris garsumo mygtukas. Šoninį mygtuką greitai paspaudus du kartus, skambutis atmetamas.
  - title: Perskambinkite, kai galėsite
    kind: do
    away: true
    text: Skambinantysis girdi įprastą signalą ir nežino, kad skambutį nutildėte. Vėliau atidarykite programėlę „Telefonas“ ir skambučių sąrašą (1). Praleistas skambutis – raudonas (2). Paspauskite ragelį šalia jo (3).
    image:
      src: media/shared/call/call-missed.svg
      alt: 'Telefonas su skambučių sąrašu. 1 – apačioje apibrėžta skiltis su skambučių sąrašu. 2 – apibrėžtas raudonas įrašas. 3 – šalia jo apibrėžtas mažas ragelis.'
    tip: Skiltis gali vadintis „Naujausi“, „Pagrindinis“ ar „Skambučiai“.
---
Nenorite, kad telefonas suskambėtų susirinkime? Įjunkite tylųjį režimą, kaip rodo pamoka [„Nutildykite telefoną“](lesson:50-silent-mode).

Kaip perskambinti, rodo pamoka [„Paskambinkite, atsiliepkite ir perskambinkite“](lesson:82-phone-calls).
