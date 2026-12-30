---
# Pirmųjų žingsnių pamoka: rašyti balsu telefono klaviatūroje. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-25:
# - „Android“ („Gboard“): „Open any app that you can type with, like Gmail or Keep. Tap an area where you can enter
#   text. At the top of your keyboard, tap Microphone. When you see 'Speak now,' say what you want written.“
#   „Talk-to-text doesn't work with all languages.“ (https://support.google.com/gboard/answer/2781851). „Google“
#   balso atpažinimas lietuviškai veikia (lt-LT, https://cloud.google.com/speech-to-text/docs/speech-to-text-supported-languages). „Samsung“ klaviatūroje mikrofonas gali būti
#   įrankių juostoje arba po kitu klavišu (tip).
# - „iPhone“: „Tap in a text field to place the insertion point. Then tap the Dictate button on the onscreen
#   keyboard … then speak.“ Baigti: „Tap the Dictate button.“ Įjungti: „Settings › General › Keyboard › Enable
#   Dictation“ (https://support.apple.com/guide/iphone/dictate-text-iph2c0651d2/ios). Diktavimo kalbų sąraše
#   lietuvių kalbos nėra (https://www.apple.com/ios/feature-availability/#dictation, skaityta 2026-12-25), todėl
#   „iPhone“ žingsnis sako tai iš karto ir siūlo DI programėlės mikrofoną (16 pamoka), kuris lietuviškai supranta.
# - „iPhone“ lietuviški žodžiai „Nustatymai“ › „Bendrieji“ › „Klaviatūra“ › „Įjungti diktavimą“ – iš iOS 26.7.1 eilučių
#   (applelocalization.com; docs/ui-labels.md). Mikrofono vieta ir „Samsung“ balso įvestis – unverified.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/voicetype/*.svg, basics/note-fix.svg).
id: 66-voice-typing
status: published
unverified: mikrofono vieta paimta iš „Google“, „Samsung“ ir „Apple“ pagalbos puslapių, ne nuo tikro ekrano; ar „Samsung“ balso įvestis supranta lietuviškai, nepatikrinta
order: 34
group: device
reviewed: 2026-12-25
title: Rašykite balsu
summary: Mažos raidės, ilga žinutė? Pasakykite ją – telefonas užrašys pats. „iPhone“ klaviatūra lietuviškai balsu nerašo, tad ten kalbėkite DI programėlei.
minutes: 3
recipe: how-to
level: start
teaches: [voice-typing]
skills: {voice-typing: Rašyti balsu telefone}
platforms: [android, iphone]
short:
  - Paspauskite laukelį, kuriame rašote, kad atsirastų klaviatūra.
  - „Android“ telefone klaviatūros viršuje paspauskite mikrofoną ir kalbėkite. Žodžiai atsiras laukelyje.
  - „iPhone“ klaviatūra lietuviškai balsu nerašo. Kalbėkite „ChatGPT“ programėlei ir tekstą nukopijuokite į žinutę.
  - Prieš siųsdami perskaitykite tekstą ir pataisykite neteisingą žodį.
steps:
  - title: Kada to reikia
    kind: read
    text: Ilgą žinutę lengviau pasakyti nei surinkti. Telefonas klausosi ir rašo už jus. Kalbėkite ramiai ir aiškiai, kaip su žmogumi telefonu.
    example:
      call:
        - them: Tos raidės tokios mažos, pirštai nepataiko.
        - me: Pasakyk žinutę balsu – telefonas parašys pats.
  - title: Pasakykite žinutę balsu
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite žinutes ir paspauskite laukelį. Klaviatūros viršuje paspauskite mikrofoną (1) ir pasakykite: „Būsiu namie septintą.“ Žodžiai atsiras laukelyje (2).
    image:
      src: media/shared/voicetype/voice-android.svg
      alt: 'Telefonas su žinučių laukeliu ir klaviatūra. Šalia padidinta klaviatūros viršutinė juosta: 1 – apibrėžtas mikrofonas dešinėje. Žemiau – laukelis, 2 – apibrėžti jame atsiradę žodžiai.'
      marked: [mikrofoną, laukelyje]
    tip: Baigę paspauskite mikrofoną dar kartą. Mikrofono nėra? „Samsung“ klaviatūroje jis gali būti įrankių juostoje arba po kablelio klavišu – palaikykite jį. Pirmą kartą telefonas paklaus, ar leisti naudotis mikrofonu. Leiskite. Žodžiai atsiranda ne lietuviškai? Klaviatūros nustatymuose, prie balso įvesties, pasirinkite „Google“ balso įvestį.
  - title: Pasakykite žinutę balsu
    kind: do
    only: [iphone]
    away: true
    text: |
      „iPhone“ klaviatūra lietuviškai balsu nerašo. Atidarykite „ChatGPT“, laukelyje paspauskite mikrofoną, pasakykite žinutę ir paspauskite kvadratėlį. Tekstą nukopijuokite į žinutę.

      Rašote kita kalba? Žinučių laukelyje paspauskite mikrofoną apačioje dešinėje (1). Žodžiai atsiras laukelyje (2).
    image:
      src: media/shared/voicetype/voice-iphone.svg
      alt: 'Telefonas su žinučių laukeliu ir klaviatūra. Šalia padidinta juosta po klaviatūra: 1 – apibrėžtas mikrofonas dešinėje. Žemiau – laukelis, 2 – apibrėžti jame atsiradę žodžiai.'
      marked: [mikrofoną, laukelyje]
    tip: 'Kaip kalbėti „ChatGPT“ programėlei (reikės paskyros), rodo pamoka apie „ChatGPT“ paskyrą ir klausimą balsu. Kaip kopijuoti, rodo pamoka „Nukopijuokite ir įklijuokite“. Mikrofono klaviatūroje nėra? Atidarykite programėlę **Nustatymai**, paspauskite **Bendrieji**, tada **Klaviatūra** ir įjunkite jungiklį **Įjungti diktavimą**.'
  - title: Patikrinkite prieš siųsdami
    kind: do
    away: true
    text: |
      Perskaitykite, ką telefonas užrašė. Neteisingą žodį pataisykite: paspauskite iškart už jo (1) ir ištrinkite jį klavišu su kryželiu (2). Tada parašykite jį iš naujo ir siųskite.
    image:
      src: media/shared/basics/note-fix.svg
      alt: 'Užrašas ir klaviatūra telefone. 1 – mirksintis brūkšnelis iškart už pabraukto žodžio. 2 – apibrėžta rodyklė su kryželiu.'
    tip: Telefonas dažnai klysta rašydamas vardus ir pavadinimus. Juos geriau parašykite ranka.
---
Balsu rašyti galite visur, kur yra klaviatūra: žinutėse, laiškuose, paieškoje.
