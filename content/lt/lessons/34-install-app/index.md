---
# Kasdienė pamoka: programėlė iš telefono parduotuvės. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-24:
# - „Android“: „Open the Google Play Store … Search or browse for content. Select an item. Select Install“
#   (https://support.google.com/googleplay/answer/113409, skaityta hl=lt ir hl=en; lietuviškai – „Įdiegti“).
#   Parduotuvės vardas – „„Play“ parduotuvė“, ji telefone jau yra
#   (https://support.google.com/googleplay/answer/190860). „Under the app's title, check the star ratings and the
#   number of downloads“ ir „We recommend that you get apps from Google Play“
#   (https://support.google.com/android/answer/9457058). Reklamos žymė – „Skelbimai“ arba „Remiama“
#   (https://support.google.com/googleplay/answer/11906913). Pašalinti: programėlės puslapyje – „Pašalinti“
#   (https://support.google.com/googleplay/answer/13627402). Visos programėlės – braukiant ekraną aukštyn
#   (https://support.google.com/android/answer/9079646).
# - Gyvas puslapis https://play.google.com/store/apps/details?id=org.wikipedia&hl=lt (neprisijungus, 2026-12-24):
#   „Wikipedia“, kūrėjas „Wikimedia Foundation“, „50 mln.+ Atsisiuntimai“, mygtukas „Įdiegti“, be reklamų.
# - „Android“ mygtuko, kuris atveria įdiegtą programėlę, lietuviško žodžio nė viename oficialiame puslapyje
#   neradome, todėl 4 žingsnis moko vietos (dešinysis iš dviejų mygtukų), ne žodžio.
# - Kur parduotuvėje didinamasis stiklas: pagalbos puslapis sako „At the top, search for an app or content“;
#   kai kuriuose telefonuose jis būna apačioje – tai sako 2 žingsnio tip.
# - „iPhone“: apatiniai mygtukai „Today, Games, Apps, Arcade, Search“; „Tap an app's name or icon to see …
#   Ratings and reviews … Developer“; „tap Get (if the app is free) or the price“; „If required, authenticate with
#   Face ID, Touch ID, or your passcode“ (https://support.apple.com/guide/iphone/get-apps-iphc90580097/ios, „iOS 27“;
#   lietuviška versija support.apple.com/lt-lt/… – „Gauti“, „Paieška“, „Kūrėjas“). Programėlės puslapio išdėstymas
#   (mygtukas šalia pavadinimo, faktų eilutė, kurios ketvirtas langelis – kūrėjas – nebetelpa ekrane) nupieštas
#   pagal to puslapio paveikslėlį.
# - „iPhone“ žodžiai – „iOS 27.0.1“ ir „26.7.1“ (applelocalization.com): AppStoreKit „Gauti“, „Atidaryti“,
#   „Reklama“; SpringBoardHome „Pašalinti programą“; AppDeletionUIHost „Trinti programą“. Pašalinti: palaikyti
#   pirštą ant ženklo (https://support.apple.com/guide/iphone/remove-or-delete-apps-iph248b543ca/ios). Programų
#   biblioteka – braukiant pradžios ekraną į kairę
#   (https://support.apple.com/guide/iphone/find-and-use-your-apps-in-app-library-iph87abad19a/ios).
# - Gyvas puslapis https://apps.apple.com/lt/app/wikipedia/id324715238: „Wikipedia“, „Wikimedia Foundation“,
#   nemokama. Lietuvos parduotuvėje įvertinimų mažai (17), todėl „iPhone“ žingsnis moko žiūrėti pavadinimą ir
#   kūrėją, ne įvertinimų skaičių. „App Store“ atsisiuntimų skaičiaus nerodo.
# - Pavyzdys – „Wikipedia“: nemokama, be reklamų, be paskyros, veikia bet kurioje šalyje, kūrėjas – ne pelno
#   organizacija, pavadinimas abiejose parduotuvėse ir visomis kalbomis rašomas vienodai.
# - Tikrame telefone šių žingsnių dar niekas nebandė: žodžiai – iš sistemų eilučių ir gamintojų puslapių.
# Formatas („See, Do, Your own, Test“): 1 žingsnis – trys paieškos eilutės ir kuri tikra, 2–4 – tikras diegimas
# savo telefone, 5 – sava programėlė.
# Paveikslėliai – piešiniai, bendri visoms kalboms (media/shared/apps/). Žodžių juose nėra, tik pavadinimai
# „Wikipedia“ ir „Wikimedia Foundation“ (capture/picture-words.yaml). Parduotuvių ženklai nupiešti paprastais
# ženklais (trikampis, raidė A), ne logotipais.
id: 34-install-app
status: published
order: 125
group: device
reviewed: 2026-12-24
title: Įsidiekite programėlę
summary: Programėlės imamos iš telefono parduotuvės. Suraskite vieną naudingą, patikrinkite, ar ji tikra, įsidiekite ir atidarykite.
minutes: 5
recipe: how-to
level: everyday
teaches: [install-app]
platforms: [android, iphone]
short:
  - Atidarykite telefono programėlių parduotuvę. „Android“ telefone tai „Play“ parduotuvė, „iPhone“ – „App Store“.
  - Spauskite didinamąjį stiklą ir parašykite programėlės pavadinimą.
  - Patikrinkite pavadinimą ir kūrėją. Pirma eilutė dažnai būna reklama.
  - Spauskite **Įdiegti** („iPhone“ – **Gauti**), palaukite ir atidarykite programėlę.
  - Programėles imkite iš parduotuvės, ne iš nuorodos žinutėje. Įdiegti liepia skambinantis žmogus? Padėkite ragelį.
explain:
  diagram: flow
  parts: [store, {show: package, look: amber}, smartphone]
  alt: 'Iš kairės į dešinę: parduotuvė, geltona dėžė ir telefonas.'
  lines:
    - Programėlių parduotuvė – kaip prekybos centras, tik telefone.
    - Susirandate lentyną, pasiimate, ko reikia, ir parsinešate namo – į telefoną.
    - Įsidiegti nemokamą programėlę nieko nekainuoja. Bet kai kurios paskui siūlo mokamą prenumeratą.
    - Nebereikia? Išmetate. Vėliau galėsite pasiimti vėl.
steps:
  - title: Kuri iš jų tikra?
    kind: read
    text: Ieškosite nemokamos enciklopedijos „Wikipedia“. Parduotuvė parodys kelias eilutes. Tikrą programėlę atpažinsite iš pavadinimo ir kūrėjo.
    compare:
      - text: '**Reklama** · žodžių žaidimas'
        why: Reklama dažnai būna pirma, nors jos neieškojote. „Android“ telefone jos žymė – **Remiama**, „iPhone“ – **Reklama**.
        good: false
      - text: „Wikipidia“ · kūrėjas – nežinoma įmonė
        why: Pavadinime kita raidė, kūrėjas ne tas.
        good: false
      - text: „Wikipedia“ · kūrėjas – „Wikimedia Foundation“
        why: Pavadinimas tikslus, kūrėjas tikras. Šią ir diekite.
        good: true
  - title: Ieškokite parduotuvėje
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite programėlę **„Play“ parduotuvė** (1) – spalvotą trikampį. Spauskite didinamąjį stiklą (2) ir parašykite **Wikipedia**. Atsiradusiame sąraše spauskite tą pavadinimą.
    image:
      src: media/shared/apps/store-android.svg
      alt: 'Du „Android“ telefonai. 1 – pradžios ekrane apibrėžta parduotuvės piktograma su trikampiu. 2 – atsidariusios parduotuvės viršuje apibrėžtas paieškos laukelis su didinamuoju stiklu.'
      marked: [„Play“ parduotuvė, didinamąjį stiklą]
      unmarked: {Wikipedia: later}
    tip: Piktogramos nerandate? Pradžios ekraną braukite aukštyn – pamatysite visas programėles. Didinamasis stiklas kartais būna ekrano apačioje. Parduotuvė prašo prisijungti? Jai reikia „Google“ paskyros.
  - title: Ieškokite parduotuvėje
    kind: do
    only: [iphone]
    away: true
    text: |
      Atidarykite programėlę **„App Store“** (1) – mėlyną piktogramą su balta raide A. Apačioje dešinėje spauskite didinamąjį stiklą (2) ir parašykite **Wikipedia**. Atsiradusiame sąraše spauskite tą pavadinimą.
    image:
      src: media/shared/apps/store-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – pradžios ekrane apibrėžta parduotuvės piktograma su raide A. 2 – atsidariusios parduotuvės apačioje dešinėje apibrėžtas apskritas mygtukas su didinamuoju stiklu.'
      marked: [„App Store“, didinamąjį stiklą]
      unmarked: {Wikipedia: later}
    tip: Piktogramos nerandate? Pradžios ekraną braukite į kairę iki paskutinio puslapio – ten visos programėlės. Parduotuvė prašo prisijungti? Jai reikia „Apple“ paskyros.
  - title: Patikrinkite ir įdiekite
    kind: do
    only: [android]
    away: true
    text: Spauskite pavadinimą „Wikipedia“. Programėlės puslapyje po pavadinimu turi būti kūrėjas „Wikimedia Foundation“ (1). Jei taip, spauskite **Įdiegti** (2).
    image:
      src: media/shared/apps/page-android.svg
      alt: 'Programėlės puslapis „Android“ parduotuvėje. Dešinėje padidinta: 1 – po pavadinimu „Wikipedia“ apibrėžtas kūrėjas „Wikimedia Foundation“, 2 – apibrėžtas platus tamsus mygtukas.'
      marked: [Įdiegti]
    tip: Programėlės „Wikipedia“ puslapyje rodomi milijonai atsisiuntimų. Vietoje mygtuko **Įdiegti** matote kainą? Programėlė mokama. „Wikipedia“ nemokama ir be reklamų.
  - title: Patikrinkite ir įdiekite
    kind: do
    only: [iphone]
    away: true
    text: Sąraše spauskite pavadinimą „Wikipedia“, ne reklamą virš jo. Eilutėje su žvaigždutėmis raskite kūrėją (1). Jei tai „Wikimedia Foundation“, spauskite **Gauti** (2).
    image:
      src: media/shared/apps/page-iphone.svg
      alt: 'Programėlės puslapis „iPhone“ parduotuvėje. Dešinėje padidinta: 1 – eilutės su žvaigždutėmis gale apibrėžtas žmogaus ženklas ir kūrėjo vardo pradžia, 2 – prie pavadinimo apibrėžtas tamsus mygtukas.'
      marked: [Gauti]
    tip: Matote tik dalį kūrėjo vardo? Eilutę su žvaigždutėmis braukite į kairę. Vietoje mygtuko **Gauti** matote kainą? Programėlė mokama. „Wikipedia“ nemokama ir be reklamų.
  - title: Atidarykite programėlę
    kind: do
    only: [android]
    away: true
    text: Palaukite, kol programėlė įsidiegs. Vietoje vieno mygtuko atsiras du. Spauskite dešinįjį, „Atidaryti“ (ne „Pašalinti“) – programėlė atsidarys.
    image:
      src: media/shared/apps/open-android.svg
      alt: 'Tas pats puslapis, kai programėlė įdiegta. Dešinėje padidinta: vietoje vieno mygtuko – du, apibrėžtas dešinysis, tamsus.'
    tip: Vėliau programėlę rasite tarp kitų – pradžios ekraną braukite aukštyn. Nebereikia? Parduotuvėje atidarykite jos puslapį ir spauskite **Pašalinti**.
  - title: Atidarykite programėlę
    kind: do
    sensitive: true
    only: [iphone]
    away: true
    text: |
      Telefonas paprašys patvirtinti – veidu, pirštu ar kodu. Darykite, ką rodo ekranas. Kai programėlė įsidiegs, vietoje mygtuko „Gauti“ atsiras **Atidaryti** – spauskite.
    image:
      src: media/shared/apps/open-iphone.svg
      alt: 'Tas pats puslapis, kai programėlė įdiegta. Dešinėje padidinta: prie pavadinimo „Wikipedia“ apibrėžtas tamsus mygtukas, kuris ją atidaro.'
      marked: [Atidaryti]
    tip: Vėliau programėlę rasite pradžios ekrane. Nebereikia? Palaikykite pirštą ant jos piktogramos, spauskite **Pašalinti programą**, tada **Trinti programą**.
  - title: Dabar – programėlė, kurios reikia jums
    kind: do
    away: true
    text: Ieškokite jums reikalingos programėlės, pavyzdžiui, banko. Praleiskite reklamą (1), paspauskite eilutę su tiksliu pavadinimu (2), patikrinkite kūrėją ir įdiekite.
    image:
      src: media/shared/apps/results.svg
      alt: 'Paieškos rezultatai telefono parduotuvėje. Dešinėje padidinta: 1 – pirmoje eilutėje tamsi reklamos žymė, 2 – apibrėžta antroji eilutė.'
    tip: Kūrėjas turi būti ta įmonė ar įstaiga, kurios programėlės ieškote, – pavyzdžiui, jūsų bankas. Programėlė siūlo „3 dienas nemokamai“ ir prašo patvirtinti? Paskui pinigus ji nurašys pati. Tą langą uždarykite kryželiu.
    warning: 'Įdiegti liepia skambinantis žmogus? Padėkite ragelį: taip sukčiai perima telefoną.'
---
Banko, orų ar autobusų bilietų programėlę įsidiegsite lygiai taip pat.
