---
# Įrenginio pamoka: telefonas nebekeičia vardų ir lietuviškų žodžių į kitus. Ne mokinio tekstas.
# Kodėl ši pamoka: automatinis taisymas pavardes, gatves ir lietuviškus žodžius dažnai pakeičia į visai kitus.
# Pirma – greitas vieno pakeitimo atšaukimas, tada jungiklis, kad nebekeistų visai.
# Facts checked (2026-12-26):
# - „Gboard“: „Jei norite anuliuoti bet kokius automatiškai atliktus pataisymus, palieskite naikinimo klavišą“;
#   kelias: klaviatūros viršuje funkcijų meniu › „Daugiau“ › „Nustatymai“ › „Teksto taisymas“
#   (https://support.google.com/gboard/answer/7068415?hl=lt, en: "To undo any corrections that may have been made
#   automatically, tap Backspace"). „Klaviatūros viršuje palieskite „Nustatymai““ ir „Palieskite Teksto taisymas“
#   (https://support.google.com/gboard/answer/9058584?hl=lt). Jungiklio žodis „Automatinis taisymas“ – AOSP
#   LatinIME values-lt/strings.xml, auto_correction (https://android.googlesource.com/platform/packages/
#   inputmethods/LatinIME/+/refs/heads/main/java/res/values-lt/strings.xml); „Gboard“ puslapis jo neįvardija.
#   Pasiūlymų juosta su savo žodžiu (tip'as) – iš „Gboard“ pagalbos apie pasiūlymus, tikrame telefone nematyta.
# - „iPhone“: Settings › General › Keyboard › Auto-Correction; „In iOS 17 and later, Auto-Correction temporarily
#   underlines words that it corrects“, „tap the underlined word and choose an option from the pop-up menu“
#   (https://support.apple.com/104995). Lietuviškai: „Nustatymai“, „Bendrieji“, „Klaviatūra“ – docs/ui-labels.md
#   ir 69 pamoka; „Automatinis taisymas“ – applelocalization.com, iOS 26.7.1, KeyboardSettings.framework ·
#   AUTOCORRECTION (https://applelocalization.com/api/ios/26/search?q=Automatinis%20taisymas&l=Lithuanian).
# - „Samsung“ klaviatūra (tip'as): kelias nepatikrintas, todėl aprašytas be ekrano žodžių.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/autocorrect/): undo-android.svg
# (telefonas su klaviatūra, padidintas trynimo klavišas, 1), undo-iphone.svg (pabrauktas žodis, 1, ir langelis
# virš jo, 2), off-android.svg (krumpliaratis, 1, eilutė sąraše, 2, jungiklis, 3), off-iphone.svg (eilutė, 1,
# jungiklis, 2). 3 žingsnis naudoja media/shared/basics/type-box.svg.
id: 208-autocorrect
status: published
order: 478
group: device
reviewed: 2026-12-26
unverified: "Žodžiai paimti iš „Google“ ir „Apple“ puslapių bei sistemos vertimų, bet tikrame telefone niekas nematė „Gboard“ jungiklio žodžio, pasiūlymų juostos su savo žodžiu ir „Samsung“ klaviatūros kelio"
title: Kad telefonas nekeistų jūsų žodžių
summary: Telefonas vardus ir lietuviškus žodžius pakeičia kitais? Atšaukite pakeitimą arba išjunkite automatinį taisymą.
minutes: 3
recipe: how-to
level: everyday
teaches: [autocorrect]
skills: {autocorrect: Išjungti automatinį žodžių taisymą telefone}
uses: [type-text]
platforms: [android, iphone]
short:
  - Telefonas pakeitė žodį kitu? Iš karto atšaukite.
  - „Android“ telefone paspauskite rodyklę su kryželiu, „iPhone“ – pabrauktą žodį ir savo žodį virš jo.
  - Keičia per dažnai? Klaviatūros nustatymuose išjunkite automatinį taisymą.
  - Nuo tol telefonas rašys tiksliai tai, ką spausite.
steps:
  - title: Atšaukite vieną pakeitimą
    kind: do
    only: [android]
    away: true
    text: Telefonas pakeitė jūsų žodį? Iš karto paspauskite rodyklę su kryželiu (1). Grįš jūsų parašytas žodis.
    image:
      src: media/shared/autocorrect/undo-android.svg
      alt: 'Telefonas su žinute ir klaviatūra. Šalia padidinta: 1 – apibrėžtas klavišas su rodykle ir kryželiu.'
    tip: Jau rašote toliau? Paspauskite pakeistą žodį ir virš klaviatūros pasirinkite savo.
  - title: Atšaukite vieną pakeitimą
    kind: do
    only: [iphone]
    away: true
    text: Telefonas pakeitė jūsų žodį? Paspauskite pabrauktą žodį (1). Virš jo pasirinkite savo žodį (2).
    image:
      src: media/shared/autocorrect/undo-iphone.svg
      alt: 'Telefonas su žinute ir klaviatūra. Šalia padidinta: 1 – apibrėžtas mėlynai pabrauktas žodis, 2 – langelis virš jo su kitu žodžiu.'
    tip: Pabraukimas matomas trumpai. Dingo? Ištrinkite žodį ir parašykite iš naujo.
  - title: Išjunkite automatinį taisymą
    kind: do
    only: [android]
    away: true
    text: Rašydami paspauskite krumpliaratį virš klaviatūros (1). Spauskite **Teksto taisymas** (2) ir išjunkite jungiklį **Automatinis taisymas** (3).
    image:
      src: media/shared/autocorrect/off-android.svg
      alt: 'Trys telefonai. 1 – virš klaviatūros apibrėžtas krumpliaratis. 2 – sąraše apibrėžta eilutė. 3 – kitame sąraše apibrėžtas įjungtas jungiklis.'
      marked: [Teksto taisymas, Automatinis taisymas]
    tip: Krumpliaračio nėra? Paspauskite keturių kvadratėlių ženklą, tada „Daugiau“ ir „Nustatymai“. „Samsung“ klaviatūroje krumpliaratis atidaro nustatymus – ieškokite išmaniojo rašymo ir išjunkite automatinį keitimą.
  - title: Išjunkite automatinį taisymą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai**, tada skiltį **Bendrieji**. Spauskite **Klaviatūra** (1) ir išjunkite jungiklį **Automatinis taisymas** (2).
    image:
      src: media/shared/autocorrect/off-iphone.svg
      alt: 'Du telefonai. 1 – nustatymų sąraše apibrėžta eilutė. 2 – kitame puslapyje apibrėžtas įjungtas jungiklis.'
      marked: [Klaviatūra, Automatinis taisymas]
      unmarked: {Nustatymai: earlier, Bendrieji: earlier}
  - title: Parašykite savo žodį
    kind: do
    away: true
    text: Žinučių programėlėje parašykite savo pavardę ar gatvės pavadinimą, pavyzdžiui, „Žemaitės gatvė“. Telefonas jų nebekeis.
    image:
      src: media/shared/basics/type-box.svg
      alt: Žinučių programėlė telefone. Laukelis po žinutėmis su mirksinčiu brūkšneliu apibrėžtas. Po juo atsidariusi klaviatūra.
    tip: Siųsti nebūtina. Žodis vis tiek keičiasi? Gal įjungta kita klaviatūra – patikrinkite jos nustatymus.
---
Norite, kad telefonas vėl taisytų? Tame pačiame lange vėl įjunkite jungiklį.
