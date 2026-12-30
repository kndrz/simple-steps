---
# Įrenginio pamoka: klaviatūra nebespragsi ir nevirpa po kiekvienu klavišu. Ne mokinio tekstas.
# Kodėl ši pamoka: spragsėjimas trukdo susirinkime, tyliame kambaryje ar naktį, kai kiti miega.
# Facts checked (2026-12-26):
# - „Gboard“: „Klaviatūros viršuje palieskite meniu ir tada „Nustatymai“, o po to „Nuostatos“. Skiltyje
#   „Klavišo palietimas“ pasirinkite: Garsas, Garsumas, Klaviatūros vibravimas“
#   (https://support.google.com/gboard/answer/6102154?hl=lt; en: "Preferences", "Key tap": Sound, Volume,
#   Keyboard vibration, https://support.google.com/gboard/answer/6102154?hl=en). Jungiklių žodžiai tikrame
#   ekrane gali skirtis nuo pagalbos puslapio (AOSP LatinIME values-lt nepavyko atidaryti), todėl tekstas jų
#   neparyškina ir aprašo. Krumpliaratis virš klaviatūros ir kelias be jo – kaip 208 pamokoje
#   (https://support.google.com/gboard/answer/7068415?hl=lt).
# - „iPhone“: "In the Settings app, tap Sounds & Haptics. Tap Keyboard Feedback. Turn Sound on or off",
#   "Turn Haptic on or off" (https://support.apple.com/en-gb/102463). Lietuviškai: „Garsai ir haptika“
#   (Preferences.app, "Sounds & Haptics"), „Klaviatūros atsakas“ (SoundsAndHapticsSettings.framework,
#   KEYBOARD_FEEDBACK) – applelocalization.com, iOS 26.7.1
#   (https://applelocalization.com/api/ios/26/search?q=Klaviat%C5%ABros%20atsakas&l=Lithuanian,
#   https://applelocalization.com/api/ios/26/search?q=Garsai%20ir%20haptika&l=Lithuanian). Dviejų jungiklių
#   lietuviški žodžiai nerasti, todėl tekstas jų neparyškina.
# - „Samsung“ klaviatūra (tip'as): kelias nepatikrintas, todėl aprašytas be ekrano žodžių.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/keyboard-sounds/): open-android.svg
# (krumpliaratis, 1, eilutė sąraše, 2), off-android.svg (padidinti du jungikliai, 1 ir 2), open-iphone.svg
# (eilutė su garsiakalbiu, 1, eilutė kitame puslapyje, 2), off-iphone.svg (padidinti du jungikliai, 1 ir 2).
# Paskutinis žingsnis naudoja media/shared/basics/type-box.svg.
id: 228-keyboard-sounds
status: published
order: 497
group: device
reviewed: 2026-12-26
unverified: "Žodžiai paimti iš „Google“ ir „Apple“ puslapių bei sistemos vertimų, bet tikrame telefone niekas nematė „Gboard“ jungiklių ir „Samsung“ klaviatūros kelio"
title: Nutildykite telefono klaviatūrą
summary: Kiekvienas klavišas spragsi ir virpa? Išjunkite klaviatūros garsą ir vibravimą – rašysite tyliai.
minutes: 2
recipe: how-to
level: everyday
teaches: [keyboard-sounds]
skills: {keyboard-sounds: Išjungti klaviatūros garsą ir vibravimą telefone}
uses: [type-text]
platforms: [android, iphone]
short:
  - Klaviatūra spragsi ir virpa po kiekvieno paspaudimo? Tai galima išjungti.
  - „Android“ telefone paspauskite krumpliaratį virš klaviatūros, tada „Nuostatos“.
  - „iPhone“ telefone atidarykite programėlę „Nustatymai“, tada „Garsai ir haptika“ ir „Klaviatūros atsakas“.
  - Išjunkite garsą ir vibravimą – rašysite tyliai susirinkime ar naktį.
steps:
  - title: Atidarykite klaviatūros nuostatas
    kind: do
    only: [android]
    away: true
    text: Rašydami paspauskite krumpliaratį virš klaviatūros (1). Tada paspauskite **Nuostatos** (2).
    image:
      src: media/shared/keyboard-sounds/open-android.svg
      alt: 'Du telefonai. 1 – virš klaviatūros apibrėžtas krumpliaratis. 2 – kitame ekrane sąraše apibrėžta antra eilutė.'
      marked: [krumpliaratį, Nuostatos]
    tip: Krumpliaračio nėra? Paspauskite keturių kvadratėlių ženklą, tada „Daugiau“ ir „Nustatymai“.
  - title: Išjunkite garsą ir vibravimą
    kind: do
    only: [android]
    away: true
    text: Skiltyje „Klavišo palietimas“ išjunkite garsą (1) ir vibravimą (2).
    image:
      src: media/shared/keyboard-sounds/off-android.svg
      alt: 'Telefonas su nustatymų sąrašu. Šalia padidinta: po mėlynu pavadinimu 1 – apibrėžtas įjungtas jungiklis, 2 – žemiau apibrėžtas kitas įjungtas jungiklis.'
    tip: „Samsung“ klaviatūroje krumpliaratis atidaro jos nustatymus – ieškokite palietimo atsako, tada išjunkite garsą ir vibravimą.
  - title: Atidarykite klaviatūros atsaką
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai**. Paspauskite **Garsai ir haptika** (1), tada **Klaviatūros atsakas** (2).
    image:
      src: media/shared/keyboard-sounds/open-iphone.svg
      alt: 'Du telefonai. 1 – nustatymų sąraše apibrėžta eilutė su raudonu garsiakalbio ženklu. 2 – kitame puslapyje apibrėžta eilutė apačioje.'
      marked: [Garsai ir haptika, Klaviatūros atsakas]
      unmarked: {Nustatymai: earlier}
  - title: Išjunkite garsą ir haptiką
    kind: do
    only: [iphone]
    away: true
    text: Išjunkite abu jungiklius – garsą (1) ir haptiką (2).
    image:
      src: media/shared/keyboard-sounds/off-iphone.svg
      alt: 'Telefonas su dviem jungikliais. Šalia padidinta: 1 – apibrėžtas viršutinis įjungtas jungiklis, 2 – apibrėžtas apatinis įjungtas jungiklis.'
    tip: Haptika – tai lengvas vibravimas po pirštu, kai spaudžiate klavišą.
  - title: Parašykite tyliai
    kind: do
    away: true
    text: Žinutėse parašykite kelis žodžius, pavyzdžiui, „Būsiu po pusvalandžio“. Klavišai nebespragsės.
    image:
      src: media/shared/basics/type-box.svg
      alt: Žinučių programėlė telefone. Laukelis po žinutėmis su mirksinčiu brūkšneliu apibrėžtas. Po juo atsidariusi klaviatūra.
    tip: Siųsti nebūtina. Vis tiek spragsi? Gal įjungta kita klaviatūra – patikrinkite jos nustatymus.
---
Norite, kad klaviatūra vėl spragsėtų? Tame pačiame lange jungiklius vėl įjunkite.
